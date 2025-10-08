// import React, { useEffect, useState, useContext } from "react";
// import { useNavigate } from "react-router-dom";
// import Swal from "sweetalert2";
// import Header from "../../mainpages/Header";
// import Sidenav from "../../mainpages/Sidenav";
// import { LanguageContext } from "../../../LanguageContext";
// import "./Customer.css";

// const Customerlist = () => {
//   // Layout state
//   const [isCollapsed, setIsCollapsed] = useState(false);
//   const [isMobileView, setIsMobileView] = useState(false);
//   const [isMobileSidebarVisible, setIsMobileSidebarVisible] = useState(false);

//   // Data state
//   const [customers, setCustomers] = useState([]);
//   const [filteredCustomers, setFilteredCustomers] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const navigate = useNavigate();
//   const { language } = useContext(LanguageContext);

//   // Filter states
//   const [filters, setFilters] = useState({
//     customerType: "",
//     searchName: "",
//     searchPhone: "",
//     fromDate: "",
//     toDate: "",
//   });

//   // Translations
//   const translations = {
//     en: {
//       title: "Customer List",
//       addButton: "Add New Customer",
//       id: "ID",
//       name: "Name",
//       type: "Type",
//       email: "Email",
//       phone: "Phone",
//       address: "Address",
//       delivery: "Delivery",
//       gst: "GST",
//       created: "Created At",
//       actions: "Actions",
//       retail: "Retail",
//       wholesale: "Wholesale",
//       edit: "Edit",
//       delete: "Delete",
//       noData: "No customers found",
//       loading: "Loading...",
//       deleteConfirm: "Are you sure?",
//       deleteConfirmText: "You won't be able to revert this!",
//       deleteSuccess: "Deleted!",
//       deleteSuccessText: "Customer has been deleted.",
//       error: "Error",
//       filters: "Filters",
//       allTypes: "All Types",
//       searchByName: "Search by Name",
//       searchByPhone: "Search by Phone",
//       fromDate: "From Date",
//       toDate: "To Date",
//       clearFilters: "Clear Filters",
//     },
//     ta: {
//       title: "வாடிக்கையாளர் பட்டியல்",
//       addButton: "புதிய வாடிக்கையாளரைச் சேர்க்கவும்",
//       id: "ஐடி",
//       name: "பெயர்",
//       type: "வகை",
//       email: "மின்னஞ்சல்",
//       phone: "தொலைபேசி",
//       address: "முகவரி",
//       delivery: "டெலிவரி",
//       gst: "ஜிஎஸ்டி",
//       created: "உருவாக்கப்பட்ட தேதி",
//       actions: "செயல்கள்",
//       retail: "சில்லறை",
//       wholesale: "மொத்த விற்பனை",
//       edit: "திருத்து",
//       delete: "நீக்கு",
//       noData: "வாடிக்கையாளர்கள் எதுவும் கிடைக்கவில்லை",
//       loading: "ஏற்றுகிறது...",
//       deleteConfirm: "நீக்கவா?",
//       deleteConfirmText: "இதை மீண்டும் மீட்க முடியாது!",
//       deleteSuccess: "நீக்கப்பட்டது!",
//       deleteSuccessText: "வாடிக்கையாளர் நீக்கப்பட்டது.",
//       error: "பிழை",
//       filters: "வடிகட்டிகள்",
//       allTypes: "அனைத்து வகைகள்",
//       searchByName: "பெயரால் தேடுக",
//       searchByPhone: "தொலைபேசி மூலம் தேடுக",
//       fromDate: "தொடக்கம் தேதி",
//       toDate: "இறுதி தேதி",
//       clearFilters: "வடிகட்டிகளை அழி",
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

//   // Fetch customers data
//   useEffect(() => {
//     const fetchCustomers = async () => {
//       try {
//         setLoading(true);
//         const token = localStorage.getItem("access");
//         const branchId = localStorage.getItem("branch_id") || "";
//         const url = `https://bill.shiaamalastore.com/api/api/customer/list/branch_id=${branchId}/`;

