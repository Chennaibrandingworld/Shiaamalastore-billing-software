import React, { useEffect, useState, useContext, useRef } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import * as XLSX from "xlsx";
import Header from "../../mainpages/Header";
import Sidenav from "../../mainpages/Sidenav";
import { LanguageContext } from "../../../LanguageContext";
import "./Product.css";

const Productadd = () => {
  // Layout state
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileView, setIsMobileView] = useState(false);
  const [isMobileSidebarVisible, setIsMobileSidebarVisible] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    category: "",
    name: "",
    name_ta: "",
    hsn_code: "",
    purchase_price: "",
    retail_price: "",
    wholesale_price: "",
    product_type: "non_agricultural",
    cgst: 9,
    sgst: 9,
    is_active: true,
    unit: "pcs",
    width: "",
    height: "",
    length: "",
    branch_id: localStorage.getItem("branch_id") || "",
  });

  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [bulkLoading, setBulkLoading] = useState(false);
  const [isManualEdit, setIsManualEdit] = useState(false);
  const [activeTab, setActiveTab] = useState("single"); // 'single' or 'bulk'
  const [excelFile, setExcelFile] = useState(null);
  const [excelError, setExcelError] = useState(null);
  const [excelData, setExcelData] = useState(null);
  const nameInputRef = useRef(null);
  const nameTaInputRef = useRef(null);
  const fileInputRef = useRef(null);
  const navigate = useNavigate();
  const { language } = useContext(LanguageContext);

  // Translations (add bulk upload translations)
  const translations = {
    en: {
      title: "Add New Product",
      singleUploadTitle: "Add Single Product",
      bulkUploadTitle: "Bulk Upload Products",
      categoryLabel: "Category",
      nameLabel: "Product Name (English)",
      nameTamilLabel: "Product Name (Tamil)",
      hsnLabel: "HSN Code",
      purchasePriceLabel: "Purchase Price (₹)",
      retailPriceLabel: "Retail Price (₹)",
      wholesalePriceLabel: "Wholesale Price (₹)",
      productTypeLabel: "Product Type",
      productTypeOptions: {
        agricultural: "Agricultural",
        non_agricultural: "Non-Agricultural",
      },
      cgstLabel: "CGST (%)",
      sgstLabel: "SGST (%)",
      activeLabel: "Active",
      unitLabel: "Unit",
      unitOptions: {
        pcs: "Pieces",
        kg: "Kilogram",
        g: "Gram",
        l: "Liter",
        ml: "Milliliter",
        m: "Meter",
      },
      dimensionsLabel: "Dimensions (cm)",
      widthLabel: "Width",
      heightLabel: "Height",
      lengthLabel: "Length",
      branchLabel: "Branch ID",
      submitButton: "Create Product",
      cancelButton: "Cancel",
      loadingText: "Creating...",
      bulkLoadingText: "Uploading...",
      successTitle: "Success!",
      successText: "Product created successfully",
      bulkSuccessText: "Products uploaded successfully",
      errorTitle: "Error",
      requiredField: "This field is required",
      translationError: "Translation failed. Please enter manually.",
      downloadSample: "Download Sample Excel",
      uploadExcel: "Upload Excel File",
      chooseFile: "Choose Excel File",
      noFileChosen: "No file chosen",
      bulkUploadButton: "Upload Products",
      bulkInstructions:
        "Upload an Excel file with product details. Make sure to follow the sample format.",
      bulkFileRequired: "Please select an Excel file to upload",
      invalidFileType: "Please upload only Excel files (.xlsx, .xls)",
      fileUploaded: "File uploaded: ",
    },
    ta: {
      title: "புதிய பொருளைச் சேர்க்கவும்",
      singleUploadTitle: "ஒற்றை பொருளை சேர்க்கவும்",
      bulkUploadTitle: "பொருட்களை மொத்தமாக பதிவேற்றவும்",
      categoryLabel: "வகை",
      nameLabel: "பொருள் பெயர் (ஆங்கிலம்)",
      nameTamilLabel: "பொருள் பெயர் (தமிழ்)",
      hsnLabel: "HSN குறியீடு",
      purchasePriceLabel: "வாங்கும் விலை (₹)",
      retailPriceLabel: "சில்லறை விலை (₹)",
      wholesalePriceLabel: "மொத்த விலை (₹)",
      productTypeLabel: "பொருள் வகை",
      productTypeOptions: {
        agricultural: "விவசாய",
        non_agricultural: "விவசாயம் அல்லாத",
      },
      cgstLabel: "CGST (%)",
      sgstLabel: "SGST (%)",
      activeLabel: "செயலில்",
      unitLabel: "அலகு",
      unitOptions: {
        pcs: "துண்டுகள்",
        kg: "கிலோகிராம்",
        g: "கிராம்",
        l: "லிட்டர்",
        ml: "மில்லிலிட்டர்",
        m: "மீட்டர்",
      },
      dimensionsLabel: "பரிமாணங்கள் (செ.மீ)",
      widthLabel: "அகலம்",
      heightLabel: "உயரம்",
      lengthLabel: "நீளம்",
      branchLabel: "கிளை ஐடி",
      submitButton: "பொருளை உருவாக்கு",
      cancelButton: "ரத்து செய்",
      loadingText: "உருவாக்குகிறது...",
      bulkLoadingText: "பதிவேற்றுகிறது...",
      successTitle: "வெற்றி!",
      successText: "பொருள் வெற்றிகரமாக உருவாக்கப்பட்டது",
      bulkSuccessText: "பொருட்கள் வெற்றிகரமாக பதிவேற்றப்பட்டன",
      errorTitle: "பிழை",
      requiredField: "இந்த புலம் தேவையானது",
      translationError: "மொழிபெயர்ப்பு தோல்வியுற்றது. கைமுறையாக உள்ளிடவும்.",
      downloadSample: "மாதிரி எக்செல் பதிவிறக்க",
      uploadExcel: "எக்செல் கோப்பை பதிவேற்றவும்",
      chooseFile: "எக்செல் கோப்பைத் தேர்ந்தெடுக்கவும்",
      noFileChosen: "கோப்பு தேர்ந்தெடுக்கப்படவில்லை",
      bulkUploadButton: "பொருட்களை பதிவேற்றவும்",
      bulkInstructions:
        "பொருள் விவரங்களுடன் ஒரு எக்செல் கோப்பை பதிவேற்றவும். மாதிரி வடிவத்தைப் பின்பற்றுவதை உறுதிப்படுத்திக் கொள்ளுங்கள்.",
      bulkFileRequired: "பதிவேற்ற எக்செல் கோப்பைத் தேர்ந்தெடுக்கவும்",
      invalidFileType: "எக்செல் கோப்புகளை மட்டும் பதிவேற்றவும் (.xlsx, .xls)",
      fileUploaded: "கோப்பு பதிவேற்றப்பட்டது: ",
    },
  };

  // Function to download sample Excel file
  const downloadSampleExcel = () => {
    // const sampleData = [
    //   {
    //     "Category ID": "",
    //     "Product Name (English)": "",
    //     "Product Name (Tamil)": "",
    //     "HSN Code": "",
    //     "Purchase Price": "",
    //     "Retail Price": "",
    //     "Wholesale Price": "",
    //     "Product Type": "non_agricultural",
    //     "CGST (%)": 9,
    //     "SGST (%)": 9,
    //     Unit: "pcs",
    //     "Width (cm)": "",
    //     "Height (cm)": "",
    //     "Length (cm)": "",
    //     "Active (true/false)": true,
    //   },
    const sampleData = [
      {
        "Category ID": "",
        "Product Name (English)": "",
        "Product Name (Tamil)": "",
        "HSN Code": "",
        "Purchase Price": "",
        "Retail Price": "",
        "Wholesale Price": "",
        "Product Type": "agricultural or non_agricultural", // Can be "agricultural" or "non_agricultural"
        "CGST (%)": "",
        "SGST (%)": "",
        Unit: "pcs, kg, g ,l ,ml or m", // Can be "pcs", "kg", "g", "l", "ml", or "m"
        "Width (cm)": "",
        "Height (cm)": "",
        "Length (cm)": "",
        "Active (true/false)": true,
      },
    ];

    const worksheet = XLSX.utils.json_to_sheet(sampleData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Products");
    XLSX.writeFile(workbook, "product_sample.xlsx");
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

  // Bulk upload products
  const handleBulkUpload = async () => {
    if (!excelFile || !excelData) {
      setExcelError(translations[language].bulkFileRequired);
      return;
    }

    setBulkLoading(true);

    try {
      const token = localStorage.getItem("access");
      const branchId = localStorage.getItem("branch_id");

      // Transform data to match API format
      const products = excelData.map((item) => ({
        category: item["Category ID"],
        name: item["Product Name (English)"],
        name_ta: item["Product Name (Tamil)"],
        hsn_code: item["HSN Code"],
        purchase_price: item["Purchase Price"],
        retail_price: item["Retail Price"],
        wholesale_price: item["Wholesale Price"],
        product_type: item["Product Type"] || "non_agricultural",
        cgst:
          item["CGST (%)"] ||
          (item["Product Type"] === "non_agricultural" ? 9 : 0),
        sgst:
          item["SGST (%)"] ||
          (item["Product Type"] === "non_agricultural" ? 9 : 0),
        is_active: item["Active (true/false)"] !== false,
        unit: item["Unit"] || "pcs",
        width: item["Width (cm)"],
        height: item["Height (cm)"],
        length: item["Length (cm)"],
        branch_id: branchId,
      }));

      const response = await fetch(
        `https://bill.shiaamalastore.com/api/api/product/bulk-create/branch_id=${branchId}/`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ products }),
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
          navigate("/productlist");
        });
      } else {
        throw new Error(data.detail || "Failed to upload products");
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

  // Function to translate English to Tamil using Google Translate API
  const translateToTamil = async (text) => {
    if (!text || isManualEdit) return;

    try {
      const response = await fetch(
        `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=ta&dt=t&q=${encodeURIComponent(
          text
        )}`
      );

      if (!response.ok) {
        throw new Error("Translation API error");
      }

      const data = await response.json();
      const translatedText = data[0]?.map((item) => item[0]).join("");

      if (translatedText) {
        setFormData((prev) => ({
          ...prev,
          name_ta: translatedText,
        }));
      }
    } catch (error) {
      console.error("Translation error:", error);
      Swal.fire({
        title: translations[language].errorTitle,
        text: translations[language].translationError,
        icon: "warning",
      });
    }
  };

  // Debounce function to limit API calls
  const debounce = (func, delay) => {
    let timer;
    return function (...args) {
      clearTimeout(timer);
      timer = setTimeout(() => func.apply(this, args), delay);
    };
  };

  const debouncedTranslate = debounce(translateToTamil, 500);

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

  // Effect to handle translation when English name changes
  useEffect(() => {
    if (formData.name) {
      // Reset manual edit mode when English text changes
      setIsManualEdit(false);
      debouncedTranslate(formData.name);
    }
  }, [formData.name]);

  // Fetch categories on component mount
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const token = localStorage.getItem("access");
        const branchId = localStorage.getItem("branch_id");

        const response = await fetch(
          `https://bill.shiaamalastore.com/api/api/category-list/branch_id=${branchId}/`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (response.ok) {
          const data = await response.json();
          setCategories(data);
        }
      } catch (error) {
        console.error("Error fetching categories:", error);
      }
    };

    fetchCategories();
  }, []);

  const toggleSidebar = () => {
    if (isMobileView) setIsMobileSidebarVisible((prev) => !prev);
    else setIsCollapsed((prev) => !prev);
  };

  const closeMobileSidebar = () => setIsMobileSidebarVisible(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    // Detect manual edit of Tamil field
    if (
      name === "name_ta" &&
      nameTaInputRef.current === document.activeElement
    ) {
      setIsManualEdit(true);
    }

    // When English field changes, disable manual edit mode
    if (name === "name" && value) {
      setIsManualEdit(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const token = localStorage.getItem("access");
      const branchId = formData.branch_id || localStorage.getItem("branch_id");

      // Required fields validation
      if (!formData.name || !formData.name_ta || !formData.category) {
        throw new Error(translations[language].requiredField);
      }

      // Prepare product data based on product type
      const productData = {
        category: formData.category,
        name: formData.name,
        name_ta: formData.name_ta,
        hsn_code: formData.hsn_code,
        purchase_price: formData.purchase_price,
        retail_price: formData.retail_price,
        wholesale_price: formData.wholesale_price,
        product_type: formData.product_type,
        is_active: formData.is_active,
        unit: formData.unit,
        width: formData.width,
        height: formData.height,
        length: formData.length,
      };

      // Add GST only for non-agricultural products
      if (formData.product_type === "non_agricultural") {
        productData.cgst = formData.cgst;
        productData.sgst = formData.sgst;
      }

      const response = await fetch(
        `https://bill.shiaamalastore.com/api/api/product/create/branch_id=${branchId}/`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(productData),
        }
      );

      const data = await response.json();

      if (response.ok) {
        Swal.fire({
          title: translations[language].successTitle,
          text: translations[language].successText,
          icon: "success",
        }).then(() => navigate("/productlist"));
      } else {
        throw new Error(data.detail || "Failed to create product");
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
        <div className="product-add-container">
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
            <form onSubmit={handleSubmit} className="product-form">
              <div className="form-group">
                <label htmlFor="category">
                  {translations[language].categoryLabel}
                </label>
                <select
                  id="category"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  required
                  className="form-control"
                >
                  <option value="">
                    {translations[language].categoryLabel}
                  </option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {language === "en" ? cat.name : cat.name_ta}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="name">{translations[language].nameLabel}</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  style={{ color: "black" }}
                  ref={nameInputRef}
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder={translations[language].nameLabel}
                />
              </div>

              <div className="form-group">
                <label htmlFor="name_ta">
                  {translations[language].nameTamilLabel}
                </label>
                <input
                  type="text"
                  id="name_ta"
                  name="name_ta"
                  style={{ color: "black" }}
                  ref={nameTaInputRef}
                  value={formData.name_ta}
                  onChange={handleChange}
                  required
                  placeholder={translations[language].nameTamilLabel}
                />
                {isManualEdit && (
                  <small className="manual-edit-notice">
                    {language === "en"
                      ? "Manual edit mode - translation disabled"
                      : "கைமுறை திருத்தம் - மொழிபெயர்ப்பு முடக்கப்பட்டது"}
                  </small>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="hsn_code">
                  {translations[language].hsnLabel}
                </label>
                <input
                  type="text"
                  id="hsn_code"
                  name="hsn_code"
                  style={{ color: "black" }}
                  value={formData.hsn_code}
                  onChange={handleChange}
                  placeholder={translations[language].hsnLabel}
                />
              </div>

              <div className="form-row">
                <div className="form-group col-md-4">
                  <label htmlFor="purchase_price">
                    {translations[language].purchasePriceLabel}
                  </label>
                  <input
                    type="number"
                    id="purchase_price"
                    name="purchase_price"
                    style={{ color: "black" }}
                    value={formData.purchase_price}
                    onChange={handleChange}
                    step="0.01"
                    placeholder={translations[language].purchasePriceLabel}
                  />
                </div>

                <div className="form-group col-md-4">
                  <label htmlFor="retail_price">
                    {translations[language].retailPriceLabel}
                  </label>
                  <input
                    type="number"
                    id="retail_price"
                    name="retail_price"
                    style={{ color: "black" }}
                    value={formData.retail_price}
                    onChange={handleChange}
                    step="0.01"
                    placeholder={translations[language].retailPriceLabel}
                  />
                </div>

                <div className="form-group col-md-4">
                  <label htmlFor="wholesale_price">
                    {translations[language].wholesalePriceLabel}
                  </label>
                  <input
                    type="number"
                    id="wholesale_price"
                    name="wholesale_price"
                    style={{ color: "black" }}
                    value={formData.wholesale_price}
                    onChange={handleChange}
                    step="0.01"
                    placeholder={translations[language].wholesalePriceLabel}
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group col-md-6">
                  <label htmlFor="product_type">
                    {translations[language].productTypeLabel}
                  </label>
                  <select
                    id="product_type"
                    name="product_type"
                    style={{ color: "black" }}
                    value={formData.product_type}
                    onChange={handleChange}
                    className="form-control"
                  >
                    {Object.entries(
                      translations[language].productTypeOptions
                    ).map(([value, label]) => (
                      <option key={value} value={value}>
                        {label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group col-md-6">
                  <label htmlFor="unit">
                    {translations[language].unitLabel}
                  </label>
                  <select
                    id="unit"
                    name="unit"
                    style={{ color: "black" }}
                    value={formData.unit}
                    onChange={handleChange}
                    className="form-control"
                  >
                    {Object.entries(translations[language].unitOptions).map(
                      ([value, label]) => (
                        <option key={value} value={value}>
                          {label}
                        </option>
                      )
                    )}
                  </select>
                </div>
              </div>

              {formData.product_type === "non_agricultural" && (
                <div className="form-row">
                  <div className="form-group col-md-6">
                    <label htmlFor="cgst">
                      {translations[language].cgstLabel}
                    </label>
                    <input
                      type="number"
                      id="cgst"
                      name="cgst"
                      style={{ color: "black" }}
                      value={formData.cgst}
                      onChange={handleChange}
                      step="0.01"
                      min="0"
                      max="100"
                      placeholder={translations[language].cgstLabel}
                    />
                  </div>

                  <div className="form-group col-md-6">
                    <label htmlFor="sgst">
                      {translations[language].sgstLabel}
                    </label>
                    <input
                      type="number"
                      id="sgst"
                      name="sgst"
                      style={{ color: "black" }}
                      value={formData.sgst}
                      onChange={handleChange}
                      step="0.01"
                      min="0"
                      max="100"
                      placeholder={translations[language].sgstLabel}
                    />
                  </div>
                </div>
              )}

              <div className="form-group">
                <label>{translations[language].dimensionsLabel}</label>
                <div className="form-row">
                  <div className="form-group col-md-4">
                    <label htmlFor="width">
                      {translations[language].widthLabel}
                    </label>
                    <input
                      type="number"
                      id="width"
                      name="width"
                      style={{ color: "black" }}
                      value={formData.width}
                      onChange={handleChange}
                      step="0.01"
                      min="0"
                      placeholder={translations[language].widthLabel}
                    />
                  </div>

                  <div className="form-group col-md-4">
                    <label htmlFor="height">
                      {translations[language].heightLabel}
                    </label>
                    <input
                      type="number"
                      id="height"
                      name="height"
                      style={{ color: "black" }}
                      value={formData.height}
                      onChange={handleChange}
                      step="0.01"
                      min="0"
                      placeholder={translations[language].heightLabel}
                    />
                  </div>

                  <div className="form-group col-md-4">
                    <label htmlFor="length">
                      {translations[language].lengthLabel}
                    </label>
                    <input
                      type="number"
                      id="length"
                      name="length"
                      style={{ color: "black" }}
                      value={formData.length}
                      onChange={handleChange}
                      step="0.01"
                      min="0"
                      placeholder={translations[language].lengthLabel}
                    />
                  </div>
                </div>
              </div>

              <div className="form-group checkbox-group">
                <input
                  type="checkbox"
                  id="is_active"
                  name="is_active"
                  style={{ color: "black" }}
                  checked={formData.is_active}
                  onChange={handleChange}
                />
                <label htmlFor="is_active">
                  {translations[language].activeLabel}
                </label>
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
                      placeholder={translations[language].branchLabel}
                    />
                  </div>
                )}

              <div className="form-actions">
                <button type="submit" className="submit-btn" disabled={loading}>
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

export default Productadd;
