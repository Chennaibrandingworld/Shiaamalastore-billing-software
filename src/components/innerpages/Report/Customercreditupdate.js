// import React, { useContext, useEffect, useState } from "react";
// import Header from "../../mainpages/Header";
// import Sidenav from "../../mainpages/Sidenav";
// import "./Customerreport.css";
// import { LanguageContext } from "../../../LanguageContext";
// import { useParams } from "react-router-dom";
// const Customercreditupdate = () => {
//   const [isCollapsed, setIsCollapsed] = useState(false);
//   const [isMobileView, setIsMobileView] = useState(false);
//   const [isMobileSidebarVisible, setIsMobileSidebarVisible] = useState(false);
//   const { language } = useContext(LanguageContext);
//    const { branchId, customerId } = useParams();
//   // Translations
//   const translations = {
//     en: {
//       title: "Add New Category",
//       nameLabel: "Category Name (English)",
//       nameTamilLabel: "Category Name (Tamil)",
//       activeLabel: "Active",
//       branchLabel: "Branch ID",
//       submitButton: "Create Category",
//       cancelButton: "Cancel",
//       loadingText: "Creating...",
//       successTitle: "Success!",
//       successText: "Category created successfully",
//       errorTitle: "Error",
//       requiredField: "This field is required",
//       translationError: "Translation failed. Please enter manually.",
//     },
//     ta: {
//       title: "புதிய வகையைச் சேர்க்கவும்",
//       nameLabel: "வகை பெயர் (ஆங்கிலம்)",
//       nameTamilLabel: "வகை பெயர் (தமிழ்)",
//       activeLabel: "செயலில்",
//       branchLabel: "கிளை ஐடி",
//       submitButton: "வகையை உருவாக்கு",
//       cancelButton: "ரத்து செய்",
//       loadingText: "உருவாக்குகிறது...",
//       successTitle: "வெற்றி!",
//       successText: "வகை வெற்றிகரமாக உருவாக்கப்பட்டது",
//       errorTitle: "பிழை",
//       requiredField: "இந்த புலம் தேவையானது",
//       translationError: "மொழிபெயர்ப்பு தோல்வியுற்றது. கைமுறையாக உள்ளிடவும்.",
//     },
//   };
//   useEffect(() => {
//     const handleResize = () => {
//       const mobile = window.innerWidth <= 768;
//       setIsMobileView(mobile);

//       // Reset states when switching between mobile and desktop
//       if (mobile) {
//         setIsCollapsed(false);
//       } else {
//         setIsMobileSidebarVisible(false);
//       }
//     };

//     window.addEventListener("resize", handleResize);
//     handleResize(); // Initial check

//     return () => window.removeEventListener("resize", handleResize);
//   }, []);

//   const toggleSidebar = () => {
//     if (isMobileView) {
//       setIsMobileSidebarVisible((prev) => !prev);
//     } else {
//       setIsCollapsed((prev) => !prev);
//     }
//   };

//   const closeMobileSidebar = () => {
//     setIsMobileSidebarVisible(false);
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
//         <h1>Customercreditupdate</h1>
//       </main>
//     </div>
//   );
// };

// export default Customercreditupdate;

