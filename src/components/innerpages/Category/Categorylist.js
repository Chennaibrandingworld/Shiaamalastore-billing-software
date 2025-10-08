// // import React, { useEffect, useState, useContext } from "react";
// // import { Link, useNavigate } from "react-router-dom";
// // import Swal from "sweetalert2";
// // import Header from "../../mainpages/Header";
// // import Sidenav from "../../mainpages/Sidenav";
// // import { LanguageContext } from "../../../LanguageContext";
// // import "./Category.css";

// // const Categorylist = () => {
// //   // Layout state
// //   const [isCollapsed, setIsCollapsed] = useState(false);
// //   const [isMobileView, setIsMobileView] = useState(false);
// //   const [isMobileSidebarVisible, setIsMobileSidebarVisible] = useState(false);

// //   // Data state
// //   const [categories, setCategories] = useState([]);
// //   const [loading, setLoading] = useState(true);
// //   const navigate = useNavigate();
// //   const { language } = useContext(LanguageContext);

// //   const translations = {
// //     en: {
// //       title: "Category List",
// //       addButton: "Add New Category",
// //       id: "ID",
// //       name: "Name",
// //       branch: "Branch",
// //       status: "Status",
// //       created: "Created At",
// //       actions: "Actions",
// //       active: "Active",
// //       inactive: "Inactive",
// //       edit: "Edit",
// //       delete: "Delete",
// //       noData: "No categories found",
// //       loading: "Loading...",
// //       deleteConfirm: "Are you sure?",
// //       deleteConfirmText: "You won't be able to revert this!",
// //       deleteSuccess: "Deleted!",
// //       deleteSuccessText: "Category has been deleted.",
// //       error: "Error",
// //     },
// //     ta: {
// //       title: "வகை பட்டியல்",
// //       addButton: "புதிய வகையைச் சேர்க்கவும்",
// //       id: "ஐடி",
// //       name: "பெயர்",
// //       branch: "கிளை",
// //       status: "நிலை",
// //       created: "உருவாக்கப்பட்ட தேதி",
// //       actions: "செயல்கள்",
// //       active: "செயலில்",
// //       inactive: "செயலற்ற",
// //       edit: "திருத்து",
// //       delete: "நீக்கு",
// //       noData: "வகைகள் எதுவும் கிடைக்கவில்லை",
// //       loading: "ஏற்றுகிறது...",
// //       deleteConfirm: "நீக்கவா?",
// //       deleteConfirmText: "இதை மீண்டும் மீட்க முடியாது!",
// //       deleteSuccess: "நீக்கப்பட்டது!",
// //       deleteSuccessText: "வகை நீக்கப்பட்டது.",
// //       error: "பிழை",
// //     },
// //   };

// //   useEffect(() => {
// //     const handleResize = () => {
// //       const mobile = window.innerWidth <= 768;
// //       setIsMobileView(mobile);
// //       if (mobile) setIsCollapsed(false);
// //       else setIsMobileSidebarVisible(false);
// //     };

// //     window.addEventListener("resize", handleResize);
// //     handleResize();
// //     return () => window.removeEventListener("resize", handleResize);
// //   }, []);

// //   const toggleSidebar = () => {
// //     if (isMobileView) setIsMobileSidebarVisible((prev) => !prev);
// //     else setIsCollapsed((prev) => !prev);
// //   };

// //   const closeMobileSidebar = () => setIsMobileSidebarVisible(false);

// //   useEffect(() => {
// //     const fetchCategories = async () => {
// //       try {
// //         const token = localStorage.getItem("access");
// //         const branchId = localStorage.getItem("branch_id") || "";
// //         let url = "https://bill.shiaamalastore.com/api/api/category-list/";

// //         if (branchId) {
// //           url += `branch_id=${branchId}/`;
// //         }

// //         const response = await fetch(url, {
// //           headers: {
// //             Authorization: `Bearer ${token}`,
// //           },
// //         });

// //         if (response.ok) {
// //           const data = await response.json();
// //           setCategories(data);
// //         } else {
// //           throw new Error("Failed to fetch categories");
// //         }
// //       } catch (error) {
// //         Swal.fire({
// //           title: translations[language].error,
// //           text: error.message,
// //           icon: "error",
// //         });
// //       } finally {
// //         setLoading(false);
// //       }
// //     };

