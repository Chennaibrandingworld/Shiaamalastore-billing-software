// import React, { useState, useEffect, useContext } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import Swal from "sweetalert2";
// import Header from "../../mainpages/Header";
// import Sidenav from "../../mainpages/Sidenav";
// import { LanguageContext } from "../../../LanguageContext";
// import "./Vendorreport.css";

// const Vendortransactionedit = () => {
//   const { branchId, billId, transactionId } = useParams();
//   const navigate = useNavigate();
//   const [isCollapsed, setIsCollapsed] = useState(false);
//   const [isMobileView, setIsMobileView] = useState(false);
//   const [isMobileSidebarVisible, setIsMobileSidebarVisible] = useState(false);
//   const { language } = useContext(LanguageContext);
//   const [loading, setLoading] = useState(false);
//   const [formData, setFormData] = useState({
//     paid_amount: "",
//     date: new Date().toISOString().split("T")[0],
//     payment_history: "",
//     note: "",
//     payment_method: "cash",
//   });
//   const [isManualEdit, setIsManualEdit] = useState({
//     payment_history_ta: false,
//     note_ta: false,
//   });

//   // Translations
//   const translations = {
//     en: {
//       title: "Edit Transaction",
//       backButton: "Back to Bill Details",
//       paidAmount: "Paid Amount",
//       date: "Date",
//       paymentHistory: "Payment History",
//       note: "Note",
//       paymentMethod: "Payment Method",
//       submitButton: "Update Transaction",
//       cancelButton: "Cancel",
//       loadingText: "Updating...",
//       successTitle: "Success!",
//       successText: "Transaction updated successfully",
//       errorTitle: "Error",
//       requiredField: "This field is required",
//       invalidNumber: "Please enter a valid number",
//       translationError: "Translation failed. Please enter manually.",
//       manualEditNotice: "Manual edit mode - translation disabled",
//       fetchError: "Failed to fetch transaction details",
//     },
//     ta: {
//       title: "பரிவர்த்தனையை திருத்து",
//       backButton: "பில் விவரங்களுக்கு திரும்பு",
//       paidAmount: "செலுத்தப்பட்ட தொகை",
//       date: "தேதி",
//       paymentHistory: "கட்டண வரலாறு",
//       note: "குறிப்பு",
//       paymentMethod: "கட்டண முறை",
//       submitButton: "பரிவர்த்தனையை புதுப்பிக்கவும்",
//       cancelButton: "ரத்து செய்",
//       loadingText: "புதுப்பிக்கிறது...",
//       successTitle: "வெற்றி!",
//       successText: "பரிவர்த்தனை வெற்றிகரமாக புதுப்பிக்கப்பட்டது",
//       errorTitle: "பிழை",
//       requiredField: "இந்த புலம் தேவையானது",
//       invalidNumber: "சரியான எண்ணை உள்ளிடவும்",
//       translationError: "மொழிபெயர்ப்பு தோல்வியுற்றது. கைமுறையாக உள்ளிடவும்.",
//       manualEditNotice: "கைமுறை திருத்தம் - மொழிபெயர்ப்பு முடக்கப்பட்டது",
//       fetchError: "பரிவர்த்தனை விவரங்களைப் பெறுவதில் தோல்வி",
//     },
//   };

//   // Payment method options
//   const paymentMethods = [
//     { value: "cash", label: { en: "Cash", ta: "பணம்" } },
//     { value: "bank", label: { en: "Bank Transfer", ta: "வங்கி பரிமாற்றம்" } },
//     { value: "cheque", label: { en: "Cheque", ta: "செக்" } },
//     { value: "upi", label: { en: "UPI", ta: "யுபிஐ" } },
//     { value: "other", label: { en: "Other", ta: "மற்றவை" } },
//   ];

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

//   // Fetch transaction details
//   useEffect(() => {
//     const fetchTransaction = async () => {
//       try {
//         setLoading(true);
//         const token = localStorage.getItem("access");
//         const url = `https://bill.shiaamalastore.com/api/api/transaction/list/${branchId}/${billId}/${transactionId}/`;

//         const response = await fetch(url, {
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         });

