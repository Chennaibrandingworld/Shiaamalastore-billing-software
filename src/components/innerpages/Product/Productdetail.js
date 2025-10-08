import React, { useEffect, useState, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Header from "../../mainpages/Header";
import Sidenav from "../../mainpages/Sidenav";
import { LanguageContext } from "../../../LanguageContext";
import "./Productdetail.css";

const Productdetail = () => {
  const { branchId, productId } = useParams();
  const navigate = useNavigate();
  const { language } = useContext(LanguageContext);
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileView, setIsMobileView] = useState(false);
  const [isMobileSidebarVisible, setIsMobileSidebarVisible] = useState(false);

  // Translations
  const translations = {
    en: {
      title: "Product Details",
      backButton: "Back to Products",
      id: "ID",
      category: "Category",
      name: "Product Name",
      hsnCode: "HSN Code",
      purchasePrice: "Purchase Price",
      retailPrice: "Retail Price",
      wholesalePrice: "Wholesale Price",
      productType: "Product Type",
      gstRates: "GST Rates",
      cgst: "CGST",
      sgst: "SGST",
      status: "Status",
      active: "Active",
      inactive: "Inactive",
      unit: "Unit",
      dimensions: "Dimensions",
      width: "Width",
      height: "Height",
      length: "Length",
      quantity: "Quantity in Stock",
      loading: "Loading...",
      error: "Error",
      agricultural: "Agricultural",
      nonAgricultural: "Non-Agricultural",
      createdDate: "Created Date",
    },
    ta: {
      title: "தயாரிப்பு விவரங்கள்",
      backButton: "தயாரிப்புகளுக்கு திரும்பு",
      id: "ஐடி",
      category: "வகை",
      name: "தயாரிப்பு பெயர்",
      hsnCode: "HSN குறியீடு",
      purchasePrice: "வாங்கும் விலை",
      retailPrice: "சில்லறை விலை",
      wholesalePrice: "மொத்த விலை",
      productType: "தயாரிப்பு வகை",
      gstRates: "GST விகிதங்கள்",
      cgst: "CGST",
      sgst: "SGST",
      status: "நிலை",
      active: "செயலில்",
      inactive: "செயலற்றது",
      unit: "அலகு",
      dimensions: "பரிமாணங்கள்",
      width: "அகலம்",
      height: "உயரம்",
      length: "நீளம்",
      quantity: "பங்கில் அளவு",
      loading: "ஏற்றுகிறது...",
      error: "பிழை",
      agricultural: "விவசாய",
      nonAgricultural: "விவசாயம் அல்லாத",
      createdDate: "உருவாக்கப்பட்ட தேதி",
    },
  };

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const token = localStorage.getItem("access");
        const response = await fetch(
          `https://bill.shiaamalastore.com/api/api/product-list/branch_id=${branchId}/product-id=${productId}/`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch product details");
        }

        const data = await response.json();
        setProduct(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [branchId, productId]);

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth <= 768;
      setIsMobileView(mobile);

      if (mobile) {
        setIsCollapsed(false);
      } else {
        setIsMobileSidebarVisible(false);
      }
    };

    window.addEventListener("resize", handleResize);
    handleResize();
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const toggleSidebar = () => {
    if (isMobileView) {
      setIsMobileSidebarVisible((prev) => !prev);
    } else {
      setIsCollapsed((prev) => !prev);
    }
  };

  const closeMobileSidebar = () => {
    setIsMobileSidebarVisible(false);
  };

  const getTranslatedName = (item) => {
    return language === "ta" && item.name_ta ? item.name_ta : item.name;
  };

  const getTranslatedCategory = (item) => {
    return language === "ta" && item.category_name_ta
      ? item.category_name_ta
      : item.category_name;
  };

  const getTranslatedProductType = (type) => {
    if (type === "agricultural") {
      return translations[language].agricultural;
    }
    return translations[language].nonAgricultural;
  };

  const formatDate = (dateString) => {
    const options = { year: "numeric", month: "long", day: "numeric" };
    return new Date(dateString).toLocaleDateString(
      language === "ta" ? "ta-IN" : "en-US",
      options
    );
  };

  if (loading) {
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
          <div className="loading">{translations[language].loading}</div>
        </main>
      </div>
    );
  }

  if (error) {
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
          <div className="error">
            {translations[language].error}: {error}
          </div>
        </main>
      </div>
    );
  }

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
        <div className="product-detail-container">
          <div className="product-header">
            <h1>{translations[language].title}</h1>
            <button
              className="back-button"
              onClick={() => navigate("/productlist")}
            >
              {translations[language].backButton}
            </button>
          </div>

          {product && (
            <div className="product-detail-card">
              <div className="product-detail-row">
                <span className="detail-label">
                  {translations[language].id}:
                </span>
                <span className="detail-value">{product.id}</span>
              </div>

              <div className="product-detail-row">
                <span className="detail-label">
                  {translations[language].category}:
                </span>
                <span className="detail-value">
                  {getTranslatedCategory(product)}
                </span>
              </div>

              <div className="product-detail-row">
                <span className="detail-label">
                  {translations[language].name}:
                </span>
                <span className="detail-value">
                  {getTranslatedName(product)}
                </span>
              </div>

              <div className="product-detail-row">
                <span className="detail-label">
                  {translations[language].hsnCode}:
                </span>
                <span className="detail-value">{product.hsn_code || "-"}</span>
              </div>

              <div className="product-detail-row">
                <span className="detail-label">
                  {translations[language].purchasePrice}:
                </span>
                <span className="detail-value">
                  ₹{parseFloat(product.purchase_price).toFixed(2)}
                </span>
              </div>

              <div className="product-detail-row">
                <span className="detail-label">
                  {translations[language].retailPrice}:
                </span>
                <span className="detail-value">
                  ₹{parseFloat(product.retail_price).toFixed(2)}
                </span>
              </div>

              <div className="product-detail-row">
                <span className="detail-label">
                  {translations[language].wholesalePrice}:
                </span>
                <span className="detail-value">
                  ₹{parseFloat(product.wholesale_price).toFixed(2)}
                </span>
              </div>

              <div className="product-detail-row">
                <span className="detail-label">
                  {translations[language].productType}:
                </span>
                <span className="detail-value">
                  {getTranslatedProductType(product.product_type)}
                </span>
              </div>

              <div className="product-detail-row">
                <span className="detail-label">
                  {translations[language].gstRates}:
                </span>
                <span className="detail-value">
                  {translations[language].cgst}: {product.cgst}%,{" "}
                  {translations[language].sgst}: {product.sgst}%
                </span>
              </div>

              <div className="product-detail-row">
                <span className="detail-label">
                  {translations[language].status}:
                </span>
                <span className="detail-value">
                  {product.is_active
                    ? translations[language].active
                    : translations[language].inactive}
                </span>
              </div>

              <div className="product-detail-row">
                <span className="detail-label">
                  {translations[language].unit}:
                </span>
                <span className="detail-value">
                  {language === "ta" && product.unit_ta
                    ? product.unit_ta
                    : product.unit}
                </span>
              </div>

              <div className="product-detail-row">
                <span className="detail-label">
                  {translations[language].dimensions}:
                </span>
                <span className="detail-value">
                  {product.width &&
                    `${translations[language].width}: ${product.width}cm`}
                  {product.height &&
                    `, ${translations[language].height}: ${product.height}cm`}
                  {product.length &&
                    `, ${translations[language].length}: ${product.length}cm`}
                  {!product.width && !product.height && !product.length && "-"}
                </span>
              </div>

              <div className="product-detail-row">
                <span className="detail-label">
                  {translations[language].quantity}:
                </span>
                <span className="detail-value">{product.total_quantity}</span>
              </div>

              <div className="product-detail-row">
                <span className="detail-label">
                  {translations[language].createdDate}:
                </span>
                <span className="detail-value">
                  {formatDate(product.created_at)}
                </span>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Productdetail;