//         const response = await fetch(url, {
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         });

//         if (response.ok) {
//           const data = await response.json();
//           setCustomers(data);
//           setFilteredCustomers(data); // Initialize filtered customers
//         } else {
//           throw new Error("Failed to fetch customers");
//         }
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

//     fetchCustomers();
//   }, [language]);

//   // Apply filters whenever filters or customers change
//   useEffect(() => {
//     const filtered = customers.filter((customer) => {
//       // Filter by customer type
//       if (
//         filters.customerType &&
//         customer.customer_type !== filters.customerType
//       ) {
//         return false;
//       }

//       // Filter by name (supports both English and Tamil names)
//       if (filters.searchName) {
//         const customerName = customer.name?.toLowerCase() || "";
//         const customerNameTa = customer.name_ta?.toLowerCase() || "";
//         const searchTerm = filters.searchName.toLowerCase();
//         if (
//           !customerName.includes(searchTerm) &&
//           !customerNameTa.includes(searchTerm)
//         ) {
//           return false;
//         }
//       }

//       // Filter by phone number
//       if (
//         filters.searchPhone &&
//         !customer.phone.includes(filters.searchPhone)
//       ) {
//         return false;
//       }

//       // Filter by date range
//       if (filters.fromDate || filters.toDate) {
//         const customerDate = new Date(customer.created_at);
//         const fromDate = filters.fromDate ? new Date(filters.fromDate) : null;
//         const toDate = filters.toDate ? new Date(filters.toDate) : null;

//         if (fromDate && customerDate < fromDate) return false;
//         if (toDate && customerDate > toDate) return false;
//       }

//       return true;
//     });

//     setFilteredCustomers(filtered);
//   }, [customers, filters]);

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
//       searchName: "",
//       searchPhone: "",
//       fromDate: "",
//       toDate: "",
//     });
//   };

//   // Handle edit customer
//   const handleEdit = (customerId) => {
//     const branchId = localStorage.getItem("branch_id") || "";
//     navigate(`/customeredit/${branchId}/${customerId}`);
//   };

//   // Handle delete customer
//   const handleDelete = async (customerId) => {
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
//           `https://bill.shiaamalastore.com/api/api/customer/delete/${customerId}/`,
//           {
//             method: "DELETE",
//             headers: {
//               Authorization: `Bearer ${token}`,
//             },
//           }
//         );

//         if (response.ok) {
//           setCustomers(customers.filter((cust) => cust.id !== customerId));
//           Swal.fire(
//             translations[language].deleteSuccess,
//             translations[language].deleteSuccessText,
//             "success"
//           );
//         } else {
//           const errorData = await response.json();
//           throw new Error(errorData.detail || "Failed to delete customer");
//         }
//       }
//     } catch (error) {
//       Swal.fire(translations[language].error, error.message, "error");
//     }
//   };

//   // Get translated name based on language
//   const getTranslatedName = (customer) => {
//     return language === "ta" && customer.name_ta
//       ? customer.name_ta
//       : customer.name;
//   };

//   // Get translated address based on language
//   const getTranslatedAddress = (customer) => {
//     return language === "ta" && customer.address_ta
//       ? customer.address_ta
//       : customer.address;
//   };

//   // Get translated delivery info based on language
//   const getTranslatedDelivery = (customer) => {
//     if (language === "ta") {
//       return `${customer.delivery_name_ta || customer.delivery_name} (${
//         customer.delivery_address_ta || customer.delivery_address
//       })`;
//     }
//     return `${customer.delivery_name} (${customer.delivery_address})`;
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
//         <div className="customer-list-container">
//           <div className="customer-header">
//             <h1>{translations[language].title}</h1>
//             <button
//               className="add-customer-btn"
//               onClick={() => navigate("/customeradd")}
//             >
//               {translations[language].addButton}
//             </button>
//           </div>

