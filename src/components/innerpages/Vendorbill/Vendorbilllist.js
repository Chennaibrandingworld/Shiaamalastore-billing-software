// import React, { useEffect, useState, useContext } from "react";
// import { useNavigate } from "react-router-dom";
// import Swal from "sweetalert2";
// import Header from "../../mainpages/Header";
// import Sidenav from "../../mainpages/Sidenav";
// import { LanguageContext } from "../../../LanguageContext";
// import "./Vendorbill.css";
// import * as XLSX from "xlsx";
// import { jsPDF } from "jspdf";
// import autoTable from "jspdf-autotable";
// const Vendorbilllist = () => {
//   // Layout state
//   const [isCollapsed, setIsCollapsed] = useState(false);
//   const [isMobileView, setIsMobileView] = useState(false);
//   const [isMobileSidebarVisible, setIsMobileSidebarVisible] = useState(false);

//   // Data state
//   const [bills, setBills] = useState([]);
//   const [filteredBills, setFilteredBills] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [vendors, setVendors] = useState([]);
//   const navigate = useNavigate();
//   const { language } = useContext(LanguageContext);

//   // Filter states
//   const [filters, setFilters] = useState({
//     vendor: "",
//     fromDate: "",
//     toDate: "",
//     minAmount: "",
//     maxAmount: "",
//     paidStatus: "",
//     searchNote: "",
//   });

//   // Translations
//   const translations = {
//     en: {
//       title: "Vendor Bills",
//       addButton: "Add New Bill",
//       id: "ID",
//       vendor: "Vendor",
//       billDate: "Bill Date",
//       totalAmount: "Total Amount",
//       paidAmount: "Paid Amount",
//       dueAmount: "Due Amount",
//       note: "Note",
//       items: "Items",
//       actions: "Actions",
//       view: "View",
//       edit: "Edit",
//       delete: "Delete",
//       noData: "No bills found",
//       loading: "Loading...",
//       deleteConfirm: "Are you sure?",
//       deleteConfirmText: "You won't be able to revert this!",
//       deleteSuccess: "Deleted!",
//       deleteSuccessText: "Bill has been deleted.",
//       error: "Error",
//       filters: "Filters",
//       allVendors: "All Vendors",
//       fromDate: "From Date",
//       toDate: "To Date",
//       minAmount: "Min Amount",
//       maxAmount: "Max Amount",
//       paidStatus: "Payment Status",
//       allStatuses: "All Statuses",
//       paid: "Paid",
//       partial: "Partial",
//       unpaid: "Unpaid",
//       searchNote: "Search Note",
//       clearFilters: "Clear Filters",
//       totals: "Totals",
//       totalBills: "Total Bills",
//     },
//     ta: {
//       title: "விற்பனையாளர் பில்கள்",
//       addButton: "புதிய பில் சேர்க்க",
//       id: "ஐடி",
//       vendor: "விற்பனையாளர்",
//       billDate: "பில் தேதி",
//       totalAmount: "மொத்த தொகை",
//       paidAmount: "செலுத்திய தொகை",
//       dueAmount: "நிலுவை தொகை",
//       note: "குறிப்பு",
//       items: "பொருட்கள்",
//       actions: "செயல்கள்",
//       view: "காண்க",
//       edit: "திருத்து",
//       delete: "நீக்கு",
//       noData: "பில்கள் எதுவும் கிடைக்கவில்லை",
//       loading: "ஏற்றுகிறது...",
//       deleteConfirm: "நீக்கவா?",
//       deleteConfirmText: "இதை மீண்டும் மீட்க முடியாது!",
//       deleteSuccess: "நீக்கப்பட்டது!",
//       deleteSuccessText: "பில் நீக்கப்பட்டது.",
//       error: "பிழை",
//       filters: "வடிகட்டிகள்",
//       allVendors: "அனைத்து விற்பனையாளர்கள்",
//       fromDate: "தொடக்கம் தேதி",
//       toDate: "இறுதி தேதி",
//       minAmount: "குறைந்தபட்ச தொகை",
//       maxAmount: "அதிகபட்ச தொகை",
//       paidStatus: "கட்டண நிலை",
//       allStatuses: "அனைத்து நிலைகள்",
//       paid: "செலுத்தப்பட்டது",
//       partial: "பகுதியளவு",
//       unpaid: "செலுத்தப்படாதது",
//       searchNote: "குறிப்பு தேடுக",
//       clearFilters: "வடிகட்டிகளை அழி",
//       totals: "மொத்தம்",
//       totalBills: "மொத்த பில்கள்",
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

//   // Fetch bills and vendors data
//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         setLoading(true);
//         const token = localStorage.getItem("access");
//         const branchId = localStorage.getItem("branch_id") || "";

//         // Fetch bills
//         const billsResponse = await fetch(
//           `https://bill.shiaamalastore.com/api/api/vendor/bill/list/${branchId}/`,
//           {
//             headers: {
//               Authorization: `Bearer ${token}`,
//             },
//           }
//         );
//         const billsData = await billsResponse.json();
//         setBills(billsData);
//         setFilteredBills(billsData);

