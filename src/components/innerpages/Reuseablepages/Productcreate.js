import React, { useEffect, useState, useContext, useRef } from "react";
import Swal from "sweetalert2";
import { LanguageContext } from "../../../LanguageContext";
import "./Productcreate.css";

const ProductCreate = ({ onClose, onProductCreated }) => {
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
  const [isManualEdit, setIsManualEdit] = useState(false);
  const nameInputRef = useRef(null);
  const nameTaInputRef = useRef(null);
  const { language } = useContext(LanguageContext);

  // Translations
  const translations = {
    en: {
      title: "Add New Product",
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
      successTitle: "Success!",
      successText: "Product created successfully",
      errorTitle: "Error",
      requiredField: "This field is required",
      translationError: "Translation failed. Please enter manually.",
      confirmCreateText: "Are you sure you want to create this product?",
      createError: "Failed to create product. Please try again.",
    },
    ta: {
      title: "புதிய பொருளைச் சேர்க்கவும்",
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
      successTitle: "வெற்றி!",
      successText: "பொருள் வெற்றிகரமாக உருவாக்கப்பட்டது",
      errorTitle: "பிழை",
      requiredField: "இந்த புலம் தேவையானது",
      translationError: "மொழிபெயர்ப்பு தோல்வியுற்றது. கைமுறையாக உள்ளிடவும்.",
      confirmCreateText: "இந்த பொருளை உருவாக்க விரும்புகிறீர்களா?",
      createError: "பொருளை உருவாக்க முடியவில்லை. மீண்டும் முயற்சிக்கவும்.",
    },
  };

  // Function to translate English to Tamil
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

  // Debounce function
  const debounce = (func, delay) => {
    let timer;
    return function (...args) {
      clearTimeout(timer);
      timer = setTimeout(() => func.apply(this, args), delay);
    };
  };

  const debouncedTranslate = debounce(translateToTamil, 500);

  useEffect(() => {
    if (formData.name) {
      setIsManualEdit(false);
      debouncedTranslate(formData.name);
    }
  }, [formData.name]);

  // Fetch categories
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

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    if (
      name === "name_ta" &&
      nameTaInputRef.current === document.activeElement
    ) {
      setIsManualEdit(true);
    }

    if (name === "name" && value) {
      setIsManualEdit(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // First validate required fields
    if (!formData.name || !formData.name_ta || !formData.category) {
      Swal.fire({
        title: translations[language].errorTitle,
        text: translations[language].requiredField,
        icon: "error",
        confirmButtonText: translations[language].cancelButton,
      });
      return;
    }

    // Show confirmation dialog
    const result = await Swal.fire({
      title: translations[language].title,
      text:
        translations[language].confirmCreateText ||
        "Are you sure you want to create this product?",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: translations[language].submitButton,
      cancelButtonText: translations[language].cancelButton,
      reverseButtons: true,
    });

    if (!result.isConfirmed) {
      return;
    }

    setLoading(true);

    try {
      const token = localStorage.getItem("access");
      const branchId = formData.branch_id || localStorage.getItem("branch_id");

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
        await Swal.fire({
          title: translations[language].successTitle,
          text: translations[language].successText,
          icon: "success",
          timer: 2000,
          timerProgressBar: true,
          showConfirmButton: false,
        });

        if (onProductCreated) onProductCreated(data);
        if (onClose) onClose();
      } else {
        throw new Error(
          data.detail ||
            translations[language].createError ||
            "Failed to create product"
        );
      }
    } catch (error) {
      Swal.fire({
        title: translations[language].errorTitle,
        text: error.message,
        icon: "error",
        confirmButtonText: translations[language].cancelButton,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="product-create-popup">
      <div className="popup-content">
        <h2>{translations[language].title}</h2>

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
            >
              <option value="">{translations[language].categoryLabel}</option>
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
            />
            {isManualEdit && (
              <small className="manual-edit-notice">
                {translations[language].translationError}
              </small>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="hsn_code">{translations[language].hsnLabel}</label>
            <input
              type="text"
              id="hsn_code"
              name="hsn_code"
              style={{ color: "black" }}
              value={formData.hsn_code}
              onChange={handleChange}
            />
          </div>

          <div className="form-row">
            <div className="form-group">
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
              />
            </div>

            <div className="form-group">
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
              />
            </div>

            <div className="form-group">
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
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="product_type">
                {translations[language].productTypeLabel}
              </label>
              <select
                id="product_type"
                name="product_type"
                style={{ color: "black" }}
                value={formData.product_type}
                onChange={handleChange}
              >
                {Object.entries(translations[language].productTypeOptions).map(
                  ([value, label]) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  )
                )}
              </select>
            </div>

            {/* <div className="form-group">
              <label htmlFor="unit">
                {translations[language].unitLabel}
              </label>
              <select
                id="unit"
                name="unit"
                value={formData.unit}
                onChange={handleChange}
              >
                {Object.entries(translations[language].unitOptions).map(
                  ([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                )}
              </select>
            </div> */}
            <div className="form-group">
              <label htmlFor="unit">{translations[language].unitLabel}</label>
              <select
                id="unit"
                name="unit"
                style={{ color: "black" }}
                value={formData.unit}
                onChange={handleChange}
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
              <div className="form-group">
                <label htmlFor="cgst">{translations[language].cgstLabel}</label>
                <input
                  type="number"
                  id="cgst"
                  name="cgst"
                  value={formData.cgst}
                  onChange={handleChange}
                  step="0.01"
                  min="0"
                  max="100"
                  style={{ color: "black" }}
                />
              </div>

              <div className="form-group">
                <label htmlFor="sgst">{translations[language].sgstLabel}</label>
                <input
                  type="number"
                  id="sgst"
                  name="sgst"
                  value={formData.sgst}
                  onChange={handleChange}
                  step="0.01"
                  min="0"
                  style={{ color: "black" }}
                  max="100"
                />
              </div>
            </div>
          )}

          <div className="form-group">
            <label>{translations[language].dimensionsLabel}</label>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="width">
                  {translations[language].widthLabel}
                </label>
                <input
                  type="number"
                  id="width"
                  name="width"
                  value={formData.width}
                  onChange={handleChange}
                  step="0.01"
                  style={{ color: "black" }}
                  min="0"
                />
              </div>

              <div className="form-group">
                <label htmlFor="height">
                  {translations[language].heightLabel}
                </label>
                <input
                  type="number"
                  id="height"
                  name="height"
                  value={formData.height}
                  onChange={handleChange}
                  step="0.01"
                  min="0"
                  style={{ color: "black" }}
                />
              </div>

              <div className="form-group">
                <label htmlFor="length">
                  {translations[language].lengthLabel}
                </label>
                <input
                  type="number"
                  id="length"
                  name="length"
                  value={formData.length}
                  onChange={handleChange}
                  step="0.01"
                  min="0"
                  style={{ color: "black" }}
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
                />
              </div>
            )}

          <div className="vedorbillcreate-form-actions">
            <button type="submit" disabled={loading}>
              {loading
                ? translations[language].loadingText
                : translations[language].submitButton}
            </button>
            <button type="button" onClick={onClose}>
              {translations[language].cancelButton}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProductCreate;
