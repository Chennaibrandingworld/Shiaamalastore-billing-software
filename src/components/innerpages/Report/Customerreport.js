import React, { useEffect, useState, useContext } from "react";
import Header from "../../mainpages/Header";
import Sidenav from "../../mainpages/Sidenav";
import { LanguageContext } from "../../../LanguageContext";
import "./Customerreport.css";
import { useNavigate } from "react-router-dom";
import * as XLSX from "xlsx";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import Swal from "sweetalert2";
const Customerreport = () => {
  // Layout state
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileView, setIsMobileView] = useState(false);
  const [isMobileSidebarVisible, setIsMobileSidebarVisible] = useState(false);

  // Data state
  const [customers, setCustomers] = useState([]);
  const [filteredCustomers, setFilteredCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const { language } = useContext(LanguageContext);
  const navigate = useNavigate();
  const branchId = localStorage.getItem("branch_id") || "";

  // Filter states
  const [filters, setFilters] = useState({
    customerType: "",
    searchTerm: "",
    paymentStatus: "",
  });

  // Translations
  const translations = {
    en: {
      title: "Customer Report",
      id: "ID",
      name: "Name",
      phone: "Phone",
      type: "Type",
      totalBilled: "Total Billed",
      totalPaid: "Total Paid",
      creditBalance: "Credit Balance",
      loading: "Loading...",
      noData: "No customer report data found",
      retail: "Retail",
      wholesale: "Wholesale",
      actions: "Actions",
      view: "View",
      filters: "Filters",
      allTypes: "All Types",
      searchPlaceholder: "Search by name or phone",
      allPayments: "All Payments",
      paid: "Paid",
      credit: "Credit",
      totals: "Totals",
      clearFilters: "Clear Filters",
      edit: "Edit",
    },
    ta: {
      title: "வாடிக்கையாளர் அறிக்கை",
      id: "ஐடி",
      name: "பெயர்",
      phone: "தொலைபேசி",
      type: "வகை",
      totalBilled: "மொத்த பில்",
      totalPaid: "மொத்த பணம்",
      creditBalance: "கடன் இருப்பு",
      loading: "ஏற்றுகிறது...",
      noData: "வாடிக்கையாளர் அறிக்கை தரவு கிடைக்கவில்லை",
      retail: "சில்லறை",
      wholesale: "மொத்த விற்பனை",
      actions: "செயல்கள்",
      view: "காண்க",
      filters: "வடிகட்டிகள்",
      allTypes: "அனைத்து வகைகள்",
      searchPlaceholder: "பெயர் அல்லது தொலைபேசி மூலம் தேடுக",
      allPayments: "அனைத்து கட்டணங்கள்",
      paid: "பணம் செலுத்தப்பட்டது",
      credit: "கடன்",
      totals: "மொத்தம்",
      clearFilters: "வடிகட்டிகளை அழி",
      edit: "திருத்து",
    },
  };

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth <= 768;
      setIsMobileView(mobile);
      if (mobile) setIsCollapsed(false);
      else setIsMobileSidebarVisible(false);
    };

    window.addEventListener("resize", handleResize);
    handleResize();
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const toggleSidebar = () => {
    if (isMobileView) setIsMobileSidebarVisible((prev) => !prev);
    else setIsCollapsed((prev) => !prev);
  };

  const closeMobileSidebar = () => setIsMobileSidebarVisible(false);

  // Fetch customer report data
  useEffect(() => {
    const fetchCustomerReport = async () => {
      try {
        setLoading(true);
        const token = localStorage.getItem("access");
        const url = `https://bill.shiaamalastore.com/api/api/customer-report/branch_id=${branchId}/`;

        const response = await fetch(url, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (response.ok) {
          const data = await response.json();
          setCustomers(data);
          setFilteredCustomers(data);
        } else {
          throw new Error("Failed to fetch customer report");
        }
      } catch (error) {
        console.error("Error fetching customer report:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCustomerReport();
  }, [branchId]);

  // Apply filters whenever filters or customers change
  useEffect(() => {
    const filtered = customers.filter((customer) => {
      // Filter by customer type
      if (filters.customerType && customer.type !== filters.customerType) {
        return false;
      }

      // Filter by payment status
      if (filters.paymentStatus === "paid" && customer.credit_balance > 0) {
        return false;
      }
      if (filters.paymentStatus === "credit" && customer.credit_balance <= 0) {
        return false;
      }

      // Filter by search term (name or phone)
      if (filters.searchTerm) {
        const searchTerm = filters.searchTerm.toLowerCase();
        const customerName = customer.customer_name?.toLowerCase() || "";
        const customerNameTa = customer.customer_name_ta?.toLowerCase() || "";
        const phone = customer.phone?.toLowerCase() || "";

        if (
          !customerName.includes(searchTerm) &&
          !customerNameTa.includes(searchTerm) &&
          !phone.includes(searchTerm)
        ) {
          return false;
        }
      }

      return true;
    });

    setFilteredCustomers(filtered);
  }, [customers, filters]);

  // Calculate totals
  const calculateTotals = () => {
    return filteredCustomers.reduce(
      (totals, customer) => {
        return {
          totalBilled: totals.totalBilled + customer.total_billed,
          totalPaid: totals.totalPaid + customer.total_paid,
          creditBalance: totals.creditBalance + customer.credit_balance,
        };
      },
      { totalBilled: 0, totalPaid: 0, creditBalance: 0 }
    );
  };

  const totals = calculateTotals();

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSearchChange = (e) => {
    setFilters((prev) => ({
      ...prev,
      searchTerm: e.target.value,
    }));
  };

  const clearFilters = () => {
    setFilters({
      customerType: "",
      searchTerm: "",
      paymentStatus: "",
    });
  };

  // Get translated name based on language
  const getTranslatedName = (customer) => {
    return language === "ta" && customer.customer_name_ta
      ? customer.customer_name_ta
      : customer.customer_name;
  };

  // Format currency values
  const formatCurrency = (value) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value);
  };

  const [visibleColumns, setVisibleColumns] = useState({
    totalPaid: true,
    creditBalance: true,
  });

  useEffect(() => {
    if (filters.paymentStatus === "paid") {
      setVisibleColumns({
        totalPaid: true,
        creditBalance: false,
      });
    } else if (filters.paymentStatus === "credit") {
      setVisibleColumns({
        totalPaid: false,
        creditBalance: true,
      });
    } else {
      setVisibleColumns({
        totalPaid: true,
        creditBalance: true,
      });
    }
  }, [filters.paymentStatus]);
  const exportToExcel = () => {
    // Prepare data for export
    const exportData = filteredCustomers.map((customer, index) => {
      return {
        "S.No": index + 1,
        [translations[language].id]: customer.customer_id,
        [translations[language].name]: getTranslatedName(customer),
        [translations[language].phone]: customer.phone,
        [translations[language].type]:
          customer.type === "retail"
            ? translations[language].retail
            : translations[language].wholesale,
        [translations[language].totalBilled]: formatCurrency(
          customer.total_billed
        ),
        [translations[language].totalPaid]: formatCurrency(customer.total_paid),
        [translations[language].creditBalance]: formatCurrency(
          customer.credit_balance
        ),
      };
    });

    if (exportData.length === 0) {
      Swal.fire({
        title: translations[language].error,
        text: "No data to export",
        icon: "warning",
      });
      return;
    }

    // Create worksheet
    const ws = XLSX.utils.json_to_sheet(exportData);

    // Create workbook
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Customers");

    // Generate file name with current date
    const fileName = `Customer_Report_${new Date()
      .toISOString()
      .slice(0, 10)}.xlsx`;

    // Export to Excel
    XLSX.writeFile(wb, fileName);
  };

  const exportToPDF = () => {
    if (filteredCustomers.length === 0) {
      Swal.fire({
        title: translations[language].error,
        text: "No data to export",
        icon: "warning",
      });
      return;
    }

    // Create new PDF with proper autoTable integration
    const doc = new jsPDF();

    // Add title
    doc.setFontSize(18);
    doc.text(translations[language].title, 14, 15);

    // Add filters information if any
    let yPosition = 25;
    doc.setFontSize(10);

    if (filters.customerType) {
      const typeText = `${translations[language].type}: ${
        filters.customerType === "retail"
          ? translations[language].retail
          : translations[language].wholesale
      }`;
      doc.text(typeText, 14, yPosition);
      yPosition += 5;
    }

    if (filters.paymentStatus) {
      const statusText = `${translations[language].paymentStatus}: ${
        filters.paymentStatus === "paid"
          ? translations[language].paid
          : translations[language].credit
      }`;
      doc.text(statusText, 14, yPosition);
      yPosition += 5;
    }

    if (filters.searchTerm) {
      doc.text(`Search: ${filters.searchTerm}`, 14, yPosition);
      yPosition += 5;
    }

    // Add current date
    doc.text(`Generated on: ${new Date().toLocaleString()}`, 14, yPosition);
    yPosition += 10;

    // Prepare data for table
    const tableData = filteredCustomers.map((customer, index) => {
      return [
        index + 1,
        customer.customer_id,
        getTranslatedName(customer),
        customer.phone,
        customer.type === "retail"
          ? translations[language].retail
          : translations[language].wholesale,
        formatCurrency(customer.total_billed),
        formatCurrency(customer.total_paid),
        formatCurrency(customer.credit_balance),
      ];
    });

    // Add totals row
    tableData.push([
      "",
      "",
      "",
      translations[language].totals,
      formatCurrency(totals.totalBilled),
      formatCurrency(totals.totalPaid),
      formatCurrency(totals.creditBalance),
    ]);

    // Use autoTable as a standalone function, not as doc.autoTable
    autoTable(doc, {
      startY: yPosition,
      head: [
        [
          "S.No",
          translations[language].id,
          translations[language].name,
          translations[language].phone,
          translations[language].type,
          translations[language].totalBilled,
          translations[language].totalPaid,
          translations[language].creditBalance,
        ],
      ],
      body: tableData,
      theme: "grid",
      headStyles: {
        fillColor: [41, 128, 185],
        textColor: 255,
        fontStyle: "bold",
      },
      columnStyles: {
        0: { cellWidth: 15 },
        1: { cellWidth: 30 },
        2: { cellWidth: 25 },
        3: { cellWidth: 20 },
        4: { cellWidth: 25 },
        5: { cellWidth: 25 },
        6: { cellWidth: 25 },
      },
      didDrawPage: function (data) {
        // Footer
        doc.setFontSize(10);
        doc.setTextColor(150);
        doc.text(
          `Page ${data.pageCount}`,
          data.settings.margin.left,
          doc.internal.pageSize.height - 10
        );
      },
    });

    // Save the PDF
    doc.save(`Customer_Report_${new Date().toISOString().slice(0, 10)}.pdf`);
  };
  return (
    <div className="admin-container">
      <Header
        isCollapsed={isCollapsed}
        setIsCollapsed={toggleSidebar}
        isMobile={isMobileView}
        isMobileSidebarVisible={isMobileSidebarVisible}
      />

      <Sidenav
        isCollapsed={!isMobileView && isCollapsed}
        isMobileVisible={isMobileSidebarVisible}
        closeMobileSidebar={closeMobileSidebar}
      />

      <main
        className={`admin-main ${
          !isMobileView && isCollapsed ? "collapsed" : ""
        }`}
      >
        <div className="customer-report-container">
          <h1>{translations[language].title}</h1>

          {/* Filter Section */}
          <div className="filter-section">
            <div className="filter-header">
              <h3>{translations[language].filters}</h3>
              <div className="export-buttons">
                <button className="export-btn excel" onClick={exportToExcel}>
                  Export to Excel
                </button>
                <button className="export-btn pdf" onClick={exportToPDF}>
                  Export to PDF
                </button>
              </div>
            </div>
            <div className="filter-grid">
              {/* Customer Type Filter */}
              <div className="filter-group">
                <label>{translations[language].type}</label>
                <select
                  name="customerType"
                  value={filters.customerType}
                  onChange={handleFilterChange}
                >
                  <option value="">{translations[language].allTypes}</option>
                  <option value="retail">
                    {translations[language].retail}
                  </option>
                  <option value="wholesale">
                    {translations[language].wholesale}
                  </option>
                </select>
              </div>

              {/* Payment Status Filter */}
              <div className="filter-group">
                <label>{translations[language].paymentStatus}</label>
                <select
                  name="paymentStatus"
                  value={filters.paymentStatus}
                  onChange={handleFilterChange}
                >
                  <option value="">{translations[language].allPayments}</option>
                  <option value="paid">{translations[language].paid}</option>
                  <option value="credit">
                    {translations[language].credit}
                  </option>
                </select>
              </div>

              {/* Search Filter */}
              <div className="filter-group">
                <label>{translations[language].searchPlaceholder}</label>
                <input
                  type="text"
                  name="searchTerm"
                  value={filters.searchTerm}
                  onChange={handleSearchChange}
                  placeholder={translations[language].searchPlaceholder}
                />
              </div>

              <button className="clear-filters-btn" onClick={clearFilters}>
                {translations[language].clearFilters}
              </button>
            </div>
          </div>

          {loading ? (
            <div className="containerspinner">
              <div className="spinner-square">
                <div className="square-1 square"></div>
                <div className="square-2 square"></div>
                <div className="square-3 square"></div>
              </div>
            </div>
          ) : (
            <div className="report-table-container">
              <table className="report-table">
                <thead>
                  <tr>
                    <th>S.No</th>
                    <th>{translations[language].id}</th>
                    <th>{translations[language].name}</th>
                    <th>{translations[language].phone}</th>
                    <th>{translations[language].type}</th>
                    <th>{translations[language].totalBilled}</th>
                    {visibleColumns.totalPaid && (
                      <th>{translations[language].totalPaid}</th>
                    )}
                    {visibleColumns.creditBalance && (
                      <th>{translations[language].creditBalance}</th>
                    )}
                    <th>{translations[language].actions}</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredCustomers.length > 0 ? (
                    filteredCustomers.map((customer, index) => (
                      <tr key={customer.customer_id}>
                        <td>{index + 1}</td>
                        <td>{customer.customer_id}</td>
                        <td>{getTranslatedName(customer)}</td>
                        <td>{customer.phone}</td>
                        <td>
                          {customer.type === "retail"
                            ? translations[language].retail
                            : translations[language].wholesale}
                        </td>
                        <td>{formatCurrency(customer.total_billed)}</td>
                        {visibleColumns.totalPaid && (
                          <td>{formatCurrency(customer.total_paid)}</td>
                        )}
                        {visibleColumns.creditBalance && (
                          <td>{formatCurrency(customer.credit_balance)}</td>
                        )}
                        <td>
                          <button
                            className="view-btn"
                            onClick={() =>
                              navigate(
                                `/customerreportdetail/${branchId}/${customer.customer_id}`
                              )
                            }
                          >
                            {translations[language].view}
                          </button>
                          <button
                            className="edit-btn"
                            onClick={() =>
                              navigate(
                                `/customercreditupdate/${branchId}/${customer.customer_id}`
                              )
                            }
                          >
                            {translations[language].edit}
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td
                        colSpan={
                          visibleColumns.totalPaid &&
                          visibleColumns.creditBalance
                            ? 9
                            : 8
                        }
                        className="no-data"
                      >
                        {translations[language].noData}
                      </td>
                    </tr>
                  )}
                </tbody>
                <tfoot>
                  <tr className="totals-row">
                    <td colSpan="5">{translations[language].totals}</td>
                    <td>{formatCurrency(totals.totalBilled)}</td>
                    {visibleColumns.totalPaid && (
                      <td>{formatCurrency(totals.totalPaid)}</td>
                    )}
                    {visibleColumns.creditBalance && (
                      <td>{formatCurrency(totals.creditBalance)}</td>
                    )}
                    <td></td>
                  </tr>
                </tfoot>
              </table>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Customerreport;
