// import React, { useEffect, useState, useContext } from "react";
// import { useNavigate } from "react-router-dom";
// import Swal from "sweetalert2";
// import Header from "../../mainpages/Header";
// import Sidenav from "../../mainpages/Sidenav";
// import { LanguageContext } from "../../../LanguageContext";
// import * as XLSX from "xlsx";
// import jsPDF from "jspdf";
// import "jspdf-autotable";
// import "./Customesalesreport.css";

// const Customesalesreport = () => {
//   // Layout state
//   const [isCollapsed, setIsCollapsed] = useState(false);
//   const [isMobileView, setIsMobileView] = useState(false);
//   const [isMobileSidebarVisible, setIsMobileSidebarVisible] = useState(false);

//   // Data state
//   const [bills, setBills] = useState([]);
//   const [filteredBills, setFilteredBills] = useState([]);
//   const [customers, setCustomers] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const navigate = useNavigate();
//   const { language } = useContext(LanguageContext);

//   // Filter states
//   const [filters, setFilters] = useState({
//     customerType: "",
//     paymentStatus: "",
//     searchName: "",
//     searchMobile: "",
//     fromDate: "",
//     toDate: "",
//   });

//   const [sortConfig, setSortConfig] = useState({
//     key: "date",
//     direction: "desc",
//   });

//   // Pagination state
//   const [pagination, setPagination] = useState({
//     currentPage: 1,
//     itemsPerPage: 50,
//     pageSizeOptions: [10, 20, 50, 100],
//   });

//   const translations = {
//     en: {
//       title: "Bill List",
//       addButton: "Add New Bill",
//       id: "Bill ID",
//       customer: "Customer",
//       billType: "Bill Type",
//       date: "Date",
//       subtotal: "Subtotal",
//       discount: "Discount",
//       tax: "Tax",
//       total: "Total",
//       paymentMethod: "Payment Method",
//       status: "Status",
//       actions: "Actions",
//       paid: "Paid",
//       pending: "Pending",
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
//       cash: "Cash",
//       upi: "UPI",
//       card: "Card",
//       credit: "Credit",
//       retail: "Retail",
//       wholesale: "Wholesale",
//       filters: "Filters",
//       allTypes: "All Types",
//       allStatus: "All Status",
//       searchByName: "Search by Name",
//       searchByMobile: "Search by Mobile",
//       fromDate: "From Date",
//       toDate: "To Date",
//       clearFilters: "Clear Filters",
//       paymentAmount: "Paid Amount",
//       balance: "Balance",
//       sort: "Sort",
//       newestFirst: "Newest First",
//       oldestFirst: "Oldest First",
//       idAsc: "ID (Ascending)",
//       idDesc: "ID (Descending)",
//       amountHighToLow: "Amount (High to Low)",
//       amountLowToHigh: "Amount (Low to High)",
//       itemsPerPage: "Items per page",
//       showing: "Showing",
//       to: "to",
//       of: "of",
//       records: "records",
//       first: "First",
//       previous: "Previous",
//       next: "Next",
//       last: "Last",
//       notes: "Notes",
//       createdBy: "Created By",
//       discountType: "Discount Type",
//       products: "Products",
//       dummyItems: "Dummy Items",
//       productName: "Product Name",
//       category: "Category",
//       hsnCode: "HSN Code",
//       unit: "Unit",
//       productType: "Product Type",
//       quantity: "Quantity",
//       price: "Price",
//       amount: "Amount",
//       flat: "Flat",
//       percentage: "Percentage",
//       none: "None",
//       exportExcel: "Export to Excel",
//       exportPDF: "Export to PDF",
//     },
//     ta: {
//       title: "பில் பட்டியல்",
//       addButton: "புதிய பில் சேர்க்கவும்",
//       id: "பில் ஐடி",
//       customer: "வாடிக்கையாளர்",
//       billType: "பில் வகை",
//       date: "தேதி",
//       subtotal: "உபரி",
//       discount: "தள்ளுபடி",
//       tax: "வரி",
//       total: "மொத்தம்",
//       paymentMethod: "கட்டண முறை",
//       status: "நிலை",
//       actions: "செயல்கள்",
//       paid: "செலுத்தப்பட்டது",
//       pending: "நிலுவையில் உள்ளது",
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
//       cash: "பணம்",
//       upi: "யூபிஐ",
//       card: "அட்டை",
//       credit: "கடன்",
//       retail: "சில்லறை",
//       wholesale: "மொத்த விற்பனை",
//       filters: "வடிகட்டிகள்",
//       allTypes: "அனைத்து வகைகள்",
//       allStatus: "அனைத்து நிலைகள்",
//       searchByName: "பெயரால் தேடுக",
//       searchByMobile: "மொபைல் மூலம் தேடுக",
//       fromDate: "தொடக்கம் தேதி",
//       toDate: "இறுதி தேதி",
//       clearFilters: "வடிகட்டிகளை அழி",
//       paymentAmount: "செலுத்தப்பட்ட தொகை",
//       balance: "இருப்பு",
//       sort: "வரிசைப்படுத்து",
//       newestFirst: "புதியது முதல்",
//       oldestFirst: "பழையது முதல்",
//       idAsc: "ஐடி (ஏறுவரிசை)",
//       idDesc: "ஐடி (இறங்குவரிசை)",
//       amountHighToLow: "தொகை (அதிகம் முதல் குறைவு வரை)",
//       amountLowToHigh: "தொகை (குறைவு முதல் அதிகம் வரை)",
//       itemsPerPage: "ஒரு பக்கத்தில் காட்ட",
//       showing: "காண்பிக்கப்படுகிறது",
//       to: "முதல்",
//       of: "இல்",
//       records: "பதிவுகள்",
//       first: "முதல்",
//       previous: "முந்தைய",
//       next: "அடுத்தது",
//       last: "கடைசி",
//       notes: "குறிப்புகள்",
//       createdBy: "உருவாக்கியவர்",
//       discountType: "தள்ளுபடி வகை",
//       products: "பொருட்கள்",
//       dummyItems: "டம்மி பொருட்கள்",
//       productName: "பொருள் பெயர்",
//       category: "வகை",
//       hsnCode: "HSN குறியீடு",
//       unit: "அலகு",
//       productType: "பொருள் வகை",
//       quantity: "அளவு",
//       price: "விலை",
//       amount: "தொகை",
//       flat: "நிலையான",
//       percentage: "சதவீதம்",
//       none: "இல்லை",
//       exportExcel: "Excel ஏற்றுமதி",
//       exportPDF: "PDF ஏற்றுமதி",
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

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         setLoading(true);
//         const token = localStorage.getItem("access");
//         const branchId = localStorage.getItem("branch_id") || "";

//         // Fetch bills
//         const billsResponse = await fetch(
//           `https://bill.shiaamalastore.com/api/api/bill/list/branch_id=${branchId}/`,
//           {
//             headers: {
//               Authorization: `Bearer ${token}`,
//             },
//           }
//         );

//         if (!billsResponse.ok) {
//           throw new Error("Failed to fetch bills");
//         }

//         const billsData = await billsResponse.json();

//         // Fetch customers
//         const customersResponse = await fetch(
//           `https://bill.shiaamalastore.com/api/api/customer/list/branch_id=${branchId}/`,
//           {
//             headers: {
//               Authorization: `Bearer ${token}`,
//             },
//           }
//         );

//         if (!customersResponse.ok) {
//           throw new Error("Failed to fetch customers");
//         }

//         const customersData = await customersResponse.json();

//         // Map customer data to bills
//         const billsWithCustomers = billsData.map((bill) => {
//           const customer = customersData.find((c) => c.id === bill.customer);
//           return {
//             ...bill,
//             customerData: customer || null,
//           };
//         });

//         setBills(billsWithCustomers);
//         setFilteredBills(billsWithCustomers);
//         setCustomers(customersData);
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
//       // Filter by bill type
//       if (filters.customerType && bill.bill_type !== filters.customerType) {
//         return false;
//       }

//       // Filter by payment status
//       if (filters.paymentStatus) {
//         const isPaid =
//           parseFloat(bill.payment_amount) >= parseFloat(bill.total);
//         if (filters.paymentStatus === "paid" && !isPaid) return false;
//         if (filters.paymentStatus === "pending" && isPaid) return false;
//       }

//       // Filter by customer name
//       if (filters.searchName) {
//         const customerName = bill.customer_name?.toLowerCase() || "";
//         const searchTerm = filters.searchName.toLowerCase();
//         if (!customerName.includes(searchTerm)) {
//           return false;
//         }
//       }

//       // Filter by date range
//       if (filters.fromDate || filters.toDate) {
//         const billDate = new Date(bill.payment_date || bill.created_at);
//         const fromDate = filters.fromDate ? new Date(filters.fromDate) : null;
//         const toDate = filters.toDate ? new Date(filters.toDate) : null;

//         if (fromDate && billDate < fromDate) return false;
//         if (toDate && billDate > toDate) return false;
//       }

//       return true;
//     });

//     setFilteredBills(filtered);
//   }, [bills, filters]);

//   const handleFilterChange = (e) => {
//     const { name, value } = e.target;
//     setFilters((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   const clearFilters = () => {
//     setFilters({
//       customerType: "",
//       paymentStatus: "",
//       searchName: "",
//       searchMobile: "",
//       fromDate: "",
//       toDate: "",
//     });
//   };

//   const getPaymentMethod = (method) => {
//     switch (method) {
//       case "cash":
//         return translations[language].cash;
//       case "upi":
//         return translations[language].upi;
//       case "card":
//         return translations[language].card;
//       case "credit":
//         return translations[language].credit;
//       default:
//         return method;
//     }
//   };

//   const getBillType = (type) => {
//     switch (type) {
//       case "retail":
//         return translations[language].retail;
//       case "wholesale":
//         return translations[language].wholesale;
//       default:
//         return type;
//     }
//   };

//   const handleSort = (key) => {
//     let direction = "asc";
//     if (sortConfig.key === key && sortConfig.direction === "asc") {
//       direction = "desc";
//     }
//     setSortConfig({ key, direction });
//   };

//   const sortedBills = React.useMemo(() => {
//     let sortableItems = [...filteredBills];
//     if (sortConfig.key) {
//       sortableItems.sort((a, b) => {
//         let aValue, bValue;