//         // Fetch vendors
//         const vendorsResponse = await fetch(
//           `https://bill.shiaamalastore.com/api/api/vendor/list/${branchId}/`,
//           {
//             headers: {
//               Authorization: `Bearer ${token}`,
//             },
//           }
//         );
//         const vendorsData = await vendorsResponse.json();
//         setVendors(vendorsData);
//       } catch (error) {
//         Swal.fire({
//           title: translations[language].error,
//           text: error.message,
//           icon: "error",
//         });
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchData();
//   }, [language]);

//   // Apply filters whenever filters or bills change
//   useEffect(() => {
//     const filtered = bills.filter((bill) => {
//       // Filter by vendor
//       if (filters.vendor && bill.vendor.toString() !== filters.vendor) {
//         return false;
//       }

//       // Filter by date range
//       if (filters.fromDate || filters.toDate) {
//         const billDate = new Date(bill.bill_date);
//         const fromDate = filters.fromDate ? new Date(filters.fromDate) : null;
//         const toDate = filters.toDate ? new Date(filters.toDate) : null;

//         if (fromDate && billDate < fromDate) return false;
//         if (toDate && billDate > toDate) return false;
//       }

//       // Filter by amount range
//       const totalAmount = parseFloat(bill.total_amount);
//       if (filters.minAmount && totalAmount < parseFloat(filters.minAmount)) {
//         return false;
//       }
//       if (filters.maxAmount && totalAmount > parseFloat(filters.maxAmount)) {
//         return false;
//       }

//       // Filter by payment status
//       const paidAmount = parseFloat(bill.paid_amount);
//       const dueAmount = parseFloat(bill.due_amount);
//       if (filters.paidStatus === "paid" && dueAmount > 0) return false;
//       if (filters.paidStatus === "unpaid" && paidAmount > 0) return false;
//       if (
//         filters.paidStatus === "partial" &&
//         (paidAmount === 0 || dueAmount === 0)
//       )
//         return false;

//       // Filter by note
//       if (filters.searchNote) {
//         const note = bill.note?.toLowerCase() || "";
//         const noteTa = bill.note_ta?.toLowerCase() || "";
//         const searchTerm = filters.searchNote.toLowerCase();
//         if (!note.includes(searchTerm) && !noteTa.includes(searchTerm)) {
//           return false;
//         }
//       }

//       return true;
//     });

//     setFilteredBills(filtered);
//   }, [bills, filters]);

//   const toggleSidebar = () => {
//     if (isMobileView) setIsMobileSidebarVisible((prev) => !prev);
//     else setIsCollapsed((prev) => !prev);
//   };

//   const closeMobileSidebar = () => setIsMobileSidebarVisible(false);

//   const handleFilterChange = (e) => {
//     const { name, value } = e.target;
//     setFilters((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   const clearFilters = () => {
//     setFilters({
//       vendor: "",
//       fromDate: "",
//       toDate: "",
//       minAmount: "",
//       maxAmount: "",
//       paidStatus: "",
//       searchNote: "",
//     });
//   };

//   // Handle view bill
//   const handleView = (vendorId) => {
//     const branchId = localStorage.getItem("branch_id") || "";
//     navigate(`/vendorbilldetail/${branchId}/${vendorId}`);
//   };

//   // Handle edit bill
//   const handleEdit = (billId) => {
//     const branchId = localStorage.getItem("branch_id") || "";
//     navigate(`/vendorbilledit/${branchId}/${billId}`);
//   };

//   // Handle delete bill
//   const handleDelete = async (billId) => {
//     const branchId = localStorage.getItem("branch_id") || "";
//     try {
//       const result = await Swal.fire({
//         title: translations[language].deleteConfirm,
//         text: translations[language].deleteConfirmText,
//         icon: "warning",
//         showCancelButton: true,
//         confirmButtonColor: "#3085d6",
//         cancelButtonColor: "#d33",
//         confirmButtonText: translations[language].delete,
//       });

//       if (result.isConfirmed) {
//         const token = localStorage.getItem("access");
//         const response = await fetch(
//           `https://bill.shiaamalastore.com/api/api/vendor/bill/delete/${branchId}/${billId}/`,
//           {
//             method: "DELETE",
//             headers: {
//               Authorization: `Bearer ${token}`,
//             },
//           }
//         );

//         if (response.ok) {
//           setBills(bills.filter((bill) => bill.id !== billId));
//           Swal.fire(
//             translations[language].deleteSuccess,
//             translations[language].deleteSuccessText,
//             "success"
//           );
//         } else {
//           const errorData = await response.json();
//           throw new Error(errorData.detail || "Failed to delete bill");
//         }
//       }
//     } catch (error) {
//       Swal.fire(translations[language].error, error.message, "error");
//     }
//   };

//   // Get translated vendor name
//   const getTranslatedVendorName = (vendorId) => {
//     const vendor = vendors.find((v) => v.id === vendorId);
//     if (!vendor) return "N/A";
//     return language === "ta" && vendor.name_ta ? vendor.name_ta : vendor.name;
//   };

//   // Get translated note
//   const getTranslatedNote = (bill) => {
//     return language === "ta" && bill.note_ta ? bill.note_ta : bill.note;
//   };

//   // Get payment status
//   const getPaymentStatus = (bill) => {
//     const paidAmount = parseFloat(bill.paid_amount);
//     const totalAmount = parseFloat(bill.total_amount);