//         if (response.ok) {
//           const data = await response.json();
//           setFormData({
//             paid_amount: data.paid_amount,
//             date: data.date,
//             payment_history: data.payment_history || "",
//             note: data.note || "",
//             payment_method: data.payment_method || "cash",
//           });
//         } else {
//           throw new Error(translations[language].fetchError);
//         }
//       } catch (err) {
//         Swal.fire({
//           title: translations[language].errorTitle,
//           text: err.message,
//           icon: "error",
//         });
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchTransaction();
//   }, [branchId, billId, transactionId, language]);

//   // Function to translate English to Tamil
//   const translateToTamil = async (text, field) => {
//     if (!text || isManualEdit[`${field}_ta`]) return;

//     try {
//       const response = await fetch(
//         `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=ta&dt=t&q=${encodeURIComponent(
//           text
//         )}`
//       );

//       if (!response.ok) {
//         throw new Error("Translation API error");
//       }

//       const data = await response.json();
//       const translatedText = data[0]?.map((item) => item[0]).join("");

//       if (translatedText) {
//         setFormData((prev) => ({
//           ...prev,
//           [`${field}_ta`]: translatedText,
//         }));
//       }
//     } catch (error) {
//       console.error("Translation error:", error);
//       Swal.fire({
//         title: translations[language].errorTitle,
//         text: translations[language].translationError,
//         icon: "warning",
//       });
//     }
//   };

//   // Debounce function to limit API calls
//   const debounce = (func, delay) => {
//     let timer;
//     return function (...args) {
//       clearTimeout(timer);
//       timer = setTimeout(() => func.apply(this, args), delay);
//     };
//   };

//   const debouncedTranslate = {
//     payment_history: debounce(
//       (text) => translateToTamil(text, "payment_history"),
//       500
//     ),
//     note: debounce((text) => translateToTamil(text, "note"), 500),
//   };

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

//     // Detect manual edit of Tamil fields
//     if (name.endsWith("_ta")) {
//       const field = name.replace("_ta", "");
//       if (document.activeElement === e.target) {
//         setIsManualEdit((prev) => ({ ...prev, [name]: true }));
//       }
//     }

//     // Auto-translate for English fields
//     if (name === "payment_history") {
//       debouncedTranslate.payment_history(value);
//     } else if (name === "note") {
//       debouncedTranslate.note(value);
//     }
//   };

//   const validateForm = () => {
//     const t = translations[language];

//     if (!formData.paid_amount || parseFloat(formData.paid_amount) <= 0) {
//       Swal.fire(t.errorTitle, t.invalidNumber, "error");
//       return false;
//     }

//     if (!formData.date) {
//       Swal.fire(t.errorTitle, `${t.requiredField} (${t.date})`, "error");
//       return false;
//     }

//     return true;
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);

//     if (!validateForm()) {
//       setLoading(false);
//       return;
//     }

//     try {
//       const token = localStorage.getItem("access");
//       const url = `https://bill.shiaamalastore.com/api/api/transaction/update/${branchId}/${billId}/${transactionId}/`;

//       const requestBody = {
//         paid_amount: parseFloat(formData.paid_amount),
//         date: formData.date,
//         payment_history: formData.payment_history,
//         note: formData.note,
//         payment_method: formData.payment_method,
//       };

//       const response = await fetch(url, {
//         method: "PUT",
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: `Bearer ${token}`,
//         },
//         body: JSON.stringify(requestBody),
//       });

//       if (response.ok) {
//         const data = await response.json();
//         Swal.fire({
//           title: translations[language].successTitle,
//           text: translations[language].successText,
//           icon: "success",
//         }).then(() => {
//           navigate(`/vendorbilldata/${branchId}/${billId}`);
//         });
//       } else {
//         const errorData = await response.json();
//         throw new Error(errorData.detail || "Failed to update transaction");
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
//         <div className="vendor-bill-container">
//           <div className="detail-header">
//             <h1>{translations[language].title}</h1>
//             <div className="header-buttons">
//               <button
//                 className="back-button"
//                 onClick={() =>
//                   navigate(`/vendorbilldata/${branchId}/${billId}`)
//                 }
//               >
//                 {translations[language].backButton}
//               </button>
//             </div>
//           </div>

//           <form onSubmit={handleSubmit} className="vendor-bill-form">
//             <div className="form-section">
//               <div className="form-group">
//                 <label htmlFor="paid_amount">
//                   {translations[language].paidAmount}
//                 </label>
//                 <input
//                   type="number"
//                   id="paid_amount"
//                   name="paid_amount"
//                   min="0.01"
//                   step="0.01"
//                   style={{ color: "black" }}
//                   value={formData.paid_amount}
//                   onChange={handleChange}
//                   required
//                 />
//               </div>