//           {/* Filter Section */}
//           <div className="filter-section">
//             <h3>{translations[language].filters}</h3>
//             <div className="filter-grid">
//               {/* Customer Type Filter */}
//               <div className="filter-group">
//                 <label>{translations[language].type}</label>
//                 <select
//                   name="customerType"
//                   value={filters.customerType}
//                   onChange={handleFilterChange}
//                 >
//                   <option value="">{translations[language].allTypes}</option>
//                   <option value="retail">
//                     {translations[language].retail}
//                   </option>
//                   <option value="wholesale">
//                     {translations[language].wholesale}
//                   </option>
//                 </select>
//               </div>

//               {/* Name Search */}
//               <div className="filter-group">
//                 <label>{translations[language].searchByName}</label>
//                 <input
//                   type="text"
//                   name="searchName"
//                   value={filters.searchName}
//                   onChange={handleFilterChange}
//                   placeholder={translations[language].searchByName}
//                 />
//               </div>

//               {/* Phone Search */}
//               <div className="filter-group">
//                 <label>{translations[language].searchByPhone}</label>
//                 <input
//                   type="text"
//                   name="searchPhone"
//                   value={filters.searchPhone}
//                   onChange={handleFilterChange}
//                   placeholder={translations[language].searchByPhone}
//                 />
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
//             <div className="customer-table-container">
//               <table className="customer-table">
//                 <thead>
//                   <tr>
//                     <th>{translations[language].id}</th>
//                     <th>{translations[language].name}</th>
//                     <th>{translations[language].type}</th>
//                     <th>{translations[language].email}</th>
//                     <th>{translations[language].phone}</th>
//                     <th>{translations[language].address}</th>
//                     <th>{translations[language].delivery}</th>
//                     <th>{translations[language].gst}</th>
//                     <th>{translations[language].created}</th>
//                     <th>{translations[language].actions}</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {filteredCustomers.length > 0 ? (
//                     filteredCustomers.map((customer) => (
//                       <tr key={customer.id}>
//                         <td>{customer.id}</td>
//                         <td>{getTranslatedName(customer)}</td>
//                         <td>
//                           {customer.customer_type === "retail"
//                             ? translations[language].retail
//                             : translations[language].wholesale}
//                         </td>
//                         <td>{customer.email || "-"}</td>
//                         <td>{customer.phone}</td>
//                         <td>{getTranslatedAddress(customer)}</td>
//                         <td>{getTranslatedDelivery(customer)}</td>
//                         <td>{customer.gst || "-"}</td>
//                         <td>
//                           {new Date(customer.created_at).toLocaleDateString()}
//                         </td>
//                         <td className="actions">
//                           <button
//                             className="edit-btn"
//                             onClick={() => handleEdit(customer.id)}
//                           >
//                             {translations[language].edit}
//                           </button>
//                           <button
//                             className="delete-btn"
//                             onClick={() => handleDelete(customer.id)}
//                           >
//                             {translations[language].delete}
//                           </button>
//                         </td>
//                       </tr>
//                     ))
//                   ) : (
//                     <tr>
//                       <td colSpan="10" className="no-data">
//                         {translations[language].noData}
//                       </td>
//                     </tr>
//                   )}
//                 </tbody>
//               </table>
//             </div>
//           )}
//         </div>
//       </main>
//     </div>
//   );
// };

// export default Customerlist;