//     if (paidAmount === 0) {
//       return { status: "unpaid", color: "#e74c3c" };
//     } else if (paidAmount < totalAmount) {
//       return { status: "partial", color: "#f39c12" };
//     } else {
//       return { status: "paid", color: "#2ecc71" };
//     }
//   };

//   // Calculate totals for filtered bills
//   const calculateTotals = () => {
//     let totalAmount = 0;
//     let totalPaid = 0;
//     let totalDue = 0;

//     filteredBills.forEach((bill) => {
//       totalAmount += parseFloat(bill.total_amount) || 0;
//       totalPaid += parseFloat(bill.paid_amount) || 0;
//       totalDue += parseFloat(bill.due_amount) || 0;
//     });

//     return {
//       totalAmount: totalAmount.toFixed(2),
//       totalPaid: totalPaid.toFixed(2),
//       totalDue: totalDue.toFixed(2),
//     };
//   };

//   // Add these functions to your component

//   // Format currency for exports
//   const formatCurrencyExport = (value) => {
//     return parseFloat(value || 0).toFixed(2);
//   };

//   // Export to Excel
//   const exportToExcel = () => {
//     // Prepare data for export
//     const exportData = filteredBills.map((bill, index) => {
//       const paymentStatus = getPaymentStatus(bill);
//       return {
//         "S.No": index + 1,
//         [translations[language].id]: bill.id,
//         [translations[language].vendor]: getTranslatedVendorName(bill.vendor),
//         [translations[language].billDate]: new Date(
//           bill.bill_date
//         ).toLocaleDateString(),
//         [translations[language].totalAmount]: formatCurrencyExport(
//           bill.total_amount
//         ),
//         [translations[language].paidAmount]: formatCurrencyExport(
//           bill.paid_amount
//         ),
//         [translations[language].dueAmount]: formatCurrencyExport(
//           bill.due_amount
//         ),
//         [translations[language].note]: getTranslatedNote(bill),
//         "Items Count": bill.items.length,
//         "Payment Status": paymentStatus.status,
//       };
//     });

//     if (exportData.length === 0) {
//       Swal.fire({
//         title: translations[language].error,
//         text: "No data to export",
//         icon: "warning",
//       });
//       return;
//     }

//     // Create worksheet
//     const ws = XLSX.utils.json_to_sheet(exportData);

//     // Create workbook
//     const wb = XLSX.utils.book_new();
//     XLSX.utils.book_append_sheet(wb, ws, "VendorBills");

//     // Generate file name with current date
//     const fileName = `Vendor_Bills_${new Date()
//       .toISOString()
//       .slice(0, 10)}.xlsx`;

//     // Export to Excel
//     XLSX.writeFile(wb, fileName);
//   };

//   const exportToPDF = () => {
//     if (filteredBills.length === 0) {
//       Swal.fire({
//         title: translations[language].error,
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

//     // Add vendor filter if applied
//     if (filters.vendor) {
//       const vendor = vendors.find((v) => v.id.toString() === filters.vendor);
//       const vendorName = vendor
//         ? language === "ta" && vendor.name_ta
//           ? vendor.name_ta
//           : vendor.name
//         : filters.vendor;
//       doc.text(
//         `${translations[language].vendor}: ${vendorName}`,
//         14,
//         yPosition
//       );
//       yPosition += 5;
//     }

//     // Add date range if applied
//     if (filters.fromDate || filters.toDate) {
//       const dateRange = `${filters.fromDate || ""} - ${filters.toDate || ""}`;
//       doc.text(
//         `${translations[language].fromDate}/${translations[language].toDate}: ${dateRange}`,
//         14,
//         yPosition
//       );
//       yPosition += 5;
//     }

//     // Add payment status if applied
//     if (filters.paidStatus) {
//       const statusText =
//         {
//           paid: translations[language].paid,
//           partial: translations[language].partial,
//           unpaid: translations[language].unpaid,
//         }[filters.paidStatus] || filters.paidStatus;
//       doc.text(
//         `${translations[language].paidStatus}: ${statusText}`,
//         14,
//         yPosition
//       );
//       yPosition += 5;
//     }

//     // Add current date
//     doc.text(`Generated on: ${new Date().toLocaleString()}`, 14, yPosition);
//     yPosition += 10;

//     // Prepare data for table
//     const tableData = filteredBills.map((bill, index) => {
//       const paymentStatus = getPaymentStatus(bill);
//       return [
//         index + 1, // S.No
//         bill.id,
//         getTranslatedVendorName(bill.vendor),
//         new Date(bill.bill_date).toLocaleDateString(),
//         formatCurrencyExport(bill.total_amount),
//         formatCurrencyExport(bill.paid_amount),
//         {
//           content: formatCurrencyExport(bill.due_amount),
//           styles: { textColor: paymentStatus.color },
//         },
//         getTranslatedNote(bill).substring(0, 30) +
//           (getTranslatedNote(bill).length > 30 ? "..." : ""),
//         bill.items.length,
//         paymentStatus.status,
//       ];
//     });

//     // Add totals row
//     const totals = calculateTotals();
//     tableData.push([
//       "",
//       "",
//       translations[language].totals,
//       "",
//       formatCurrencyExport(totals.totalAmount),
//       formatCurrencyExport(totals.totalPaid),
//       formatCurrencyExport(totals.totalDue),
//       "",
//       "",
//     ]);