//         switch (sortConfig.key) {
//           case "date":
//             aValue = new Date(a.payment_date || a.created_at);
//             bValue = new Date(b.payment_date || b.created_at);
//             break;
//           case "total":
//             aValue = parseFloat(a.total);
//             bValue = parseFloat(b.total);
//             break;
//           case "customer":
//             aValue = (a.customer_name || "").toLowerCase();
//             bValue = (b.customer_name || "").toLowerCase();
//             break;
//           default:
//             aValue = a[sortConfig.key];
//             bValue = b[sortConfig.key];
//         }

//         if (aValue < bValue) {
//           return sortConfig.direction === "asc" ? -1 : 1;
//         }
//         if (aValue > bValue) {
//           return sortConfig.direction === "asc" ? 1 : -1;
//         }
//         return 0;
//       });
//     }
//     return sortableItems;
//   }, [filteredBills, sortConfig]);

//   // Pagination logic
//   const totalItems = sortedBills.length;
//   const totalPages = Math.ceil(totalItems / pagination.itemsPerPage);
//   const startIndex = (pagination.currentPage - 1) * pagination.itemsPerPage;
//   const endIndex = startIndex + pagination.itemsPerPage;
//   const paginatedBills = sortedBills.slice(startIndex, endIndex);

//   const handlePageChange = (page) => {
//     setPagination((prev) => ({ ...prev, currentPage: page }));
//   };

//   const handleItemsPerPageChange = (e) => {
//     setPagination((prev) => ({
//       ...prev,
//       itemsPerPage: parseInt(e.target.value),
//       currentPage: 1,
//     }));
//   };

//   const formatProductList = (products, dummyProducts) => {
//     const allItems = [];

//     // Add products
//     if (products && products.length > 0) {
//       products.forEach((product, index) => {
//         allItems.push({
//           type: "product",
//           name: product.product_name || product.name,
//           category: product.category,
//           quantity: product.quantity,
//           price: product.price,
//           amount: product.amount,
//           unit: product.unit,
//           hsnCode: product.hsn_code,
//         });
//       });
//     }

//     // Add dummy products
//     if (dummyProducts && dummyProducts.length > 0) {
//       dummyProducts.forEach((dummy, index) => {
//         allItems.push({
//           type: "dummy",
//           name: dummy.item_name || dummy.name,
//           category: dummy.category || "N/A",
//           quantity: dummy.quantity,
//           price: dummy.price,
//           amount: dummy.amount,
//           unit: dummy.unit || "N/A",
//           hsnCode: dummy.hsn_code || "N/A",
//         });
//       });
//     }

//     return allItems;
//   };

//   const exportToExcel = () => {
//     const exportData = sortedBills.map((bill) => ({
//       [translations[language].id]: bill.bill_id,
//       [translations[language].customer]: bill.customer_name,
//       [translations[language].billType]: getBillType(bill.bill_type),
//       [translations[language].date]: new Date(
//         bill.payment_date || bill.created_at
//       ).toLocaleDateString(),
//       [translations[language].subtotal]: bill.subtotal,
//       [translations[language].discount]: bill.discount,
//       [translations[language].tax]: bill.tax,
//       [translations[language].total]: bill.total,
//       [translations[language].paymentMethod]: getPaymentMethod(
//         bill.payment_method
//       ),
//       [translations[language].status]:
//         parseFloat(bill.payment_amount) >= parseFloat(bill.total)
//           ? translations[language].paid
//           : translations[language].pending,
//     }));

//     const ws = XLSX.utils.json_to_sheet(exportData);
//     const wb = XLSX.utils.book_new();
//     XLSX.utils.book_append_sheet(wb, ws, "Bills");
//     XLSX.writeFile(wb, "bills-report.xlsx");
//   };

//   const exportToPDF = () => {
//     const doc = new jsPDF();
//     const tableColumn = [
//       translations[language].id,
//       translations[language].customer,
//       translations[language].billType,
//       translations[language].date,
//       translations[language].total,
//       translations[language].status,
//     ];

//     const tableRows = sortedBills.map((bill) => [
//       bill.bill_id,
//       bill.customer_name,
//       getBillType(bill.bill_type),
//       new Date(bill.payment_date || bill.created_at).toLocaleDateString(),
//       bill.total,
//       parseFloat(bill.payment_amount) >= parseFloat(bill.total)
//         ? translations[language].paid
//         : translations[language].pending,
//     ]);

//     doc.autoTable({
//       head: [tableColumn],
//       body: tableRows,
//       startY: 20,
//     });

//     doc.text(translations[language].title, 14, 15);
//     doc.save("bills-report.pdf");
//   };

//   const handleDelete = async (billId) => {
//     const result = await Swal.fire({
//       title: translations[language].deleteConfirm,
//       text: translations[language].deleteConfirmText,
//       icon: "warning",
//       showCancelButton: true,
//       confirmButtonColor: "#d33",
//       cancelButtonColor: "#3085d6",
//       confirmButtonText: translations[language].delete,
//     });

//     if (result.isConfirmed) {
//       try {
//         const token = localStorage.getItem("access");
//         const response = await fetch(
//           `https://bill.shiaamalastore.com/api/api/bill/delete/${billId}/`,
//           {
//             method: "DELETE",
//             headers: {
//               Authorization: `Bearer ${token}`,
//             },
//           }
//         );

//         if (!response.ok) {
//           throw new Error("Failed to delete bill");
//         }

//         setBills((prevBills) =>
//           prevBills.filter((bill) => bill.bill_id !== billId)
//         );

//         Swal.fire({
//           title: translations[language].deleteSuccess,
//           text: translations[language].deleteSuccessText,
//           icon: "success",
//         });
//       } catch (error) {
//         Swal.fire({
//           title: translations[language].error,
//           text: error.message,
//           icon: "error",
//         });
//       }
//     }
//   };

//   if (loading) {
//     return (
//       <div className="bill-list-container">
//         <Header
//           isCollapsed={isCollapsed}
//           toggleSidebar={toggleSidebar}
//           isMobileView={isMobileView}
//         />
//         <Sidenav
//           isCollapsed={isCollapsed}
//           isMobileView={isMobileView}
//           isMobileSidebarVisible={isMobileSidebarVisible}
//           closeMobileSidebar={closeMobileSidebar}
//         />
//         <div className="loading-spinner">{translations[language].loading}</div>
//       </div>
//     );
//   }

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
//         <div className="bill-header">
//           <h1>{translations[language].title}</h1>
//           <button
//             className="add-bill-btn"
//             onClick={() => navigate("/add-bill")}
//           >
//             {translations[language].addButton}
//           </button>
//         </div>

//         {/* Filter Section */}
//         <div className="filter-section">
//           <div className="filter-header">
//             <h3>{translations[language].filters}</h3>
//             <div className="export-buttons">
//               <button className="export-btn excel" onClick={exportToExcel}>
//                 📊 {translations[language].exportExcel}
//               </button>
//               <button className="export-btn pdf" onClick={exportToPDF}>
//                 📄 {translations[language].exportPDF}
//               </button>
//             </div>
//           </div>

//           <div className="filter-grid">
//             <div className="filter-group">
//               <label>{translations[language].billType}</label>
//               <select
//                 name="customerType"
//                 value={filters.customerType}
//                 onChange={handleFilterChange}
//               >
//                 <option value="">{translations[language].allTypes}</option>
//                 <option value="retail">{translations[language].retail}</option>
//                 <option value="wholesale">
//                   {translations[language].wholesale}
//                 </option>
//               </select>
//             </div>

//             <div className="filter-group">
//               <label>{translations[language].status}</label>
//               <select
//                 name="paymentStatus"
//                 value={filters.paymentStatus}
//                 onChange={handleFilterChange}
//               >
//                 <option value="">{translations[language].allStatus}</option>
//                 <option value="paid">{translations[language].paid}</option>
//                 <option value="pending">
//                   {translations[language].pending}
//                 </option>
//               </select>
//             </div>

//             <div className="filter-group">
//               <label>{translations[language].searchByName}</label>
//               <input
//                 type="text"
//                 name="searchName"
//                 value={filters.searchName}
//                 onChange={handleFilterChange}
//                 placeholder={translations[language].searchByName}
//               />
//             </div>

//             <div className="filter-group">
//               <label>{translations[language].fromDate}</label>
//               <input
//                 type="date"
//                 name="fromDate"
//                 value={filters.fromDate}
//                 onChange={handleFilterChange}
//               />
//             </div>

//             <div className="filter-group">
//               <label>{translations[language].toDate}</label>
//               <input
//                 type="date"
//                 name="toDate"
//                 value={filters.toDate}
//                 onChange={handleFilterChange}
//               />
//             </div>
//           </div>

//           <button className="clear-filters-btn" onClick={clearFilters}>
//             {translations[language].clearFilters}
//           </button>
//         </div>

//         {/* Sort Controls */}
//         <div className="sort-controls">
//           <div className="sort-group">
//             <label>{translations[language].sort}:</label>
//             <select
//               onChange={(e) => {
//                 const [key, direction] = e.target.value.split("-");
//                 setSortConfig({ key, direction });
//               }}
//               value={`${sortConfig.key}-${sortConfig.direction}`}
//             >
//               <option value="date-desc">
//                 {translations[language].newestFirst}
//               </option>
//               <option value="date-asc">
//                 {translations[language].oldestFirst}
//               </option>
//               <option value="bill_id-asc">
//                 {translations[language].idAsc}
//               </option>
//               <option value="bill_id-desc">
//                 {translations[language].idDesc}
//               </option>
//               <option value="total-desc">
//                 {translations[language].amountHighToLow}
//               </option>
//               <option value="total-asc">
//                 {translations[language].amountLowToHigh}
//               </option>
//             </select>
//           </div>
//         </div>

//         {/* Top Pagination */}
//         <div className="pagination-controls top">
//           <div className="items-per-page">
//             <label>
//               {translations[language].itemsPerPage}:{" "}
//               <select
//                 value={pagination.itemsPerPage}
//                 onChange={handleItemsPerPageChange}
//               >
//                 {pagination.pageSizeOptions.map((size) => (
//                   <option key={size} value={size}>
//                     {size}
//                   </option>
//                 ))}
//               </select>
//             </label>
//           </div>

//           <div className="pagination-info">
//             {translations[language].showing} {startIndex + 1}{" "}
//             {translations[language].to} {Math.min(endIndex, totalItems)}{" "}
//             {translations[language].of} {totalItems}{" "}
//             {translations[language].records}
//           </div>