//               <div className="form-group">
//                 <label htmlFor="date">{translations[language].date}</label>
//                 <input
//                   type="date"
//                   id="date"
//                   name="date"
//                   style={{ color: "black" }}
//                   value={formData.date}
//                   onChange={handleChange}
//                   required
//                 />
//               </div>

//               <div className="form-group">
//                 <label htmlFor="payment_method">
//                   {translations[language].paymentMethod}
//                 </label>
//                 <select
//                   id="payment_method"
//                   name="payment_method"
//                   value={formData.payment_method}
//                   onChange={handleChange}
//                   required
//                 >
//                   {paymentMethods.map((method) => (
//                     <option key={method.value} value={method.value}>
//                       {method.label[language]}
//                     </option>
//                   ))}
//                 </select>
//               </div>
//             </div>

//             <div className="form-section">
//               <div className="form-group">
//                 <label htmlFor="payment_history">
//                   {translations[language].paymentHistory} (English)
//                 </label>
//                 <textarea
//                   id="payment_history"
//                   name="payment_history"
//                   value={formData.payment_history}
//                   onChange={handleChange}
//                   placeholder={translations[language].paymentHistory}
//                 />
//               </div>

//               <div className="form-group">
//                 <label htmlFor="payment_history_ta">
//                   {translations[language].paymentHistory} (Tamil)
//                 </label>
//                 <textarea
//                   id="payment_history_ta"
//                   name="payment_history_ta"
//                   value={formData.payment_history_ta || ""}
//                   onChange={handleChange}
//                   placeholder={translations[language].paymentHistory}
//                 />
//                 {isManualEdit.payment_history_ta && (
//                   <small className="manual-edit-notice">
//                     {translations[language].manualEditNotice}
//                   </small>
//                 )}
//               </div>
//             </div>

//             <div className="form-section">
//               <div className="form-group">
//                 <label htmlFor="note">
//                   {translations[language].note} (English)
//                 </label>
//                 <textarea
//                   id="note"
//                   name="note"
//                   value={formData.note}
//                   onChange={handleChange}
//                   placeholder={translations[language].note}
//                 />
//               </div>

//               <div className="form-group">
//                 <label htmlFor="note_ta">
//                   {translations[language].note} (Tamil)
//                 </label>
//                 <textarea
//                   id="note_ta"
//                   name="note_ta"
//                   value={formData.note_ta || ""}
//                   onChange={handleChange}
//                   placeholder={translations[language].note}
//                 />
//                 {isManualEdit.note_ta && (
//                   <small className="manual-edit-notice">
//                     {translations[language].manualEditNotice}
//                   </small>
//                 )}
//               </div>
//             </div>

//             <div className="form-actions">
//               <button type="submit" className="submit-btn" disabled={loading}>
//                 {loading
//                   ? translations[language].loadingText
//                   : translations[language].submitButton}
//               </button>
//               <button
//                 type="button"
//                 className="cancel-btn"
//                 onClick={() =>
//                   navigate(`/vendorbilldata/${branchId}/${billId}`)
//                 }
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

// export default Vendortransactionedit;

