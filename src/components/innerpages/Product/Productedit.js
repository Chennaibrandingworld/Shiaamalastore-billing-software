import React, { useContext, useEffect, useState, useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Swal from "sweetalert2";
import Header from "../../mainpages/Header";
import Sidenav from "../../mainpages/Sidenav";
import { LanguageContext } from "../../../LanguageContext";
import "./Product.css";

const Productedit = () => {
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
  });

  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isManualEdit, setIsManualEdit] = useState(false);
  const nameInputRef = useRef(null);
  const nameTaInputRef = useRef(null);
  const { branchId, productId } = useParams();
  const navigate = useNavigate();
  const { language } = useContext(LanguageContext);

  // Translations
  const translations = {
    en: {
      title: "Edit Product",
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
      },
      dimensionsLabel: "Dimensions (cm)",
      widthLabel: "Width",
      heightLabel: "Height",
      lengthLabel: "Length",
      categoryLabel: "Category",
      submitButton: "Update Product",
      cancelButton: "Cancel",
      loadingText: "Updating...",
      successTitle: "Success!",
      successText: "Product updated successfully",
      errorTitle: "Error",
      requiredField: "This field is required",
      translationError: "Translation failed. Please enter manually.",
      fetchError: "Failed to fetch product details",
    },
    ta: {
      title: "பொருளை திருத்து",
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
      },
      dimensionsLabel: "பரிமாணங்கள் (செ.மீ)",
      widthLabel: "அகலம்",
      heightLabel: "உயரம்",
      lengthLabel: "நீளம்",
      categoryLabel: "வகை",
      submitButton: "பொருளை புதுப்பிக்கவும்",
      cancelButton: "ரத்து செய்",
      loadingText: "புதுப்பிக்கிறது...",
      successTitle: "வெற்றி!",
      successText: "பொருள் வெற்றிகரமாக புதுப்பிக்கப்பட்டது",
      errorTitle: "பிழை",
      requiredField: "இந்த புலம் தேவையானது",
      translationError: "மொழிபெயர்ப்பு தோல்வியுற்றது. கைமுறையாக உள்ளிடவும்.",
      fetchError: "பொருள் விவரங்களைப் பெறுவதில் தோல்வி",
    },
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

  // Fetch product details and categories
  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("access");

        // Fetch product details
        const productResponse = await fetch(
          `https://bill.shiaamalastore.com/api/api/product-list/branch_id=${branchId}/product-id=${productId}/`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (!productResponse.ok) {
          throw new Error(translations[language].fetchError);
        }

        const productData = await productResponse.json();

        // Fetch categories
        const categoriesResponse = await fetch(
          `https://bill.shiaamalastore.com/api/api/category-list/branch_id=${branchId}/`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (categoriesResponse.ok) {
          const categoriesData = await categoriesResponse.json();
          setCategories(categoriesData);
        }

        // Set form data with product details
        setFormData({
          category: productData.category,
          name: productData.name,
          name_ta: productData.name_ta || "",
          hsn_code: productData.hsn_code || "",
          purchase_price: productData.purchase_price,
          retail_price: productData.retail_price,
          wholesale_price: productData.wholesale_price,
          product_type: productData.product_type,
          cgst: productData.cgst || 0,
          sgst: productData.sgst || 0,
          is_active: productData.is_active,
          unit: productData.unit,
          width: productData.width || "",
          height: productData.height || "",
          length: productData.length || "",
        });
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

    fetchData();
  }, [branchId, productId, language]);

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

      // Required fields validation
      if (!formData.name || !formData.category) {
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
        `https://bill.shiaamalastore.com/api/api/product-edit/branch_id=${branchId}/id=${productId}/`,
        {
          method: "PUT",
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
        throw new Error(data.detail || "Failed to update product");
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
        <div className="product-edit-container">
          <h1 className="page-title">{translations[language].title}</h1>

          {loading ? (
            <div className="containerspinner">
              <div className="spinner-square">
                <div className="square-1 square"></div>
                <div className="square-2 square"></div>
                <div className="square-3 square"></div>
              </div>
            </div>
          ) : (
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
                  style={{ color: "black" }}
                  name="name"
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
                      style={{ color: "black" }}
                      name="length"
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
                  checked={formData.is_active}
                  onChange={handleChange}
                />
                <label htmlFor="is_active">
                  {translations[language].activeLabel}
                </label>
              </div>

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
          )}
        </div>
      </main>
    </div>
  );
};

export default Productedit;