//           <div className="pagination-buttons">
//             <button
//               onClick={() => handlePageChange(1)}
//               disabled={pagination.currentPage === 1}
//             >
//               {translations[language].first}
//             </button>
//             <button
//               onClick={() => handlePageChange(pagination.currentPage - 1)}
//               disabled={pagination.currentPage === 1}
//             >
//               {translations[language].previous}
//             </button>
//             <span>
//               {pagination.currentPage} of {totalPages}
//             </span>
//             <button
//               onClick={() => handlePageChange(pagination.currentPage + 1)}
//               disabled={pagination.currentPage === totalPages}
//             >
//               {translations[language].next}
//             </button>
//             <button
//               onClick={() => handlePageChange(totalPages)}
//               disabled={pagination.currentPage === totalPages}
//             >
//               {translations[language].last}
//             </button>
//           </div>
//         </div>

//         {/* Table */}
//         <div className="bill-table-container">
//           <table className="bill-table">
//             <thead>
//               <tr>
//                 <th onClick={() => handleSort("bill_id")}>
//                   {translations[language].id}
//                 </th>
//                 <th onClick={() => handleSort("customer")}>
//                   {translations[language].customer}
//                 </th>
//                 <th onClick={() => handleSort("bill_type")}>
//                   {translations[language].billType}
//                 </th>
//                 <th onClick={() => handleSort("date")}>
//                   {translations[language].date}
//                 </th>
//                 <th>{translations[language].products}</th>
//                 <th>{translations[language].dummyItems}</th>
//                 <th onClick={() => handleSort("total")}>
//                   {translations[language].total}
//                 </th>
//                 <th>{translations[language].paymentMethod}</th>
//                 <th>{translations[language].status}</th>
//                 <th>{translations[language].actions}</th>
//               </tr>
//             </thead>
//             <tbody>
//               {paginatedBills.length === 0 ? (
//                 <tr>
//                   <td colSpan="10" className="no-data">
//                     {translations[language].noData}
//                   </td>
//                 </tr>
//               ) : (
//                 paginatedBills.map((bill) => {
//                   const isPaid =
//                     parseFloat(bill.payment_amount) >= parseFloat(bill.total);
//                   const allItems = formatProductList(
//                     bill.products || [],
//                     bill.dummy_products || []
//                   );

//                   return (
//                     <tr key={bill.bill_id}>
//                       <td>{bill.bill_id}</td>
//                       <td>
//                         <div className="customer-info">
//                           <div className="customer-name">
//                             {bill.customer_name ||
//                               bill.customerData?.name ||
//                               "N/A"}
//                           </div>
//                           {bill.customerData?.mobile && (
//                             <div className="customer-mobile">
//                               📞 {bill.customerData.mobile}
//                             </div>
//                           )}
//                         </div>
//                       </td>
//                       <td>{getBillType(bill.bill_type)}</td>
//                       <td>
//                         {new Date(
//                           bill.payment_date || bill.created_at
//                         ).toLocaleDateString()}
//                       </td>
//                       <td className="products-cell">
//                         <div className="products-list">
//                           {allItems
//                             .filter((item) => item.type === "product")
//                             .map((product, index) => (
//                               <div key={index} className="product-item">
//                                 <div className="product-name">
//                                   {product.name}
//                                 </div>
//                                 <div className="product-details">
//                                   <span className="product-qty">
//                                     {product.quantity} {product.unit}
//                                   </span>
//                                   <span className="product-price">
//                                     ₹{product.price}
//                                   </span>
//                                   <span className="product-amount">
//                                     ₹{product.amount}
//                                   </span>
//                                 </div>
//                                 {product.category && (
//                                   <div className="product-category">
//                                     {product.category}
//                                   </div>
//                                 )}
//                               </div>
//                             ))}
//                           {allItems.filter((item) => item.type === "product")
//                             .length === 0 && (
//                             <div className="no-items">No products</div>
//                           )}
//                         </div>
//                       </td>
//                       <td className="products-cell">
//                         <div className="products-list">
//                           {allItems
//                             .filter((item) => item.type === "dummy")
//                             .map((dummy, index) => (
//                               <div
//                                 key={index}
//                                 className="product-item dummy-item"
//                               >
//                                 <div className="product-name">{dummy.name}</div>
//                                 <div className="product-details">
//                                   <span className="product-qty">
//                                     {dummy.quantity} {dummy.unit}
//                                   </span>
//                                   <span className="product-price">
//                                     ₹{dummy.price}
//                                   </span>
//                                   <span className="product-amount">
//                                     ₹{dummy.amount}
//                                   </span>
//                                 </div>
//                                 {dummy.category && (
//                                   <div className="product-category">
//                                     {dummy.category}
//                                   </div>
//                                 )}
//                               </div>
//                             ))}
//                           {allItems.filter((item) => item.type === "dummy")
//                             .length === 0 && (
//                             <div className="no-items">No dummy items</div>
//                           )}
//                         </div>
//                       </td>
//                       <td className="amount-cell">
//                         <div className="total-amount">₹{bill.total}</div>
//                         <div className="payment-details">
//                           <div>Paid: ₹{bill.payment_amount || 0}</div>
//                           <div>
//                             Balance: ₹
//                             {(
//                               parseFloat(bill.total) -
//                               parseFloat(bill.payment_amount || 0)
//                             ).toFixed(2)}
//                           </div>
//                         </div>
//                       </td>
//                       <td>{getPaymentMethod(bill.payment_method)}</td>
//                       <td>
//                         <span
//                           className={`status-badge ${
//                             isPaid ? "paid" : "pending"
//                           }`}
//                         >
//                           {isPaid
//                             ? translations[language].paid
//                             : translations[language].pending}
//                         </span>
//                       </td>
//                       <td className="actions">
//                         <button
//                           className="view-btn"
//                           onClick={() => navigate(`/bill/${bill.bill_id}`)}
//                         >
//                           {translations[language].view}
//                         </button>
//                         <button
//                           className="delete-btn"
//                           onClick={() => handleDelete(bill.bill_id)}
//                         >
//                           {translations[language].delete}
//                         </button>
//                       </td>
//                     </tr>
//                   );
//                 })
//               )}
//             </tbody>
//           </table>
//         </div>

//         {/* Bottom Pagination */}
//         <div className="pagination-controls bottom">
//           <div className="items-per-page">
//             <label>
//               {translations[language].itemsPerPage}:{" "}
//               <select
//                 value={pagination.itemsPerPage}
//                 onChange={handleItemsPerPageChange}
//               >
//                 {pagination.pageSizeOptions.map((size) => (
//                   <option key={size} value={size}>
//                     {size}
//                   </option>
//                 ))}
//               </select>
//             </label>
//           </div>

//           <div className="pagination-info">
//             {translations[language].showing} {startIndex + 1}{" "}
//             {translations[language].to} {Math.min(endIndex, totalItems)}{" "}
//             {translations[language].of} {totalItems}{" "}
//             {translations[language].records}
//           </div>

//           <div className="pagination-buttons">
//             <button
//               onClick={() => handlePageChange(1)}
//               disabled={pagination.currentPage === 1}
//             >
//               {translations[language].first}
//             </button>
//             <button
//               onClick={() => handlePageChange(pagination.currentPage - 1)}
//               disabled={pagination.currentPage === 1}
//             >
//               {translations[language].previous}
//             </button>
//             <span>
//               {pagination.currentPage} of {totalPages}
//             </span>
//             <button
//               onClick={() => handlePageChange(pagination.currentPage + 1)}
//               disabled={pagination.currentPage === totalPages}
//             >
//               {translations[language].next}
//             </button>
//             <button
//               onClick={() => handlePageChange(totalPages)}
//               disabled={pagination.currentPage === totalPages}
//             >
//               {translations[language].last}
//             </button>
//           </div>
//         </div>
//       </main>
//     </div>
//   );
// };

// export default Customesalesreport;

// import React, { useEffect, useState, useContext } from "react";
// import { useNavigate } from "react-router-dom";
// import Swal from "sweetalert2";
// import Header from "../../mainpages/Header";
// import Sidenav from "../../mainpages/Sidenav";
// import { LanguageContext } from "../../../LanguageContext";

// import "jspdf-autotable";
// import "./Customesalesreport.css";

// const Customesalesreport = () => {
//   // Layout state
//   const [isCollapsed, setIsCollapsed] = useState(false);
//   const [isMobileView, setIsMobileView] = useState(false);
//   const [isMobileSidebarVisible, setIsMobileSidebarVisible] = useState(false);

//     useEffect(() => {
//     const fetchData = async () => {
//       try {
//         setLoading(true);
//         const token = localStorage.getItem("access");
//         const branchId = localStorage.getItem("branch_id") || "";

//         // Fetch bills
//         const billsResponse = await fetch(
//           `https://bill.shiaamalastore.com/api/api/bill/list/branch_id=${branchId}/`,
//           {
//             headers: {
//               Authorization: `Bearer ${token}`,
//             },
//           }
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

//   // Pagination state
//   const [pagination, setPagination] = useState({
//     currentPage: 1,
//     itemsPerPage: 50,
//     pageSizeOptions: [10, 20, 50, 100],
//   });

//   const translations = {
//     en: {
//       title: "Bill List",

//     },
//     ta: {
//       title: "பில் பட்டியல்",

//     },
//   };

//   return (

//      <div className="admin-container">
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
//         <div className="bill-header">
//           <h1>{translations[language].title}</h1>
//            </div>
//           </main>

//     </div>
//   )
// }

// export default Customesalesreport

// import React, { useEffect, useState, useContext } from "react";
// import { useNavigate } from "react-router-dom";
// import Swal from "sweetalert2";
// import Header from "../../mainpages/Header";
// import Sidenav from "../../mainpages/Sidenav";
// import { LanguageContext } from "../../../LanguageContext";
// import jsPDF from "jspdf";
// import "jspdf-autotable";
// import "./Customesalesreport.css";

// const Customesalesreport = () => {
//   const { language } = useContext(LanguageContext);
//   const navigate = useNavigate();

//   // Layout state
//   const [isCollapsed, setIsCollapsed] = useState(false);
//   const [isMobileView, setIsMobileView] = useState(false);
//   const [isMobileSidebarVisible, setIsMobileSidebarVisible] = useState(false);

//   // Data state
//   const [bills, setBills] = useState([]);
//   const [filteredBills, setFilteredBills] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   // Filter state
//   const [filters, setFilters] = useState({
//     billType: "",
//     customer: "",
//     hsnCode: "",
//     productType: "",
//     paymentStatus: "",
//     startDate: "",
//     endDate: "",
//     month: "",
//     year: "",
//   });

//   // Pagination state
//   const [pagination, setPagination] = useState({
//     currentPage: 1,
//     itemsPerPage: 50,
//     pageSizeOptions: [10, 20, 50, 100],
//   });

