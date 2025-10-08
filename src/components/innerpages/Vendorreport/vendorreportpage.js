// import React from "react";
// import "./Vendorreport.css";
// const vendorreportpage = () => {
//   return <div></div>;
// };

// export default vendorreportpage;
import React, { useEffect, useState, useContext } from "react";
import Header from "../../mainpages/Header";
import Sidenav from "../../mainpages/Sidenav";
import { LanguageContext } from "../../../LanguageContext";
import "./Vendorreport.css";
import { useNavigate } from "react-router-dom";
import * as XLSX from "xlsx";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import Swal from "sweetalert2";

const Vendorreport = () => {
  // Layout state
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileView, setIsMobileView] = useState(false);
  const [isMobileSidebarVisible, setIsMobileSidebarVisible] = useState(false);

  // Data state
  const [vendors, setVendors] = useState([]);
  const [filteredVendors, setFilteredVendors] = useState([]);
  const [loading, setLoading] = useState(true);
  const { language } = useContext(LanguageContext);
  const navigate = useNavigate();
  const branchId = localStorage.getItem("branch_id") || "";

  // Filter states
  const [filters, setFilters] = useState({
    searchTerm: "",
    paymentStatus: "",
  });

  // Translations
  const translations = {
    en: {
      title: "Vendor Report",
      id: "ID",
      name: "Name",
      phone: "Phone",
      address: "Address",
      gstNumber: "GST Number",
      totalBilled: "Total Billed",
      totalPaid: "Total Paid",
      totalCredit: "Total Credit",
      loading: "Loading...",
      noData: "No vendor report data found",
      actions: "Actions",
      view: "View",
      filters: "Filters",
      searchPlaceholder: "Search by name or phone",
      allPayments: "All Payments",
      paid: "Paid",
      credit: "Credit",
      totals: "Totals",
      clearFilters: "Clear Filters",
      phones: "Phones",
    },
    ta: {
      title: "விற்பனையாளர் அறிக்கை",
      id: "ஐடி",
      name: "பெயர்",
      phone: "தொலைபேசி",
      address: "முகவரி",
      gstNumber: "ஜிஎஸ்டி எண்",
      totalBilled: "மொத்த பில்",
      totalPaid: "மொத்த பணம்",
      totalCredit: "மொத்த கடன்",
      loading: "ஏற்றுகிறது...",
      noData: "விற்பனையாளர் அறிக்கை தரவு கிடைக்கவில்லை",
      actions: "செயல்கள்",
      view: "காண்க",
      filters: "வடிகட்டிகள்",
      searchPlaceholder: "பெயர் அல்லது தொலைபேசி மூலம் தேடுக",
      allPayments: "அனைத்து கட்டணங்கள்",
      paid: "பணம் செலுத்தப்பட்டது",
      credit: "கடன்",
      totals: "மொத்தம்",
      clearFilters: "வடிகட்டிகளை அழி",
      phones: "தொலைபேசிகள்",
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

  // Fetch vendor report data
  useEffect(() => {
    const fetchVendorReport = async () => {
      try {
        setLoading(true);
        const token = localStorage.getItem("access");
        const url = `https://bill.shiaamalastore.com/api/api/vendor/bill/report/${branchId}/`;

        const response = await fetch(url, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (response.ok) {
          const data = await response.json();
          setVendors(data);
          setFilteredVendors(data);
        } else {
          throw new Error("Failed to fetch vendor report");
        }
      } catch (error) {
        console.error("Error fetching vendor report:", error);
        Swal.fire({
          icon: "error",
          title: "Error",
          text: "Failed to fetch vendor report data",
        });
      } finally {
        setLoading(false);
      }
    };

    if (branchId) {
      fetchVendorReport();
    }
  }, [branchId]);

  // Apply filters whenever filters or vendors change
  useEffect(() => {
    const filtered = vendors.filter((vendor) => {
      // Filter by payment status
      if (filters.paymentStatus === "paid" && vendor.total_credit > 0) {
        return false;
      }
      if (filters.paymentStatus === "credit" && vendor.total_credit <= 0) {
        return false;
      }

      // Filter by search term (name or phone)
      if (filters.searchTerm) {
        const searchTerm = filters.searchTerm.toLowerCase();
        const vendorName = vendor.name?.toLowerCase() || "";
        const vendorNameTa = vendor.name_ta?.toLowerCase() || "";
        const phone = vendor.phone?.toLowerCase() || "";

        if (
          !vendorName.includes(searchTerm) &&
          !vendorNameTa.includes(searchTerm) &&
          !phone.includes(searchTerm)
        ) {
          return false;
        }
      }

      return true;
    });

    setFilteredVendors(filtered);
  }, [vendors, filters]);

  // Calculate totals
  const calculateTotals = () => {
    return filteredVendors.reduce(
      (totals, vendor) => {
        return {
          totalBilled: totals.totalBilled + vendor.total_billed,
          totalPaid: totals.totalPaid + vendor.total_paid,
          totalCredit: totals.totalCredit + vendor.total_credit,
        };
      },
      { totalBilled: 0, totalPaid: 0, totalCredit: 0 }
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
      searchTerm: "",
      paymentStatus: "",
    });
  };

  // Get translated name based on language
  const getTranslatedName = (vendor) => {
    return language === "ta" && vendor.name_ta ? vendor.name_ta : vendor.name;
  };

  // Get translated address based on language
  const getTranslatedAddress = (vendor) => {
    return language === "ta" && vendor.address_ta
      ? vendor.address_ta
      : vendor.address;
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
    totalCredit: true,
  });

  useEffect(() => {
    if (filters.paymentStatus === "paid") {
      setVisibleColumns({
        totalPaid: true,
        totalCredit: false,
      });
    } else if (filters.paymentStatus === "credit") {
      setVisibleColumns({
        totalPaid: false,
        totalCredit: true,
      });
    } else {
      setVisibleColumns({
        totalPaid: true,
        totalCredit: true,
      });
    }
  }, [filters.paymentStatus]);

  const exportToExcel = () => {
    // Prepare data for export
    const exportData = filteredVendors.map((vendor, index) => {
      return {
        "S.No": index + 1,
        [translations[language].id]: vendor.id,
        [translations[language].name]: getTranslatedName(vendor),
        [translations[language].phone]: vendor.phone,
        [translations[language].address]: getTranslatedAddress(vendor),
        [translations[language].gstNumber]: vendor.gst_number || "N/A",
        [translations[language].totalBilled]: formatCurrency(
          vendor.total_billed
        ),
        [translations[language].totalPaid]: formatCurrency(vendor.total_paid),
        [translations[language].totalCredit]: formatCurrency(
          vendor.total_credit
        ),
      };
    });

    if (exportData.length === 0) {
      Swal.fire({
        title: "Error",
        text: "No data to export",
        icon: "warning",
      });
      return;
    }

    // Create worksheet
    const ws = XLSX.utils.json_to_sheet(exportData);

    // Create workbook
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Vendors");

    // Generate file name with current date
    const fileName = `Vendor_Report_${new Date()
      .toISOString()
      .slice(0, 10)}.xlsx`;

    // Export to Excel
    XLSX.writeFile(wb, fileName);
  };

  const exportToPDF = () => {
    if (filteredVendors.length === 0) {
      Swal.fire({
        title: "Error",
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
    const tableData = filteredVendors.map((vendor, index) => {
      return [
        index + 1,
        vendor.id,
        getTranslatedName(vendor),
        vendor.phone,
        getTranslatedAddress(vendor),
        vendor.gst_number || "N/A",
        formatCurrency(vendor.total_billed),
        formatCurrency(vendor.total_paid),
        formatCurrency(vendor.total_credit),
      ];
    });

    // Add totals row
    tableData.push([
      "",
      "",
      "",
      "",
      translations[language].totals,
      formatCurrency(totals.totalBilled),
      formatCurrency(totals.totalPaid),
      formatCurrency(totals.totalCredit),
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
          translations[language].address,
          translations[language].gstNumber,
          translations[language].totalBilled,
          translations[language].totalPaid,
          translations[language].totalCredit,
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
        1: { cellWidth: 20 },
        2: { cellWidth: 25 },
        3: { cellWidth: 25 },
        4: { cellWidth: 30 },
        5: { cellWidth: 30 },
        6: { cellWidth: 25 },
        7: { cellWidth: 25 },
        8: { cellWidth: 25 },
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
    doc.save(`Vendor_Report_${new Date().toISOString().slice(0, 10)}.pdf`);
  };

  const handleViewVendor = (vendorId) => {
    navigate(`/vendorreportdetail/${branchId}/${vendorId}`);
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
        <div className="vendor-report-container">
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
                    <th>{translations[language].address}</th>
                    <th>{translations[language].gstNumber}</th>
                    <th>{translations[language].totalBilled}</th>
                    {visibleColumns.totalPaid && (
                      <th>{translations[language].totalPaid}</th>
                    )}
                    {visibleColumns.totalCredit && (
                      <th>{translations[language].totalCredit}</th>
                    )}
                    <th>{translations[language].actions}</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredVendors.length > 0 ? (
                    filteredVendors.map((vendor, index) => (
                      <tr key={vendor.id}>
                        <td>{index + 1}</td>
                        <td>{vendor.id}</td>
                        <td>{getTranslatedName(vendor)}</td>
                        <td>
                          {vendor.phone}
                          {vendor.phones && vendor.phones.length > 0 && (
                            <div className="phone-tooltip">
                              <span className="tooltip-icon">ℹ️</span>
                              <div className="phone-tooltip-content">
                                {vendor.phones.map((phone, idx) => (
                                  <div key={idx}>
                                    {phone.label}: {phone.number}
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                        </td>
                        <td>{getTranslatedAddress(vendor)}</td>
                        <td>{vendor.gst_number || "N/A"}</td>
                        <td>{formatCurrency(vendor.total_billed)}</td>
                        {visibleColumns.totalPaid && (
                          <td>{formatCurrency(vendor.total_paid)}</td>
                        )}
                        {visibleColumns.totalCredit && (
                          <td>{formatCurrency(vendor.total_credit)}</td>
                        )}
                        <td>
                          <button
                            className="view-btn"
                            onClick={() => handleViewVendor(vendor.id)}
                          >
                            {translations[language].view}
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td
                        colSpan={
                          visibleColumns.totalPaid && visibleColumns.totalCredit
                            ? 10
                            : 9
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
                    <td colSpan="6">{translations[language].totals}</td>
                    <td>{formatCurrency(totals.totalBilled)}</td>
                    {visibleColumns.totalPaid && (
                      <td>{formatCurrency(totals.totalPaid)}</td>
                    )}
                    {visibleColumns.totalCredit && (
                      <td>{formatCurrency(totals.totalCredit)}</td>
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

export default Vendorreport;
