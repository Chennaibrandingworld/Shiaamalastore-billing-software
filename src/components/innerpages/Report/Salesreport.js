// import React, { useEffect, useState, useContext } from "react";
// import Header from "../../mainpages/Header";
// import Sidenav from "../../mainpages/Sidenav";
// import { LanguageContext } from "../../../LanguageContext";
// import "./salesreport.css";
// import { useNavigate } from "react-router-dom";
// import * as XLSX from "xlsx";
// import jsPDF from "jspdf";
// import autoTable from "jspdf-autotable";
// import Swal from "sweetalert2";
// const Salesreport = () => {
//   // Layout state
//   const [isCollapsed, setIsCollapsed] = useState(false);
//   const [isMobileView, setIsMobileView] = useState(false);
//   const [isMobileSidebarVisible, setIsMobileSidebarVisible] = useState(false);

//   // Data state
//   const [sales, setSales] = useState([]);
//   const [filteredSales, setFilteredSales] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const { language } = useContext(LanguageContext);
//   const navigate = useNavigate();
//   const branchId = localStorage.getItem("branch_id") || "";

//   // Filter states
//   const [filters, setFilters] = useState({
//     dateRange: "",
//     searchTerm: "",
//     paymentStatus: "",
//   });

//   // Date range options
//   const dateRangeOptions = [
//     { value: "", label: { en: "All Dates", ta: "அனைத்து தேதிகள்" } },
//     { value: "today", label: { en: "Today", ta: "இன்று" } },
//     { value: "week", label: { en: "This Week", ta: "இந்த வாரம்" } },
//     { value: "month", label: { en: "This Month", ta: "இந்த மாதம்" } },
//     { value: "year", label: { en: "This Year", ta: "இந்த ஆண்டு" } },
//   ];

//   // Translations
//   const translations = {
//     en: {
//       title: "Sales Report",
//       id: "Bill ID",
//       date: "Date",
//       customer: "Customer",
//       totalAmount: "Total Amount",
//       paidAmount: "Paid Amount",
//       pendingAmount: "Pending Amount",
//       loading: "Loading...",
//       noData: "No sales report data found",
//       actions: "Actions",
//       view: "View",
//       filters: "Filters",
//       allPayments: "All Payments",
//       paid: "Fully Paid",
//       pending: "Pending",
//       totals: "Totals",
//       clearFilters: "Clear Filters",
//       dateRange: "Date Range",
//       searchPlaceholder: "Search by customer name",
//       status: "Payment Status",
//     },
//     ta: {
//       title: "விற்பனை அறிக்கை",
//       id: "பில் ஐடி",
//       date: "தேதி",
//       customer: "வாடிக்கையாளர்",
//       totalAmount: "மொத்த தொகை",
//       paidAmount: "செலுத்தப்பட்ட தொகை",
//       pendingAmount: "நிலுவை தொகை",
//       loading: "ஏற்றுகிறது...",
//       noData: "விற்பனை அறிக்கை தரவு கிடைக்கவில்லை",
//       actions: "செயல்கள்",
//       view: "காண்க",
//       filters: "வடிகட்டிகள்",
//       allPayments: "அனைத்து கட்டணங்கள்",
//       paid: "முழுமையாக செலுத்தப்பட்டது",
//       pending: "நிலுவையில் உள்ளது",
//       totals: "மொத்தம்",
//       clearFilters: "வடிகட்டிகளை அழி",
//       dateRange: "தேதி வரம்பு",
//       searchPlaceholder: "வாடிக்கையாளர் பெயரால் தேடுக",
//       status: "கட்டண நிலை",
//     },
//   };

//   useEffect(() => {
//     const handleResize = () => {
//       const mobile = window.innerWidth <= 768;
//       setIsMobileView(mobile);
//       if (mobile) setIsCollapsed(false);
//       else setIsMobileSidebarVisible(false);
//     };

//     window.addEventListener("resize", handleResize);
//     handleResize();
//     return () => window.removeEventListener("resize", handleResize);
//   }, []);

