// import React, { useEffect, useState, useContext } from "react";
// import { useNavigate } from "react-router-dom";
// import Swal from "sweetalert2";
// import Header from "../../mainpages/Header";
// import Sidenav from "../../mainpages/Sidenav";
// import { LanguageContext } from "../../../LanguageContext";
// import "./Product.css";

// const Productlist = () => {
//   // Layout state
//   const [isCollapsed, setIsCollapsed] = useState(false);
//   const [isMobileView, setIsMobileView] = useState(false);
//   const [isMobileSidebarVisible, setIsMobileSidebarVisible] = useState(false);

//   // Data state
//   const [products, setProducts] = useState([]);
//   const [categories, setCategories] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const navigate = useNavigate();
//   const { language } = useContext(LanguageContext);

//   // Filter state
//   const [filters, setFilters] = useState({
//     category: "",
//     productType: "",
//     unit: "",
//     searchQuery: "",
//   });

//   const translations = {
//     en: {
//       title: "Product List",
//       addButton: "Add New Product",
//       id: "ID",
//       name: "Name",
//       category: "Category",
//       hsn: "HSN Code",
//       purchasePrice: "Purchase Price",
//       retailPrice: "Retail Price",
//       wholesalePrice: "Wholesale Price",
//       type: "Type",
//       gst: "GST",
//       status: "Status",
//       unit: "Unit",
//       dimensions: "Dimensions",
//       quantity: "Quantity",
//       created: "Created At",
//       actions: "Actions",
//       active: "Active",
//       inactive: "Inactive",
//       edit: "Edit",
//       delete: "Delete",
//       noData: "No products found",
//       loading: "Loading...",
//       deleteConfirm: "Are you sure?",
//       deleteConfirmText: "You won't be able to revert this!",
//       deleteSuccess: "Deleted!",
//       deleteSuccessText: "Product has been deleted.",
//       error: "Error",
//       agricultural: "Agricultural",
//       nonAgricultural: "Non-Agricultural",
//       view: "View",
//       cgst: "CGST",
//       sgst: "SGST",
//       width: "Width",
//       height: "Height",
//       length: "Length",
//       exempt: "Exempt",
//       allCategories: "All Categories",
//       allTypes: "All Types",
//       allUnits: "All Units",
//       filterByCategory: "Filter by Category",
//       filterByType: "Filter by Type",
//       filterByUnit: "Filter by Unit",
//       searchPlaceholder: "Search by name or HSN code",
//       clearFilters: "Clear Filters",
//     },
//     ta: {
//       title: "பொருட்கள் பட்டியல்",
//       addButton: "புதிய பொருளைச் சேர்க்கவும்",
//       id: "ஐடி",
//       name: "பெயர்",
//       category: "வகை",
//       hsn: "HSN குறியீடு",
//       purchasePrice: "வாங்கும் விலை",
//       retailPrice: "சில்லறை விலை",
//       wholesalePrice: "மொத்த விலை",
//       view: "காண்க",
//       type: "வகை",
//       gst: "GST",
//       status: "நிலை",
//       unit: "அலகு",
//       dimensions: "பரிமாணங்கள்",
//       quantity: "அளவு",
//       created: "உருவாக்கப்பட்ட தேதி",
//       actions: "செயல்கள்",
//       active: "செயலில்",
//       inactive: "செயலற்ற",
//       edit: "திருத்து",
//       delete: "நீக்கு",
//       noData: "பொருட்கள் எதுவும் கிடைக்கவில்லை",
//       loading: "ஏற்றுகிறது...",
//       deleteConfirm: "நீக்கவா?",
//       deleteConfirmText: "இதை மீண்டும் மீட்க முடியாது!",
//       deleteSuccess: "நீக்கப்பட்டது!",
//       deleteSuccessText: "பொருள் நீக்கப்பட்டது.",
//       error: "பிழை",
//       agricultural: "விவசாய",
//       nonAgricultural: "விவசாயம் அல்லாத",
//       cgst: "CGST",
//       sgst: "SGST",
//       width: "அகலம்",
//       height: "உயரம்",
//       length: "நீளம்",
//       exempt: "விலக்கு",
//       allCategories: "அனைத்து வகைகள்",
//       allTypes: "அனைத்து வகைகள்",
//       allUnits: "அனைத்து அலகுகள்",
//       filterByCategory: "வகை மூலம் வடிகட்டவும்",
//       filterByType: "வகை மூலம் வடிகட்டவும்",
//       filterByUnit: "அலகு மூலம் வடிகட்டவும்",
//       searchPlaceholder: "பெயர் அல்லது HSN குறியீடு மூலம் தேடவும்",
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

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const token = localStorage.getItem("access");
//         const branchId = localStorage.getItem("branch_id") || "";