// //     fetchCategories();
// //   }, [language]);

// //   // Updated handleEdit function with proper redirect
// //   const handleEdit = (categoryId) => {
// //     const branchId = localStorage.getItem("branch_id") || "";
// //     navigate(`/categoryedit/${branchId}/${categoryId}`);
// //   };

// //   // Updated handleDelete function with branch_id
// //   const handleDelete = async (categoryId) => {
// //     try {
// //       const result = await Swal.fire({
// //         title: translations[language].deleteConfirm,
// //         text: translations[language].deleteConfirmText,
// //         icon: "warning",
// //         showCancelButton: true,
// //         confirmButtonColor: "#3085d6",
// //         cancelButtonColor: "#d33",
// //         confirmButtonText: translations[language].delete,
// //       });

// //       if (result.isConfirmed) {
// //         const token = localStorage.getItem("access");
// //         const branchId = localStorage.getItem("branch_id") || "";

// //         const response = await fetch(
// //           `https://bill.shiaamalastore.com/api/api/category-delete/${branchId}/${categoryId}/`,
// //           {
// //             method: "DELETE",
// //             headers: {
// //               Authorization: `Bearer ${token}`,
// //             },
// //           }
// //         );

// //         if (response.ok) {
// //           setCategories(categories.filter((cat) => cat.id !== categoryId));
// //           Swal.fire(
// //             translations[language].deleteSuccess,
// //             translations[language].deleteSuccessText,
// //             "success"
// //           );
// //         } else {
// //           throw new Error("Failed to delete category");
// //         }
// //       }
// //     } catch (error) {
// //       Swal.fire(translations[language].error, error.message, "error");
// //     }
// //   };

// //   const getTranslatedName = (category) => {
// //     return language === "ta" ? category.name_ta : category.name;
// //   };

// //   return (
// //     <div className="admin-container">
// //       <Header
// //         isCollapsed={isCollapsed}
// //         setIsCollapsed={toggleSidebar}
// //         isMobile={isMobileView}
// //         isMobileSidebarVisible={isMobileSidebarVisible}
// //       />

// //       <Sidenav
// //         isCollapsed={!isMobileView && isCollapsed}
// //         isMobileVisible={isMobileSidebarVisible}
// //         closeMobileSidebar={closeMobileSidebar}
// //       />

// //       <main
// //         className={`admin-main ${
// //           !isMobileView && isCollapsed ? "collapsed" : ""
// //         }`}
// //       >
// //         <div className="category-list-container">
// //           <div className="category-header">
// //             <h1>{translations[language].title}</h1>
// //             <button
// //               className="add-category-btn"
// //               onClick={() => navigate("/categoryadd")}
// //             >
// //               {translations[language].addButton}
// //             </button>
// //           </div>

// //           {loading ? (
// //             <div className="loading-spinner">
// //               {translations[language].loading}
// //             </div>
// //           ) : (
// //             <div className="category-table-container">
// //               <table className="category-table">
// //                 <thead>
// //                   <tr>
// //                     <th>{translations[language].id}</th>
// //                     <th>{translations[language].name}</th>
// //                     <th>{translations[language].branch}</th>
// //                     <th>{translations[language].status}</th>
// //                     <th>{translations[language].created}</th>
// //                     <th>{translations[language].actions}</th>
// //                   </tr>
// //                 </thead>
// //                 <tbody>
// //                   {categories.length > 0 ? (
// //                     categories.map((category) => (
// //                       <tr key={category.id}>
// //                         <td>{category.id}</td>
// //                         <td>{getTranslatedName(category)}</td>
// //                         <td>
// //                           {category.branch ||
// //                             translations[language].allBranches}
// //                         </td>
// //                         <td>
// //                           <span
// //                             className={`status-badge ${
// //                               category.is_active ? "active" : "inactive"
// //                             }`}
// //                           >
// //                             {category.is_active
// //                               ? translations[language].active
// //                               : translations[language].inactive}
// //                           </span>
// //                         </td>
// //                         <td>
// //                           {new Date(category.created_at).toLocaleDateString()}
// //                         </td>
// //                         <td className="actions">
// //                           <button
// //                             className="edit-btn"
// //                             onClick={() => handleEdit(category.id)}
// //                           >
// //                             {translations[language].edit}
// //                           </button>
// //                           {/* <Link
// //                             to={`/categoryedit/${category.branch}/${category.id}`}
// //                           >
// //                             <button className="edit-btn">
// //                               {translations[language].edit}
// //                             </button>
// //                           </Link> */}
// //                           <button
// //                             className="delete-btn"
// //                             onClick={() => handleDelete(category.id)}
// //                           >
// //                             {translations[language].delete}
// //                           </button>
// //                         </td>
// //                       </tr>
// //                     ))
// //                   ) : (
// //                     <tr>
// //                       <td colSpan="6" className="no-data">
// //                         {translations[language].noData}
// //                       </td>
// //                     </tr>
// //                   )}
// //                 </tbody>
// //               </table>
// //             </div>
// //           )}
// //         </div>
// //       </main>
// //     </div>
// //   );
// // };

