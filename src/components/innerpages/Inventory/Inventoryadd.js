// import React, { useEffect, useState, useContext } from "react";
// import { useNavigate } from "react-router-dom";
// import Swal from "sweetalert2";
// import Header from "../../mainpages/Header";
// import Sidenav from "../../mainpages/Sidenav";
// import { LanguageContext } from "../../../LanguageContext";
// import "./Inventory.css";

// const Inventoryadd = () => {
//   // Layout state
//   const [isCollapsed, setIsCollapsed] = useState(false);
//   const [isMobileView, setIsMobileView] = useState(false);
//   const [isMobileSidebarVisible, setIsMobileSidebarVisible] = useState(false);

//   // Form state
//   const [formData, setFormData] = useState({
//     product: "",
//     quantity: "",
//     branch_id: localStorage.getItem("branch_id") || "",
//   });

//   const [products, setProducts] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [fetchingProducts, setFetchingProducts] = useState(false);
//   const navigate = useNavigate();
//   const { language } = useContext(LanguageContext);

//   // Translations
//   const translations = {
//     en: {
//       title: "Add Inventory",
//       productLabel: "Product",
//       quantityLabel: "Quantity",
//       branchLabel: "Branch ID",
//       submitButton: "Add Inventory",
//       cancelButton: "Cancel",
//       loadingText: "Adding...",
//       successTitle: "Success!",
//       successText: "Inventory added successfully",
//       errorTitle: "Error",
//       requiredField: "This field is required",
//       fetchingProducts: "Loading products...",
//       noProducts: "No products available for this branch",
//     },
//     ta: {
//       title: "இருப்பு சேர்க்கவும்",
//       productLabel: "தயாரிப்பு",
//       quantityLabel: "அளவு",
//       branchLabel: "கிளை ஐடி",
//       submitButton: "இருப்பு சேர்க்க",
//       cancelButton: "ரத்து செய்",
//       loadingText: "சேர்க்கிறது...",
//       successTitle: "வெற்றி!",
//       successText: "இருப்பு வெற்றிகரமாக சேர்க்கப்பட்டது",
//       errorTitle: "பிழை",
//       requiredField: "இந்த புலம் தேவையானது",
//       fetchingProducts: "தயாரிப்புகள் ஏற்றுகிறது...",
//       noProducts: "இந்த கிளைக்கு தயாரிப்புகள் எதுவும் கிடைக்கவில்லை",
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

//   // Fetch products for the current branch
//   useEffect(() => {
//     const fetchProducts = async () => {
//       try {
//         setFetchingProducts(true);
//         const token = localStorage.getItem("access");
//         const branchId = localStorage.getItem("branch_id") || "";

//         if (!branchId) {
//           throw new Error("Branch ID not found");
//         }

//         const response = await fetch(
//           `https://bill.shiaamalastore.com/api/api/product-list/branch_id=${branchId}/`,
//           {
//             headers: {
//               Authorization: `Bearer ${token}`,
//             },
//           }
//         );

//         if (response.ok) {
//           const data = await response.json();
//           setProducts(data);
//         } else {
//           throw new Error("Failed to fetch products");
//         }
//       } catch (error) {
//         Swal.fire({
//           title: translations[language].errorTitle,
//           text: error.message,
//           icon: "error",
//         });
//       } finally {
//         setFetchingProducts(false);
//       }
//     };

//     fetchProducts();
//   }, [language]);

//   const toggleSidebar = () => {
//     if (isMobileView) setIsMobileSidebarVisible((prev) => !prev);
//     else setIsCollapsed((prev) => !prev);
//   };

//   const closeMobileSidebar = () => setIsMobileSidebarVisible(false);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);

//     try {
//       const token = localStorage.getItem("access");
//       const branchId = formData.branch_id || localStorage.getItem("branch_id");

//       if (!formData.product || !formData.quantity) {
//         throw new Error(translations[language].requiredField);
//       }

//       const response = await fetch(
//         `https://bill.shiaamalastore.com/api/api/inventory/create/branch_id=${branchId}/`,
//         {
//           method: "POST",
//           headers: {
//             "Content-Type": "application/json",
//             Authorization: `Bearer ${token}`,
//           },
//           body: JSON.stringify({
//             product: parseInt(formData.product),
//             quantity: parseInt(formData.quantity),
//           }),
//         }
//       );