//         // Fetch products
//         let productUrl =
//           "https://bill.shiaamalastore.com/api/api/product-list/";
//         if (branchId) {
//           productUrl += `branch_id=${branchId}/`;
//         }

//         // Fetch categories
//         const categoryUrl = `https://bill.shiaamalastore.com/api/api/category-list/branch_id=${branchId}/`;

//         const [productsResponse, categoriesResponse] = await Promise.all([
//           fetch(productUrl, {
//             headers: {
//               Authorization: `Bearer ${token}`,
//             },
//           }),
//           fetch(categoryUrl, {
//             headers: {
//               Authorization: `Bearer ${token}`,
//             },
//           }),
//         ]);

//         if (productsResponse.ok && categoriesResponse.ok) {
//           const productsData = await productsResponse.json();
//           const categoriesData = await categoriesResponse.json();
//           setProducts(productsData);
//           setCategories(categoriesData);
//         } else {
//           throw new Error("Failed to fetch data");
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

//     fetchData();
//   }, [language]);

//   const handleFilterChange = (e) => {
//     const { name, value } = e.target;
//     setFilters({
//       ...filters,
//       [name]: value,
//     });
//   };

//   const handleSearchChange = (e) => {
//     setFilters({
//       ...filters,
//       searchQuery: e.target.value,
//     });
//   };

//   const filterProducts = () => {
//     return products.filter((product) => {
//       // Category filter
//       if (filters.category && product.category_name !== filters.category) {
//         return false;
//       }

//       // Product type filter
//       if (filters.productType && product.product_type !== filters.productType) {
//         return false;
//       }

//       // Unit filter
//       if (filters.unit && product.unit !== filters.unit) {
//         return false;
//       }

//       // Search filter (name or HSN code)
//       if (filters.searchQuery) {
//         const searchLower = filters.searchQuery.toLowerCase();
//         const nameMatch = product.name.toLowerCase().includes(searchLower);
//         const nameTaMatch = product.name_ta
//           ? product.name_ta.toLowerCase().includes(searchLower)
//           : false;
//         const hsnMatch = product.hsn_code
//           ? product.hsn_code.toLowerCase().includes(searchLower)
//           : false;

//         if (!nameMatch && !nameTaMatch && !hsnMatch) {
//           return false;
//         }
//       }

//       return true;
//     });
//   };

//   const filteredProducts = filterProducts();

//   // Get unique units from products
//   const uniqueUnits = [...new Set(products.map((product) => product.unit))];

//   const handleEdit = (productId) => {
//     const branchId = localStorage.getItem("branch_id") || "";
//     navigate(`/productedit/${branchId}/${productId}`);
//   };
//   const handleview = (productId) => {
//     const branchId = localStorage.getItem("branch_id") || "";
//     navigate(`/productdetail/${branchId}/${productId}`);
//   };

//   const handleDelete = async (productId) => {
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
//           `https://bill.shiaamalastore.com/api/api/product-delete/branch_id=${branchId}/id=${productId}/`,
//           {
//             method: "DELETE",
//             headers: {
//               Authorization: `Bearer ${token}`,
//             },
//           }
//         );