import React, { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import Header from "../../mainpages/Header";
import Sidenav from "../../mainpages/Sidenav";
import { LanguageContext } from "../../../LanguageContext";
import * as XLSX from "xlsx";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import "./Customer.css";

const Customerlist = () => {
  // Layout state
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileView, setIsMobileView] = useState(false);
  const [isMobileSidebarVisible, setIsMobileSidebarVisible] = useState(false);

  // Data state
  const [customers, setCustomers] = useState([]);
  const [filteredCustomers, setFilteredCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { language } = useContext(LanguageContext);

  // Filter states
  const [filters, setFilters] = useState({
    customerType: "",
    searchName: "",
    searchPhone: "",
    fromDate: "",
    toDate: "",
  });

  // Translations
  const translations = {
    en: {
      title: "Customer List",
      addButton: "Add New Customer",
      id: "ID",
      sno: "S.No",
      name: "Name",
      type: "Type",
      email: "Email",
      phone: "Phone",
      address: "Address",
      delivery: "Delivery",
      gst: "GST",
      created: "Created At",
      actions: "Actions",
      retail: "Retail",
      wholesale: "Wholesale",
      edit: "Edit",
      delete: "Delete",
      noData: "No customers found",
      loading: "Loading...",
      deleteConfirm: "Are you sure?",
      deleteConfirmText: "You won't be able to revert this!",
      deleteSuccess: "Deleted!",
      deleteSuccessText: "Customer has been deleted.",
      error: "Error",
      filters: "Filters",
      allTypes: "All Types",
      searchByName: "Search by Name",
      searchByPhone: "Search by Phone",
      fromDate: "From Date",
      toDate: "To Date",
      clearFilters: "Clear Filters",
      exportExcel: "Export to Excel",
      exportPDF: "Export to PDF",
      exportedFileName: "customers",
      status: "Status",
      active: "Active",
      inactive: "Inactive",
    },
    ta: {
      title: "வாடிக்கையாளர் பட்டியல்",
      addButton: "புதிய வாடிக்கையாளரைச் சேர்க்கவும்",
      id: "ஐடி",
      sno: "வரிசை எண்",
      name: "பெயர்",
      type: "வகை",
      email: "மின்னஞ்சல்",
      phone: "தொலைபேசி",
      address: "முகவரி",
      delivery: "டெலிவரி",
      gst: "ஜிஎஸ்டி",
      created: "உருவாக்கப்பட்ட தேதி",
      actions: "செயல்கள்",
      retail: "சில்லறை",
      wholesale: "மொத்த விற்பனை",
      edit: "திருத்து",
      delete: "நீக்கு",
      noData: "வாடிக்கையாளர்கள் எதுவும் கிடைக்கவில்லை",
      loading: "ஏற்றுகிறது...",
      deleteConfirm: "நீக்கவா?",
      deleteConfirmText: "இதை மீண்டும் மீட்க முடியாது!",
      deleteSuccess: "நீக்கப்பட்டது!",
      deleteSuccessText: "வாடிக்கையாளர் நீக்கப்பட்டது.",
      error: "பிழை",
      filters: "வடிகட்டிகள்",
      allTypes: "அனைத்து வகைகள்",
      searchByName: "பெயரால் தேடுக",
      searchByPhone: "தொலைபேசி மூலம் தேடுக",
      fromDate: "தொடக்கம் தேதி",
      toDate: "இறுதி தேதி",
      clearFilters: "வடிகட்டிகளை அழி",
      exportExcel: "எக்செல் ஏற்றுமதி",
      exportPDF: "PDF ஏற்றுமதி",
      exportedFileName: "வாடிக்கையாளர்கள்",
      status: "நிலை",
      active: "செயலில்",
      inactive: "செயலற்ற",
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

  // Fetch customers data
  useEffect(() => {
    const fetchCustomers = async () => {
      try {
        setLoading(true);
        const token = localStorage.getItem("access");
        const branchId = localStorage.getItem("branch_id") || "";
        const url = `https://bill.shiaamalastore.com/api/api/customer/list/branch_id=${branchId}/`;

        const response = await fetch(url, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (response.ok) {
          const data = await response.json();
          setCustomers(data);
          setFilteredCustomers(data); // Initialize filtered customers
        } else {
          throw new Error("Failed to fetch customers");
        }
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

    fetchCustomers();
  }, [language]);

  // Apply filters whenever filters or customers change
  useEffect(() => {
    const filtered = customers.filter((customer) => {
      // Filter by customer type
      if (
        filters.customerType &&
        customer.customer_type !== filters.customerType
      ) {
        return false;
      }

      // Filter by name (supports both English and Tamil names)
      if (filters.searchName) {
        const customerName = customer.name?.toLowerCase() || "";
        const customerNameTa = customer.name_ta?.toLowerCase() || "";
        const searchTerm = filters.searchName.toLowerCase();
        if (
          !customerName.includes(searchTerm) &&
          !customerNameTa.includes(searchTerm)
        ) {
          return false;
        }
      }

      // Filter by phone number
      if (
        filters.searchPhone &&
        !customer.phone.includes(filters.searchPhone)
      ) {
        return false;
      }

      // Filter by date range
      if (filters.fromDate || filters.toDate) {
        const customerDate = new Date(customer.created_at);
        const fromDate = filters.fromDate ? new Date(filters.fromDate) : null;
        const toDate = filters.toDate ? new Date(filters.toDate) : null;

        if (fromDate && customerDate < fromDate) return false;
        if (toDate && customerDate > toDate) return false;
      }

      return true;
    });

    setFilteredCustomers(filtered);
  }, [customers, filters]);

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
      searchName: "",
      searchPhone: "",
      fromDate: "",
      toDate: "",
    });
  };

  // Handle edit customer
  const handleEdit = (customerId) => {
    const branchId = localStorage.getItem("branch_id") || "";
    navigate(`/customeredit/${branchId}/${customerId}`);
  };

  // Handle delete customer
  const handleDelete = async (customerId) => {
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
          `https://bill.shiaamalastore.com/api/api/customer/delete/${customerId}/`,
          {
            method: "DELETE",
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (response.ok) {
          setCustomers(customers.filter((cust) => cust.id !== customerId));
          Swal.fire(
            translations[language].deleteSuccess,
            translations[language].deleteSuccessText,
            "success"
          );
        } else {
          const errorData = await response.json();
          throw new Error(errorData.detail || "Failed to delete customer");
        }
      }
    } catch (error) {
      Swal.fire(translations[language].error, error.message, "error");
    }
  };

  // Get translated name based on language
  const getTranslatedName = (customer) => {
    return language === "ta" && customer.name_ta
      ? customer.name_ta
      : customer.name;
  };

  // Get translated address based on language
  const getTranslatedAddress = (customer) => {
    return language === "ta" && customer.address_ta
      ? customer.address_ta
      : customer.address;
  };

  // Get translated delivery info based on language
  const getTranslatedDelivery = (customer) => {
    if (language === "ta") {
      return `${customer.delivery_name_ta || customer.delivery_name} (${
        customer.delivery_address_ta || customer.delivery_address
      })`;
    }
    return `${customer.delivery_name} (${customer.delivery_address})`;
  };

  // Export to Excel function
  const exportToExcel = () => {
    const fileName = `${translations[language].exportedFileName}_${new Date()
      .toISOString()
      .slice(0, 10)}.xlsx`;

    const dataForExport = filteredCustomers.map((customer, index) => ({
      [translations[language].sno]: index + 1,
      [translations[language].id]: customer.id,
      [translations[language].name]: getTranslatedName(customer),
      [translations[language].type]:
        customer.customer_type === "retail"
          ? translations[language].retail
          : translations[language].wholesale,
      [translations[language].email]: customer.email || "-",
      [translations[language].phone]: customer.phone,
      [translations[language].address]: getTranslatedAddress(customer),
      [translations[language].delivery]: getTranslatedDelivery(customer),
      [translations[language].gst]: customer.gst || "-",
      [translations[language].created]: new Date(
        customer.created_at
      ).toLocaleDateString(),
      [translations[language].status]: customer.is_active
        ? translations[language].active
        : translations[language].inactive,
    }));

    const ws = XLSX.utils.json_to_sheet(dataForExport);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Customers");
    XLSX.writeFile(wb, fileName);
  };

  // Export to PDF function
  const exportToPDF = () => {
    const doc = new jsPDF();
    const fileName = `${translations[language].exportedFileName}_${new Date()
      .toISOString()
      .slice(0, 10)}.pdf`;

    // Title
    doc.setFontSize(18);
    doc.text(translations[language].title, 14, 15);
    doc.setFontSize(11);
    doc.setTextColor(100);
    doc.text(`Exported on: ${new Date().toLocaleString()}`, 14, 22);

    // Prepare table data
    const headers = [
      translations[language].sno,
      translations[language].id,
      translations[language].name,
      translations[language].type,
      translations[language].phone,
      translations[language].email,
      translations[language].status,
    ];

    const data = filteredCustomers.map((customer, index) => [
      index + 1,
      customer.id,
      getTranslatedName(customer),
      customer.customer_type === "retail"
        ? translations[language].retail
        : translations[language].wholesale,
      customer.phone,
      customer.email || "-",
      customer.is_active
        ? translations[language].active
        : translations[language].inactive,
    ]);

    // Add table
    autoTable(doc, {
      head: [headers],
      body: data,
      startY: 25,
      styles: {
        fontSize: 8,
        cellPadding: 2,
      },
      headStyles: {
        fillColor: [41, 128, 185],
        textColor: 255,
        fontStyle: "bold",
      },
      alternateRowStyles: {
        fillColor: [245, 245, 245],
      },
      columnStyles: {
        0: { cellWidth: 10 }, // S.No
        1: { cellWidth: 15 }, // ID
        2: { cellWidth: 30 }, // Name
        3: { cellWidth: 20 }, // Type
        4: { cellWidth: 25 }, // Phone
        5: { cellWidth: 30 }, // Email
        6: { cellWidth: 20 }, // Status
      },
      margin: { left: 10 },
    });

    doc.save(fileName);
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
        <div className="customer-list-container">
          <div className="customer-header">
            <h1>{translations[language].title}</h1>
            <div className="header-actions">
              <button
                className="add-customer-btn"
                onClick={() => navigate("/customeradd")}
              >
                {translations[language].addButton}
              </button>
            </div>
          </div>

          {/* Filter Section */}
          <div className="filter-section">
            <h3>{translations[language].filters}</h3>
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

              {/* Phone Search */}
              <div className="filter-group">
                <label>{translations[language].searchByPhone}</label>
                <input
                  type="text"
                  name="searchPhone"
                  value={filters.searchPhone}
                  onChange={handleFilterChange}
                  placeholder={translations[language].searchByPhone}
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
              {/* <div className="export-buttons"> */}
              <div className="export-button">
                <button
                  className="customer-export-btn-excel excel"
                  onClick={exportToExcel}
                >
                  {translations[language].exportExcel}
                </button>
              </div>
              <div className="export-button">
                <button
                  className="customer-export-btn-pdf pdf"
                  onClick={exportToPDF}
                >
                  {translations[language].exportPDF}
                </button>
              </div>
              {/* </div> */}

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
            <div className="customer-table-container">
              <table className="customer-table">
                <thead>
                  <tr>
                    <th>{translations[language].sno}</th>
                    <th>{translations[language].id}</th>
                    <th>{translations[language].name}</th>
                    <th>{translations[language].type}</th>
                    <th>{translations[language].email}</th>
                    <th>{translations[language].phone}</th>
                    <th>{translations[language].address}</th>
                    <th>{translations[language].status}</th>
                    <th>{translations[language].actions}</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredCustomers.length > 0 ? (
                    filteredCustomers.map((customer, index) => (
                      <tr key={customer.id}>
                        <td>{index + 1}</td>
                        <td>{customer.id}</td>
                        <td>{getTranslatedName(customer)}</td>
                        <td>
                          {customer.customer_type === "retail"
                            ? translations[language].retail
                            : translations[language].wholesale}
                        </td>
                        <td>{customer.email || "-"}</td>
                        <td>{customer.phone}</td>
                        <td>{getTranslatedAddress(customer)}</td>
                        <td>
                          <span
                            className={`status-badge ${
                              customer.is_active ? "active" : "inactive"
                            }`}
                          >
                            {customer.is_active
                              ? translations[language].active
                              : translations[language].inactive}
                          </span>
                        </td>
                        <td className="actions">
                          <button
                            className="edit-btn"
                            onClick={() => handleEdit(customer.id)}
                          >
                            {translations[language].edit}
                          </button>
                          <button
                            className="delete-btn"
                            onClick={() => handleDelete(customer.id)}
                          >
                            {translations[language].delete}
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="9" className="no-data">
                        {translations[language].noData}
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Customerlist;
