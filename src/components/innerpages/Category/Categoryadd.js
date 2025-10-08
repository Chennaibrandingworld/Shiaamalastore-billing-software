import React, { useEffect, useState, useContext, useRef } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import Header from "../../mainpages/Header";
import Sidenav from "../../mainpages/Sidenav";
import { LanguageContext } from "../../../LanguageContext";
import "./Category.css";

const Categoryadd = () => {
  // Layout state
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileView, setIsMobileView] = useState(false);
  const [isMobileSidebarVisible, setIsMobileSidebarVisible] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    name: "",
    name_ta: "",
    is_active: true,
    branch_id: localStorage.getItem("branch_id") || "",
  });

  const [loading, setLoading] = useState(false);
  const [isManualEdit, setIsManualEdit] = useState(false);
  const nameInputRef = useRef(null);
  const nameTaInputRef = useRef(null);
  const navigate = useNavigate();
  const { language } = useContext(LanguageContext);

  // Translations
  const translations = {
    en: {
      title: "Add New Category",
      nameLabel: "Category Name (English)",
      nameTamilLabel: "Category Name (Tamil)",
      activeLabel: "Active",
      branchLabel: "Branch ID",
      submitButton: "Create Category",
      cancelButton: "Cancel",
      loadingText: "Creating...",
      successTitle: "Success!",
      successText: "Category created successfully",
      errorTitle: "Error",
      requiredField: "This field is required",
      translationError: "Translation failed. Please enter manually.",
    },
    ta: {
      title: "புதிய வகையைச் சேர்க்கவும்",
      nameLabel: "வகை பெயர் (ஆங்கிலம்)",
      nameTamilLabel: "வகை பெயர் (தமிழ்)",
      activeLabel: "செயலில்",
      branchLabel: "கிளை ஐடி",
      submitButton: "வகையை உருவாக்கு",
      cancelButton: "ரத்து செய்",
      loadingText: "உருவாக்குகிறது...",
      successTitle: "வெற்றி!",
      successText: "வகை வெற்றிகரமாக உருவாக்கப்பட்டது",
      errorTitle: "பிழை",
      requiredField: "இந்த புலம் தேவையானது",
      translationError: "மொழிபெயர்ப்பு தோல்வியுற்றது. கைமுறையாக உள்ளிடவும்.",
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

      if (!formData.name || !formData.name_ta) {
        throw new Error(translations[language].requiredField);
      }

      const response = await fetch(
        `https://bill.shiaamalastore.com/api/api/category/create/branch_id=${branchId}/`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            name: formData.name,
            name_ta: formData.name_ta,
            is_active: formData.is_active,
          }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        Swal.fire({
          title: translations[language].successTitle,
          text: translations[language].successText,
          icon: "success",
        }).then(() => navigate("/categorylist"));
      } else {
        throw new Error(data.detail || "Failed to create category");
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
        <div className="category-add-container">
          <h1 className="page-title">{translations[language].title}</h1>

          <form onSubmit={handleSubmit} className="category-form">
            <div className="form-group">
              <label htmlFor="name">{translations[language].nameLabel}</label>
              <input
                type="text"
                id="name"
                name="name"
                ref={nameInputRef}
                style={{ color: "black" }}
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
                ref={nameTaInputRef}
                style={{ color: "black" }}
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
        </div>
      </main>
    </div>
  );
};

export default Categoryadd;