//         if (response.ok) {
//           setProducts(products.filter((prod) => prod.id !== productId));
//           Swal.fire(
//             translations[language].deleteSuccess,
//             translations[language].deleteSuccessText,
//             "success"
//           );
//         } else {
//           throw new Error("Failed to delete product");
//         }
//       }
//     } catch (error) {
//       Swal.fire(translations[language].error, error.message, "error");
//     }
//   };

//   const getTranslatedName = (product) => {
//     return language === "ta" && product.product_name_ta
//       ? product.product_name_ta
//       : product.name;
//   };

//   const getTranslatedCategory = (product) => {
//     return language === "ta" && product.category_name_ta
//       ? product.category_name_ta
//       : product.category_name;
//   };

//   const getProductType = (type) => {
//     return type === "agricultural"
//       ? translations[language].agricultural
//       : translations[language].nonAgricultural;
//   };

//   const getUnitName = (unit, unitTa) => {
//     if (language === "ta" && unitTa) return unitTa;

//     const unitNames = {
//       pcs: language === "en" ? "Pieces" : "துண்டுகள்",
//       kg: language === "en" ? "Kilogram" : "கிலோகிராம்",
//       g: language === "en" ? "Gram" : "கிராம்",
//       l: language === "en" ? "Liter" : "லிட்டர்",
//       ml: language === "en" ? "Milliliter" : "மில்லிலிட்டர்",
//     };
//     return unitNames[unit] || unit;
//   };

//   const getGSTDisplay = (product) => {
//     if (product.product_type === "agricultural") {
//       return translations[language].exempt;
//     }
//     return `${product.cgst || 0}% + ${product.sgst || 0}%`;
//   };

//   const formatDimensions = (product) => {
//     if (!product.width && !product.height && !product.length) return "-";

//     const parts = [];
//     if (product.width)
//       parts.push(`${translations[language].width}: ${product.width}cm`);
//     if (product.height)
//       parts.push(`${translations[language].height}: ${product.height}cm`);
//     if (product.length)
//       parts.push(`${translations[language].length}: ${product.length}cm`);

//     return parts.join(", ");
//   };

//   // Add this function to your component
//   const clearFilters = () => {
//     setFilters({
//       category: "",
//       productType: "",
//       unit: "",
//       searchQuery: "",
//     });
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
//         <div className="product-list-container">
//           <div className="product-header">
//             <h1>{translations[language].title}</h1>
//             <button
//               className="add-product-btn"
//               onClick={() => navigate("/productadd")}
//             >
//               {translations[language].addButton}
//             </button>
//           </div>

//           {/* Filter Section */}
//           {/* Filter Section */}
//           <div className="filter-section">
//             <h3>{translations[language].filters}</h3>
//             <div className="filter-grid">
//               <div className="filter-group">
//                 <label htmlFor="search">
//                   {translations[language].searchPlaceholder}
//                 </label>
//                 <input
//                   type="text"
//                   id="search"
//                   name="searchQuery"
//                   value={filters.searchQuery}
//                   onChange={handleSearchChange}
//                   placeholder={translations[language].searchPlaceholder}
//                 />
//               </div>

//               <div className="filter-group">
//                 <label htmlFor="category">
//                   {translations[language].filterByCategory}
//                 </label>
//                 <select
//                   id="category"
//                   name="category"
//                   value={filters.category}
//                   onChange={handleFilterChange}
//                 >
//                   <option value="">
//                     {translations[language].allCategories}
//                   </option>
//                   {categories.map((category) => (
//                     <option key={category.id} value={category.name}>
//                       {language === "ta" && category.name_ta
//                         ? category.name_ta
//                         : category.name}
//                     </option>
//                   ))}
//                 </select>
//               </div>

//               <div className="filter-group">
//                 <label htmlFor="productType">
//                   {translations[language].filterByType}
//                 </label>
//                 <select
//                   id="productType"
//                   name="productType"
//                   value={filters.productType}
//                   onChange={handleFilterChange}
//                 >
//                   <option value="">{translations[language].allTypes}</option>
//                   <option value="agricultural">
//                     {translations[language].agricultural}
//                   </option>
//                   <option value="non_agricultural">
//                     {translations[language].nonAgricultural}
//                   </option>
//                 </select>
//               </div>