//   const toggleSidebar = () => {
//     if (isMobileView) setIsMobileSidebarVisible((prev) => !prev);
//     else setIsCollapsed((prev) => !prev);
//   };

//   const closeMobileSidebar = () => setIsMobileSidebarVisible(false);

//   // Fetch sales report data
//   useEffect(() => {
//     const fetchSalesReport = async () => {
//       try {
//         setLoading(true);
//         const token = localStorage.getItem("access");
//         const url = `https://bill.shiaamalastore.com/api/api/sales-report/branch_id=${branchId}/`;

//         const response = await fetch(url, {
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         });

//         if (response.ok) {
//           const data = await response.json();
//           setSales(data);
//           setFilteredSales(data);
//         } else {
//           throw new Error("Failed to fetch sales report");
//         }
//       } catch (error) {
//         console.error("Error fetching sales report:", error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchSalesReport();
//   }, [branchId]);

//   // Apply filters whenever filters or sales change
//   useEffect(() => {
//     const filtered = sales.filter((sale) => {
//       // Filter by payment status
//       if (filters.paymentStatus === "paid" && sale.pending_amount > 0) {
//         return false;
//       }
//       if (filters.paymentStatus === "pending" && sale.pending_amount <= 0) {
//         return false;
//       }

//       // Filter by search term (customer name)
//       if (filters.searchTerm) {
//         const searchTerm = filters.searchTerm.toLowerCase();
//         const customerName = sale.customer_name?.toLowerCase() || "";
//         const customerNameTa = sale.customer_name_ta?.toLowerCase() || "";

//         if (
//           !customerName.includes(searchTerm) &&
//           !customerNameTa.includes(searchTerm)
//         ) {
//           return false;
//         }
//       }

//       // Filter by date range
//       if (filters.dateRange) {
//         const billDate = new Date(sale.bill_date);
//         const today = new Date();
//         today.setHours(0, 0, 0, 0);

//         switch (filters.dateRange) {
//           case "today":
//             return billDate >= today;
//           case "week":
//             const weekStart = new Date(today);
//             weekStart.setDate(today.getDate() - today.getDay());
//             return billDate >= weekStart;
//           case "month":
//             const monthStart = new Date(
//               today.getFullYear(),
//               today.getMonth(),
//               1
//             );
//             return billDate >= monthStart;
//           case "year":
//             const yearStart = new Date(today.getFullYear(), 0, 1);
//             return billDate >= yearStart;
//           default:
//             return true;
//         }
//       }

//       return true;
//     });

//     setFilteredSales(filtered);
//   }, [sales, filters]);

//   // Calculate totals
//   const calculateTotals = () => {
//     return filteredSales.reduce(
//       (totals, sale) => {
//         return {
//           totalAmount: totals.totalAmount + sale.total_amount,
//           paidAmount: totals.paidAmount + sale.paid_amount,
//           pendingAmount: totals.pendingAmount + sale.pending_amount,
//         };
//       },
//       { totalAmount: 0, paidAmount: 0, pendingAmount: 0 }
//     );
//   };

//   const totals = calculateTotals();

//   const handleFilterChange = (e) => {
//     const { name, value } = e.target;
//     setFilters((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   const handleSearchChange = (e) => {
//     setFilters((prev) => ({
//       ...prev,
//       searchTerm: e.target.value,
//     }));
//   };

//   const clearFilters = () => {
//     setFilters({
//       dateRange: "",
//       searchTerm: "",
//       paymentStatus: "",
//     });
//   };

//   // Get translated name based on language
//   const getTranslatedName = (sale) => {
//     return language === "ta" && sale.customer_name_ta
//       ? sale.customer_name_ta
//       : sale.customer_name;
//   };

//   // Format date
//   const formatDate = (dateString) => {
//     const options = {
//       year: "numeric",
//       month: "short",
//       day: "numeric",
//       hour: "2-digit",
//       minute: "2-digit",
//     };
//     return new Date(dateString).toLocaleDateString(
//       language === "ta" ? "ta-IN" : "en-IN",
//       options
//     );
//   };