//     // Use autoTable
//     autoTable(doc, {
//       startY: yPosition,
//       head: [
//         [
//           "S.No",
//           translations[language].id,
//           translations[language].vendor,
//           translations[language].billDate,
//           translations[language].totalAmount,
//           translations[language].paidAmount,
//           translations[language].dueAmount,
//           translations[language].note,
//           translations[language].items,
//           translations[language].paidStatus,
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
//         0: { cellWidth: 10 }, // S.No
//         1: { cellWidth: 15 }, // ID
//         2: { cellWidth: 30 }, // Vendor
//         3: { cellWidth: 20 }, // Date
//         4: { cellWidth: 20 }, // Total
//         5: { cellWidth: 20 }, // Paid
//         6: { cellWidth: 20 }, // Due
//         7: { cellWidth: 30 }, // Note
//         8: { cellWidth: 15 }, // Items
//         9: { cellWidth: 20 }, // Status
//       },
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
//     doc.save(`Vendor_Bills_${new Date().toISOString().slice(0, 10)}.pdf`);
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
//         <div className="vendor-bill-list-container">
//           <div className="vendor-bill-header">
//             <h1>{translations[language].title}</h1>
//             <button
//               className="add-bill-btn"
//               onClick={() => navigate("/vendorbillcreate")}
//             >
//               {translations[language].addButton}
//             </button>
//           </div>

//           {/* Filter Section */}
//           <div className="filter-section">
//             <h3>{translations[language].filters}</h3>
//             <div className="filter-grid">
//               {/* Vendor Filter */}
//               <div className="filter-group">
//                 <label>{translations[language].vendor}</label>
//                 <select
//                   name="vendor"
//                   value={filters.vendor}
//                   onChange={handleFilterChange}
//                 >
//                   <option value="">{translations[language].allVendors}</option>
//                   {vendors.map((vendor) => (
//                     <option key={vendor.id} value={vendor.id}>
//                       {language === "ta" && vendor.name_ta
//                         ? vendor.name_ta
//                         : vendor.name}
//                     </option>
//                   ))}
//                 </select>
//               </div>

//               {/* Date Range */}
//               <div className="filter-group">
//                 <label>{translations[language].fromDate}</label>
//                 <input
//                   type="date"
//                   name="fromDate"
//                   value={filters.fromDate}
//                   onChange={handleFilterChange}
//                 />
//               </div>

//               <div className="filter-group">
//                 <label>{translations[language].toDate}</label>
//                 <input
//                   type="date"
//                   name="toDate"
//                   value={filters.toDate}
//                   onChange={handleFilterChange}
//                 />
//               </div>

//               {/* Amount Range */}
//               <div className="filter-group">
//                 <label>{translations[language].minAmount}</label>
//                 <input
//                   type="number"
//                   name="minAmount"
//                   min="0"
//                   step="0.01"
//                   value={filters.minAmount}
//                   onChange={handleFilterChange}
//                   placeholder={translations[language].minAmount}
//                 />
//               </div>

//               <div className="filter-group">
//                 <label>{translations[language].maxAmount}</label>
//                 <input
//                   type="number"
//                   name="maxAmount"
//                   min="0"
//                   step="0.01"
//                   value={filters.maxAmount}
//                   onChange={handleFilterChange}
//                   placeholder={translations[language].maxAmount}
//                 />
//               </div>

//               {/* Payment Status */}
//               <div className="filter-group">
//                 <label>{translations[language].paidStatus}</label>
//                 <select
//                   name="paidStatus"
//                   value={filters.paidStatus}
//                   onChange={handleFilterChange}
//                 >
//                   <option value="">{translations[language].allStatuses}</option>
//                   <option value="paid">{translations[language].paid}</option>
//                   <option value="partial">
//                     {translations[language].partial}
//                   </option>
//                   <option value="unpaid">
//                     {translations[language].unpaid}
//                   </option>
//                 </select>
//               </div>

//               {/* Note Search */}
//               <div className="filter-group">
//                 <label>{translations[language].searchNote}</label>
//                 <input
//                   type="text"
//                   name="searchNote"
//                   value={filters.searchNote}
//                   onChange={handleFilterChange}
//                   placeholder={translations[language].searchNote}
//                 />
//               </div>

//               {/* <button className="clear-filters-btn" onClick={clearFilters}>
//                 {translations[language].clearFilters}
//               </button> */}

//               <div className="  export-button">
//                 <button
//                   className="vendorbill-export-btn-excel"
//                   onClick={exportToExcel}
//                 >
//                   Export to Excel
//                 </button>
//               </div>
//               <div className="  export-button">
//                 <button
//                   className="vendorbill-export-btn-pdf"
//                   onClick={exportToPDF}
//                 >
//                   Export to PDF
//                 </button>
//               </div>
//               <div className="export-button">
//                 <button className="clear-filters-btn" onClick={clearFilters}>
//                   {translations[language].clearFilters}
//                 </button>
//               </div>
//             </div>
//           </div>