//               <div className="filter-group">
//                 <label htmlFor="unit">
//                   {translations[language].filterByUnit}
//                 </label>
//                 <select
//                   id="unit"
//                   name="unit"
//                   value={filters.unit}
//                   onChange={handleFilterChange}
//                 >
//                   <option value="">{translations[language].allUnits}</option>
//                   {uniqueUnits.map((unit) => (
//                     <option key={unit} value={unit}>
//                       {getUnitName(unit)}
//                     </option>
//                   ))}
//                 </select>
//               </div>
//             </div>
//             <button
//               className="clear-filters-btn"
//               onClick={clearFilters}
//               disabled={
//                 !filters.category &&
//                 !filters.productType &&
//                 !filters.unit &&
//                 !filters.searchQuery
//               }
//             >
//               {translations[language].clearFilters}
//             </button>
//           </div>

//           {loading ? (
//             <div className="loading-spinner">
//               {translations[language].loading}
//             </div>
//           ) : (
//             <div className="product-table-container">
//               <table className="product-table">
//                 <thead>
//                   <tr>
//                     <th>{translations[language].id}</th>
//                     <th>{translations[language].name}</th>
//                     <th>{translations[language].category}</th>
//                     <th>{translations[language].hsn}</th>
//                     <th>{translations[language].retailPrice}</th>
//                     <th>{translations[language].type}</th>
//                     <th>{translations[language].gst}</th>
//                     <th>{translations[language].unit}</th>
//                     <th>{translations[language].quantity}</th>
//                     <th>{translations[language].status}</th>
//                     <th>{translations[language].actions}</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {filteredProducts.length > 0 ? (
//                     filteredProducts.map((product) => (
//                       <tr key={product.id}>
//                         <td>{product.id}</td>
//                         <td>{getTranslatedName(product)}</td>
//                         <td>{getTranslatedCategory(product)}</td>
//                         <td>{product.hsn_code || "-"}</td>
//                         <td>₹{product.retail_price}</td>
//                         <td>{getProductType(product.product_type)}</td>
//                         <td>{getGSTDisplay(product)}</td>
//                         <td>{getUnitName(product.unit, product.unit_ta)}</td>
//                         <td>{product.total_quantity || 0}</td>
//                         <td>
//                           <span
//                             className={`status-badge ${
//                               product.is_active ? "active" : "inactive"
//                             }`}
//                           >
//                             {product.is_active
//                               ? translations[language].active
//                               : translations[language].inactive}
//                           </span>
//                         </td>
//                         <td className="actions">
//                           <button
//                             className="view-btn"
//                             onClick={() => handleview(product.id)}
//                           >
//                             {translations[language].view}
//                           </button>
//                           <button
//                             className="edit-btn"
//                             onClick={() => handleEdit(product.id)}
//                           >
//                             {translations[language].edit}
//                           </button>
//                           <button
//                             className="delete-btn"
//                             onClick={() => handleDelete(product.id)}
//                           >
//                             {translations[language].delete}
//                           </button>
//                         </td>
//                       </tr>
//                     ))
//                   ) : (
//                     <tr>
//                       <td colSpan="11" className="no-data">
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

// export default Productlist;