//       const data = await response.json();

//       if (response.ok) {
//         Swal.fire({
//           title: translations[language].successTitle,
//           text: translations[language].successText,
//           icon: "success",
//         }).then(() => navigate("/inventorylist"));
//       } else {
//         throw new Error(data.detail || "Failed to add inventory");
//       }
//     } catch (error) {
//       Swal.fire({
//         title: translations[language].errorTitle,
//         text: error.message,
//         icon: "error",
//       });
//     } finally {
//       setLoading(false);
//     }
//   };

//   const getProductName = (product) => {
//     return language === "ta" && product.name_ta
//       ? product.name_ta
//       : product.name;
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
//         <div className="inventory-add-container">
//           <h1 className="page-title">{translations[language].title}</h1>

//           <form onSubmit={handleSubmit} className="inventory-form">
//             <div className="form-group">
//               <label htmlFor="product">
//                 {translations[language].productLabel}
//               </label>
//               {fetchingProducts ? (
//                 <p>{translations[language].fetchingProducts}</p>
//               ) : products.length > 0 ? (
//                 <select
//                   id="product"
//                   name="product"
//                   value={formData.product}
//                   onChange={handleChange}
//                   required
//                   className="form-select"
//                 >
//                   <option value="">
//                     {translations[language].productLabel}
//                   </option>
//                   {products.map((product) => (
//                     <option key={product.id} value={product.id}>
//                       {getProductName(product)} - {product.category_name}
//                     </option>
//                   ))}
//                 </select>
//               ) : (
//                 <p className="no-products">
//                   {translations[language].noProducts}
//                 </p>
//               )}
//             </div>

//             <div className="form-group">
//               <label htmlFor="quantity">
//                 {translations[language].quantityLabel}
//               </label>
//               <input
//                 type="number"
//                 id="quantity"
//                 name="quantity"
//                 min="1"
//                 style={{ color: "black" }}
//                 value={formData.quantity}
//                 onChange={handleChange}
//                 required
//                 className="form-input"
//                 placeholder={translations[language].quantityLabel}
//               />
//             </div>

//             {localStorage.getItem("user") &&
//               JSON.parse(localStorage.getItem("user")).role === "admin" && (
//                 <div className="form-group">
//                   <label htmlFor="branch_id">
//                     {translations[language].branchLabel}
//                   </label>
//                   <input
//                     type="text"
//                     id="branch_id"
//                     name="branch_id"
//                     style={{ color: "black" }}
//                     value={formData.branch_id}
//                     onChange={handleChange}
//                     required
//                     className="form-input"
//                     placeholder={translations[language].branchLabel}
//                   />
//                 </div>
//               )}

//             <div className="form-actions">
//               <button
//                 type="submit"
//                 className="submit-btn"
//                 disabled={loading || products.length === 0}
//               >
//                 {loading
//                   ? translations[language].loadingText
//                   : translations[language].submitButton}
//               </button>
//               <button
//                 type="button"
//                 className="cancel-btn"
//                 onClick={() => navigate(-1)}
//               >
//                 {translations[language].cancelButton}
//               </button>
//             </div>
//           </form>
//         </div>
//       </main>
//     </div>
//   );
// };

// export default Inventoryadd;

import React, { useEffect, useState, useContext, useRef } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import * as XLSX from "xlsx";
import Header from "../../mainpages/Header";
import Sidenav from "../../mainpages/Sidenav";
import { LanguageContext } from "../../../LanguageContext";
import "./Inventory.css";