//           {loading ? (
//             <div className="loading-spinner">
//               {translations[language].loading}
//             </div>
//           ) : (
//             <div className="vendor-bill-table-container">
//               <table className="vendor-bill-table">
//                 <thead>
//                   <tr>
//                     <th>S.No</th>
//                     <th>{translations[language].id}</th>
//                     <th>{translations[language].vendor}</th>
//                     <th>{translations[language].billDate}</th>
//                     <th>{translations[language].totalAmount}</th>
//                     <th>{translations[language].paidAmount}</th>
//                     <th>{translations[language].dueAmount}</th>
//                     <th>{translations[language].note}</th>
//                     <th>{translations[language].items}</th>
//                     <th>{translations[language].actions}</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {filteredBills.length > 0 ? (
//                     filteredBills.map((bill, index) => {
//                       const paymentStatus = getPaymentStatus(bill);
//                       return (
//                         <tr key={bill.id}>
//                           <td>{index + 1}</td>
//                           <td>{bill.id}</td>
//                           <td>{getTranslatedVendorName(bill.vendor)}</td>
//                           <td>
//                             {new Date(bill.bill_date).toLocaleDateString()}
//                           </td>
//                           <td className="amount">{bill.total_amount}</td>
//                           <td className="amount">{bill.paid_amount}</td>
//                           <td
//                             className="amount"
//                             style={{ color: paymentStatus.color }}
//                           >
//                             {bill.due_amount}
//                           </td>
//                           <td className="note-cell">
//                             <div className="note-content">
//                               {getTranslatedNote(bill)}
//                             </div>
//                           </td>
//                           <td>{bill.items.length}</td>
//                           <td className="actions">
//                             <button
//                               className="view-btn"
//                               onClick={() => handleView(bill.vendor)}
//                             >
//                               {translations[language].view}
//                             </button>
//                             <button
//                               className="edit-btn"
//                               onClick={() => handleEdit(bill.id)}
//                             >
//                               {translations[language].edit}
//                             </button>
//                             <button
//                               className="delete-btn"
//                               onClick={() => handleDelete(bill.id)}
//                             >
//                               {translations[language].delete}
//                             </button>
//                           </td>
//                         </tr>
//                       );
//                     })
//                   ) : (
//                     <tr>
//                       <td colSpan="10" className="no-data">
//                         {translations[language].noData}
//                       </td>
//                     </tr>
//                   )}
//                 </tbody>
//                 <tfoot>
//                   <tr className="totals-row">
//                     <td colSpan="2">
//                       <strong>
//                         {translations[language].totals} ({filteredBills.length}{" "}
//                         {translations[language].totalBills})
//                       </strong>
//                     </td>
//                     <td></td>
//                     <td className="amount">
//                       <strong>{calculateTotals().totalAmount}</strong>
//                     </td>
//                     <td className="amount">
//                       <strong>{calculateTotals().totalPaid}</strong>
//                     </td>
//                     <td className="amount">
//                       <strong>{calculateTotals().totalDue}</strong>
//                     </td>
//                     <td colSpan="3"></td>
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

// export default Vendorbilllist;