import React, { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import Header from "../../mainpages/Header";
import Sidenav from "../../mainpages/Sidenav";
import { LanguageContext } from "../../../LanguageContext";
import * as XLSX from "xlsx";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import "./Product.css";

const Productlist = () => {
  // Layout state
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileView, setIsMobileView] = useState(false);
  const [isMobileSidebarVisible, setIsMobileSidebarVisible] = useState(false);

  // Data state
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { language } = useContext(LanguageContext);

  // Filter state
  const [filters, setFilters] = useState({
    category: "",
    productType: "",
    unit: "",
    searchQuery: "",
  });

  const translations = {
    en: {
      title: "Product List",
      addButton: "Add New Product",
      id: "ID",
      sno: "S.No",
      name: "Name",
      category: "Category",
      hsn: "HSN Code",
      purchasePrice: "Purchase Price",
      retailPrice: "Retail Price",
      wholesalePrice: "Wholesale Price",
      type: "Type",
      gst: "GST",
      status: "Status",
      unit: "Unit",
      dimensions: "Dimensions",
      quantity: "Quantity",
      created: "Created At",
      actions: "Actions",
      active: "Active",
      inactive: "Inactive",
      edit: "Edit",
      delete: "Delete",
      noData: "No products found",
      loading: "Loading...",
      deleteConfirm: "Are you sure?",
      deleteConfirmText: "You won't be able to revert this!",
      deleteSuccess: "Deleted!",
      deleteSuccessText: "Product has been deleted.",
      error: "Error",
      agricultural: "Agricultural",
      nonAgricultural: "Non-Agricultural",
      view: "View",
      cgst: "CGST",
      sgst: "SGST",
      width: "Width",
      height: "Height",
      length: "Length",
      exempt: "Exempt",
      allCategories: "All Categories",
      allTypes: "All Types",
      allUnits: "All Units",
      filterByCategory: "Filter by Category",
      filterByType: "Filter by Type",
      filterByUnit: "Filter by Unit",
      searchPlaceholder: "Search by name or HSN code",
      clearFilters: "Clear Filters",
      exportExcel: "Export to Excel",
      exportPDF: "Export to PDF",
      exportedFileName: "products",
      filters: "Filters",
    },
    ta: {
      title: "பொருட்கள் பட்டியல்",
      addButton: "புதிய பொருளைச் சேர்க்கவும்",
      id: "ஐடி",
      sno: "வரிசை எண்",
      name: "பெயர்",
      category: "வகை",
      hsn: "HSN குறியீடு",
      purchasePrice: "வாங்கும் விலை",
      retailPrice: "சில்லறை விலை",
      wholesalePrice: "மொத்த விலை",
      view: "காண்க",
      type: "வகை",
      gst: "GST",
      status: "நிலை",
      unit: "அலகு",
      dimensions: "பரிமாணங்கள்",
      quantity: "அளவு",
      created: "உருவாக்கப்பட்ட தேதி",
      actions: "செயல்கள்",
      active: "செயலில்",
      inactive: "செயலற்ற",
      edit: "திருத்து",
      delete: "நீக்கு",
      noData: "பொருட்கள் எதுவும் கிடைக்கவில்லை",
      loading: "ஏற்றுகிறது...",
      deleteConfirm: "நீக்கவா?",
      deleteConfirmText: "இதை மீண்டும் மீட்க முடியாது!",
      deleteSuccess: "நீக்கப்பட்டது!",
      deleteSuccessText: "பொருள் நீக்கப்பட்டது.",
      error: "பிழை",
      agricultural: "விவசாய",
      nonAgricultural: "விவசாயம் அல்லாத",
      cgst: "CGST",
      sgst: "SGST",
      width: "அகலம்",
      height: "உயரம்",
      length: "நீளம்",
      exempt: "விலக்கு",
      allCategories: "அனைத்து வகைகள்",
      allTypes: "அனைத்து வகைகள்",
      allUnits: "அனைத்து அலகுகள்",
      filterByCategory: "வகை மூலம் வடிகட்டவும்",
      filterByType: "வகை மூலம் வடிகட்டவும்",
      filterByUnit: "அலகு மூலம் வடிகட்டவும்",
      searchPlaceholder: "பெயர் அல்லது HSN குறியீடு மூலம் தேடவும்",
      clearFilters: "வடிகட்டிகளை அழி",
      exportExcel: "எக்செல் ஏற்றுமதி",
      exportPDF: "PDF ஏற்றுமதி",
      exportedFileName: "பொருட்கள்",
      filters: "வடிகட்டிகள்",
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
        const token = localStorage.getItem("access");
        const branchId = localStorage.getItem("branch_id") || "";

        // Fetch products
        let productUrl =
          "https://bill.shiaamalastore.com/api/api/product-list/";
        if (branchId) {
          productUrl += `branch_id=${branchId}/`;
        }

        // Fetch categories
        const categoryUrl = `https://bill.shiaamalastore.com/api/api/category-list/branch_id=${branchId}/`;

        const [productsResponse, categoriesResponse] = await Promise.all([
          fetch(productUrl, {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }),
          fetch(categoryUrl, {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }),
        ]);

        if (productsResponse.ok && categoriesResponse.ok) {
          const productsData = await productsResponse.json();
          const categoriesData = await categoriesResponse.json();
          setProducts(productsData);
          setCategories(categoriesData);
        } else {
          throw new Error("Failed to fetch data");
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

    fetchData();
  }, [language]);

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters({
      ...filters,
      [name]: value,
    });
  };

  const handleSearchChange = (e) => {
    setFilters({
      ...filters,
      searchQuery: e.target.value,
    });
  };

  const filterProducts = () => {
    return products.filter((product) => {
      // Category filter
      if (filters.category && product.category_name !== filters.category) {
        return false;
      }

      // Product type filter
      if (filters.productType && product.product_type !== filters.productType) {
        return false;
      }

      // Unit filter
      if (filters.unit && product.unit !== filters.unit) {
        return false;
      }

      // Search filter (name or HSN code)
      if (filters.searchQuery) {
        const searchLower = filters.searchQuery.toLowerCase();
        const nameMatch = product.name.toLowerCase().includes(searchLower);
        const nameTaMatch = product.name_ta
          ? product.name_ta.toLowerCase().includes(searchLower)
          : false;
        const hsnMatch = product.hsn_code
          ? product.hsn_code.toLowerCase().includes(searchLower)
          : false;

        if (!nameMatch && !nameTaMatch && !hsnMatch) {
          return false;
        }
      }

      return true;
    });
  };

  const filteredProducts = filterProducts();

  // Get unique units from products
  const uniqueUnits = [...new Set(products.map((product) => product.unit))];

  const handleEdit = (productId) => {
    const branchId = localStorage.getItem("branch_id") || "";
    navigate(`/productedit/${branchId}/${productId}`);
  };
  const handleview = (productId) => {
    const branchId = localStorage.getItem("branch_id") || "";
    navigate(`/productdetail/${branchId}/${productId}`);
  };

  const handleDelete = async (productId) => {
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
          `https://bill.shiaamalastore.com/api/api/product-delete/branch_id=${branchId}/id=${productId}/`,
          {
            method: "DELETE",
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (response.ok) {
          setProducts(products.filter((prod) => prod.id !== productId));
          Swal.fire(
            translations[language].deleteSuccess,
            translations[language].deleteSuccessText,
            "success"
          );
        } else {
          throw new Error("Failed to delete product");
        }
      }
    } catch (error) {
      Swal.fire(translations[language].error, error.message, "error");
    }
  };

  const getTranslatedName = (product) => {
    return language === "ta" && product.product_name_ta
      ? product.product_name_ta
      : product.name;
  };

  const getTranslatedCategory = (product) => {
    return language === "ta" && product.category_name_ta
      ? product.category_name_ta
      : product.category_name;
  };

  const getProductType = (type) => {
    return type === "agricultural"
      ? translations[language].agricultural
      : translations[language].nonAgricultural;
  };

  const getUnitName = (unit, unitTa) => {
    if (language === "ta" && unitTa) return unitTa;

    const unitNames = {
      pcs: language === "en" ? "Pieces" : "துண்டுகள்",
      kg: language === "en" ? "Kilogram" : "கிலோகிராம்",
      g: language === "en" ? "Gram" : "கிராம்",
      l: language === "en" ? "Liter" : "லிட்டர்",
      ml: language === "en" ? "Milliliter" : "மில்லிலிட்டர்",
    };
    return unitNames[unit] || unit;
  };

  const getGSTDisplay = (product) => {
    if (product.product_type === "agricultural") {
      return translations[language].exempt;
    }
    return `${product.cgst || 0}% + ${product.sgst || 0}%`;
  };

  const formatDimensions = (product) => {
    if (!product.width && !product.height && !product.length) return "-";

    const parts = [];
    if (product.width)
      parts.push(`${translations[language].width}: ${product.width}cm`);
    if (product.height)
      parts.push(`${translations[language].height}: ${product.height}cm`);
    if (product.length)
      parts.push(`${translations[language].length}: ${product.length}cm`);

    return parts.join(", ");
  };

  // Add this function to your component
  const clearFilters = () => {
    setFilters({
      category: "",
      productType: "",
      unit: "",
      searchQuery: "",
    });
  };

  // Export to Excel function
  const exportToExcel = () => {
    const fileName = `${translations[language].exportedFileName}_${new Date()
      .toISOString()
      .slice(0, 10)}.xlsx`;

    const dataForExport = filteredProducts.map((product, index) => ({
      [translations[language].sno]: index + 1,
      [translations[language].id]: product.id,
      [translations[language].name]: getTranslatedName(product),
      [translations[language].category]: getTranslatedCategory(product),
      [translations[language].hsn]: product.hsn_code || "-",
      [translations[language].retailPrice]: `₹${product.retail_price}`,
      [translations[language].type]: getProductType(product.product_type),
      [translations[language].gst]: getGSTDisplay(product),
      [translations[language].unit]: getUnitName(product.unit, product.unit_ta),
      [translations[language].quantity]: product.total_quantity || 0,
      [translations[language].status]: product.is_active
        ? translations[language].active
        : translations[language].inactive,
    }));

    const ws = XLSX.utils.json_to_sheet(dataForExport);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Products");
    XLSX.writeFile(wb, fileName);
  };

  const exportToPDF = () => {
    const doc = new jsPDF();
    const fileName = `${translations[language].exportedFileName}_${new Date()
      .toISOString()
      .slice(0, 10)}.pdf`;

    doc.setFontSize(18);
    doc.text(translations[language].title, 14, 15);
    doc.setFontSize(11);
    doc.setTextColor(100);
    doc.text(`Exported on: ${new Date().toLocaleString()}`, 14, 22);

    const headers = [
      translations[language].sno,
      translations[language].id,
      translations[language].name,
      translations[language].category,
      translations[language].hsn,
      translations[language].retailPrice,
      translations[language].type,
      translations[language].gst,
      translations[language].unit,
      translations[language].quantity,
      translations[language].status,
    ];

    const data = filteredProducts.map((product, index) => [
      index + 1,
      product.id,
      getTranslatedName(product),
      getTranslatedCategory(product),
      product.hsn_code || "-",
      `₹${product.retail_price}`,
      getProductType(product.product_type),
      getGSTDisplay(product),
      getUnitName(product.unit, product.unit_ta),
      product.total_quantity || 0,
      product.is_active
        ? translations[language].active
        : translations[language].inactive,
    ]);

    autoTable(doc, {
      head: [headers],
      body: data,
      startY: 25,
      // ... rest of the config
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
        <div className="product-list-container">
          <div className="product-header">
            <h1>{translations[language].title}</h1>
            <div className="header-buttons">
              <button
                className="add-product-btn"
                onClick={() => navigate("/productadd")}
              >
                {translations[language].addButton}
              </button>
            </div>
          </div>

          {/* Filter Section */}
          <div className="filter-section">
            <h3>{translations[language].filters}</h3>
            <div className="filter-grid">
              <div className="filter-group">
                <label htmlFor="search">
                  {translations[language].searchPlaceholder}
                </label>
                <input
                  type="text"
                  id="search"
                  name="searchQuery"
                  value={filters.searchQuery}
                  onChange={handleSearchChange}
                  placeholder={translations[language].searchPlaceholder}
                />
              </div>

              <div className="filter-group">
                <label htmlFor="category">
                  {translations[language].filterByCategory}
                </label>
                <select
                  id="category"
                  name="category"
                  value={filters.category}
                  onChange={handleFilterChange}
                >
                  <option value="">
                    {translations[language].allCategories}
                  </option>
                  {categories.map((category) => (
                    <option key={category.id} value={category.name}>
                      {language === "ta" && category.name_ta
                        ? category.name_ta
                        : category.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="filter-group">
                <label htmlFor="productType">
                  {translations[language].filterByType}
                </label>
                <select
                  id="productType"
                  name="productType"
                  value={filters.productType}
                  onChange={handleFilterChange}
                >
                  <option value="">{translations[language].allTypes}</option>
                  <option value="agricultural">
                    {translations[language].agricultural}
                  </option>
                  <option value="non_agricultural">
                    {translations[language].nonAgricultural}
                  </option>
                </select>
              </div>

              <div className="filter-group">
                <label htmlFor="unit">
                  {translations[language].filterByUnit}
                </label>
                <select
                  id="unit"
                  name="unit"
                  value={filters.unit}
                  onChange={handleFilterChange}
                >
                  <option value="">{translations[language].allUnits}</option>
                  {uniqueUnits.map((unit) => (
                    <option key={unit} value={unit}>
                      {getUnitName(unit)}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="productlist-filterbtn-container">
              <button
                className="clear-productfilters-btn"
                onClick={clearFilters}
                disabled={
                  !filters.category &&
                  !filters.productType &&
                  !filters.unit &&
                  !filters.searchQuery
                }
              >
                {translations[language].clearFilters}
              </button>
              <button className="export-btn excel" onClick={exportToExcel}>
                {translations[language].exportExcel}
              </button>
              <button className="export-btn pdf" onClick={exportToPDF}>
                {translations[language].exportPDF}
              </button>
            </div>
          </div>

          {loading ? (
            <div className="loading-spinner">
              {translations[language].loading}
            </div>
          ) : (
            <div className="product-table-container">
              <table className="product-table">
                <thead>
                  <tr>
                    <th>{translations[language].sno}</th>
                    <th>{translations[language].id}</th>
                    <th>{translations[language].name}</th>
                    <th>{translations[language].category}</th>
                    <th>{translations[language].hsn}</th>
                    <th>{translations[language].retailPrice}</th>
                    <th>{translations[language].type}</th>
                    <th>{translations[language].gst}</th>
                    <th>{translations[language].unit}</th>
                    <th>{translations[language].quantity}</th>
                    <th>{translations[language].status}</th>
                    <th>{translations[language].actions}</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredProducts.length > 0 ? (
                    filteredProducts.map((product, index) => (
                      <tr key={product.id}>
                        <td>{index + 1}</td>
                        <td>{product.id}</td>
                        <td>{getTranslatedName(product)}</td>
                        <td>{getTranslatedCategory(product)}</td>
                        <td>{product.hsn_code || "-"}</td>
                        <td>₹{product.retail_price}</td>
                        <td>{getProductType(product.product_type)}</td>
                        <td>{getGSTDisplay(product)}</td>
                        <td>{getUnitName(product.unit, product.unit_ta)}</td>
                        <td>{product.total_quantity || 0}</td>
                        <td>
                          <span
                            className={`status-badge ${
                              product.is_active ? "active" : "inactive"
                            }`}
                          >
                            {product.is_active
                              ? translations[language].active
                              : translations[language].inactive}
                          </span>
                        </td>
                        <td className="actions">
                          <button
                            className="view-btn"
                            onClick={() => handleview(product.id)}
                          >
                            {translations[language].view}
                          </button>
                          <button
                            className="edit-btn"
                            onClick={() => handleEdit(product.id)}
                          >
                            {translations[language].edit}
                          </button>
                          <button
                            className="delete-btn"
                            onClick={() => handleDelete(product.id)}
                          >
                            {translations[language].delete}
                          </button>
                        </td>
                      </tr>
                    ))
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
        </div>
      </main>
    </div>
  );
};

export default Productlist;