const Inventoryadd = () => {
  // Layout state
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileView, setIsMobileView] = useState(false);
  const [isMobileSidebarVisible, setIsMobileSidebarVisible] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    product: "",
    quantity: "",
    branch_id: localStorage.getItem("branch_id") || "",
  });

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [bulkLoading, setBulkLoading] = useState(false);
  const [fetchingProducts, setFetchingProducts] = useState(false);
  const [activeTab, setActiveTab] = useState("single"); // 'single' or 'bulk'
  const [excelFile, setExcelFile] = useState(null);
  const [excelError, setExcelError] = useState(null);
  const [excelData, setExcelData] = useState(null);
  const fileInputRef = useRef(null);
  const navigate = useNavigate();
  const { language } = useContext(LanguageContext);

  // Translations with bulk upload additions
  const translations = {
    en: {
      title: "Add Inventory",
      singleUploadTitle: "Add Single Inventory",
      bulkUploadTitle: "Bulk Upload Inventory",
      productLabel: "Product",
      quantityLabel: "Quantity",
      branchLabel: "Branch ID",
      submitButton: "Add Inventory",
      cancelButton: "Cancel",
      loadingText: "Adding...",
      bulkLoadingText: "Uploading...",
      successTitle: "Success!",
      successText: "Inventory added successfully",
      bulkSuccessText: "Inventory uploaded successfully",
      errorTitle: "Error",
      requiredField: "This field is required",
      fetchingProducts: "Loading products...",
      noProducts: "No products available for this branch",
      downloadSample: "Download Sample Excel",
      uploadExcel: "Upload Excel File",
      chooseFile: "Choose Excel File",
      noFileChosen: "No file chosen",
      bulkUploadButton: "Upload Inventory",
      bulkInstructions:
        "Upload an Excel file with inventory details. Make sure to follow the sample format.",
      bulkFileRequired: "Please select an Excel file to upload",
      invalidFileType: "Please upload only Excel files (.xlsx, .xls)",
      fileUploaded: "File uploaded: ",
      invalidProductId: "Invalid product ID in row ",
      missingFields: "Missing required fields in row ",
    },
    ta: {
      title: "இருப்பு சேர்க்கவும்",
      singleUploadTitle: "ஒற்றை இருப்பு சேர்க்கவும்",
      bulkUploadTitle: "மொத்த இருப்பு பதிவேற்றவும்",
      productLabel: "தயாரிப்பு",
      quantityLabel: "அளவு",
      branchLabel: "கிளை ஐடி",
      submitButton: "இருப்பு சேர்க்க",
      cancelButton: "ரத்து செய்",
      loadingText: "சேர்க்கிறது...",
      bulkLoadingText: "பதிவேற்றுகிறது...",
      successTitle: "வெற்றி!",
      successText: "இருப்பு வெற்றிகரமாக சேர்க்கப்பட்டது",
      bulkSuccessText: "இருப்பு வெற்றிகரமாக பதிவேற்றப்பட்டது",
      errorTitle: "பிழை",
      requiredField: "இந்த புலம் தேவையானது",
      fetchingProducts: "தயாரிப்புகள் ஏற்றுகிறது...",
      noProducts: "இந்த கிளைக்கு தயாரிப்புகள் எதுவும் கிடைக்கவில்லை",
      downloadSample: "மாதிரி எக்செல் பதிவிறக்க",
      uploadExcel: "எக்செல் கோப்பை பதிவேற்றவும்",
      chooseFile: "எக்செல் கோப்பைத் தேர்ந்தெடுக்கவும்",
      noFileChosen: "கோப்பு தேர்ந்தெடுக்கப்படவில்லை",
      bulkUploadButton: "இருப்பு பதிவேற்றவும்",
      bulkInstructions:
        "இருப்பு விவரங்களுடன் ஒரு எக்செல் கோப்பை பதிவேற்றவும். மாதிரி வடிவத்தைப் பின்பற்றுவதை உறுதிப்படுத்திக் கொள்ளுங்கள்.",
      bulkFileRequired: "பதிவேற்ற எக்செல் கோப்பைத் தேர்ந்தெடுக்கவும்",
      invalidFileType: "எக்செல் கோப்புகளை மட்டும் பதிவேற்றவும் (.xlsx, .xls)",
      fileUploaded: "கோப்பு பதிவேற்றப்பட்டது: ",
      invalidProductId: "தவறான தயாரிப்பு ஐடி வரிசையில் ",
      missingFields: "தேவையான புலங்கள் காணவில்லை வரிசையில் ",
    },
  };

  // Function to download sample Excel file
  const downloadSampleExcel = () => {
    const sampleData = [
      {
        "Product ID": "",
        Quantity: "",
      },
    ];

    const worksheet = XLSX.utils.json_to_sheet(sampleData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Inventory");
    XLSX.writeFile(workbook, "inventory_sample.xlsx");
  };

  // Handle Excel file upload
  const handleFile = (e) => {
    const file = e.target.files[0];
    setExcelError(null);

    if (!file) {
      setExcelError(translations[language].bulkFileRequired);
      return;
    }

    if (!file.name.match(/\.(xlsx|xls)$/)) {
      setExcelError(translations[language].invalidFileType);
      return;
    }

    setExcelFile(file);

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target.result);
        const workbook = XLSX.read(data, { type: "array" });
        const worksheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[worksheetName];
        const jsonData = XLSX.utils.sheet_to_json(worksheet);
        setExcelData(jsonData);
      } catch (error) {
        setExcelError(error.message);
      }
    };
    reader.readAsArrayBuffer(file);
  };

  // Bulk upload inventory
  const handleBulkUpload = async () => {
    if (!excelFile || !excelData) {
      setExcelError(translations[language].bulkFileRequired);
      return;
    }

    setBulkLoading(true);

    try {
      const token = localStorage.getItem("access");
      const branchId = localStorage.getItem("branch_id");

      // Validate and transform data
      const inventoryItems = excelData.map((item, index) => {
        if (!item["Product ID"] || !item["Quantity"]) {
          throw new Error(
            `${translations[language].missingFields}${index + 1}`
          );
        }

        const productId = parseInt(item["Product ID"]);
        if (isNaN(productId)) {
          throw new Error(
            `${translations[language].invalidProductId}${index + 1}`
          );
        }

        return {
          product: productId,
          quantity: parseInt(item["Quantity"]),
          branch_id: branchId,
        };
      });

      const response = await fetch(
        `https://bill.shiaamalastore.com/api/api/inventory/bulk-create/${branchId}/`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ inventory: inventoryItems }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        Swal.fire({
          title: translations[language].successTitle,
          text: translations[language].bulkSuccessText,
          icon: "success",
        }).then(() => {
          setExcelFile(null);
          setExcelData(null);
          if (fileInputRef.current) fileInputRef.current.value = "";
          navigate("/inventorylist");
        });
      } else {
        throw new Error(data.detail || "Failed to upload inventory");
      }
    } catch (error) {
      Swal.fire({
        title: translations[language].errorTitle,
        text: error.message,
        icon: "error",
      });
    } finally {
      setBulkLoading(false);
    }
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

  // Fetch products for the current branch
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setFetchingProducts(true);
        const token = localStorage.getItem("access");
        const branchId = localStorage.getItem("branch_id") || "";

        if (!branchId) {
          throw new Error("Branch ID not found");
        }

        const response = await fetch(
          `https://bill.shiaamalastore.com/api/api/product-list/branch_id=${branchId}/`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (response.ok) {
          const data = await response.json();
          setProducts(data);
        } else {
          throw new Error("Failed to fetch products");
        }
      } catch (error) {
        Swal.fire({
          title: translations[language].errorTitle,
          text: error.message,
          icon: "error",
        });
      } finally {
        setFetchingProducts(false);
      }
    };

    fetchProducts();
  }, [language]);

  const toggleSidebar = () => {
    if (isMobileView) setIsMobileSidebarVisible((prev) => !prev);
    else setIsCollapsed((prev) => !prev);
  };

  const closeMobileSidebar = () => setIsMobileSidebarVisible(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const token = localStorage.getItem("access");
      const branchId = formData.branch_id || localStorage.getItem("branch_id");

      if (!formData.product || !formData.quantity) {
        throw new Error(translations[language].requiredField);
      }

      const response = await fetch(
        `https://bill.shiaamalastore.com/api/api/inventory/create/branch_id=${branchId}/`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            product: parseInt(formData.product),
            quantity: parseInt(formData.quantity),
          }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        Swal.fire({
          title: translations[language].successTitle,
          text: translations[language].successText,
          icon: "success",
        }).then(() => navigate("/inventorylist"));
      } else {
        throw new Error(data.detail || "Failed to add inventory");
      }
    } catch (error) {
      Swal.fire({
        title: translations[language].errorTitle,
        text: error.message,
        icon: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  const getProductName = (product) => {
    return language === "ta" && product.name_ta
      ? product.name_ta
      : product.name;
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
        <div className="inventory-add-container">
          <h1 className="page-title">{translations[language].title}</h1>

          <div className="upload-tabs">
            <button
              className={`tab-button ${activeTab === "single" ? "active" : ""}`}
              onClick={() => setActiveTab("single")}
            >
              {translations[language].singleUploadTitle}
            </button>
            <button
              className={`tab-button ${activeTab === "bulk" ? "active" : ""}`}
              onClick={() => setActiveTab("bulk")}
            >
              {translations[language].bulkUploadTitle}
            </button>
          </div>

          {activeTab === "single" ? (
            <form onSubmit={handleSubmit} className="inventory-form">
              {/* Your existing single inventory form */}
              <div className="form-group">
                <label htmlFor="product">
                  {translations[language].productLabel}
                </label>
                {fetchingProducts ? (
                  <p>{translations[language].fetchingProducts}</p>
                ) : products.length > 0 ? (
                  <select
                    id="product"
                    name="product"
                    value={formData.product}
                    onChange={handleChange}
                    required
                    className="form-select"
                  >
                    <option value="">
                      {translations[language].productLabel}
                    </option>
                    {products.map((product) => (
                      <option key={product.id} value={product.id}>
                        {getProductName(product)} - {product.category_name}
                      </option>
                    ))}
                  </select>
                ) : (
                  <p className="no-products">
                    {translations[language].noProducts}
                  </p>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="quantity">
                  {translations[language].quantityLabel}
                </label>
                <input
                  type="number"
                  id="quantity"
                  name="quantity"
                  min="1"
                  style={{ color: "black" }}
                  value={formData.quantity}
                  onChange={handleChange}
                  required
                  className="form-input"
                  placeholder={translations[language].quantityLabel}
                />
              </div>

              {localStorage.getItem("user") &&
                JSON.parse(localStorage.getItem("user")).role === "admin" && (
                  <div className="form-group">
                    <label htmlFor="branch_id">
                      {translations[language].branchLabel}
                    </label>
                    <input
                      type="text"
                      id="branch_id"
                      name="branch_id"
                      style={{ color: "black" }}
                      value={formData.branch_id}
                      onChange={handleChange}
                      required
                      className="form-input"
                      placeholder={translations[language].branchLabel}
                    />
                  </div>
                )}

              <div className="form-actions">
                <button
                  type="submit"
                  className="submit-btn"
                  disabled={loading || products.length === 0}
                >
                  {loading
                    ? translations[language].loadingText
                    : translations[language].submitButton}
                </button>
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={() => navigate(-1)}
                >
                  {translations[language].cancelButton}
                </button>
              </div>
            </form>
          ) : (
            <div className="bulk-upload-container">
              <div className="bulk-upload-actions">
                <button
                  type="button"
                  className="download-sample-btn"
                  onClick={downloadSampleExcel}
                >
                  {translations[language].downloadSample}
                </button>
              </div>

              <div className="bulk-upload-form">
                <h3>{translations[language].uploadExcel}</h3>
                <p className="instructions">
                  {translations[language].bulkInstructions}
                </p>

                <div className="file-upload-wrapper">
                  <label className="file-upload-label">
                    {translations[language].chooseFile}
                    <input
                      type="file"
                      ref={fileInputRef}
                      accept=".xlsx, .xls"
                      onChange={handleFile}
                      className="file-upload-input"
                    />
                  </label>
                  <span className="file-name">
                    {excelFile
                      ? excelFile.name
                      : translations[language].noFileChosen}
                  </span>
                </div>

                {excelError && (
                  <div className="error-message">{excelError}</div>
                )}

                <div className="form-actions">
                  <button
                    type="button"
                    className="submit-btn bulk-upload-btn"
                    onClick={handleBulkUpload}
                    disabled={bulkLoading || !excelFile}
                  >
                    {bulkLoading
                      ? translations[language].bulkLoadingText
                      : translations[language].bulkUploadButton}
                  </button>
                  <button
                    type="button"
                    className="cancel-btn"
                    onClick={() => navigate(-1)}
                  >
                    {translations[language].cancelButton}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Inventoryadd;