//   // Fetch data
//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         setLoading(true);
//         const token = localStorage.getItem("access");
//         const branchId = localStorage.getItem("branch_id") || "";

//         const billsResponse = await fetch(
//           `https://bill.shiaamalastore.com/api/api/bill/list/branch_id=${branchId}/`,
//           {
//             headers: {
//               Authorization: `Bearer ${token}`,
//             },
//           }
//         );

//         if (!billsResponse.ok) throw new Error("Failed to fetch bills");

//         const billsData = await billsResponse.json();
//         setBills(billsData);
//         setFilteredBills(billsData);
//       } catch (err) {
//         setError(err.message);
//         Swal.fire({
//           icon: "error",
//           title: "Error",
//           text: err.message,
//         });
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchData();
//   }, []);

//   // Apply filters
//   useEffect(() => {
//     let filtered = [...bills];

//     // Bill type filter
//     if (filters.billType) {
//       filtered = filtered.filter((bill) => bill.bill_type === filters.billType);
//     }

//     // Customer filter
//     if (filters.customer) {
//       filtered = filtered.filter((bill) =>
//         bill.customer_name
//           .toLowerCase()
//           .includes(filters.customer.toLowerCase())
//       );
//     }

//     // HSN code filter
//     if (filters.hsnCode) {
//       filtered = filtered.filter((bill) =>
//         bill.products_detail.some((product) =>
//           product.hsn_code.includes(filters.hsnCode)
//         )
//       );
//     }

//     // Product type filter
//     if (filters.productType) {
//       filtered = filtered.filter((bill) =>
//         bill.products_detail.some(
//           (product) => product.product_type === filters.productType
//         )
//       );
//     }

//     // Payment status filter
//     if (filters.paymentStatus) {
//       filtered = filtered.filter((bill) => {
//         if (filters.paymentStatus === "full")
//           return parseFloat(bill.balance) === 0;
//         if (filters.paymentStatus === "partial")
//           return (
//             parseFloat(bill.balance) > 0 &&
//             parseFloat(bill.balance) < parseFloat(bill.total)
//           );
//         if (filters.paymentStatus === "pending")
//           return parseFloat(bill.payment_amount) === 0;
//         return true;
//       });
//     }

//     // Date range filter
//     if (filters.startDate && filters.endDate) {
//       filtered = filtered.filter((bill) => {
//         const billDate = new Date(bill.payment_date.split("T")[0]);
//         const start = new Date(filters.startDate);
//         const end = new Date(filters.endDate);
//         return billDate >= start && billDate <= end;
//       });
//     }

//     // Month filter
//     if (filters.month) {
//       filtered = filtered.filter((bill) => {
//         const billMonth = new Date(bill.payment_date).getMonth() + 1;
//         return billMonth === parseInt(filters.month);
//       });
//     }

//     // Year filter
//     if (filters.year) {
//       filtered = filtered.filter((bill) => {
//         const billYear = new Date(bill.payment_date).getFullYear();
//         return billYear === parseInt(filters.year);
//       });
//     }

//     setFilteredBills(filtered);
//     setPagination((prev) => ({ ...prev, currentPage: 1 }));
//   }, [filters, bills]);

//   // Handle filter changes
//   const handleFilterChange = (filterName, value) => {
//     setFilters((prev) => ({
//       ...prev,
//       [filterName]: value,
//     }));
//   };

//   // Clear all filters
//   const clearFilters = () => {
//     setFilters({
//       billType: "",
//       customer: "",
//       hsnCode: "",
//       productType: "",
//       paymentStatus: "",
//       startDate: "",
//       endDate: "",
//       month: "",
//       year: "",
//     });
//   };

//   // Get unique values for dropdowns
//   const getUniqueValues = (key, nestedKey = null) => {
//     const values = bills.flatMap((bill) => {
//       if (nestedKey) {
//         return bill.products_detail.map((product) => product[nestedKey]);
//       }
//       return bill[key];
//     });
//     return [...new Set(values)].filter(Boolean).sort();
//   };

//   // Calculate summary
//   const calculateSummary = () => {
//     const totalSales = filteredBills.reduce(
//       (sum, bill) => sum + parseFloat(bill.total),
//       0
//     );
//     const totalTax = filteredBills.reduce(
//       (sum, bill) => sum + parseFloat(bill.tax),
//       0
//     );
//     const totalDiscount = filteredBills.reduce(
//       (sum, bill) => sum + parseFloat(bill.discount),
//       0
//     );
//     const totalPaid = filteredBills.reduce(
//       (sum, bill) => sum + parseFloat(bill.payment_amount),
//       0
//     );
//     const totalBalance = filteredBills.reduce(
//       (sum, bill) => sum + parseFloat(bill.balance),
//       0
//     );

//     return {
//       totalSales: totalSales.toFixed(2),
//       totalTax: totalTax.toFixed(2),
//       totalDiscount: totalDiscount.toFixed(2),
//       totalPaid: totalPaid.toFixed(2),
//       totalBalance: totalBalance.toFixed(2),
//       totalBills: filteredBills.length,
//     };
//   };

//   // Export to PDF
//   const exportToPDF = () => {
//     const doc = new jsPDF();
//     const summary = calculateSummary();

//     // Title
//     doc.setFontSize(16);
//     doc.text("Sales Report", 14, 15);
//     doc.setFontSize(10);
//     doc.text(`Generated on: ${new Date().toLocaleDateString()}`, 14, 22);

//     // Summary
//     doc.autoTable({
//       startY: 30,
//       head: [
//         [
//           "Total Bills",
//           "Total Sales",
//           "Total Tax",
//           "Total Discount",
//           "Total Paid",
//           "Total Balance",
//         ],
//       ],
//       body: [
//         [
//           summary.totalBills,
//           `₹${summary.totalSales}`,
//           `₹${summary.totalTax}`,
//           `₹${summary.totalDiscount}`,
//           `₹${summary.totalPaid}`,
//           `₹${summary.totalBalance}`,
//         ],
//       ],
//     });

//     // Bills table
//     const tableData = filteredBills.map((bill) => [
//       bill.bill_id,
//       bill.customer_name,
//       bill.bill_type,
//       `₹${bill.subtotal}`,
//       `₹${bill.tax}`,
//       `₹${bill.total}`,
//       bill.payment_method,
//       new Date(bill.payment_date).toLocaleDateString(),
//       parseFloat(bill.balance) === 0 ? "Full" : "Partial",
//     ]);

//     doc.autoTable({
//       startY: 60,
//       head: [
//         [
//           "Bill ID",
//           "Customer",
//           "Type",
//           "Subtotal",
//           "Tax",
//           "Total",
//           "Payment",
//           "Date",
//           "Status",
//         ],
//       ],
//       body: tableData,
//     });

//     doc.save("sales-report.pdf");
//   };

//   // Pagination
//   const indexOfLastItem = pagination.currentPage * pagination.itemsPerPage;
//   const indexOfFirstItem = indexOfLastItem - pagination.itemsPerPage;
//   const currentItems = filteredBills.slice(indexOfFirstItem, indexOfLastItem);
//   const totalPages = Math.ceil(filteredBills.length / pagination.itemsPerPage);

//   const handlePageChange = (pageNumber) => {
//     setPagination((prev) => ({ ...prev, currentPage: pageNumber }));
//   };

//   const handleItemsPerPageChange = (itemsPerPage) => {
//     setPagination((prev) => ({ ...prev, itemsPerPage, currentPage: 1 }));
//   };

//   // Layout handlers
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

//   const translations = {
//     en: {
//       title: "Sales Report",
//       filters: "Filters",
//       clearFilters: "Clear Filters",
//       billType: "Bill Type",
//       customer: "Customer",
//       hsnCode: "HSN Code",
//       productType: "Product Type",
//       paymentStatus: "Payment Status",
//       dateRange: "Date Range",
//       startDate: "Start Date",
//       endDate: "End Date",
//       month: "Month",
//       year: "Year",
//       all: "All",
//       retail: "Retail",
//       wholesale: "Wholesale",
//       agricultural: "Agricultural",
//       nonAgricultural: "Non-Agricultural",
//       fullPaid: "Full Paid",
//       partialPaid: "Partial Paid",
//       pending: "Pending",
//       summary: "Summary",
//       totalBills: "Total Bills",
//       totalSales: "Total Sales",
//       totalTax: "Total Tax",
//       totalDiscount: "Total Discount",
//       totalPaid: "Total Paid",
//       totalBalance: "Total Balance",
//       exportPDF: "Export PDF",
//       billDetails: "Bill Details",
//       billId: "Bill ID",
//       customerName: "Customer Name",
//       subtotal: "Subtotal",
//       discount: "Discount",
//       tax: "Tax",
//       total: "Total",
//       paymentMethod: "Payment Method",
//       paymentDate: "Payment Date",
//       status: "Status",
//       balance: "Balance",
//       products: "Products",
//       productName: "Product Name",
//       category: "Category",
//       unit: "Unit",
//       noData: "No data available",
//       loading: "Loading...",
//       error: "Error loading data",
//     },
//     ta: {
//       title: "விற்பனை அறிக்கை",
//       filters: "வடிப்பான்கள்",
//       clearFilters: "வடிப்பான்களை அழி",
//       billType: "பில் வகை",
//       customer: "வாடிக்கையாளர்",
//       hsnCode: "HSN குறியீடு",
//       productType: "பொருள் வகை",
//       paymentStatus: "கட்டண நிலை",
//       dateRange: "தேதி வரம்பு",
//       startDate: "தொடக்க தேதி",
//       endDate: "முடிவு தேதி",
//       month: "மாதம்",
//       year: "ஆண்டு",
//       all: "அனைத்தும்",
//       retail: "சில்லறை",
//       wholesale: "மொத்த விற்பனை",
//       agricultural: "விவசாய",
//       nonAgricultural: "விவசாயம் அல்லாத",
//       fullPaid: "முழுமையாக செலுத்தப்பட்டது",
//       partialPaid: "பகுதியளவு செலுத்தப்பட்டது",
//       pending: "நிலுவையில்",
//       summary: "சுருக்கம்",
//       totalBills: "மொத்த பில்கள்",
//       totalSales: "மொத்த விற்பனை",
//       totalTax: "மொத்த வரி",
//       totalDiscount: "மொத்த தள்ளுபடி",
//       totalPaid: "மொத்தம் செலுத்தப்பட்டது",
//       totalBalance: "மொத்த நிலுவை",
//       exportPDF: "PDF ஐ ஏற்றுமதி செய்க",
//       billDetails: "பில் விவரங்கள்",
//       billId: "பில் ஐடி",
//       customerName: "வாடிக்கையாளர் பெயர்",
//       subtotal: "துணை மொத்தம்",
//       discount: "தள்ளுபடி",
//       tax: "வரி",
//       total: "மொத்தம்",
//       paymentMethod: "கட்டண முறை",
//       paymentDate: "கட்டண தேதி",
//       status: "நிலை",
//       balance: "இருப்பு",
//       products: "பொருட்கள்",
//       productName: "பொருள் பெயர்",
//       category: "வகை",
//       unit: "அலகு",
//       noData: "தரவு இல்லை",
//       loading: "லோடிங்...",
//       error: "தரவை ஏற்றுவதில் பிழை",
//     },
//   };