// // export default Categorylist;

// import React, { useEffect, useState, useContext } from "react";
// import { useNavigate } from "react-router-dom";
// import Swal from "sweetalert2";
// import Header from "../../mainpages/Header";
// import Sidenav from "../../mainpages/Sidenav";
// import { LanguageContext } from "../../../LanguageContext";
// import "./Category.css";

// const Categorylist = () => {
//   // Layout state
//   const [isCollapsed, setIsCollapsed] = useState(false);
//   const [isMobileView, setIsMobileView] = useState(false);
//   const [isMobileSidebarVisible, setIsMobileSidebarVisible] = useState(false);

//   // Data state
//   const [categories, setCategories] = useState([]);
//   const [filteredCategories, setFilteredCategories] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [searchQuery, setSearchQuery] = useState("");
//   const navigate = useNavigate();
//   const { language } = useContext(LanguageContext);

//   const translations = {
//     en: {
//       title: "Category List",
//       addButton: "Add New Category",
//       id: "ID",
//       name: "Name",
//       branch: "Branch",
//       status: "Status",
//       created: "Created At",
//       actions: "Actions",
//       active: "Active",
//       inactive: "Inactive",
//       edit: "Edit",
//       delete: "Delete",
//       noData: "No categories found",
//       loading: "Loading...",
//       deleteConfirm: "Are you sure?",
//       deleteConfirmText: "You won't be able to revert this!",
//       deleteSuccess: "Deleted!",
//       deleteSuccessText: "Category has been deleted.",
//       error: "Error",
//       searchPlaceholder: "Search by name...",
//       clearSearch: "Clear Search",
//     },
//     ta: {
//       title: "வகை பட்டியல்",
//       addButton: "புதிய வகையைச் சேர்க்கவும்",
//       id: "ஐடி",
//       name: "பெயர்",
//       branch: "கிளை",
//       status: "நிலை",
//       created: "உருவாக்கப்பட்ட தேதி",
//       actions: "செயல்கள்",
//       active: "செயலில்",
//       inactive: "செயலற்ற",
//       edit: "திருத்து",
//       delete: "நீக்கு",
//       noData: "வகைகள் எதுவும் கிடைக்கவில்லை",
//       loading: "ஏற்றுகிறது...",
//       deleteConfirm: "நீக்கவா?",
//       deleteConfirmText: "இதை மீண்டும் மீட்க முடியாது!",
//       deleteSuccess: "நீக்கப்பட்டது!",
//       deleteSuccessText: "வகை நீக்கப்பட்டது.",
//       error: "பிழை",
//       searchPlaceholder: "பெயரால் தேடவும்...",
//       clearSearch: "தேடலை அழிக்கவும்",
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
//     const fetchCategories = async () => {
//       try {
//         const token = localStorage.getItem("access");
//         const branchId = localStorage.getItem("branch_id") || "";
//         let url = "https://bill.shiaamalastore.com/api/api/category-list/";

//         if (branchId) {
//           url += `branch_id=${branchId}/`;
//         }

//         const response = await fetch(url, {
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         });

//         if (response.ok) {
//           const data = await response.json();
//           setCategories(data);
//           setFilteredCategories(data);
//         } else {
//           throw new Error("Failed to fetch categories");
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

//     fetchCategories();
//   }, [language]);