import React, { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import Header from "../../mainpages/Header";
import Sidenav from "../../mainpages/Sidenav";
import { LanguageContext } from "../../../LanguageContext";
import "./Vendorbill.css";
import * as XLSX from "xlsx";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";

const Vendorbilllist = () => {
  // Layout state
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileView, setIsMobileView] = useState(false);
  const [isMobileSidebarVisible, setIsMobileSidebarVisible] = useState(false);

  // Data state
  const [bills, setBills] = useState([]);
  const [filteredBills, setFilteredBills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [vendors, setVendors] = useState([]);
  const navigate = useNavigate();
  const { language } = useContext(LanguageContext);

  // Filter states
  const [filters, setFilters] = useState({
    vendor: "",
    fromDate: "",
    toDate: "",
    minAmount: "",
    maxAmount: "",
    paidStatus: "",
    searchNote: "",
  });

  // Translations
  const translations = {
    en: {
      title: "Vendor Bills",
      addButton: "Add New Bill",
      id: "ID",
      vendor: "Vendor",
      billDate: "Bill Date",
      totalAmount: "Total Amount",
      paidAmount: "Paid Amount",
      dueAmount: "Due Amount",
      note: "Note",
      items: "Items",
      actions: "Actions",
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
      filters: "Filters",
      allVendors: "All Vendors",
      fromDate: "From Date",
      toDate: "To Date",
      minAmount: "Min Amount",
      maxAmount: "Max Amount",
      paidStatus: "Payment Status",
      allStatuses: "All Statuses",
      paid: "Paid",
      partial: "Partial",
      unpaid: "Unpaid",
      searchNote: "Search Note",
      clearFilters: "Clear Filters",
      totals: "Totals",
      totalBills: "Total Bills",
    },
    ta: {
      title: "விற்பனையாளர் பில்கள்",
      addButton: "புதிய பில் சேர்க்க",
      id: "ஐடி",
      vendor: "விற்பனையாளர்",
      billDate: "பில் தேதி",
      totalAmount: "மொத்த தொகை",
      paidAmount: "செலுத்திய தொகை",
      dueAmount: "நிலுவை தொகை",
      note: "குறிப்பு",
      items: "பொருட்கள்",
      actions: "செயல்கள்",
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
      filters: "வடிகட்டிகள்",
      allVendors: "அனைத்து விற்பனையாளர்கள்",
      fromDate: "தொடக்கம் தேதி",
      toDate: "இறுதி தேதி",
      minAmount: "குறைந்தபட்ச தொகை",
      maxAmount: "அதிகபட்ச தொகை",
      paidStatus: "கட்டண நிலை",
      allStatuses: "அனைத்து நிலைகள்",
      paid: "செலுத்தப்பட்டது",
      partial: "பகுதியளவு",
      unpaid: "செலுத்தப்படாதது",
      searchNote: "குறிப்பு தேடுக",
      clearFilters: "வடிகட்டிகளை அழி",
      totals: "மொத்தம்",
      totalBills: "மொத்த பில்கள்",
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

  // Fetch bills and vendors data
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const token = localStorage.getItem("access");
        const branchId = localStorage.getItem("branch_id") || "";

        // Fetch bills
        const billsResponse = await fetch(
          `https://bill.shiaamalastore.com/api/api/vendor/bill/list/${branchId}/`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        const billsData = await billsResponse.json();
        setBills(billsData);
        setFilteredBills(billsData);

        // Fetch vendors
        const vendorsResponse = await fetch(
          `https://bill.shiaamalastore.com/api/api/vendor/list/${branchId}/`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        const vendorsData = await vendorsResponse.json();
        setVendors(vendorsData);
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
      // Filter by vendor
      if (filters.vendor && bill.vendor.toString() !== filters.vendor) {
        return false;
      }

      // Filter by date range
      if (filters.fromDate || filters.toDate) {
        const billDate = new Date(bill.bill_date);
        const fromDate = filters.fromDate ? new Date(filters.fromDate) : null;
        const toDate = filters.toDate ? new Date(filters.toDate) : null;

        if (fromDate && billDate < fromDate) return false;
        if (toDate && billDate > toDate) return false;
      }

      // Filter by amount range
      const totalAmount = parseFloat(bill.bill_amount);
      if (filters.minAmount && totalAmount < parseFloat(filters.minAmount)) {
        return false;
      }
      if (filters.maxAmount && totalAmount > parseFloat(filters.maxAmount)) {
        return false;
      }

      // Filter by payment status
      const paidAmount = parseFloat(bill.total_paid_amount);
      const dueAmount = parseFloat(bill.total_due_amount);
      if (filters.paidStatus === "paid" && dueAmount > 0) return false;
      if (filters.paidStatus === "unpaid" && paidAmount > 0) return false;
      if (
        filters.paidStatus === "partial" &&
        (paidAmount === 0 || dueAmount === 0)
      )
        return false;

      // Filter by note
      if (filters.searchNote) {
        const note = bill.note?.toLowerCase() || "";
        const noteTa = bill.note_ta?.toLowerCase() || "";
        const searchTerm = filters.searchNote.toLowerCase();
        if (!note.includes(searchTerm) && !noteTa.includes(searchTerm)) {
          return false;
        }
      }

      return true;
    });

    setFilteredBills(filtered);
  }, [bills, filters]);

  const toggleSidebar = () => {
    if (isMobileView) setIsMobileSidebarVisible((prev) => !prev);
    else setIsCollapsed((prev) => !prev);
  };

  const closeMobileSidebar = () => setIsMobileSidebarVisible(false);

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const clearFilters = () => {
    setFilters({
      vendor: "",
      fromDate: "",
      toDate: "",
      minAmount: "",
      maxAmount: "",
      paidStatus: "",
      searchNote: "",
    });
  };

  // Handle view bill
  // const handleView = (billId) => {
  //   const branchId = localStorage.getItem("branch_id") || "";
  //   navigate(`/vendorbilldetail/${branchId}/${vendorId}`);
  // };

  const handleView = (vendorId) => {
    const branchId = localStorage.getItem("branch_id") || "";
    navigate(`/vendorbilldetail/${branchId}/${vendorId}`);
  };

  // Handle edit bill
  const handleEdit = (billId) => {
    const branchId = localStorage.getItem("branch_id") || "";
    navigate(`/vendorbilledit/${branchId}/${billId}`);
  };

  // Handle delete bill
  const handleDelete = async (billId) => {
    const branchId = localStorage.getItem("branch_id") || "";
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
        const response = await fetch(
          `https://bill.shiaamalastore.com/api/api/vendor/bill/delete/${branchId}/${billId}/`,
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
          const errorData = await response.json();
          throw new Error(errorData.detail || "Failed to delete bill");
        }
      }
    } catch (error) {
      Swal.fire(translations[language].error, error.message, "error");
    }
  };

  // Get translated vendor name
  const getTranslatedVendorName = (vendorId) => {
    const vendor = vendors.find((v) => v.id === vendorId);
    if (!vendor) return "N/A";
    return language === "ta" && vendor.name_ta ? vendor.name_ta : vendor.name;
  };

  // Get translated note
  const getTranslatedNote = (bill) => {
    return language === "ta" && bill.note_ta ? bill.note_ta : bill.note || "";
  };

  // Get payment status
  const getPaymentStatus = (bill) => {
    const paidAmount = parseFloat(bill.total_paid_amount);
    const totalAmount = parseFloat(bill.bill_amount);

    if (paidAmount === 0) {
      return { status: "unpaid", color: "#e74c3c" };
    } else if (paidAmount < totalAmount) {
      return { status: "partial", color: "#f39c12" };
    } else {
      return { status: "paid", color: "#2ecc71" };
    }
  };

  // Calculate totals for filtered bills
  const calculateTotals = () => {
    let totalAmount = 0;
    let totalPaid = 0;
    let totalDue = 0;

    filteredBills.forEach((bill) => {
      totalAmount += parseFloat(bill.bill_amount) || 0;
      totalPaid += parseFloat(bill.total_paid_amount) || 0;
      totalDue += parseFloat(bill.total_due_amount) || 0;
    });

    return {
      totalAmount: totalAmount.toFixed(2),
      totalPaid: totalPaid.toFixed(2),
      totalDue: totalDue.toFixed(2),
    };
  };

  // Format currency for exports
  const formatCurrencyExport = (value) => {
    return parseFloat(value || 0).toFixed(2);
  };

  // Export to Excel
  const exportToExcel = () => {
    // Prepare data for export
    const exportData = filteredBills.map((bill, index) => {
      const paymentStatus = getPaymentStatus(bill);
      return {
        "S.No": index + 1,
        [translations[language].id]: bill.bill_id,
        [translations[language].vendor]: getTranslatedVendorName(bill.vendor),
        [translations[language].billDate]: new Date(
          bill.bill_date
        ).toLocaleDateString(),
        [translations[language].totalAmount]: formatCurrencyExport(
          bill.bill_amount
        ),
        [translations[language].paidAmount]: formatCurrencyExport(
          bill.total_paid_amount
        ),
        [translations[language].dueAmount]: formatCurrencyExport(
          bill.total_due_amount
        ),
        [translations[language].note]: getTranslatedNote(bill),
        "Items Count": bill.items.length,
        "Payment Status": paymentStatus.status,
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
    XLSX.utils.book_append_sheet(wb, ws, "VendorBills");

    // Generate file name with current date
    const fileName = `Vendor_Bills_${new Date()
      .toISOString()
      .slice(0, 10)}.xlsx`;

    // Export to Excel
    XLSX.writeFile(wb, fileName);
  };

  const exportToPDF = () => {
    if (filteredBills.length === 0) {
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

    // Add vendor filter if applied
    if (filters.vendor) {
      const vendor = vendors.find((v) => v.id.toString() === filters.vendor);
      const vendorName = vendor
        ? language === "ta" && vendor.name_ta
          ? vendor.name_ta
          : vendor.name
        : filters.vendor;
      doc.text(
        `${translations[language].vendor}: ${vendorName}`,
        14,
        yPosition
      );
      yPosition += 5;
    }

    // Add date range if applied
    if (filters.fromDate || filters.toDate) {
      const dateRange = `${filters.fromDate || ""} - ${filters.toDate || ""}`;
      doc.text(
        `${translations[language].fromDate}/${translations[language].toDate}: ${dateRange}`,
        14,
        yPosition
      );
      yPosition += 5;
    }

    // Add payment status if applied
    if (filters.paidStatus) {
      const statusText =
        {
          paid: translations[language].paid,
          partial: translations[language].partial,
          unpaid: translations[language].unpaid,
        }[filters.paidStatus] || filters.paidStatus;
      doc.text(
        `${translations[language].paidStatus}: ${statusText}`,
        14,
        yPosition
      );
      yPosition += 5;
    }

    // Add current date
    doc.text(`Generated on: ${new Date().toLocaleString()}`, 14, yPosition);
    yPosition += 10;

    // Prepare data for table
    const tableData = filteredBills.map((bill, index) => {
      const paymentStatus = getPaymentStatus(bill);
      return [
        index + 1, // S.No
        bill.bill_id,
        getTranslatedVendorName(bill.vendor),
        new Date(bill.bill_date).toLocaleDateString(),
        formatCurrencyExport(bill.bill_amount),
        formatCurrencyExport(bill.total_paid_amount),
        {
          content: formatCurrencyExport(bill.total_due_amount),
          styles: { textColor: paymentStatus.color },
        },
        getTranslatedNote(bill).substring(0, 30) +
          (getTranslatedNote(bill).length > 30 ? "..." : ""),
        bill.items.length,
        paymentStatus.status,
      ];
    });

    // Add totals row
    const totals = calculateTotals();
    tableData.push([
      "",
      "",
      translations[language].totals,
      "",
      formatCurrencyExport(totals.totalAmount),
      formatCurrencyExport(totals.totalPaid),
      formatCurrencyExport(totals.totalDue),
      "",
      "",
    ]);

    // Use autoTable
    autoTable(doc, {
      startY: yPosition,
      head: [
        [
          "S.No",
          translations[language].id,
          translations[language].vendor,
          translations[language].billDate,
          translations[language].totalAmount,
          translations[language].paidAmount,
          translations[language].dueAmount,
          translations[language].note,
          translations[language].items,
          translations[language].paidStatus,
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
        0: { cellWidth: 10 }, // S.No
        1: { cellWidth: 15 }, // ID
        2: { cellWidth: 30 }, // Vendor
        3: { cellWidth: 20 }, // Date
        4: { cellWidth: 20 }, // Total
        5: { cellWidth: 20 }, // Paid
        6: { cellWidth: 20 }, // Due
        7: { cellWidth: 30 }, // Note
        8: { cellWidth: 15 }, // Items
        9: { cellWidth: 20 }, // Status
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
    doc.save(`Vendor_Bills_${new Date().toISOString().slice(0, 10)}.pdf`);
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
        <div className="vendor-bill-list-container">
          <div className="vendor-bill-header">
            <h1>{translations[language].title}</h1>
            <button
              className="add-bill-btn"
              onClick={() => navigate("/vendorbillcreate")}
            >
              {translations[language].addButton}
            </button>
          </div>

          {/* Filter Section */}
          <div className="filter-section">
            <h3>{translations[language].filters}</h3>
            <div className="filter-grid">
              {/* Vendor Filter */}
              <div className="filter-group">
                <label>{translations[language].vendor}</label>
                <select
                  name="vendor"
                  value={filters.vendor}
                  onChange={handleFilterChange}
                >
                  <option value="">{translations[language].allVendors}</option>
                  {vendors.map((vendor) => (
                    <option key={vendor.id} value={vendor.id}>
                      {language === "ta" && vendor.name_ta
                        ? vendor.name_ta
                        : vendor.name}
                    </option>
                  ))}
                </select>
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

              {/* Amount Range */}
              <div className="filter-group">
                <label>{translations[language].minAmount}</label>
                <input
                  type="number"
                  name="minAmount"
                  min="0"
                  step="0.01"
                  value={filters.minAmount}
                  onChange={handleFilterChange}
                  placeholder={translations[language].minAmount}
                />
              </div>

              <div className="filter-group">
                <label>{translations[language].maxAmount}</label>
                <input
                  type="number"
                  name="maxAmount"
                  min="0"
                  step="0.01"
                  value={filters.maxAmount}
                  onChange={handleFilterChange}
                  placeholder={translations[language].maxAmount}
                />
              </div>

              {/* Payment Status */}
              <div className="filter-group">
                <label>{translations[language].paidStatus}</label>
                <select
                  name="paidStatus"
                  value={filters.paidStatus}
                  onChange={handleFilterChange}
                >
                  <option value="">{translations[language].allStatuses}</option>
                  <option value="paid">{translations[language].paid}</option>
                  <option value="partial">
                    {translations[language].partial}
                  </option>
                  <option value="unpaid">
                    {translations[language].unpaid}
                  </option>
                </select>
              </div>

              {/* Note Search */}
              <div className="filter-group">
                <label>{translations[language].searchNote}</label>
                <input
                  type="text"
                  name="searchNote"
                  value={filters.searchNote}
                  onChange={handleFilterChange}
                  placeholder={translations[language].searchNote}
                />
              </div>

              <div className="export-button">
                <button
                  className="vendorbill-export-btn-excel"
                  onClick={exportToExcel}
                >
                  Export to Excel
                </button>
              </div>
              <div className="export-button">
                <button
                  className="vendorbill-export-btn-pdf"
                  onClick={exportToPDF}
                >
                  Export to PDF
                </button>
              </div>
              <div className="export-button">
                <button className="clear-filters-btn" onClick={clearFilters}>
                  {translations[language].clearFilters}
                </button>
              </div>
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
            <div className="vendor-bill-table-container">
              <table className="vendor-bill-table">
                <thead>
                  <tr>
                    <th>S.No</th>
                    <th>{translations[language].id}</th>
                    <th>{translations[language].vendor}</th>
                    {/* <th>{translations[language].billDate}</th> */}
                    <th>{translations[language].totalAmount}</th>
                    <th>{translations[language].paidAmount}</th>
                    <th>{translations[language].dueAmount}</th>
                    <th>{translations[language].note}</th>
                    <th>{translations[language].items}</th>
                    <th>{translations[language].actions}</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredBills.length > 0 ? (
                    filteredBills.map((bill, index) => {
                      const paymentStatus = getPaymentStatus(bill);
                      return (
                        <tr key={bill.bill_id}>
                          <td>{index + 1}</td>
                          <td>{bill.bill_id}</td>
                          <td>{getTranslatedVendorName(bill.vendor)}</td>
                          {/* <td>
                            {new Date(bill.bill_date).toLocaleDateString()}
                          </td> */}
                          <td className="amount">{bill.bill_amount}</td>
                          <td className="amount">{bill.total_paid_amount}</td>
                          <td
                            className="amount"
                            style={{ color: paymentStatus.color }}
                          >
                            {bill.total_due_amount}
                          </td>
                          <td className="note-cell">
                            <div className="note-content">
                              {getTranslatedNote(bill)}
                            </div>
                          </td>
                          <td>{bill.items.length}</td>
                          <td className="actions">
                            <button
                              className="view-btn"
                              onClick={() => handleView(bill.vendor)}
                            >
                              {translations[language].view}
                            </button>
                            {/* <button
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
                            </button> */}
                          </td>
                        </tr>
                      );
                    })
                  ) : (
                    <tr>
                      <td colSpan="10" className="no-data">
                        {translations[language].noData}
                      </td>
                    </tr>
                  )}
                </tbody>
                <tfoot>
                  <tr className="totals-row">
                    <td colSpan="2">
                      <strong>
                        {translations[language].totals} ({filteredBills.length}{" "}
                        {translations[language].totalBills})
                      </strong>
                    </td>
                    <td></td>
                    <td className="amount">
                      <strong>{calculateTotals().totalAmount}</strong>
                    </td>
                    <td className="amount">
                      <strong>{calculateTotals().totalPaid}</strong>
                    </td>
                    <td className="amount">
                      <strong>{calculateTotals().totalDue}</strong>
                    </td>
                    <td colSpan="3"></td>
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

export default Vendorbilllist;
