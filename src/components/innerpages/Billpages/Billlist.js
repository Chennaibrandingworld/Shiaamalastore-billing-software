import React, { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import Header from "../../mainpages/Header";
import Sidenav from "../../mainpages/Sidenav";
import { LanguageContext } from "../../../LanguageContext";
import * as XLSX from "xlsx";
import jsPDF from "jspdf";
import "jspdf-autotable";
import "./Bill.css";

const Billlist = () => {
  // Layout state
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileView, setIsMobileView] = useState(false);
  const [isMobileSidebarVisible, setIsMobileSidebarVisible] = useState(false);

  // Data state
  const [bills, setBills] = useState([]);
  const [filteredBills, setFilteredBills] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { language } = useContext(LanguageContext);

  // Filter states
  const [filters, setFilters] = useState({
    customerType: "",
    paymentStatus: "",
    searchName: "",
    searchMobile: "",
    fromDate: "",
    toDate: "",
  });

  const [sortConfig, setSortConfig] = useState({
    key: "date",
    direction: "desc", // Default: newest first
  });

  // Pagination state
  const [pagination, setPagination] = useState({
    currentPage: 1,
    itemsPerPage: 50,
    pageSizeOptions: [10, 20, 50, 100],
  });

  const translations = {
    en: {
      title: "Bill List",
      addButton: "Add New Bill",
      id: "Bill ID",
      customer: "Customer",
      billType: "Bill Type",
      date: "Date",
      subtotal: "Subtotal",
      discount: "Discount",
      total: "Total",
      paymentMethod: "Payment Method",
      status: "Status",
      actions: "Actions",
      paid: "Paid",
      pending: "Pending",
      view: "View",
      edit: "Edit",
      delete: "Delete",
      noData: "No bills found",
      loading: "Loading...",
      deleteConfirm: "Are you sure?",
      deleteConfirmText: "You won't be able to revert this!",
      deleteSuccess: "Deleted!",
      deleteSuccessText: "Bill has been deleted.",
      error: "Error",
      cash: "Cash",
      upi: "UPI",
      card: "Card",
      credit: "Credit",
      retail: "Retail",
      wholesale: "Wholesale",
      filters: "Filters",
      allTypes: "All Types",
      allStatus: "All Status",
      searchByName: "Search by Name",
      searchByMobile: "Search by Mobile",
      fromDate: "From Date",
      toDate: "To Date",
      clearFilters: "Clear Filters",
      paymentAmount: "Paid Amount",
      balance: "Balance",
      sort: "Sort",
      newestFirst: "Newest First",
      oldestFirst: "Oldest First",
      idAsc: "ID (Ascending)",
      idDesc: "ID (Descending)",
      amountHighToLow: "Amount (High to Low)",
      amountLowToHigh: "Amount (Low to High)",
      itemsPerPage: "Items per page",
      showing: "Showing",
      to: "to",
      of: "of",
      records: "records",
      first: "First",
      previous: "Previous",
      next: "Next",
      last: "Last",
    },
    ta: {
      title: "பில் பட்டியல்",
      addButton: "புதிய பில் சேர்க்கவும்",
      id: "பில் ஐடி",
      customer: "வாடிக்கையாளர்",
      billType: "பில் வகை",
      date: "தேதி",
      subtotal: "உபரி",
      discount: "தள்ளுபடி",
      total: "மொத்தம்",
      paymentMethod: "கட்டண முறை",
      status: "நிலை",
      actions: "செயல்கள்",
      paid: "செலுத்தப்பட்டது",
      pending: "நிலுவையில் உள்ளது",
      view: "காண்க",
      edit: "திருத்து",
      delete: "நீக்கு",
      noData: "பில்கள் எதுவும் கிடைக்கவில்லை",
      loading: "ஏற்றுகிறது...",
      deleteConfirm: "நீக்கவா?",
      deleteConfirmText: "இதை மீண்டும் மீட்க முடியாது!",
      deleteSuccess: "நீக்கப்பட்டது!",
      deleteSuccessText: "பில் நீக்கப்பட்டது.",
      error: "பிழை",
      cash: "பணம்",
      upi: "யூபிஐ",
      card: "அட்டை",
      credit: "கடன்",
      retail: "சில்லறை",
      wholesale: "மொத்த விற்பனை",
      filters: "வடிகட்டிகள்",
      allTypes: "அனைத்து வகைகள்",
      allStatus: "அனைத்து நிலைகள்",
      searchByName: "பெயரால் தேடுக",
      searchByMobile: "மொபைல் மூலம் தேடுக",
      fromDate: "தொடக்கம் தேதி",
      toDate: "இறுதி தேதி",
      clearFilters: "வடிகட்டிகளை அழி",
      paymentAmount: "செலுத்தப்பட்ட தொகை",
      balance: "இருப்பு",
      sort: "வரிசைப்படுத்து",
      newestFirst: "புதியது முதல்",
      oldestFirst: "பழையது முதல்",
      idAsc: "ஐடி (ஏறுவரிசை)",
      idDesc: "ஐடி (இறங்குவரிசை)",
      amountHighToLow: "தொகை (அதிகம் முதல் குறைவு வரை)",
      amountLowToHigh: "தொகை (குறைவு முதல் அதிகம் வரை)",
      itemsPerPage: "ஒரு பக்கத்தில் காட்ட",
      showing: "காண்பிக்கப்படுகிறது",
      to: "முதல்",
      of: "இல்",
      records: "பதிவுகள்",
      first: "முதல்",
      previous: "முந்தைய",
      next: "அடுத்தது",
      last: "கடைசி",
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

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const token = localStorage.getItem("access");
        const branchId = localStorage.getItem("branch_id") || "";

        // Fetch bills
        const billsResponse = await fetch(
          `https://bill.shiaamalastore.com/api/api/bill/list/branch_id=${branchId}/`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        // Fetch customers
        const customersResponse = await fetch(
          `https://bill.shiaamalastore.com/api/api/customer/list/branch_id=${branchId}/`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (!billsResponse.ok || !customersResponse.ok) {
          throw new Error("Failed to fetch data");
        }

        const billsData = await billsResponse.json();
        const customersData = await customersResponse.json();

        // Map customer data to bills
        const billsWithCustomers = billsData.map((bill) => {
          const customer = customersData.find((c) => c.id === bill.customer);
          return {
            ...bill,
            customerData: customer || null,
          };
        });

        setBills(billsWithCustomers);
        setFilteredBills(billsWithCustomers); // Initialize filtered bills with all bills
        setCustomers(customersData);
      } catch (error) {
        Swal.fire({
          title: translations[language].error,
          text: error.message,
          icon: "error",
        });
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [language]);

  // Apply filters whenever filters or bills change
  useEffect(() => {
    const filtered = bills.filter((bill) => {
      // Filter by customer type
      if (
        filters.customerType &&
        bill.customerData?.customer_type !== filters.customerType
      ) {
        return false;
      }

      // Filter by payment status
      if (filters.paymentStatus) {
        const isPaid =
          parseFloat(bill.payment_amount) >= parseFloat(bill.total);
        if (filters.paymentStatus === "paid" && !isPaid) return false;
        if (filters.paymentStatus === "pending" && isPaid) return false;
      }

      // Filter by customer name
      if (filters.searchName) {
        const customerName = bill.customerData?.name?.toLowerCase() || "";
        const customerNameTa = bill.customerData?.name_ta?.toLowerCase() || "";
        const searchTerm = filters.searchName.toLowerCase();
        if (
          !customerName.includes(searchTerm) &&
          !customerNameTa.includes(searchTerm)
        ) {
          return false;
        }
      }

      // Filter by mobile number
      if (
        filters.searchMobile &&
        bill.customerData?.phone !== filters.searchMobile
      ) {
        return false;
      }

      // Filter by date range
      if (filters.fromDate || filters.toDate) {
        const billDate = new Date(bill.payment_date || bill.created_at);
        const fromDate = filters.fromDate ? new Date(filters.fromDate) : null;
        const toDate = filters.toDate ? new Date(filters.toDate) : null;

        if (fromDate && billDate < fromDate) return false;
        if (toDate && billDate > toDate) return false;
      }

      return true;
    });

    setFilteredBills(filtered);
  }, [bills, filters]);

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const clearFilters = () => {
    setFilters({
      customerType: "",
      paymentStatus: "",
      searchName: "",
      searchMobile: "",
      fromDate: "",
      toDate: "",
    });
  };

  const handleView = (billId) => {
    navigate(`/billview/${billId}`);
  };

  const handleDelete = async (billId) => {
    try {
      const result = await Swal.fire({
        title: translations[language].deleteConfirm,
        text: translations[language].deleteConfirmText,
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: translations[language].delete,
      });

      if (result.isConfirmed) {
        const token = localStorage.getItem("access");
        const branchId = localStorage.getItem("branch_id") || "";

        const response = await fetch(
          `https://bill.shiaamalastore.com/api/api/bill/delete/branch_id=${branchId}/bill_id=${billId}/`,
          {
            method: "DELETE",
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (response.ok) {
          setBills(bills.filter((bill) => bill.bill_id !== billId));
          Swal.fire(
            translations[language].deleteSuccess,
            translations[language].deleteSuccessText,
            "success"
          );
        } else {
          throw new Error("Failed to delete bill");
        }
      }
    } catch (error) {
      Swal.fire(translations[language].error, error.message, "error");
    }
  };

  const getPaymentMethod = (method) => {
    switch (method) {
      case "cash":
        return translations[language].cash;
      case "upi":
        return translations[language].upi;
      case "card":
        return translations[language].card;
      case "credit":
        return translations[language].credit;
      default:
        return method;
    }
  };

  const getBillType = (type) => {
    switch (type) {
      case "retail":
        return translations[language].retail;
      case "wholesale":
        return translations[language].wholesale;
      default:
        return type;
    }
  };

  const getCustomerName = (customerData) => {
    if (!customerData) return "N/A";
    return language === "ta" && customerData.name_ta
      ? customerData.name_ta
      : customerData.name || "N/A";
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString();
  };

  const formatNumber = (value) => {
    const num = typeof value === "string" ? parseFloat(value) : value;
    return isNaN(num) ? "0.00" : num.toFixed(2);
  };

  const getPaymentStatus = (bill) => {
    const paymentAmount = parseFloat(bill.payment_amount);
    const totalAmount = parseFloat(bill.total);

    if (paymentAmount >= totalAmount) {
      return {
        status: translations[language].paid,
        className: "paid",
      };
    }
    return {
      status: translations[language].pending,
      className: "pending",
    };
  };

  const handleEdit = (billId) => {
    const branchId = localStorage.getItem("branch_id") || "";
    navigate(`/billedit/${branchId}/${billId}`);
  };

  const exportToExcel = () => {
    // Prepare data for export
    const exportData = filteredBills.map((bill) => {
      const paymentStatus = getPaymentStatus(bill);
      return {
        [translations[language].id]: bill.bill_id,
        [translations[language].customer]: getCustomerName(bill.customerData),
        [translations[language].billType]: getBillType(bill.bill_type),
        [translations[language].date]: formatDate(
          bill.payment_date || bill.created_at
        ),
        [translations[language].subtotal]: formatNumber(bill.subtotal),
        [translations[language].discount]: formatNumber(bill.discount),
        [translations[language].total]: formatNumber(bill.total),
        [translations[language].paymentAmount]: formatNumber(
          bill.payment_amount
        ), // New column
        [translations[language].balance]: formatNumber(bill.balance), // New column
        [translations[language].paymentMethod]: getPaymentMethod(
          bill.payment_method
        ),
        [translations[language].status]: paymentStatus.status,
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
    XLSX.utils.book_append_sheet(wb, ws, "Bills");

    // Generate file name with current date and time
    const fileName = `Bills_${new Date().toISOString().slice(0, 10)}.xlsx`;

    // Export to Excel
    XLSX.writeFile(wb, fileName);
  };

  // Export to PDF
  const exportToPDF = () => {
    if (filteredBills.length === 0) {
      Swal.fire({
        title: translations[language].error,
        text: "No data to export",
        icon: "warning",
      });
      return;
    }

    // Create new PDF
    const doc = new jsPDF();

    // Add title
    doc.setFontSize(18);
    doc.text(translations[language].title, 14, 15);

    // Add filters information if any
    let yPosition = 25;
    doc.setFontSize(10);

    // Add date range if filtered
    if (filters.fromDate || filters.toDate) {
      const dateRangeText = `Date Range: ${filters.fromDate || "Start"} to ${
        filters.toDate || "End"
      }`;
      doc.text(dateRangeText, 14, yPosition);
      yPosition += 5;
    }

    // Add other filters if applied
    const appliedFilters = [];
    if (filters.customerType)
      appliedFilters.push(
        `Type: ${translations[language][filters.customerType]}`
      );
    if (filters.paymentStatus)
      appliedFilters.push(
        `Status: ${translations[language][filters.paymentStatus]}`
      );
    if (filters.searchName) appliedFilters.push(`Name: ${filters.searchName}`);
    if (filters.searchMobile)
      appliedFilters.push(`Mobile: ${filters.searchMobile}`);

    if (appliedFilters.length > 0) {
      doc.text(`Filters: ${appliedFilters.join(", ")}`, 14, yPosition);
      yPosition += 5;
    }

    // Add current date
    doc.text(`Generated on: ${new Date().toLocaleString()}`, 14, yPosition);
    yPosition += 10;

    // Prepare data for table
    const tableData = filteredBills.map((bill) => {
      const paymentStatus = getPaymentStatus(bill);
      return [
        bill.bill_id,
        getCustomerName(bill.customerData),
        getBillType(bill.bill_type),
        formatDate(bill.payment_date || bill.created_at),
        formatNumber(bill.subtotal),
        formatNumber(bill.discount),
        formatNumber(bill.total),
        formatNumber(bill.payment_amount), // New column
        formatNumber(bill.balance), // New column
        getPaymentMethod(bill.payment_method),
        paymentStatus.status,
      ];
    });

    // Add table
    doc.autoTable({
      startY: yPosition,
      head: [
        [
          translations[language].id,
          translations[language].customer,
          translations[language].billType,
          translations[language].date,
          translations[language].subtotal,
          translations[language].discount,
          translations[language].total,
          translations[language].paymentAmount, // New column
          translations[language].balance, // New column
          translations[language].paymentMethod,
          translations[language].status,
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
        1: { cellWidth: 25 },
        2: { cellWidth: 20 },
        3: { cellWidth: 20 },
        4: { cellWidth: 20 },
        5: { cellWidth: 20 },
        6: { cellWidth: 20 },
        7: { cellWidth: 20 }, // New column
        8: { cellWidth: 20 }, // New column
        9: { cellWidth: 20 },
        10: { cellWidth: 20 },
      },
    });

    // Save the PDF
    doc.save(`Bills_${new Date().toISOString().slice(0, 10)}.pdf`);
  };
  const requestSort = (key) => {
    let direction = "asc";
    if (sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc";
    }
    setSortConfig({ key, direction });
  };

  // Get sort indicator
  const getSortIndicator = (key) => {
    if (sortConfig.key !== key) return null;
    return sortConfig.direction === "asc" ? " ↑" : " ↓";
  };

  // Sort bills
  const sortedBills = React.useMemo(() => {
    let sortableBills = [...filteredBills];
    if (sortConfig.key) {
      sortableBills.sort((a, b) => {
        let aValue, bValue;

        switch (sortConfig.key) {
          case "id":
            aValue = a.bill_id;
            bValue = b.bill_id;
            break;
          case "date":
            aValue = new Date(a.payment_date || a.created_at);
            bValue = new Date(b.payment_date || b.created_at);
            break;
          case "total":
            aValue = parseFloat(a.total);
            bValue = parseFloat(b.total);
            break;
          case "customer":
            aValue = getCustomerName(a.customerData).toLowerCase();
            bValue = getCustomerName(b.customerData).toLowerCase();
            break;
          default:
            aValue = a[sortConfig.key];
            bValue = b[sortConfig.key];
        }

        if (aValue < bValue) {
          return sortConfig.direction === "asc" ? -1 : 1;
        }
        if (aValue > bValue) {
          return sortConfig.direction === "asc" ? 1 : -1;
        }
        return 0;
      });
    }
    return sortableBills;
  }, [filteredBills, sortConfig]);

  // Pagination functions
  const handlePageChange = (pageNumber) => {
    setPagination({ ...pagination, currentPage: pageNumber });
  };

  const handleItemsPerPageChange = (e) => {
    setPagination({
      ...pagination,
      itemsPerPage: parseInt(e.target.value),
      currentPage: 1, // Reset to first page when changing items per page
    });
  };

  // Calculate pagination data
  const { currentPage, itemsPerPage } = pagination;
  const totalPages = Math.ceil(sortedBills.length / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = sortedBills.slice(indexOfFirstItem, indexOfLastItem);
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
        <div className="bill-list-container">
          <div className="bill-header">
            <h1>{translations[language].title}</h1>
            <button
              className="add-bill-btn"
              onClick={() => navigate("/billing")}
            >
              {translations[language].addButton}
            </button>
          </div>

          {/* Filter Section */}
          <div className="filter-section">
            {/* <h3>{translations[language].filters}</h3> */}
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
            <div className="sort-controls">
              <div className="sort-group">
                <label>{translations[language].sort}:</label>
                <select
                  value={`${sortConfig.key}-${sortConfig.direction}`}
                  onChange={(e) => {
                    const [key, direction] = e.target.value.split("-");
                    setSortConfig({ key, direction });
                  }}
                >
                  <option value="date-desc">
                    {translations[language].newestFirst}
                  </option>
                  <option value="date-asc">
                    {translations[language].oldestFirst}
                  </option>
                  <option value="id-asc">{translations[language].idAsc}</option>
                  <option value="id-desc">
                    {translations[language].idDesc}
                  </option>
                  <option value="total-desc">
                    {translations[language].amountHighToLow}
                  </option>
                  <option value="total-asc">
                    {translations[language].amountLowToHigh}
                  </option>
                </select>
              </div>
            </div>
            <div className="filter-grid">
              {/* Customer Type Filter */}
              <div className="filter-group">
                <label>{translations[language].billType}</label>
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
                <label>{translations[language].status}</label>
                <select
                  name="paymentStatus"
                  value={filters.paymentStatus}
                  onChange={handleFilterChange}
                >
                  <option value="">{translations[language].allStatus}</option>
                  <option value="paid">{translations[language].paid}</option>
                  <option value="pending">
                    {translations[language].pending}
                  </option>
                </select>
              </div>

              {/* Name Search */}
              <div className="filter-group">
                <label>{translations[language].searchByName}</label>
                <input
                  type="text"
                  name="searchName"
                  value={filters.searchName}
                  onChange={handleFilterChange}
                  placeholder={translations[language].searchByName}
                />
              </div>

              {/* Mobile Search */}
              <div className="filter-group">
                <label>{translations[language].searchByMobile}</label>
                <input
                  type="text"
                  name="searchMobile"
                  value={filters.searchMobile}
                  onChange={handleFilterChange}
                  placeholder={translations[language].searchByMobile}
                />
              </div>

              {/* Date Range */}
              <div className="filter-group">
                <label>{translations[language].fromDate}</label>
                <input
                  type="date"
                  name="fromDate"
                  value={filters.fromDate}
                  onChange={handleFilterChange}
                />
              </div>

              <div className="filter-group">
                <label>{translations[language].toDate}</label>
                <input
                  type="date"
                  name="toDate"
                  value={filters.toDate}
                  onChange={handleFilterChange}
                />
              </div>

              <button className="clear-filters-btn" onClick={clearFilters}>
                {translations[language].clearFilters}
              </button>
            </div>
          </div>
          <div className="pagination-controls top">
            <div className="items-per-page">
              <label>
                {translations[language].itemsPerPage}:
                <select
                  value={itemsPerPage}
                  onChange={handleItemsPerPageChange}
                >
                  {pagination.pageSizeOptions.map((size) => (
                    <option key={size} value={size}>
                      {size}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <div className="pagination-info">
              {translations[language].showing} {indexOfFirstItem + 1}{" "}
              {translations[language].to}{" "}
              {Math.min(indexOfLastItem, sortedBills.length)}{" "}
              {translations[language].of} {sortedBills.length}{" "}
              {translations[language].records}
            </div>
            <div className="pagination-buttons">
              <button
                onClick={() => handlePageChange(1)}
                disabled={currentPage === 1}
              >
                {translations[language].first}
              </button>
              <button
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
              >
                {translations[language].previous}
              </button>
              <span>
                Page {currentPage} of {totalPages}
              </span>
              <button
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages || totalPages === 0}
              >
                {translations[language].next}
              </button>
              <button
                onClick={() => handlePageChange(totalPages)}
                disabled={currentPage === totalPages || totalPages === 0}
              >
                {translations[language].last}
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
            <div className="bill-table-container">
              <table className="bill-table">
                <thead>
                  <tr>
                    <th onClick={() => requestSort("id")}>
                      {translations[language].id}
                      {getSortIndicator("id")}
                    </th>
                    <th onClick={() => requestSort("customer")}>
                      {translations[language].customer}
                      {getSortIndicator("customer")}
                    </th>
                    <th>{translations[language].billType}</th>
                    <th onClick={() => requestSort("date")}>
                      {translations[language].date}
                      {getSortIndicator("date")}
                    </th>
                    <th>{translations[language].subtotal}</th>
                    <th>{translations[language].discount}</th>
                    <th onClick={() => requestSort("total")}>
                      {translations[language].total}
                      {getSortIndicator("total")}
                    </th>
                    <th>{translations[language].paymentAmount}</th>
                    <th>{translations[language].balance}</th>
                    <th>{translations[language].paymentMethod}</th>
                    <th>{translations[language].status}</th>
                    <th>{translations[language].actions}</th>
                  </tr>
                </thead>
                <tbody>
                  {currentItems.length > 0 ? (
                    currentItems.map((bill) => {
                      const paymentStatus = getPaymentStatus(bill);
                      return (
                        <tr key={bill.bill_id}>
                          <td>{bill.bill_id}</td>
                          <td>{getCustomerName(bill.customerData)}</td>
                          <td>{getBillType(bill.bill_type)}</td>
                          <td>
                            {formatDate(bill.payment_date || bill.created_at)}
                          </td>
                          <td>{formatNumber(bill.subtotal)}</td>
                          <td>{formatNumber(bill.discount)}</td>
                          <td>{formatNumber(bill.total)}</td>
                          <td>{formatNumber(bill.payment_amount)}</td>
                          <td>{formatNumber(bill.balance)}</td>
                          <td>{getPaymentMethod(bill.payment_method)}</td>
                          <td>
                            <span
                              className={`status-badge ${paymentStatus.className}`}
                            >
                              {paymentStatus.status}
                            </span>
                          </td>
                          <td className="actions">
                            <button
                              className="view-btn"
                              onClick={() => handleView(bill.bill_id)}
                            >
                              {translations[language].view}
                            </button>
                            <button
                              className="edit-btn"
                              onClick={() => handleEdit(bill.bill_id)}
                            >
                              {translations[language].edit}
                            </button>
                            <button
                              className="delete-btn"
                              onClick={() => handleDelete(bill.bill_id)}
                            >
                              {translations[language].delete}
                            </button>
                          </td>
                        </tr>
                      );
                    })
                  ) : (
                    <tr>
                      <td colSpan="12" className="no-data">
                        {translations[language].noData}
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
          {sortedBills.length > 0 && (
            <div className="pagination-controls bottom">
              <div className="pagination-buttons">
                <button
                  onClick={() => handlePageChange(1)}
                  disabled={currentPage === 1}
                >
                  {translations[language].first}
                </button>
                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                >
                  {translations[language].previous}
                </button>
                <span>
                  Page {currentPage} of {totalPages}
                </span>
                <button
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages || totalPages === 0}
                >
                  {translations[language].next}
                </button>
                <button
                  onClick={() => handlePageChange(totalPages)}
                  disabled={currentPage === totalPages || totalPages === 0}
                >
                  {translations[language].last}
                </button>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Billlist;