//   useEffect(() => {
//     if (searchQuery.trim() === "") {
//       setFilteredCategories(categories);
//     } else {
//       const filtered = categories.filter((category) => {
//         const nameMatch = category.name
//           .toLowerCase()
//           .includes(searchQuery.toLowerCase());
//         const nameTaMatch = category.name_ta
//           ? category.name_ta.toLowerCase().includes(searchQuery.toLowerCase())
//           : false;
//         return nameMatch || nameTaMatch;
//       });
//       setFilteredCategories(filtered);
//     }
//   }, [searchQuery, categories]);

//   const handleSearchChange = (e) => {
//     setSearchQuery(e.target.value);
//   };

//   const clearSearch = () => {
//     setSearchQuery("");
//   };

//   const handleEdit = (categoryId) => {
//     const branchId = localStorage.getItem("branch_id") || "";
//     navigate(`/categoryedit/${branchId}/${categoryId}`);
//   };

//   const handleDelete = async (categoryId) => {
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
//         const branchId = localStorage.getItem("branch_id") || "";

//         const response = await fetch(
//           `https://bill.shiaamalastore.com/api/api/category-delete/${branchId}/${categoryId}/`,
//           {
//             method: "DELETE",
//             headers: {
//               Authorization: `Bearer ${token}`,
//             },
//           }
//         );

//         if (response.ok) {
//           const updatedCategories = categories.filter(
//             (cat) => cat.id !== categoryId
//           );
//           setCategories(updatedCategories);
//           setFilteredCategories(updatedCategories);
//           Swal.fire(
//             translations[language].deleteSuccess,
//             translations[language].deleteSuccessText,
//             "success"
//           );
//         } else {
//           throw new Error("Failed to delete category");
//         }
//       }
//     } catch (error) {
//       Swal.fire(translations[language].error, error.message, "error");
//     }
//   };

//   const getTranslatedName = (category) => {
//     return language === "ta" && category.name_ta
//       ? category.name_ta
//       : category.name;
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
//         <div className="category-list-container">
//           <div className="category-header">
//             <h1>{translations[language].title}</h1>
//             <button
//               className="add-category-btn"
//               onClick={() => navigate("/categoryadd")}
//             >
//               {translations[language].addButton}
//             </button>
//           </div>

//           <div className="search-filter">
//             <div className="search-group">
//               <input
//                 type="text"
//                 placeholder={translations[language].searchPlaceholder}
//                 value={searchQuery}
//                 onChange={handleSearchChange}
//               />
//               {searchQuery && (
//                 <button className="clear-search-btn" onClick={clearSearch}>
//                   {translations[language].clearSearch}
//                 </button>
//               )}
//             </div>
//           </div>

//           {loading ? (
//             <div className="loading-spinner">
//               {translations[language].loading}
//             </div>
//           ) : (
//             <div className="category-table-container">
//               <table className="category-table">
//                 <thead>
//                   <tr>
//                     <th>{translations[language].id}</th>
//                     <th>{translations[language].name}</th>
//                     <th>{translations[language].branch}</th>
//                     <th>{translations[language].status}</th>
//                     <th>{translations[language].created}</th>
//                     <th>{translations[language].actions}</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {filteredCategories.length > 0 ? (
//                     filteredCategories.map((category) => (
//                       <tr key={category.id}>
//                         <td>{category.id}</td>
//                         <td>{getTranslatedName(category)}</td>
//                         <td>{category.branch_name || "N/A"}</td>
//                         <td>
//                           <span
//                             className={`status-badge ${
//                               category.is_active ? "active" : "inactive"
//                             }`}
//                           >
//                             {category.is_active
//                               ? translations[language].active
//                               : translations[language].inactive}
//                           </span>
//                         </td>
//                         <td>
//                           {new Date(category.created_at).toLocaleDateString()}
//                         </td>
//                         <td className="actions">
//                           <button
//                             className="edit-btn"
//                             onClick={() => handleEdit(category.id)}
//                           >
//                             {translations[language].edit}
//                           </button>
//                           <button
//                             className="delete-btn"
//                             onClick={() => handleDelete(category.id)}
//                           >
//                             {translations[language].delete}
//                           </button>
//                         </td>
//                       </tr>
//                     ))
//                   ) : (
//                     <tr>
//                       <td colSpan="6" className="no-data">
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

// export default Categorylist;