//   const summary = calculateSummary();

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
//         <div className="sales-report-container">
//           <div className="sales-header">
//             <h1>{translations[language].title}</h1>
//             <button className="btn-export" onClick={exportToPDF}>
//               {translations[language].exportPDF}
//             </button>
//           </div>

//           {/* Filters Section */}
//           <div className="filters-section">
//             <h3>{translations[language].filters}</h3>
//             <div className="filters-grid">
//               {/* Bill Type */}
//               <div className="filter-group">
//                 <label>{translations[language].billType}</label>
//                 <select
//                   value={filters.billType}
//                   onChange={(e) =>
//                     handleFilterChange("billType", e.target.value)
//                   }
//                 >
//                   <option value="">{translations[language].all}</option>
//                   <option value="retail">
//                     {translations[language].retail}
//                   </option>
//                   <option value="wholesale">
//                     {translations[language].wholesale}
//                   </option>
//                 </select>
//               </div>

//               {/* Customer */}
//               <div className="filter-group">
//                 <label>{translations[language].customer}</label>
//                 <input
//                   type="text"
//                   value={filters.customer}
//                   onChange={(e) =>
//                     handleFilterChange("customer", e.target.value)
//                   }
//                   placeholder={translations[language].customer}
//                 />
//               </div>

//               {/* HSN Code */}
//               <div className="filter-group">
//                 <label>{translations[language].hsnCode}</label>
//                 <input
//                   type="text"
//                   value={filters.hsnCode}
//                   onChange={(e) =>
//                     handleFilterChange("hsnCode", e.target.value)
//                   }
//                   placeholder="Enter HSN code"
//                 />
//               </div>

//               {/* Product Type */}
//               <div className="filter-group">
//                 <label>{translations[language].productType}</label>
//                 <select
//                   value={filters.productType}
//                   onChange={(e) =>
//                     handleFilterChange("productType", e.target.value)
//                   }
//                 >
//                   <option value="">{translations[language].all}</option>
//                   <option value="agricultural">
//                     {translations[language].agricultural}
//                   </option>
//                   <option value="non_agricultural">
//                     {translations[language].nonAgricultural}
//                   </option>
//                 </select>
//               </div>

//               {/* Payment Status */}
//               <div className="filter-group">
//                 <label>{translations[language].paymentStatus}</label>
//                 <select
//                   value={filters.paymentStatus}
//                   onChange={(e) =>
//                     handleFilterChange("paymentStatus", e.target.value)
//                   }
//                 >
//                   <option value="">{translations[language].all}</option>
//                   <option value="full">
//                     {translations[language].fullPaid}
//                   </option>
//                   <option value="partial">
//                     {translations[language].partialPaid}
//                   </option>
//                   <option value="pending">
//                     {translations[language].pending}
//                   </option>
//                 </select>
//               </div>

//               {/* Date Range */}
//               <div className="filter-group">
//                 <label>{translations[language].startDate}</label>
//                 <input
//                   type="date"
//                   value={filters.startDate}
//                   onChange={(e) =>
//                     handleFilterChange("startDate", e.target.value)
//                   }
//                 />
//               </div>

//               <div className="filter-group">
//                 <label>{translations[language].endDate}</label>
//                 <input
//                   type="date"
//                   value={filters.endDate}
//                   onChange={(e) =>
//                     handleFilterChange("endDate", e.target.value)
//                   }
//                 />
//               </div>

//               {/* Month */}
//               <div className="filter-group">
//                 <label>{translations[language].month}</label>
//                 <select
//                   value={filters.month}
//                   onChange={(e) => handleFilterChange("month", e.target.value)}
//                 >
//                   <option value="">All</option>
//                   {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((month) => (
//                     <option key={month} value={month}>
//                       {new Date(2000, month - 1).toLocaleString(language, {
//                         month: "long",
//                       })}
//                     </option>
//                   ))}
//                 </select>
//               </div>

//               {/* Year */}
//               <div className="filter-group">
//                 <label>{translations[language].year}</label>
//                 <select
//                   value={filters.year}
//                   onChange={(e) => handleFilterChange("year", e.target.value)}
//                 >
//                   <option value="">All</option>
//                   {[2023, 2024, 2025, 2026].map((year) => (
//                     <option key={year} value={year}>
//                       {year}
//                     </option>
//                   ))}
//                 </select>
//               </div>
//             </div>

//             <button className="btn-clear" onClick={clearFilters}>
//               {translations[language].clearFilters}
//             </button>
//           </div>

//           {/* Summary Section */}
//           <div className="summary-section">
//             <h3>{translations[language].summary}</h3>
//             <div className="summary-cards">
//               <div className="summary-card">
//                 <span className="summary-label">
//                   {translations[language].totalBills}
//                 </span>
//                 <span className="summary-value">{summary.totalBills}</span>
//               </div>
//               <div className="summary-card">
//                 <span className="summary-label">
//                   {translations[language].totalSales}
//                 </span>
//                 <span className="summary-value">₹{summary.totalSales}</span>
//               </div>
//               <div className="summary-card">
//                 <span className="summary-label">
//                   {translations[language].totalTax}
//                 </span>
//                 <span className="summary-value">₹{summary.totalTax}</span>
//               </div>
//               <div className="summary-card">
//                 <span className="summary-label">
//                   {translations[language].totalDiscount}
//                 </span>
//                 <span className="summary-value">₹{summary.totalDiscount}</span>
//               </div>
//               <div className="summary-card">
//                 <span className="summary-label">
//                   {translations[language].totalPaid}
//                 </span>
//                 <span className="summary-value">₹{summary.totalPaid}</span>
//               </div>
//               <div className="summary-card">
//                 <span className="summary-label">
//                   {translations[language].totalBalance}
//                 </span>
//                 <span className="summary-value">₹{summary.totalBalance}</span>
//               </div>
//             </div>
//           </div>

//           {/* Bills List */}
//           <div className="bills-section">
//             {loading && (
//               <div className="loading">{translations[language].loading}</div>
//             )}
//             {error && (
//               <div className="error">
//                 {translations[language].error}: {error}
//               </div>
//             )}

//             {!loading && !error && (
//               <>
//                 <div className="table-container">
//                   <table className="bills-table">
//                     <thead>
//                       <tr>
//                         <th>{translations[language].billId}</th>
//                         <th>{translations[language].customerName}</th>
//                         <th>{translations[language].billType}</th>
//                         <th>{translations[language].subtotal}</th>
//                         <th>{translations[language].tax}</th>
//                         <th>{translations[language].total}</th>
//                         <th>{translations[language].paymentMethod}</th>
//                         <th>{translations[language].paymentDate}</th>
//                         <th>{translations[language].status}</th>
//                         <th>{translations[language].balance}</th>
//                       </tr>
//                     </thead>
//                     <tbody>
//                       {currentItems.map((bill) => (
//                         <tr key={bill.bill_id}>
//                           <td>{bill.bill_id}</td>
//                           <td>{bill.customer_name}</td>
//                           <td className={`bill-type ${bill.bill_type}`}>
//                             {bill.bill_type}
//                           </td>
//                           <td>₹{bill.subtotal}</td>
//                           <td>₹{bill.tax}</td>
//                           <td>₹{bill.total}</td>
//                           <td>{bill.payment_method}</td>
//                           <td>
//                             {new Date(bill.payment_date).toLocaleDateString()}
//                           </td>
//                           <td
//                             className={`status ${
//                               parseFloat(bill.balance) === 0
//                                 ? "completed"
//                                 : "pending"
//                             }`}
//                           >
//                             {parseFloat(bill.balance) === 0
//                               ? translations[language].fullPaid
//                               : translations[language].partialPaid}
//                           </td>
//                           <td
//                             className={
//                               parseFloat(bill.balance) > 0
//                                 ? "balance-pending"
//                                 : "balance-paid"
//                             }
//                           >
//                             ₹{bill.balance}
//                           </td>
//                         </tr>
//                       ))}
//                     </tbody>
//                   </table>
//                 </div>

//                 {currentItems.length === 0 && (
//                   <div className="no-data">{translations[language].noData}</div>
//                 )}

//                 {/* Pagination */}
//                 {filteredBills.length > 0 && (
//                   <div className="pagination">
//                     <div className="pagination-controls">
//                       <button
//                         disabled={pagination.currentPage === 1}
//                         onClick={() =>
//                           handlePageChange(pagination.currentPage - 1)
//                         }
//                       >
//                         Previous
//                       </button>

//                       <span>
//                         Page {pagination.currentPage} of {totalPages}
//                       </span>

//                       <button
//                         disabled={pagination.currentPage === totalPages}
//                         onClick={() =>
//                           handlePageChange(pagination.currentPage + 1)
//                         }
//                       >
//                         Next
//                       </button>
//                     </div>

//                     <div className="page-size">
//                       <select
//                         value={pagination.itemsPerPage}
//                         onChange={(e) =>
//                           handleItemsPerPageChange(parseInt(e.target.value))
//                         }
//                       >
//                         {pagination.pageSizeOptions.map((size) => (
//                           <option key={size} value={size}>
//                             {size} per page
//                           </option>
//                         ))}
//                       </select>
//                     </div>
//                   </div>
//                 )}
//               </>
//             )}
//           </div>
//         </div>
//       </main>
//     </div>
//   );
// };

// export default Customesalesreport;