import React, { useState, useEffect, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import Header from "../../mainpages/Header";
import Sidenav from "../../mainpages/Sidenav";
import { LanguageContext } from "../../../LanguageContext";
import "./Vendorreport.css";

const Vendortransactionedit = () => {
  const { branchId, billId, transactionId } = useParams();
  const navigate = useNavigate();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileView, setIsMobileView] = useState(false);
  const [isMobileSidebarVisible, setIsMobileSidebarVisible] = useState(false);
  const { language } = useContext(LanguageContext);
  const [loading, setLoading] = useState(false);
  const [transactionData, setTransactionData] = useState(null);
  const [formData, setFormData] = useState({
    paid_amount: "",
    date: new Date().toISOString().split("T")[0],
    payment_history: "",
    note: "",
    payment_method: "cash",
  });
  const [isManualEdit, setIsManualEdit] = useState({
    payment_history_ta: false,
    note_ta: false,
  });

  // Translations
  const translations = {
    en: {
      title: "Edit Transaction",
      backButton: "Back to Bill Details",
      paidAmount: "Paid Amount",
      date: "Date",
      paymentHistory: "Payment History",
      note: "Note",
      paymentMethod: "Payment Method",
      submitButton: "Update Transaction",
      cancelButton: "Cancel",
      loadingText: "Updating...",
      successTitle: "Success!",
      successText: "Transaction updated successfully",
      errorTitle: "Error",
      requiredField: "This field is required",
      invalidNumber: "Please enter a valid number",
      translationError: "Translation failed. Please enter manually.",
      manualEditNotice: "Manual edit mode - translation disabled",
      fetchError: "Failed to fetch transaction details",
    },
    ta: {
      title: "பரிவர்த்தனையை திருத்து",
      backButton: "பில் விவரங்களுக்கு திரும்பு",
      paidAmount: "செலுத்தப்பட்ட தொகை",
      date: "தேதி",
      paymentHistory: "கட்டண வரலாறு",
      note: "குறிப்பு",
      paymentMethod: "கட்டண முறை",
      submitButton: "பரிவர்த்தனையை புதுப்பிக்கவும்",
      cancelButton: "ரத்து செய்",
      loadingText: "புதுப்பிக்கிறது...",
      successTitle: "வெற்றி!",
      successText: "பரிவர்த்தனை வெற்றிகரமாக புதுப்பிக்கப்பட்டது",
      errorTitle: "பிழை",
      requiredField: "இந்த புலம் தேவையானது",
      invalidNumber: "சரியான எண்ணை உள்ளிடவும்",
      translationError: "மொழிபெயர்ப்பு தோல்வியுற்றது. கைமுறையாக உள்ளிடவும்.",
      manualEditNotice: "கைமுறை திருத்தம் - மொழிபெயர்ப்பு முடக்கப்பட்டது",
      fetchError: "பரிவர்த்தனை விவரங்களைப் பெறுவதில் தோல்வி",
    },
  };

  // Payment method options
  const paymentMethods = [
    { value: "cash", label: { en: "Cash", ta: "பணம்" } },
    { value: "bank", label: { en: "Bank Transfer", ta: "வங்கி பரிமாற்றம்" } },
    { value: "cheque", label: { en: "Cheque", ta: "செக்" } },
    { value: "upi", label: { en: "UPI", ta: "யுபிஐ" } },
    { value: "other", label: { en: "Other", ta: "மற்றவை" } },
  ];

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

  // Fetch transaction details
  useEffect(() => {
    const fetchTransaction = async () => {
      try {
        setLoading(true);
        const token = localStorage.getItem("access");
        const url = `https://bill.shiaamalastore.com/api/api/transaction/list/${branchId}/${billId}/${transactionId}/`;

        const response = await fetch(url, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (response.ok) {
          const data = await response.json();
          setTransactionData(data);
          setFormData({
            paid_amount: data.paid_amount,
            date: data.date,
            payment_history: data.payment_history || "",
            note: data.note || "",
            payment_method: data.payment_method || "cash",
          });
        } else {
          throw new Error(translations[language].fetchError);
        }
      } catch (err) {
        Swal.fire({
          title: translations[language].errorTitle,
          text: err.message,
          icon: "error",
        });
      } finally {
        setLoading(false);
      }
    };

    fetchTransaction();
  }, [branchId, billId, transactionId, language]);

  // Function to translate English to Tamil
  const translateToTamil = async (text, field) => {
    if (!text || isManualEdit[`${field}_ta`]) return;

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
          [`${field}_ta`]: translatedText,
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

  const debouncedTranslate = {
    payment_history: debounce(
      (text) => translateToTamil(text, "payment_history"),
      500
    ),
    note: debounce((text) => translateToTamil(text, "note"), 500),
  };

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

    // Detect manual edit of Tamil fields
    if (name.endsWith("_ta")) {
      const field = name.replace("_ta", "");
      if (document.activeElement === e.target) {
        setIsManualEdit((prev) => ({ ...prev, [name]: true }));
      }
    }

    // Auto-translate for English fields
    if (name === "payment_history") {
      debouncedTranslate.payment_history(value);
    } else if (name === "note") {
      debouncedTranslate.note(value);
    }
  };

  const validateForm = () => {
    const t = translations[language];

    if (!formData.paid_amount || parseFloat(formData.paid_amount) <= 0) {
      Swal.fire(t.errorTitle, t.invalidNumber, "error");
      return false;
    }

    if (!formData.date) {
      Swal.fire(t.errorTitle, `${t.requiredField} (${t.date})`, "error");
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    if (!validateForm()) {
      setLoading(false);
      return;
    }

    try {
      const token = localStorage.getItem("access");
      const url = `https://bill.shiaamalastore.com/api/api/transaction/update/${branchId}/${billId}/${transactionId}/`;

      // Include both bill and vendor in the request body
      const requestBody = {
        bill: transactionData.bill, // Include the bill ID from the fetched data
        vendor: transactionData.vendor, // Include the vendor ID from the fetched data
        paid_amount: parseFloat(formData.paid_amount),
        date: formData.date,
        payment_history: formData.payment_history,
        note: formData.note,
        payment_method: formData.payment_method,
      };

      const response = await fetch(url, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(requestBody),
      });

      if (response.ok) {
        const data = await response.json();
        Swal.fire({
          title: translations[language].successTitle,
          text: translations[language].successText,
          icon: "success",
        }).then(() => {
          navigate(`/vendorbilldata/${branchId}/${billId}`);
        });
      } else {
        const errorData = await response.json();
        throw new Error(
          errorData.detail ||
            errorData.non_field_errors?.[0] ||
            "Failed to update transaction"
        );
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

  if (loading && !transactionData) {
    return (
      <div className="containerspinner">
        <div className="spinner-square">
          <div className="square-1 square"></div>
          <div className="square-2 square"></div>
          <div className="square-3 square"></div>
        </div>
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
        <div className="vendor-bill-container">
          <div className="detail-header">
            <h1>{translations[language].title}</h1>
            <div className="header-buttons">
              <button
                className="back-button"
                onClick={() =>
                  navigate(`/vendorbilldata/${branchId}/${billId}`)
                }
              >
                {translations[language].backButton}
              </button>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="vendor-bill-form">
            <div className="form-section">
              <div className="form-group">
                <label htmlFor="paid_amount">
                  {translations[language].paidAmount}
                </label>
                <input
                  type="number"
                  id="paid_amount"
                  name="paid_amount"
                  min="0.01"
                  step="0.01"
                  style={{ color: "black" }}
                  value={formData.paid_amount}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="date">{translations[language].date}</label>
                <input
                  type="date"
                  id="date"
                  name="date"
                  style={{ color: "black" }}
                  value={formData.date}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="payment_method">
                  {translations[language].paymentMethod}
                </label>
                <select
                  id="payment_method"
                  name="payment_method"
                  value={formData.payment_method}
                  onChange={handleChange}
                  required
                >
                  {paymentMethods.map((method) => (
                    <option key={method.value} value={method.value}>
                      {method.label[language]}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-section">
              <div className="form-group">
                <label htmlFor="payment_history">
                  {translations[language].paymentHistory} (English)
                </label>
                <textarea
                  id="payment_history"
                  name="payment_history"
                  value={formData.payment_history}
                  onChange={handleChange}
                  placeholder={translations[language].paymentHistory}
                />
              </div>

              <div className="form-group">
                <label htmlFor="payment_history_ta">
                  {translations[language].paymentHistory} (Tamil)
                </label>
                <textarea
                  id="payment_history_ta"
                  name="payment_history_ta"
                  value={formData.payment_history_ta || ""}
                  onChange={handleChange}
                  placeholder={translations[language].paymentHistory}
                />
                {isManualEdit.payment_history_ta && (
                  <small className="manual-edit-notice">
                    {translations[language].manualEditNotice}
                  </small>
                )}
              </div>
            </div>

            <div className="form-section">
              <div className="form-group">
                <label htmlFor="note">
                  {translations[language].note} (English)
                </label>
                <textarea
                  id="note"
                  name="note"
                  value={formData.note}
                  onChange={handleChange}
                  placeholder={translations[language].note}
                />
              </div>

              <div className="form-group">
                <label htmlFor="note_ta">
                  {translations[language].note} (Tamil)
                </label>
                <textarea
                  id="note_ta"
                  name="note_ta"
                  value={formData.note_ta || ""}
                  onChange={handleChange}
                  placeholder={translations[language].note}
                />
                {isManualEdit.note_ta && (
                  <small className="manual-edit-notice">
                    {translations[language].manualEditNotice}
                  </small>
                )}
              </div>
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
                onClick={() =>
                  navigate(`/vendorbilldata/${branchId}/${billId}`)
                }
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

export default Vendortransactionedit;