import React, { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import Header from "../../mainpages/Header";
import Sidenav from "../../mainpages/Sidenav";
import { LanguageContext } from "../../../LanguageContext";
import * as XLSX from "xlsx";
import { jsPDF } from "jspdf";
import "jspdf-autotable";
import "./Category.css";

import autoTable from "jspdf-autotable";
const Categorylist = () => {
  // Layout state
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileView, setIsMobileView] = useState(false);
  const [isMobileSidebarVisible, setIsMobileSidebarVisible] = useState(false);

  // Data state
  const [categories, setCategories] = useState([]);
  const [filteredCategories, setFilteredCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();
  const { language } = useContext(LanguageContext);

  const translations = {
    en: {
      title: "Category List",
      addButton: "Add New Category",
      id: "ID",
      sno: "S.No",
      name: "Name",
      branch: "Branch",
      status: "Status",
      created: "Created At",
      actions: "Actions",
      active: "Active",
      inactive: "Inactive",
      edit: "Edit",
      delete: "Delete",
      noData: "No categories found",
      loading: "Loading...",
      deleteConfirm: "Are you sure?",
      deleteConfirmText: "You won't be able to revert this!",
      deleteSuccess: "Deleted!",
      deleteSuccessText: "Category has been deleted.",
      error: "Error",
      searchPlaceholder: "Search by name...",
      clearSearch: "Clear Search",
      exportExcel: "Export to Excel",
      exportPDF: "Export to PDF",
      exportedFileName: "categories",
    },
    ta: {
      title: "வகை பட்டியல்",
      addButton: "புதிய வகையைச் சேர்க்கவும்",
      id: "ஐடி",
      sno: "வரிசை எண்",
      name: "பெயர்",
      branch: "கிளை",
      status: "நிலை",
      created: "உருவாக்கப்பட்ட தேதி",
      actions: "செயல்கள்",
      active: "செயலில்",
      inactive: "செயலற்ற",
      edit: "திருத்து",
      delete: "நீக்கு",
      noData: "வகைகள் எதுவும் கிடைக்கவில்லை",
      loading: "ஏற்றுகிறது...",
      deleteConfirm: "நீக்கவா?",
      deleteConfirmText: "இதை மீண்டும் மீட்க முடியாது!",
      deleteSuccess: "நீக்கப்பட்டது!",
      deleteSuccessText: "வகை நீக்கப்பட்டது.",
      error: "பிழை",
      searchPlaceholder: "பெயரால் தேடவும்...",
      clearSearch: "தேடலை அழிக்கவும்",
      exportExcel: "எக்செல் ஏற்றுமதி",
      exportPDF: "PDF ஏற்றுமதி",
      exportedFileName: "வகைகள்",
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
    const fetchCategories = async () => {
      try {
        const token = localStorage.getItem("access");
        const branchId = localStorage.getItem("branch_id") || "";
        let url = "https://bill.shiaamalastore.com/api/api/category-list/";

        if (branchId) {
          url += `branch_id=${branchId}/`;
        }

        const response = await fetch(url, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (response.ok) {
          const data = await response.json();
          setCategories(data);
          setFilteredCategories(data);
        } else {
          throw new Error("Failed to fetch categories");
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

    fetchCategories();
  }, [language]);

  useEffect(() => {
    if (searchQuery.trim() === "") {
      setFilteredCategories(categories);
    } else {
      const filtered = categories.filter((category) => {
        const nameMatch = category.name
          .toLowerCase()
          .includes(searchQuery.toLowerCase());
        const nameTaMatch = category.name_ta
          ? category.name_ta.toLowerCase().includes(searchQuery.toLowerCase())
          : false;
        return nameMatch || nameTaMatch;
      });
      setFilteredCategories(filtered);
    }
  }, [searchQuery, categories]);

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
  };

  const clearSearch = () => {
    setSearchQuery("");
  };

  const handleEdit = (categoryId) => {
    const branchId = localStorage.getItem("branch_id") || "";
    navigate(`/categoryedit/${branchId}/${categoryId}`);
  };

  const handleDelete = async (categoryId) => {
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
          `https://bill.shiaamalastore.com/api/api/category-delete/${branchId}/${categoryId}/`,
          {
            method: "DELETE",
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (response.ok) {
          const updatedCategories = categories.filter(
            (cat) => cat.id !== categoryId
          );
          setCategories(updatedCategories);
          setFilteredCategories(updatedCategories);
          Swal.fire(
            translations[language].deleteSuccess,
            translations[language].deleteSuccessText,
            "success"
          );
        } else {
          throw new Error("Failed to delete category");
        }
      }
    } catch (error) {
      Swal.fire(translations[language].error, error.message, "error");
    }
  };

  const getTranslatedName = (category) => {
    return language === "ta" && category.name_ta
      ? category.name_ta
      : category.name;
  };

  // Export to Excel function
  const exportToExcel = () => {
    const fileName = `${translations[language].exportedFileName}_${new Date()
      .toISOString()
      .slice(0, 10)}.xlsx`;

    const dataForExport = filteredCategories.map((category, index) => ({
      [translations[language].sno]: index + 1,
      [translations[language].id]: category.id,
      [translations[language].name]: getTranslatedName(category),
      [translations[language].branch]: category.branch_name || "N/A",
      [translations[language].status]: category.is_active
        ? translations[language].active
        : translations[language].inactive,
      [translations[language].created]: new Date(
        category.created_at
      ).toLocaleDateString(),
    }));

    const ws = XLSX.utils.json_to_sheet(dataForExport);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Categories");
    XLSX.writeFile(wb, fileName);
  };

  // Export to PDF function
  const exportToPDF = () => {
    // Initialize jsPDF
    const doc = new jsPDF();

    // Set file name with current date
    const fileName = `${translations[language].exportedFileName}_${new Date()
      .toISOString()
      .slice(0, 10)}.pdf`;

    // Add title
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
      translations[language].branch,
      translations[language].status,
      translations[language].created,
    ];

    const data = filteredCategories.map((category, index) => [
      index + 1,
      category.id,
      getTranslatedName(category),
      category.branch_name || "N/A",
      category.is_active
        ? translations[language].active
        : translations[language].inactive,
      new Date(category.created_at).toLocaleDateString(),
    ]);

    // Add the table using autoTable
    autoTable(doc, {
      head: [headers],
      body: data,
      startY: 25,
      styles: {
        fontSize: 9,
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
    });

    // Save the PDF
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
        <div className="category-list-container">
          <div className="category-header">
            <h1>{translations[language].title}</h1>
            <button
              className="add-category-btn"
              onClick={() => navigate("/categoryadd")}
            >
              {translations[language].addButton}
            </button>
          </div>

          <div className="search-export-container">
            <div className="search-filter">
              <div className="search-group">
                <input
                  type="text"
                  placeholder={translations[language].searchPlaceholder}
                  value={searchQuery}
                  onChange={handleSearchChange}
                />
                {searchQuery && (
                  <button className="clear-search-btn" onClick={clearSearch}>
                    {translations[language].clearSearch}
                  </button>
                )}
              </div>
            </div>

            <div className="export-buttons">
              <button className="export-btn excel" onClick={exportToExcel}>
                {translations[language].exportExcel}
              </button>
              <button className="export-btn pdf" onClick={exportToPDF}>
                {translations[language].exportPDF}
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
            <div className="category-table-container">
              <table className="category-table">
                <thead>
                  <tr>
                    <th>{translations[language].sno}</th>
                    <th>{translations[language].id}</th>
                    <th>{translations[language].name}</th>
                    <th>{translations[language].branch}</th>
                    <th>{translations[language].status}</th>
                    <th>{translations[language].created}</th>
                    <th>{translations[language].actions}</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredCategories.length > 0 ? (
                    filteredCategories.map((category, index) => (
                      <tr key={category.id}>
                        <td>{index + 1}</td>
                        <td>{category.id}</td>
                        <td>{getTranslatedName(category)}</td>
                        <td>{category.branch_name || "N/A"}</td>
                        <td>
                          <span
                            className={`status-badge ${
                              category.is_active ? "active" : "inactive"
                            }`}
                          >
                            {category.is_active
                              ? translations[language].active
                              : translations[language].inactive}
                          </span>
                        </td>
                        <td>
                          {new Date(category.created_at).toLocaleDateString()}
                        </td>
                        <td className="actions">
                          <button
                            className="edit-btn"
                            onClick={() => handleEdit(category.id)}
                          >
                            {translations[language].edit}
                          </button>
                          <button
                            className="delete-btn"
                            onClick={() => handleDelete(category.id)}
                          >
                            {translations[language].delete}
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="7" className="no-data">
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

export default Categorylist;