import React, { useEffect, useState, useContext } from "react";
import "./Customesalesreport.css";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import Header from "../../mainpages/Header";
import Sidenav from "../../mainpages/Sidenav";
import { LanguageContext } from "../../../LanguageContext";
import jsPDF from "jspdf";
import * as XLSX from "xlsx";
import autoTable from "jspdf-autotable";
const Customesalesreport = () => {
  const { language } = useContext(LanguageContext);
  const navigate = useNavigate();

  // Layout state
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileView, setIsMobileView] = useState(false);
  const [isMobileSidebarVisible, setIsMobileSidebarVisible] = useState(false);

  // Data state
  const [bills, setBills] = useState([]);
  const [filteredBills, setFilteredBills] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [expandedBills, setExpandedBills] = useState(new Set());

  // Filter state
  const [filters, setFilters] = useState({
    billType: "",
    customer: "",
    hsnCode: "",
    productType: "",
    paymentStatus: "",
    startDate: "",
    endDate: "",
    month: "",
    year: "",
  });

  // Pagination state
  const [pagination, setPagination] = useState({
    currentPage: 1,
    itemsPerPage: 50,
    pageSizeOptions: [10, 20, 50, 100],
  });

  // Fetch data
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const token = localStorage.getItem("access");
        const branchId = localStorage.getItem("branch_id") || "";

        const billsResponse = await fetch(
          `https://bill.shiaamalastore.com/api/api/bill/list/branch_id=${branchId}/`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (!billsResponse.ok) throw new Error("Failed to fetch bills");

        const billsData = await billsResponse.json();
        setBills(billsData);
        setFilteredBills(billsData);
      } catch (err) {
        setError(err.message);
        Swal.fire({
          icon: "error",
          title: "Error",
          text: err.message,
        });
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Toggle bill details expansion
  const toggleBillDetails = (billId) => {
    setExpandedBills((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(billId)) {
        newSet.delete(billId);
      } else {
        newSet.add(billId);
      }
      return newSet;
    });
  };

  // Apply filters
  useEffect(() => {
    let filtered = [...bills];

    // Bill type filter
    if (filters.billType) {
      filtered = filtered.filter((bill) => bill.bill_type === filters.billType);
    }

    // Customer filter
    if (filters.customer) {
      filtered = filtered.filter((bill) =>
        bill.customer_name
          .toLowerCase()
          .includes(filters.customer.toLowerCase())
      );
    }

    // HSN code filter
    if (filters.hsnCode) {
      filtered = filtered.filter(
        (bill) =>
          bill.products_detail.some((product) =>
            product.hsn_code.includes(filters.hsnCode)
          ) ||
          bill.dummyitems.some((dummy) =>
            dummy.hsn_code?.includes(filters.hsnCode)
          )
      );
    }

    // Product type filter
    if (filters.productType) {
      filtered = filtered.filter(
        (bill) =>
          bill.products_detail.some(
            (product) => product.product_type === filters.productType
          ) ||
          (filters.productType === "non_agricultural" &&
            bill.dummyitems.length > 0)
      );
    }

    // Payment status filter
    if (filters.paymentStatus) {
      filtered = filtered.filter((bill) => {
        if (filters.paymentStatus === "full")
          return parseFloat(bill.balance) === 0;
        if (filters.paymentStatus === "partial")
          return (
            parseFloat(bill.balance) > 0 &&
            parseFloat(bill.balance) < parseFloat(bill.total)
          );
        if (filters.paymentStatus === "pending")
          return parseFloat(bill.payment_amount) === 0;
        return true;
      });
    }

    // Date range filter
    if (filters.startDate && filters.endDate) {
      filtered = filtered.filter((bill) => {
        const billDate = new Date(bill.payment_date.split("T")[0]);
        const start = new Date(filters.startDate);
        const end = new Date(filters.endDate);
        return billDate >= start && billDate <= end;
      });
    }

    // Month filter
    if (filters.month) {
      filtered = filtered.filter((bill) => {
        const billMonth = new Date(bill.payment_date).getMonth() + 1;
        return billMonth === parseInt(filters.month);
      });
    }

    // Year filter
    if (filters.year) {
      filtered = filtered.filter((bill) => {
        const billYear = new Date(bill.payment_date).getFullYear();
        return billYear === parseInt(filters.year);
      });
    }

    setFilteredBills(filtered);
    setPagination((prev) => ({ ...prev, currentPage: 1 }));
  }, [filters, bills]);

  // Handle filter changes
  const handleFilterChange = (filterName, value) => {
    setFilters((prev) => ({
      ...prev,
      [filterName]: value,
    }));
  };

  // Clear all filters
  const clearFilters = () => {
    setFilters({
      billType: "",
      customer: "",
      hsnCode: "",
      productType: "",
      paymentStatus: "",
      startDate: "",
      endDate: "",
      month: "",
      year: "",
    });
  };

  // Calculate summary
  const calculateSummary = () => {
    const totalSales = filteredBills.reduce(
      (sum, bill) => sum + parseFloat(bill.total),
      0
    );
    const totalTax = filteredBills.reduce(
      (sum, bill) => sum + parseFloat(bill.tax),
      0
    );
    const totalDiscount = filteredBills.reduce(
      (sum, bill) => sum + parseFloat(bill.discount),
      0
    );
    const totalPaid = filteredBills.reduce(
      (sum, bill) => sum + parseFloat(bill.payment_amount),
      0
    );
    const totalBalance = filteredBills.reduce(
      (sum, bill) => sum + parseFloat(bill.balance),
      0
    );

    return {
      totalSales: totalSales.toFixed(2),
      totalTax: totalTax.toFixed(2),
      totalDiscount: totalDiscount.toFixed(2),
      totalPaid: totalPaid.toFixed(2),
      totalBalance: totalBalance.toFixed(2),
      totalBills: filteredBills.length,
    };
  };

  const exportToPDF = () => {
    const doc = new jsPDF();
    const summary = calculateSummary();

    doc.setFontSize(16);
    doc.text("Sales Report", 14, 15);
    doc.setFontSize(10);
    doc.text(`Generated on: ${new Date().toLocaleDateString()}`, 14, 22);

    // ✅ Use autoTable function directly
    autoTable(doc, {
      startY: 30,
      head: [
        [
          "Total Bills",
          "Total Sales",
          "Total Tax",
          "Total Discount",
          "Total Paid",
          "Total Balance",
        ],
      ],
      body: [
        [
          summary.totalBills,
          `₹${summary.totalSales}`,
          `₹${summary.totalTax}`,
          `₹${summary.totalDiscount}`,
          `₹${summary.totalPaid}`,
          `₹${summary.totalBalance}`,
        ],
      ],
    });

    const tableData = filteredBills.map((bill) => [
      bill.bill_id,
      bill.customer_name,
      bill.bill_type,
      `₹${bill.subtotal}`,
      `₹${bill.tax}`,
      `₹${bill.total}`,
      bill.payment_method,
      new Date(bill.payment_date).toLocaleDateString(),
      parseFloat(bill.balance) === 0 ? "Full" : "Partial",
    ]);

    autoTable(doc, {
      startY: 60,
      head: [
        [
          "Bill ID",
          "Customer",
          "Type",
          "Subtotal",
          "Tax",
          "Total",
          "Payment",
          "Date",
          "Status",
        ],
      ],
      body: tableData,
    });

    doc.save("sales-report.pdf");
  };
  // Pagination
  const indexOfLastItem = pagination.currentPage * pagination.itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - pagination.itemsPerPage;
  const currentItems = filteredBills.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredBills.length / pagination.itemsPerPage);

  const handlePageChange = (pageNumber) => {
    setPagination((prev) => ({ ...prev, currentPage: pageNumber }));
  };

  const handleItemsPerPageChange = (itemsPerPage) => {
    setPagination((prev) => ({ ...prev, itemsPerPage, currentPage: 1 }));
  };

  // Layout handlers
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

  const translations = {
    en: {
      title: "Sales Report",
      filters: "Filters",
      clearFilters: "Clear Filters",
      billType: "Bill Type",
      customer: "Customer",
      hsnCode: "HSN Code",
      productType: "Product Type",
      paymentStatus: "Payment Status",
      dateRange: "Date Range",
      startDate: "Start Date",
      endDate: "End Date",
      month: "Month",
      year: "Year",
      all: "All",
      retail: "Retail",
      wholesale: "Wholesale",
      agricultural: "Agricultural",
      nonAgricultural: "Non-Agricultural",
      fullPaid: "Full Paid",
      partialPaid: "Partial Paid",
      pending: "Pending",
      summary: "Summary",
      totalBills: "Total Bills",
      totalSales: "Total Sales",
      totalTax: "Total Tax",
      totalDiscount: "Total Discount",
      totalPaid: "Total Paid",
      totalBalance: "Total Balance",
      exportPDF: "Export PDF",
      billDetails: "Bill Details",
      billId: "Bill ID",
      customerName: "Customer Name",
      subtotal: "Subtotal",
      discount: "Discount",
      tax: "Tax",
      total: "Total",
      paymentMethod: "Payment Method",
      paymentDate: "Payment Date",
      status: "Status",
      balance: "Balance",
      products: "Products",
      productName: "Product Name",
      category: "Category",
      unit: "Unit",
      hsn: "HSN Code",
      productType: "Product Type",
      viewDetails: "View Details",
      hideDetails: "Hide Details",
      regularProducts: "Regular Products",
      dummyItems: "Dummy Items",
      itemName: "Item Name",
      quantity: "Quantity",
      price: "Price",
      noData: "No data available",
      loading: "Loading...",
      error: "Error loading data",
      createdBy: "Created By",
      notes: "Notes",
      discountType: "Discount Type",
      none: "None",
      flat: "Flat",
      percentage: "Percentage",
      exportExcel: "Export Excel",
    },
    ta: {
      title: "விற்பனை அறிக்கை",
      filters: "வடிப்பான்கள்",
      clearFilters: "வடிப்பான்களை அழி",
      billType: "பில் வகை",
      customer: "வாடிக்கையாளர்",
      hsnCode: "HSN குறியீடு",
      productType: "பொருள் வகை",
      paymentStatus: "கட்டண நிலை",
      dateRange: "தேதி வரம்பு",
      startDate: "தொடக்க தேதி",
      endDate: "முடிவு தேதி",
      month: "மாதம்",
      year: "ஆண்டு",
      all: "அனைத்தும்",
      retail: "சில்லறை",
      wholesale: "மொத்த விற்பனை",
      agricultural: "விவசாய",
      nonAgricultural: "விவசாயம் அல்லாத",
      fullPaid: "முழுமையாக செலுத்தப்பட்டது",
      partialPaid: "பகுதியளவு செலுத்தப்பட்டது",
      pending: "நிலுவையில்",
      summary: "சுருக்கம்",
      totalBills: "மொத்த பில்கள்",
      totalSales: "மொத்த விற்பனை",
      totalTax: "மொத்த வரி",
      totalDiscount: "மொத்த தள்ளுபடி",
      totalPaid: "மொத்தம் செலுத்தப்பட்டது",
      totalBalance: "மொத்த நிலுவை",
      exportPDF: "PDF ஐ ஏற்றுமதி செய்க",
      billDetails: "பில் விவரங்கள்",
      billId: "பில் ஐடி",
      customerName: "வாடிக்கையாளர் பெயர்",
      subtotal: "துணை மொத்தம்",
      discount: "தள்ளுபடி",
      tax: "வரி",
      total: "மொத்தம்",
      paymentMethod: "கட்டண முறை",
      paymentDate: "கட்டண தேதி",
      status: "நிலை",
      balance: "இருப்பு",
      products: "பொருட்கள்",
      productName: "பொருள் பெயர்",
      category: "வகை",
      unit: "அலகு",
      hsn: "HSN குறியீடு",
      productType: "பொருள் வகை",
      viewDetails: "விவரங்களைக் காண்க",
      hideDetails: "விவரங்களை மறை",
      regularProducts: "வழக்கமான பொருட்கள்",
      dummyItems: "டம்மி பொருட்கள்",
      itemName: "பொருள் பெயர்",
      quantity: "அளவு",
      price: "விலை",
      noData: "தரவு இல்லை",
      loading: "லோடிங்...",
      error: "தரவை ஏற்றுவதில் பிழை",
      createdBy: "உருவாக்கியவர்",
      notes: "குறிப்புகள்",
      discountType: "தள்ளுபடி வகை",
      none: "இல்லை",
      flat: "நிலையான",
      percentage: "சதவீதம்",
      exportExcel: "எக்செல் ஏற்றுமதி",
    },
  };

  const summary = calculateSummary();
  const exportToExcel = () => {
    const wb = XLSX.utils.book_new();

    // 📘 1️⃣ Bills Summary Sheet
    const billsData = filteredBills.map((bill) => ({
      "Bill ID": bill.bill_id,
      "Customer Name": bill.customer_name,
      "Bill Type": bill.bill_type,
      Subtotal: `₹${bill.subtotal}`,
      Discount: `₹${bill.discount}`,
      Tax: `₹${bill.tax}`,
      Total: `₹${bill.total}`,
      "Payment Method": bill.payment_method,
      "Payment Amount": `₹${bill.payment_amount}`,
      Balance: `₹${bill.balance}`,
      "Payment Status":
        parseFloat(bill.balance) === 0 ? "Full Paid" : "Partial Paid",
      "Payment Date": new Date(bill.payment_date).toLocaleDateString(),
      "Created By": bill.created_by_name,
      "Discount Type": bill.discount_type,
      Notes: bill.notes || "",
      // ✅ removed product count fields (you said you don’t want counts)
    }));

    const wsBills = XLSX.utils.json_to_sheet(billsData);
    XLSX.utils.book_append_sheet(wb, wsBills, "Bills Summary");

    // 📘 2️⃣ Detailed Product + Dummy Items Sheet
    const detailedData = [];

    filteredBills.forEach((bill) => {
      const products = bill.products_detail || bill.products || [];
      const dummyItems = bill.dummyitems || bill.dummy_items || [];

      // ✅ Regular Products (each product = one Excel row)
      products.forEach((product) => {
        detailedData.push({
          "Bill ID": bill.bill_id,
          "Customer Name": bill.customer_name,
          "Bill Type": bill.bill_type,
          "Item Type": "Regular Product",
          "Product ID": product.id || "",
          "Product DB ID": product.product || "",
          "Product Name": product.product_name || product.name || "",
          "Product Name (Tamil)":
            product.product_name_ta || product.name_ta || "",
          Category: product.category_name || "",
          "Category (Tamil)": product.category_name_ta || "",
          "HSN Code": product.hsn_code || "",
          Unit: product.unit || "",
          Quantity: product.quantity || 1,
          Price: `₹${product.price || 0}`,
          "Product Type": product.product_type || "",
          "Bill Subtotal": `₹${bill.subtotal}`,
          "Bill Discount": `₹${bill.discount}`,
          "Bill Tax": `₹${bill.tax}`,
          "Bill Total": `₹${bill.total}`,
          "Payment Method": bill.payment_method,
          "Payment Date": new Date(bill.payment_date).toLocaleDateString(),
          "Payment Status":
            parseFloat(bill.balance) === 0 ? "Full Paid" : "Partial Paid",
          Notes: bill.notes || "",
        });
      });

      // ✅ Dummy Items (each dummy = one Excel row)
      dummyItems.forEach((item) => {
        detailedData.push({
          "Bill ID": bill.bill_id,
          "Customer Name": bill.customer_name,
          "Bill Type": bill.bill_type,
          "Item Type": "Dummy Item",
          "Product ID": "",
          "Product DB ID": "",
          "Product Name": item.productname || item.name || "",
          "Product Name (Tamil)": item.productname_ta || item.name_ta || "",
          Category: item.category_name || "Dummy Item",
          "Category (Tamil)": item.category_name_ta || "",
          "HSN Code": item.hsn_code || "",
          Unit: item.unit || "",
          Quantity: item.quantity || 1,
          Price: `₹${item.price || 0}`,
          "Product Type": item.product_type || "Dummy",
          "Bill Subtotal": `₹${bill.subtotal}`,
          "Bill Discount": `₹${bill.discount}`,
          "Bill Tax": `₹${bill.tax}`,
          "Bill Total": `₹${bill.total}`,
          "Payment Method": bill.payment_method,
          "Payment Date": new Date(bill.payment_date).toLocaleDateString(),
          "Payment Status":
            parseFloat(bill.balance) === 0 ? "Full Paid" : "Partial Paid",
          Notes: bill.notes || "",
        });
      });
    });

    const wsDetails = XLSX.utils.json_to_sheet(detailedData);
    XLSX.utils.book_append_sheet(wb, wsDetails, "All Items Details");

    // 📘 3️⃣ Summary Report
    const summary = calculateSummary();
    const summaryData = [
      {
        "Total Bills": summary.totalBills,
        "Total Sales": `₹${summary.totalSales}`,
        "Total Tax": `₹${summary.totalTax}`,
        "Total Discount": `₹${summary.totalDiscount}`,
        "Total Paid": `₹${summary.totalPaid}`,
        "Total Balance": `₹${summary.totalBalance}`,
        "Report Generated Date": new Date().toLocaleDateString(),
        "Report Generated Time": new Date().toLocaleTimeString(),
      },
    ];
    const wsSummary = XLSX.utils.json_to_sheet(summaryData);
    XLSX.utils.book_append_sheet(wb, wsSummary, "Summary Report");

    // 📘 4️⃣ Export to file
    const fileName = `sales-report-full-details-${
      new Date().toISOString().split("T")[0]
    }.xlsx`;
    XLSX.writeFile(wb, fileName);

    Swal.fire({
      icon: "success",
      title: "Excel Export Successful",
      text: `Report with ${filteredBills.length} bills exported successfully!`,
      timer: 2000,
    });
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
        <div className="sales-report-container">
          <div className="sales-header">
            <h1>{translations[language].title}</h1>
            <div className="export-buttons">
              <button className="btn-export excel" onClick={exportToExcel}>
                📊 {translations[language].exportExcel || "Export Excel"}
              </button>
              <button className="btn-export pdf" onClick={exportToPDF}>
                📄 {translations[language].exportPDF}
              </button>
            </div>
          </div>

          {/* Filters Section */}
          <div className="filters-section">
            <h3>{translations[language].filters}</h3>
            <div className="filters-grid">
              {/* Bill Type */}
              <div className="filter-group">
                <label>{translations[language].billType}</label>
                <select
                  value={filters.billType}
                  onChange={(e) =>
                    handleFilterChange("billType", e.target.value)
                  }
                >
                  <option value="">{translations[language].all}</option>
                  <option value="retail">
                    {translations[language].retail}
                  </option>
                  <option value="wholesale">
                    {translations[language].wholesale}
                  </option>
                </select>
              </div>

              {/* Customer */}
              <div className="filter-group">
                <label>{translations[language].customer}</label>
                <input
                  type="text"
                  value={filters.customer}
                  onChange={(e) =>
                    handleFilterChange("customer", e.target.value)
                  }
                  placeholder={translations[language].customer}
                />
              </div>

              {/* HSN Code */}
              <div className="filter-group">
                <label>{translations[language].hsnCode}</label>
                <input
                  type="text"
                  value={filters.hsnCode}
                  onChange={(e) =>
                    handleFilterChange("hsnCode", e.target.value)
                  }
                  placeholder="Enter HSN code"
                />
              </div>

              {/* Product Type */}
              <div className="filter-group">
                <label>{translations[language].productType}</label>
                <select
                  value={filters.productType}
                  onChange={(e) =>
                    handleFilterChange("productType", e.target.value)
                  }
                >
                  <option value="">{translations[language].all}</option>
                  <option value="agricultural">
                    {translations[language].agricultural}
                  </option>
                  <option value="non_agricultural">
                    {translations[language].nonAgricultural}
                  </option>
                </select>
              </div>

              {/* Payment Status */}
              <div className="filter-group">
                <label>{translations[language].paymentStatus}</label>
                <select
                  value={filters.paymentStatus}
                  onChange={(e) =>
                    handleFilterChange("paymentStatus", e.target.value)
                  }
                >
                  <option value="">{translations[language].all}</option>
                  <option value="full">
                    {translations[language].fullPaid}
                  </option>
                  <option value="partial">
                    {translations[language].partialPaid}
                  </option>
                  <option value="pending">
                    {translations[language].pending}
                  </option>
                </select>
              </div>

              {/* Date Range */}
              <div className="filter-group">
                <label>{translations[language].startDate}</label>
                <input
                  type="date"
                  value={filters.startDate}
                  onChange={(e) =>
                    handleFilterChange("startDate", e.target.value)
                  }
                />
              </div>

              <div className="filter-group">
                <label>{translations[language].endDate}</label>
                <input
                  type="date"
                  value={filters.endDate}
                  onChange={(e) =>
                    handleFilterChange("endDate", e.target.value)
                  }
                />
              </div>

              {/* Month */}
              <div className="filter-group">
                <label>{translations[language].month}</label>
                <select
                  value={filters.month}
                  onChange={(e) => handleFilterChange("month", e.target.value)}
                >
                  <option value="">All</option>
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((month) => (
                    <option key={month} value={month}>
                      {new Date(2000, month - 1).toLocaleString(language, {
                        month: "long",
                      })}
                    </option>
                  ))}
                </select>
              </div>

              {/* Year */}
              <div className="filter-group">
                <label>{translations[language].year}</label>
                <select
                  value={filters.year}
                  onChange={(e) => handleFilterChange("year", e.target.value)}
                >
                  <option value="">All</option>
                  {[2023, 2024, 2025, 2026].map((year) => (
                    <option key={year} value={year}>
                      {year}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <button className="btn-clear" onClick={clearFilters}>
              {translations[language].clearFilters}
            </button>
          </div>

          {/* Summary Section */}
          <div className="summary-section">
            <h3>{translations[language].summary}</h3>
            <div className="summary-cards">
              <div className="summary-card">
                <span className="summary-label">
                  {translations[language].totalBills}
                </span>
                <span className="summary-value">{summary.totalBills}</span>
              </div>
              <div className="summary-card">
                <span className="summary-label">
                  {translations[language].totalSales}
                </span>
                <span className="summary-value">₹{summary.totalSales}</span>
              </div>
              <div className="summary-card">
                <span className="summary-label">
                  {translations[language].totalTax}
                </span>
                <span className="summary-value">₹{summary.totalTax}</span>
              </div>
              <div className="summary-card">
                <span className="summary-label">
                  {translations[language].totalDiscount}
                </span>
                <span className="summary-value">₹{summary.totalDiscount}</span>
              </div>
              <div className="summary-card">
                <span className="summary-label">
                  {translations[language].totalPaid}
                </span>
                <span className="summary-value">₹{summary.totalPaid}</span>
              </div>
              <div className="summary-card">
                <span className="summary-label">
                  {translations[language].totalBalance}
                </span>
                <span className="summary-value">₹{summary.totalBalance}</span>
              </div>
            </div>
          </div>

          {/* Bills List */}
          <div className="bills-section">
            {loading && (
              <div className="loading">{translations[language].loading}</div>
            )}
            {error && (
              <div className="error">
                {translations[language].error}: {error}
              </div>
            )}

            {!loading && !error && (
              <>
                <div className="table-container">
                  <table className="bills-table">
                    <thead>
                      <tr>
                        <th>{translations[language].billId}</th>
                        <th>{translations[language].customerName}</th>
                        <th>{translations[language].billType}</th>
                        <th>{translations[language].subtotal}</th>
                        <th>{translations[language].tax}</th>
                        <th>{translations[language].total}</th>
                        <th>{translations[language].paymentMethod}</th>
                        <th>{translations[language].paymentDate}</th>
                        <th>{translations[language].status}</th>
                        <th>{translations[language].balance}</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {currentItems.map((bill) => (
                        <React.Fragment key={bill.bill_id}>
                          <tr>
                            <td>{bill.bill_id}</td>
                            <td>{bill.customer_name}</td>
                            <td className={`bill-type ${bill.bill_type}`}>
                              {bill.bill_type}
                            </td>
                            <td>₹{bill.subtotal}</td>
                            <td>₹{bill.tax}</td>
                            <td>₹{bill.total}</td>
                            <td>{bill.payment_method}</td>
                            <td>
                              {new Date(bill.payment_date).toLocaleDateString()}
                            </td>
                            <td
                              className={`status ${
                                parseFloat(bill.balance) === 0
                                  ? "completed"
                                  : "pending"
                              }`}
                            >
                              {parseFloat(bill.balance) === 0
                                ? translations[language].fullPaid
                                : translations[language].partialPaid}
                            </td>
                            <td
                              className={
                                parseFloat(bill.balance) > 0
                                  ? "balance-pending"
                                  : "balance-paid"
                              }
                            >
                              ₹{bill.balance}
                            </td>
                            <td>
                              <button
                                className="btn-details"
                                onClick={() => toggleBillDetails(bill.bill_id)}
                              >
                                {expandedBills.has(bill.bill_id)
                                  ? translations[language].hideDetails
                                  : translations[language].viewDetails}
                              </button>
                            </td>
                          </tr>

                          {/* Expanded Bill Details */}
                          {expandedBills.has(bill.bill_id) && (
                            <tr className="bill-details-row">
                              <td colSpan="11">
                                <div className="bill-details">
                                  {/* Bill Information */}
                                  <div className="bill-info">
                                    <h4>
                                      {translations[language].billDetails}
                                    </h4>
                                    <div className="bill-info-grid">
                                      <div className="info-item">
                                        <span className="info-label">
                                          {translations[language].createdBy}:
                                        </span>
                                        <span className="info-value">
                                          {bill.created_by_name}
                                        </span>
                                      </div>
                                      <div className="info-item">
                                        <span className="info-label">
                                          {translations[language].discountType}:
                                        </span>
                                        <span className="info-value">
                                          {bill.discount_type === "none"
                                            ? translations[language].none
                                            : bill.discount_type === "flat"
                                            ? translations[language].flat
                                            : bill.discount_type ===
                                              "percentage"
                                            ? translations[language].percentage
                                            : bill.discount_type}
                                        </span>
                                      </div>
                                      <div className="info-item">
                                        <span className="info-label">
                                          {translations[language].discount}:
                                        </span>
                                        <span className="info-value">
                                          ₹{bill.discount}
                                        </span>
                                      </div>
                                      {bill.notes && (
                                        <div className="info-item full-width">
                                          <span className="info-label">
                                            {translations[language].notes}:
                                          </span>
                                          <span className="info-value">
                                            {bill.notes}
                                          </span>
                                        </div>
                                      )}
                                    </div>
                                  </div>

                                  {/* Regular Products */}
                                  {bill.products_detail.length > 0 && (
                                    <div className="products-section">
                                      <h5>
                                        {translations[language].regularProducts}
                                      </h5>
                                      <table className="products-table">
                                        <thead>
                                          <tr>
                                            <th>
                                              {
                                                translations[language]
                                                  .productName
                                              }
                                            </th>
                                            <th>
                                              {translations[language].category}
                                            </th>
                                            <th>
                                              {translations[language].hsn}
                                            </th>
                                            <th>
                                              {translations[language].quantity}
                                            </th>
                                            <th>
                                              {translations[language].unit}
                                            </th>
                                            <th>
                                              {translations[language].price}
                                            </th>
                                            <th>
                                              {
                                                translations[language]
                                                  .productType
                                              }
                                            </th>
                                          </tr>
                                        </thead>
                                        <tbody>
                                          {bill.products_detail.map(
                                            (product) => (
                                              <tr key={product.id}>
                                                <td>
                                                  <div className="product-name">
                                                    <div>
                                                      {product.product_name}
                                                    </div>
                                                    {product.product_name_ta && (
                                                      <div className="product-name-ta">
                                                        {
                                                          product.product_name_ta
                                                        }
                                                      </div>
                                                    )}
                                                  </div>
                                                </td>
                                                <td>
                                                  <div className="category-name">
                                                    <div>
                                                      {product.category_name}
                                                    </div>
                                                    {product.category_name_ta && (
                                                      <div className="category-name-ta">
                                                        {
                                                          product.category_name_ta
                                                        }
                                                      </div>
                                                    )}
                                                  </div>
                                                </td>
                                                <td>{product.hsn_code}</td>
                                                <td>{product.quantity}</td>
                                                <td>{product.unit}</td>
                                                <td>₹{product.price}</td>
                                                <td
                                                  className={`product-type ${product.product_type}`}
                                                >
                                                  {product.product_type ===
                                                  "agricultural"
                                                    ? translations[language]
                                                        .agricultural
                                                    : translations[language]
                                                        .nonAgricultural}
                                                </td>
                                              </tr>
                                            )
                                          )}
                                        </tbody>
                                      </table>
                                    </div>
                                  )}

                                  {/* Dummy Items */}
                                  {bill.dummyitems &&
                                    bill.dummyitems.length > 0 && (
                                      <div className="dummy-items-section">
                                        <h5>
                                          {translations[language].dummyItems}
                                        </h5>
                                        <table className="dummy-items-table">
                                          <thead>
                                            <tr>
                                              <th>
                                                {
                                                  translations[language]
                                                    .itemName
                                                }
                                              </th>
                                              <th>
                                                {
                                                  translations[language]
                                                    .quantity
                                                }
                                              </th>
                                              <th>
                                                {translations[language].unit}
                                              </th>
                                              <th>
                                                {translations[language].price}
                                              </th>
                                            </tr>
                                          </thead>
                                          <tbody>
                                            {bill.dummyitems.map(
                                              (dummy, index) => (
                                                <tr key={dummy.id || index}>
                                                  <td>
                                                    <div className="dummy-item-name">
                                                      <div>
                                                        {dummy.productname}
                                                      </div>
                                                      {dummy.productname_ta && (
                                                        <div className="dummy-item-name-ta">
                                                          {dummy.productname_ta}
                                                        </div>
                                                      )}
                                                    </div>
                                                  </td>
                                                  <td>{dummy.quantity}</td>
                                                  <td>
                                                    <div className="dummy-unit">
                                                      <div>{dummy.unit}</div>
                                                      {dummy.unit_ta && (
                                                        <div className="dummy-unit-ta">
                                                          {dummy.unit_ta}
                                                        </div>
                                                      )}
                                                    </div>
                                                  </td>
                                                  <td>₹{dummy.price}</td>
                                                </tr>
                                              )
                                            )}
                                          </tbody>
                                        </table>
                                      </div>
                                    )}

                                  {/* No items message */}
                                  {bill.products_detail.length === 0 &&
                                    (!bill.dummyitems ||
                                      bill.dummyitems.length === 0) && (
                                      <div className="no-items">
                                        {translations[language].noData}
                                      </div>
                                    )}
                                </div>
                              </td>
                            </tr>
                          )}
                        </React.Fragment>
                      ))}
                    </tbody>
                  </table>
                </div>

                {currentItems.length === 0 && (
                  <div className="no-data">{translations[language].noData}</div>
                )}

                {/* Pagination */}
                {filteredBills.length > 0 && (
                  <div className="pagination">
                    <div className="pagination-controls">
                      <button
                        disabled={pagination.currentPage === 1}
                        onClick={() =>
                          handlePageChange(pagination.currentPage - 1)
                        }
                      >
                        Previous
                      </button>

                      <span>
                        Page {pagination.currentPage} of {totalPages}
                      </span>

                      <button
                        disabled={pagination.currentPage === totalPages}
                        onClick={() =>
                          handlePageChange(pagination.currentPage + 1)
                        }
                      >
                        Next
                      </button>
                    </div>

                    <div className="page-size">
                      <select
                        value={pagination.itemsPerPage}
                        onChange={(e) =>
                          handleItemsPerPageChange(parseInt(e.target.value))
                        }
                      >
                        {pagination.pageSizeOptions.map((size) => (
                          <option key={size} value={size}>
                            {size} per page
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Customesalesreport;
