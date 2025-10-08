import React, { useEffect, useState, useContext, useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Swal from "sweetalert2";
import Header from "../../mainpages/Header";
import Sidenav from "../../mainpages/Sidenav";
import { LanguageContext } from "../../../LanguageContext";
import "./Inventory.css";

const Inventoryedit = () => {
  /* Layout state */
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileView, setIsMobileView] = useState(false);
  const [isMobileSidebarVisible, setIsMobileSidebarVisible] = useState(false);

  /* Form state */
  const { branchId, inventoryId } = useParams();
  const navigate = useNavigate();
  const { language } = useContext(LanguageContext);

  const [formData, setFormData] = useState({
    product: "",
    quantity: 0,
  });

  const [productDetails, setProductDetails] = useState({
    product_name: "",
    product_name_ta: "",
    category_name: "",
    category_name_ta: "",
  });

  const [loading, setLoading] = useState(false);
  const [initialDataLoaded, setInitialDataLoaded] = useState(false);

  const quantityInputRef = useRef(null);

  /* Translations */
  const getTranslations = (lang) =>
    ({
      en: {
        title: "Edit Inventory",
        productLabel: "Product",
        quantityLabel: "Quantity",
        submitButton: "Update Inventory",
        cancelButton: "Cancel",
        loadingText: "Updating...",
        successTitle: "Success!",
        successText: "Inventory updated successfully",
        errorTitle: "Error",
        requiredField: "This field is required",
        positiveQuantity: "Quantity must be a positive number",
        fetchError: "Failed to load inventory details",
      },
      ta: {
        title: "இருப்பு திருத்து",
        productLabel: "பொருள்",
        quantityLabel: "அளவு",
        submitButton: "இருப்பை புதுப்பிக்கவும்",
        cancelButton: "ரத்து செய்",
        loadingText: "புதுப்பிக்கிறது...",
        successTitle: "வெற்றி!",
        successText: "இருப்பு வெற்றிகரமாக புதுப்பிக்கப்பட்டது",
        errorTitle: "பிழை",
        requiredField: "இந்த புலம் தேவையானது",
        positiveQuantity: "அளவு நேர்மறை எண்ணாக இருக்க வேண்டும்",
        fetchError: "இருப்பு விவரங்களை ஏற்ற முடியவில்லை",
      },
    }[lang]);

  /* Effects */
  useEffect(() => {
    const onResize = () => {
      const mobile = window.innerWidth <= 768;
      setIsMobileView(mobile);
      if (mobile) setIsCollapsed(false);
      else setIsMobileSidebarVisible(false);
    };
    window.addEventListener("resize", onResize);
    onResize();
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Load current inventory data
  useEffect(() => {
    const fetchInventoryData = async () => {
      try {
        const token = localStorage.getItem("access");
        console.log("Token:", token);
        const url = `https://bill.shiaamalastore.com/api/api/inventory-list/branch_id=${branchId}/product-id=${inventoryId}/`;

        const response = await fetch(url, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        });

        if (!response.ok) {
          const errorData = await response.json();
          const t = getTranslations(language);
          throw new Error(errorData.detail || t.fetchError);
        }

        const data = await response.json();
        if (data.length > 0) {
          const inventoryItem = data[0];
          setFormData({
            product: inventoryItem.product,
            quantity: inventoryItem.quantity,
          });
          setProductDetails({
            product_name: inventoryItem.product_name,
            product_name_ta: inventoryItem.product_name_ta,
            category_name: inventoryItem.category_name,
            category_name_ta: inventoryItem.category_name_ta,
          });
        }

        setInitialDataLoaded(true);
      } catch (err) {
        console.error("Fetch error:", err);
        const t = getTranslations(language);
        Swal.fire({
          title: t.errorTitle,
          text: err.message || t.fetchError,
          icon: "error",
        }).then(() => navigate("/inventorylist"));
      }
    };

    if (branchId && inventoryId && !initialDataLoaded) {
      fetchInventoryData();
    }
  }, [branchId, inventoryId, language, navigate, initialDataLoaded]);

  /* Handlers */
  const toggleSidebar = () => {
    if (isMobileView) setIsMobileSidebarVisible((p) => !p);
    else setIsCollapsed((p) => !p);
  };

  const closeMobileSidebar = () => setIsMobileSidebarVisible(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((p) => ({
      ...p,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const t = getTranslations(language);

    // Validate quantity
    const quantity = parseInt(formData.quantity);
    if (Number.isNaN(quantity)) {
      Swal.fire({
        title: t.errorTitle,
        text: t.requiredField,
        icon: "error",
      });
      return;
    }

    if (quantity < 0) {
      Swal.fire({
        title: t.errorTitle,
        text: t.positiveQuantity,
        icon: "error",
      });
      return;
    }

    setLoading(true);
    try {
      const token = localStorage.getItem("access");
      const url = `https://bill.shiaamalastore.com/api/api/inventory/edit/${branchId}/${inventoryId}/`;

      const response = await fetch(url, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          product: formData.product,
          quantity: quantity,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || "Failed to update inventory");
      }

      Swal.fire({
        title: t.successTitle,
        text: t.successText,
        icon: "success",
      }).then(() => navigate("/inventorylist"));
    } catch (err) {
      console.error("Update error:", err);
      Swal.fire({
        title: t.errorTitle,
        text: err.message,
        icon: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  /* Render */
  const t = getTranslations(language);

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
          <h1 className="page-title">{t.title}</h1>

          {initialDataLoaded ? (
            <form onSubmit={handleSubmit} className="inventory-form">
              {/* Product Info (read-only) */}
              <div className="form-group">
                <label>{t.productLabel}</label>
                <div className="product-info">
                  <p>
                    {language === "en"
                      ? productDetails.product_name
                      : productDetails.product_name_ta}
                  </p>
                  <small>
                    {language === "en"
                      ? `Category: ${productDetails.category_name}`
                      : `வகை: ${productDetails.category_name_ta}`}
                  </small>
                </div>
              </div>

              {/* Quantity */}
              <div className="form-group">
                <label htmlFor="quantity">{t.quantityLabel}</label>
                <input
                  id="quantity"
                  name="quantity"
                  type="number"
                  style={{ color: "black" }}
                  min="0"
                  ref={quantityInputRef}
                  value={formData.quantity}
                  onChange={handleChange}
                  placeholder={t.quantityLabel}
                  required
                />
              </div>

              {/* Buttons */}
              <div className="form-actions">
                <button type="submit" className="submit-btn" disabled={loading}>
                  {loading ? t.loadingText : t.submitButton}
                </button>
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={() => navigate(-1)}
                >
                  {t.cancelButton}
                </button>
              </div>
            </form>
          ) : (
            <div className="loading-indicator">Loading inventory data...</div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Inventoryedit;