//   // Format currency values
//   const formatCurrency = (value) => {
//     return new Intl.NumberFormat("en-IN", {
//       style: "currency",
//       currency: "INR",
//       minimumFractionDigits: 2,
//       maximumFractionDigits: 2,
//     }).format(value);
//   };
//   const exportToExcel = () => {
//     // Prepare data for export
//     const exportData = filteredSales.map((sale, index) => {
//       return {
//         "S.No": index + 1,
//         [translations[language].id]: sale.bill_id,
//         [translations[language].date]: formatDate(sale.bill_date),
//         [translations[language].customer]: getTranslatedName(sale),
//         [translations[language].totalAmount]: formatCurrency(sale.total_amount),
//         [translations[language].paidAmount]: formatCurrency(sale.paid_amount),
//         [translations[language].pendingAmount]: formatCurrency(
//           sale.pending_amount
//         ),
//       };
//     });

//     if (exportData.length === 0) {
//       Swal.fire({
//         title: translations[language].error || "Error",
//         text: "No data to export",
//         icon: "warning",
//       });
//       return;
//     }

//     // Create worksheet
//     const ws = XLSX.utils.json_to_sheet(exportData);

//     // Create workbook
//     const wb = XLSX.utils.book_new();
//     XLSX.utils.book_append_sheet(wb, ws, "Sales");

//     // Generate file name with current date
//     const fileName = `Sales_Report_${new Date()
//       .toISOString()
//       .slice(0, 10)}.xlsx`;

//     // Export to Excel
//     XLSX.writeFile(wb, fileName);
//   };

//   // Export to PDF
//   const exportToPDF = () => {
//     if (filteredSales.length === 0) {
//       Swal.fire({
//         title: translations[language].error || "Error",
//         text: "No data to export",
//         icon: "warning",
//       });
//       return;
//     }

//     // Create new PDF (landscape orientation for better fit)
//     const doc = new jsPDF("landscape");

//     // Add title
//     doc.setFontSize(18);
//     doc.text(translations[language].title, 14, 15);

//     // Add filters information if any
//     let yPosition = 25;
//     doc.setFontSize(10);

//     if (filters.dateRange) {
//       const selectedRange = dateRangeOptions.find(
//         (opt) => opt.value === filters.dateRange
//       );
//       const rangeText = `${translations[language].dateRange}: ${
//         selectedRange?.label[language] || ""
//       }`;
//       doc.text(rangeText, 14, yPosition);
//       yPosition += 5;
//     }

//     if (filters.paymentStatus) {
//       const statusText = `${translations[language].status}: ${
//         filters.paymentStatus === "paid"
//           ? translations[language].paid
//           : translations[language].pending
//       }`;
//       doc.text(statusText, 14, yPosition);
//       yPosition += 5;
//     }

//     if (filters.searchTerm) {
//       doc.text(`Search: ${filters.searchTerm}`, 14, yPosition);
//       yPosition += 5;
//     }

//     // Add current date
//     doc.text(`Generated on: ${new Date().toLocaleString()}`, 14, yPosition);
//     yPosition += 10;

//     // Prepare data for table
//     const tableData = filteredSales.map((sale, index) => {
//       return [
//         index + 1,
//         sale.bill_id,
//         formatDate(sale.bill_date),
//         getTranslatedName(sale),
//         formatCurrency(sale.total_amount),
//         formatCurrency(sale.paid_amount),
//         formatCurrency(sale.pending_amount),
//       ];
//     });

//     // Add totals row
//     tableData.push([
//       "",
//       "",
//       translations[language].totals,
//       formatCurrency(totals.totalAmount),
//       formatCurrency(totals.paidAmount),
//       formatCurrency(totals.pendingAmount),
//     ]);