import React, { useContext, useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Header from "../../mainpages/Header";
import Sidenav from "../../mainpages/Sidenav";
import "./Customerreport.css";
import { LanguageContext } from "../../../LanguageContext";

const Customercreditupdate = () => {
  const { branchId, customerId } = useParams();
  const navigate = useNavigate();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileView, setIsMobileView] = useState(false);
  const [isMobileSidebarVisible, setIsMobileSidebarVisible] = useState(false);
  const { language } = useContext(LanguageContext);
  const [customerData, setCustomerData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [formData, setFormData] = useState({
    total_billed: 0,
    total_paid: 0,
    credit_balance: 0,
    adjustment: 0,
    notes: "",
  });

  // Translations
  const translations = {
    en: {
      title: "Update Customer Credit",
      backButton: "Back to Customer",
      customerInfo: "Customer Information",
      currentCredit: "Current Credit Balance",
      adjustmentAmount: "Adjustment Amount",
      positiveHelp: "(Positive to add credit)",
      negativeHelp: "(Negative to reduce credit)",
      notes: "Notes",
      submit: "Update Credit",
      cancel: "Cancel",
      loading: "Loading...",
      error: "Error",
      noData: "No customer data found",
      success: "Credit updated successfully",
      totalBilled: "Total Billed",
      totalPaid: "Total Paid",
      creditBalance: "Credit Balance",
      customerId: "Customer ID",
      customerName: "Customer Name",
      phone: "Phone",
      type: "Type",
      retail: "Retail",
      wholesale: "Wholesale",
    },
    ta: {
      title: "வாடிக்கையாளர் கடனைப் புதுப்பிக்கவும்",
      backButton: "வாடிக்கையாளருக்கு திரும்பு",
      customerInfo: "வாடிக்கையாளர் தகவல்",
      currentCredit: "தற்போதைய கடன் இருப்பு",
      adjustmentAmount: "சரிசெய்தல் தொகை",
      positiveHelp: "(கடனைச் சேர்க்க நேர்மறை)",
      negativeHelp: "(கடனைக் குறைக்க எதிர்மறை)",
      notes: "குறிப்புகள்",
      submit: "கடனைப் புதுப்பிக்கவும்",
      cancel: "ரத்து செய்",
      loading: "ஏற்றுகிறது...",
      error: "பிழை",
      noData: "வாடிக்கையாளர் தரவு கிடைக்கவில்லை",
      success: "கடன் வெற்றிகரமாக புதுப்பிக்கப்பட்டது",
      totalBilled: "மொத்த பில்",
      totalPaid: "மொத்த பணம்",
      creditBalance: "கடன் இருப்பு",
      customerId: "வாடிக்கையாளர் ஐடி",
      customerName: "வாடிக்கையாளர் பெயர்",
      phone: "தொலைபேசி",
      type: "வகை",
      retail: "சில்லறை",
      wholesale: "மொத்த விற்பனை",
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

  // Fetch customer data
  useEffect(() => {
    const fetchCustomerData = async () => {
      try {
        setLoading(true);
        const token = localStorage.getItem("access");
        const url = `https://bill.shiaamalastore.com/api/api/customer-report/branch_id=${branchId}/customer-id=${customerId}/`;

        const response = await fetch(url, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (response.ok) {
          const data = await response.json();
          setCustomerData(data);
          setFormData({
            total_billed: data.total_billed,
            total_paid: data.total_paid,
            credit_balance: data.credit_balance,
            adjustment: 0,
            notes: "",
          });
        } else {
          throw new Error("Failed to fetch customer details");
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchCustomerData();
  }, [branchId, customerId]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "adjustment" ? parseFloat(value) || 0 : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const token = localStorage.getItem("access");
      const url = `https://bill.shiaamalastore.com/api/api/customer-report/edit/branch_id=${branchId}/customer_id=${customerId}/`;

      const payload = {
        total_billed: formData.total_billed,
        total_paid: formData.total_paid + formData.adjustment,
        credit_balance: formData.credit_balance - formData.adjustment,
      };

      const response = await fetch(url, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        alert(translations[language].success);
        navigate(`/customerreportdetail/${branchId}/${customerId}`);
      } else {
        throw new Error("Failed to update customer credit");
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (value) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value);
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
        <div className="credit-update-container">
          <div className="credit-header">
            <h1>{translations[language].title}</h1>
            <button
              className="back-button"
              onClick={() =>
                navigate(`/customerreportdetail/${branchId}/${customerId}`)
              }
            >
              {translations[language].backButton}
            </button>
          </div>

          {loading ? (
            <div className="containerspinner">
              <div className="spinner-square">
                <div className="square-1 square"></div>
                <div className="square-2 square"></div>
                <div className="square-3 square"></div>
              </div>
            </div>
          ) : error ? (
            <div className="error-message">
              {translations[language].error}: {error}
            </div>
          ) : customerData ? (
            <div className="credit-form-container">
              <div className="customer-info-section">
                <h2>{translations[language].customerInfo}</h2>
                <div className="info-grid">
                  <div className="info-item">
                    <span className="info-label">
                      {translations[language].customerId}:
                    </span>
                    <span className="info-value">
                      {customerData.customer_id}
                    </span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">
                      {translations[language].customerName}:
                    </span>
                    <span className="info-value">
                      {language === "ta" && customerData.customer_name_ta
                        ? customerData.customer_name_ta
                        : customerData.customer_name}
                    </span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">
                      {translations[language].phone}:
                    </span>
                    <span className="info-value">{customerData.phone}</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">
                      {translations[language].type}:
                    </span>
                    <span className="info-value">
                      {customerData.type === "retail"
                        ? translations[language].retail
                        : translations[language].wholesale}
                    </span>
                  </div>
                </div>
              </div>

              <div className="current-balance-section">
                <h3>{translations[language].currentCredit}</h3>
                <div className="balance-grid">
                  <div className="balance-item">
                    <span className="balance-label">
                      {translations[language].totalBilled}:
                    </span>
                    <span className="balance-value">
                      {formatCurrency(formData.total_billed)}
                    </span>
                  </div>
                  <div className="balance-item">
                    <span className="balance-label">
                      {translations[language].totalPaid}:
                    </span>
                    <span className="balance-value">
                      {formatCurrency(formData.total_paid)}
                    </span>
                  </div>
                  <div className="balance-item highlight">
                    <span className="balance-label">
                      {translations[language].creditBalance}:
                    </span>
                    <span className="balance-value">
                      {formatCurrency(formData.credit_balance)}
                    </span>
                  </div>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="adjustment-form">
                <div className="form-group">
                  <label htmlFor="adjustment">
                    {translations[language].adjustmentAmount}
                    <span className="help-text">
                      {formData.adjustment >= 0
                        ? translations[language].positiveHelp
                        : translations[language].negativeHelp}
                    </span>
                  </label>
                  <input
                    type="number"
                    id="adjustment"
                    name="adjustment"
                    style={{ color: "black" }}
                    value={formData.adjustment}
                    onChange={handleInputChange}
                    step="0.01"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="notes">{translations[language].notes}</label>
                  <textarea
                    id="notes"
                    name="notes"
                    value={formData.notes}
                    onChange={handleInputChange}
                    rows="3"
                  />
                </div>

                <div className="form-actions">
                  <button
                    type="button"
                    className="cancel-button"
                    onClick={() =>
                      navigate(
                        `/customerreportdetail/${branchId}/${customerId}`
                      )
                    }
                  >
                    {translations[language].cancel}
                  </button>
                  <button
                    type="submit"
                    className="submit-button"
                    disabled={loading}
                  >
                    {loading
                      ? translations[language].loading
                      : translations[language].submit}
                  </button>
                </div>
              </form>
            </div>
          ) : (
            <div className="no-data">{translations[language].noData}</div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Customercreditupdate;