//     // Use autoTable as a standalone function
//     autoTable(doc, {
//       startY: yPosition,
//       head: [
//         [
//           "S.No",
//           translations[language].id,
//           translations[language].date,
//           translations[language].customer,
//           translations[language].totalAmount,
//           translations[language].paidAmount,
//           translations[language].pendingAmount,
//         ],
//       ],
//       body: tableData,
//       theme: "grid",
//       headStyles: {
//         fillColor: [41, 128, 185],
//         textColor: 255,
//         fontStyle: "bold",
//       },
//       columnStyles: {
//         0: { cellWidth: 20 },
//         1: { cellWidth: 30 },
//         2: { cellWidth: 40 },
//         3: { cellWidth: 30 },
//         4: { cellWidth: 30 },
//         5: { cellWidth: 30 },
//       },
//       margin: { top: yPosition },
//       didDrawPage: function (data) {
//         // Footer
//         doc.setFontSize(10);
//         doc.setTextColor(150);
//         doc.text(
//           `Page ${data.pageCount}`,
//           data.settings.margin.left,
//           doc.internal.pageSize.height - 10
//         );
//       },
//     });

//     // Save the PDF
//     doc.save(`Sales_Report_${new Date().toISOString().slice(0, 10)}.pdf`);
//   };
//   return (
//     <div className="admin-container">
//       <Header
//         isCollapsed={isCollapsed}
//         setIsCollapsed={toggleSidebar}
//         isMobile={isMobileView}
//         isMobileSidebarVisible={isMobileSidebarVisible}
//       />

//       <Sidenav
//         isCollapsed={!isMobileView && isCollapsed}
//         isMobileVisible={isMobileSidebarVisible}
//         closeMobileSidebar={closeMobileSidebar}
//       />

//       <main
//         className={`admin-main ${
//           !isMobileView && isCollapsed ? "collapsed" : ""
//         }`}
//       >
//         <div className="customer-report-container">
//           <h1>{translations[language].title}</h1>

//           {/* Filter Section */}
//           <div className="filter-section">
//             <div className="filter-header">
//               <h3>{translations[language].filters}</h3>
//               <div className="export-buttons">
//                 <button className="export-btn excel" onClick={exportToExcel}>
//                   Export to Excel
//                 </button>
//                 <button className="export-btn pdf" onClick={exportToPDF}>
//                   Export to PDF
//                 </button>
//               </div>
//             </div>
//             <div className="filter-grid">
//               {/* Date Range Filter */}
//               <div className="filter-group">
//                 <label>{translations[language].dateRange}</label>
//                 <select
//                   name="dateRange"
//                   value={filters.dateRange}
//                   onChange={handleFilterChange}
//                 >
//                   {dateRangeOptions.map((option) => (
//                     <option key={option.value} value={option.value}>
//                       {option.label[language]}
//                     </option>
//                   ))}
//                 </select>
//               </div>

//               {/* Payment Status Filter */}
//               <div className="filter-group">
//                 <label>{translations[language].status}</label>
//                 <select
//                   name="paymentStatus"
//                   value={filters.paymentStatus}
//                   onChange={handleFilterChange}
//                 >
//                   <option value="">{translations[language].allPayments}</option>
//                   <option value="paid">{translations[language].paid}</option>
//                   <option value="pending">
//                     {translations[language].pending}
//                   </option>
//                 </select>
//               </div>

//               {/* Search Filter */}
//               <div className="filter-group">
//                 <label>{translations[language].searchPlaceholder}</label>
//                 <input
//                   type="text"
//                   name="searchTerm"
//                   value={filters.searchTerm}
//                   onChange={handleSearchChange}
//                   placeholder={translations[language].searchPlaceholder}
//                 />
//               </div>

//               <button className="clear-filters-btn" onClick={clearFilters}>
//                 {translations[language].clearFilters}
//               </button>
//             </div>
//           </div>

//           {loading ? (
//             <div className="loading-spinner">
//               {translations[language].loading}
//             </div>
//           ) : (
//             <div className="report-table-container">
//               <table className="report-table">
//                 <thead>
//                   <tr>
//                     <th>S.No</th>
//                     <th>{translations[language].id}</th>
//                     <th>{translations[language].date}</th>
//                     <th>{translations[language].customer}</th>
//                     <th>{translations[language].totalAmount}</th>
//                     <th>{translations[language].paidAmount}</th>
//                     <th>{translations[language].pendingAmount}</th>
//                     <th>{translations[language].actions}</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {filteredSales.length > 0 ? (
//                     filteredSales.map((sale, index) => (
//                       <tr key={sale.bill_id}>
//                         <td>{index + 1}</td>
//                         <td>{sale.bill_id}</td>
//                         <td>{formatDate(sale.bill_date)}</td>
//                         <td>{getTranslatedName(sale)}</td>
//                         <td>{formatCurrency(sale.total_amount)}</td>
//                         <td>{formatCurrency(sale.paid_amount)}</td>
//                         <td>{formatCurrency(sale.pending_amount)}</td>
//                         <td>
//                           <button
//                             className="view-btn"
//                             onClick={() =>
//                               navigate(`/billview/${sale.bill_id}`)
//                             }
//                           >
//                             {translations[language].view}
//                           </button>
//                         </td>
//                       </tr>
//                     ))
//                   ) : (
//                     <tr>
//                       <td colSpan="8" className="no-data">
//                         {translations[language].noData}
//                       </td>
//                     </tr>
//                   )}
//                 </tbody>
//                 <tfoot>
//                   <tr className="totals-row">
//                     <td colSpan="4">{translations[language].totals}</td>
//                     <td>{formatCurrency(totals.totalAmount)}</td>
//                     <td>{formatCurrency(totals.paidAmount)}</td>
//                     <td>{formatCurrency(totals.pendingAmount)}</td>
//                     <td></td>
//                   </tr>
//                 </tfoot>
//               </table>
//             </div>
//           )}
//         </div>
//       </main>
//     </div>
//   );
// };

// export default Salesreport;

import React, { useEffect, useState, useContext } from "react";
import Header from "../../mainpages/Header";
import Sidenav from "../../mainpages/Sidenav";
import { LanguageContext } from "../../../LanguageContext";
import "./salesreport.css";
import { useNavigate } from "react-router-dom";
import * as XLSX from "xlsx";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import Swal from "sweetalert2";

const Salesreport = () => {
  // Layout state
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileView, setIsMobileView] = useState(false);
  const [isMobileSidebarVisible, setIsMobileSidebarVisible] = useState(false);

  // Data state
  const [sales, setSales] = useState([]);
  const [filteredSales, setFilteredSales] = useState([]);
  const [loading, setLoading] = useState(true);
  const { language } = useContext(LanguageContext);
  const navigate = useNavigate();
  const branchId = localStorage.getItem("branch_id") || "";

  // Filter states
  const [filters, setFilters] = useState({
    dateRange: "",
    searchTerm: "",
    paymentStatus: "",
    fromDate: "",
    toDate: "",
  });

  // Date range options
  const dateRangeOptions = [
    { value: "", label: { en: "All Dates", ta: "அனைத்து தேதிகள்" } },
    { value: "today", label: { en: "Today", ta: "இன்று" } },
    { value: "week", label: { en: "This Week", ta: "இந்த வாரம்" } },
    { value: "month", label: { en: "This Month", ta: "இந்த மாதம்" } },
    { value: "year", label: { en: "This Year", ta: "இந்த ஆண்டு" } },
    { value: "custom", label: { en: "Custom Range", ta: "தனிப்பயன் வரம்பு" } },
  ];

  // Translations
  const translations = {
    en: {
      title: "Sales Report",
      id: "Bill ID",
      date: "Date",
      customer: "Customer",
      totalAmount: "Total Amount",
      paidAmount: "Paid Amount",
      pendingAmount: "Pending Amount",
      loading: "Loading...",
      noData: "No sales report data found",
      actions: "Actions",
      view: "View",
      filters: "Filters",
      allPayments: "All Payments",
      paid: "Fully Paid",
      pending: "Pending",
      totals: "Totals",
      clearFilters: "Clear Filters",
      dateRange: "Date Range",
      searchPlaceholder: "Search by customer name",
      status: "Payment Status",
      fromDate: "From Date",
      toDate: "To Date",
      customRange: "Custom Date Range",
      error: "Error",
      invalidDateRange: "To Date must be after From Date",
    },
    ta: {
      title: "விற்பனை அறிக்கை",
      id: "பில் ஐடி",
      date: "தேதி",
      customer: "வாடிக்கையாளர்",
      totalAmount: "மொத்த தொகை",
      paidAmount: "செலுத்தப்பட்ட தொகை",
      pendingAmount: "நிலுவை தொகை",
      loading: "ஏற்றுகிறது...",
      noData: "விற்பனை அறிக்கை தரவு கிடைக்கவில்லை",
      actions: "செயல்கள்",
      view: "காண்க",
      filters: "வடிகட்டிகள்",
      allPayments: "அனைத்து கட்டணங்கள்",
      paid: "முழுமையாக செலுத்தப்பட்டது",
      pending: "நிலுவையில் உள்ளது",
      totals: "மொத்தம்",
      clearFilters: "வடிகட்டிகளை அழி",
      dateRange: "தேதி வரம்பு",
      searchPlaceholder: "வாடிக்கையாளர் பெயரால் தேடுக",
      status: "கட்டண நிலை",
      fromDate: "தொடக்க தேதி",
      toDate: "முடிவு தேதி",
      customRange: "தனிப்பயன் தேதி வரம்பு",
      error: "பிழை",
      invalidDateRange: "முடிவு தேதி தொடக்க தேதிக்குப் பிறகு இருக்க வேண்டும்",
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

  // Fetch sales report data
  useEffect(() => {
    const fetchSalesReport = async () => {
      try {
        setLoading(true);
        const token = localStorage.getItem("access");
        const url = `https://bill.shiaamalastore.com/api/api/sales-report/branch_id=${branchId}/`;

        const response = await fetch(url, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (response.ok) {
          const data = await response.json();
          setSales(data);
          setFilteredSales(data);
        } else {
          throw new Error("Failed to fetch sales report");
        }
      } catch (error) {
        console.error("Error fetching sales report:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchSalesReport();
  }, [branchId]);

  // Apply filters whenever filters or sales change
  useEffect(() => {
    const filtered = sales.filter((sale) => {
      // Filter by payment status
      if (filters.paymentStatus === "paid" && sale.pending_amount > 0) {
        return false;
      }
      if (filters.paymentStatus === "pending" && sale.pending_amount <= 0) {
        return false;
      }

      // Filter by search term (customer name)
      if (filters.searchTerm) {
        const searchTerm = filters.searchTerm.toLowerCase();
        const customerName = sale.customer_name?.toLowerCase() || "";
        const customerNameTa = sale.customer_name_ta?.toLowerCase() || "";

        if (
          !customerName.includes(searchTerm) &&
          !customerNameTa.includes(searchTerm)
        ) {
          return false;
        }
      }

      // Filter by date range
      if (filters.dateRange) {
        const billDate = new Date(sale.bill_date);
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        switch (filters.dateRange) {
          case "today":
            return billDate >= today;
          case "week":
            const weekStart = new Date(today);
            weekStart.setDate(today.getDate() - today.getDay());
            return billDate >= weekStart;
          case "month":
            const monthStart = new Date(
              today.getFullYear(),
              today.getMonth(),
              1
            );
            return billDate >= monthStart;
          case "year":
            const yearStart = new Date(today.getFullYear(), 0, 1);
            return billDate >= yearStart;
          case "custom":
            // Custom date range filter
            if (filters.fromDate && filters.toDate) {
              const fromDate = new Date(filters.fromDate);
              fromDate.setHours(0, 0, 0, 0);

              const toDate = new Date(filters.toDate);
              toDate.setHours(23, 59, 59, 999);

              return billDate >= fromDate && billDate <= toDate;
            }
            return true;
          default:
            return true;
        }
      }

      return true;
    });

    setFilteredSales(filtered);
  }, [sales, filters]);

  // Calculate totals
  const calculateTotals = () => {
    return filteredSales.reduce(
      (totals, sale) => {
        return {
          totalAmount: totals.totalAmount + sale.total_amount,
          paidAmount: totals.paidAmount + sale.paid_amount,
          pendingAmount: totals.pendingAmount + sale.pending_amount,
        };
      },
      { totalAmount: 0, paidAmount: 0, pendingAmount: 0 }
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

  const handleDateChange = (e) => {
    const { name, value } = e.target;

    // Validate date range if both dates are set
    if (name === "toDate" && filters.fromDate && value < filters.fromDate) {
      Swal.fire({
        title: translations[language].error,
        text: translations[language].invalidDateRange,
        icon: "error",
      });
      return;
    }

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
      dateRange: "",
      searchTerm: "",
      paymentStatus: "",
      fromDate: "",
      toDate: "",
    });
  };

  // Get translated name based on language
  const getTranslatedName = (sale) => {
    return language === "ta" && sale.customer_name_ta
      ? sale.customer_name_ta
      : sale.customer_name;
  };

  // Format date
  const formatDate = (dateString) => {
    const options = {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    };
    return new Date(dateString).toLocaleDateString(
      language === "ta" ? "ta-IN" : "en-IN",
      options
    );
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

  const exportToExcel = () => {
    // Prepare data for export
    const exportData = filteredSales.map((sale, index) => {
      return {
        "S.No": index + 1,
        [translations[language].id]: sale.bill_id,
        [translations[language].date]: formatDate(sale.bill_date),
        [translations[language].customer]: getTranslatedName(sale),
        [translations[language].totalAmount]: formatCurrency(sale.total_amount),
        [translations[language].paidAmount]: formatCurrency(sale.paid_amount),
        [translations[language].pendingAmount]: formatCurrency(
          sale.pending_amount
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
    XLSX.utils.book_append_sheet(wb, ws, "Sales");

    // Generate file name with current date
    const fileName = `Sales_Report_${new Date()
      .toISOString()
      .slice(0, 10)}.xlsx`;

    // Export to Excel
    XLSX.writeFile(wb, fileName);
  };

  // Export to PDF
  const exportToPDF = () => {
    if (filteredSales.length === 0) {
      Swal.fire({
        title: translations[language].error,
        text: "No data to export",
        icon: "warning",
      });
      return;
    }

    // Create new PDF (landscape orientation for better fit)
    const doc = new jsPDF("landscape");

    // Add title
    doc.setFontSize(18);
    doc.text(translations[language].title, 14, 15);

    // Add filters information if any
    let yPosition = 25;
    doc.setFontSize(10);

    if (filters.dateRange) {
      const selectedRange = dateRangeOptions.find(
        (opt) => opt.value === filters.dateRange
      );
      const rangeText = `${translations[language].dateRange}: ${
        selectedRange?.label[language] || ""
      }`;
      doc.text(rangeText, 14, yPosition);
      yPosition += 5;
    }

    if (filters.dateRange === "custom" && filters.fromDate && filters.toDate) {
      doc.text(
        `${translations[language].fromDate}: ${new Date(
          filters.fromDate
        ).toLocaleDateString()}`,
        14,
        yPosition
      );
      yPosition += 5;
      doc.text(
        `${translations[language].toDate}: ${new Date(
          filters.toDate
        ).toLocaleDateString()}`,
        14,
        yPosition
      );
      yPosition += 5;
    }

    if (filters.paymentStatus) {
      const statusText = `${translations[language].status}: ${
        filters.paymentStatus === "paid"
          ? translations[language].paid
          : translations[language].pending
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
    const tableData = filteredSales.map((sale, index) => {
      return [
        index + 1,
        sale.bill_id,
        formatDate(sale.bill_date),
        getTranslatedName(sale),
        formatCurrency(sale.total_amount),
        formatCurrency(sale.paid_amount),
        formatCurrency(sale.pending_amount),
      ];
    });

    // Add totals row
    tableData.push([
      "",
      "",
      translations[language].totals,
      formatCurrency(totals.totalAmount),
      formatCurrency(totals.paidAmount),
      formatCurrency(totals.pendingAmount),
    ]);

    // Use autoTable as a standalone function
    autoTable(doc, {
      startY: yPosition,
      head: [
        [
          "S.No",
          translations[language].id,
          translations[language].date,
          translations[language].customer,
          translations[language].totalAmount,
          translations[language].paidAmount,
          translations[language].pendingAmount,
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
        0: { cellWidth: 20 },
        1: { cellWidth: 30 },
        2: { cellWidth: 40 },
        3: { cellWidth: 30 },
        4: { cellWidth: 30 },
        5: { cellWidth: 30 },
      },
      margin: { top: yPosition },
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
    doc.save(`Sales_Report_${new Date().toISOString().slice(0, 10)}.pdf`);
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
              {/* Date Range Filter */}
              <div className="filter-group">
                <label>{translations[language].dateRange}</label>
                <select
                  name="dateRange"
                  value={filters.dateRange}
                  onChange={handleFilterChange}
                >
                  {dateRangeOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label[language]}
                    </option>
                  ))}
                </select>
              </div>

              {/* Custom Date Range - Only show when "Custom Range" is selected */}
              {filters.dateRange === "custom" && (
                <>
                  <div className="filter-group">
                    <label>{translations[language].fromDate}</label>
                    <input
                      type="date"
                      name="fromDate"
                      value={filters.fromDate}
                      onChange={handleDateChange}
                      max={
                        filters.toDate || new Date().toISOString().split("T")[0]
                      }
                    />
                  </div>
                  <div className="filter-group">
                    <label>{translations[language].toDate}</label>
                    <input
                      type="date"
                      name="toDate"
                      value={filters.toDate}
                      onChange={handleDateChange}
                      min={filters.fromDate}
                      max={new Date().toISOString().split("T")[0]}
                    />
                  </div>
                </>
              )}

              {/* Payment Status Filter */}
              <div className="filter-group">
                <label>{translations[language].status}</label>
                <select
                  name="paymentStatus"
                  value={filters.paymentStatus}
                  onChange={handleFilterChange}
                >
                  <option value="">{translations[language].allPayments}</option>
                  <option value="paid">{translations[language].paid}</option>
                  <option value="pending">
                    {translations[language].pending}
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
                    <th>{translations[language].date}</th>
                    <th>{translations[language].customer}</th>
                    <th>{translations[language].totalAmount}</th>
                    <th>{translations[language].paidAmount}</th>
                    <th>{translations[language].pendingAmount}</th>
                    <th>{translations[language].actions}</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredSales.length > 0 ? (
                    filteredSales.map((sale, index) => (
                      <tr key={sale.bill_id}>
                        <td>{index + 1}</td>
                        <td>{sale.bill_id}</td>
                        <td>{formatDate(sale.bill_date)}</td>
                        <td>{getTranslatedName(sale)}</td>
                        <td>{formatCurrency(sale.total_amount)}</td>
                        <td>{formatCurrency(sale.paid_amount)}</td>
                        <td>{formatCurrency(sale.pending_amount)}</td>
                        <td>
                          <button
                            className="view-btn"
                            onClick={() =>
                              navigate(`/billview/${sale.bill_id}`)
                            }
                          >
                            {translations[language].view}
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="8" className="no-data">
                        {translations[language].noData}
                      </td>
                    </tr>
                  )}
                </tbody>
                <tfoot>
                  <tr className="totals-row">
                    <td colSpan="4">{translations[language].totals}</td>
                    <td>{formatCurrency(totals.totalAmount)}</td>
                    <td>{formatCurrency(totals.paidAmount)}</td>
                    <td>{formatCurrency(totals.pendingAmount)}</td>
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

export default Salesreport;
