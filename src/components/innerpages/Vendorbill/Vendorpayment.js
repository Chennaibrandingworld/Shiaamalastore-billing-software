// // import React, { useEffect, useState, useContext } from "react";
// // import { useNavigate } from "react-router-dom";
// // import Swal from "sweetalert2";
// // import Header from "../../mainpages/Header";
// // import Sidenav from "../../mainpages/Sidenav";
// // import { LanguageContext } from "../../../LanguageContext";
// // import "./Vendorbill.css";

// // const Vendorpayment = () => {
// //   // Layout state
// //   const [isCollapsed, setIsCollapsed] = useState(false);
// //   const [isMobileView, setIsMobileView] = useState(false);
// //   const [isMobileSidebarVisible, setIsMobileSidebarVisible] = useState(false);

// //   // Form state
// //   const [formData, setFormData] = useState({
// //     vendor: "",
// //     bill: "",
// //     payment_date: new Date().toISOString().split("T")[0],
// //     payment_method: "cash",
// //     amount: 0,
// //     note: "",
// //     note_ta: "",
// //   });

// //   const [vendors, setVendors] = useState([]);
// //   const [bills, setBills] = useState([]);
// //   const [vendorDetails, setVendorDetails] = useState(null);
// //   const [loading, setLoading] = useState(false);
// //   const [isManualEdit, setIsManualEdit] = useState({
// //     note_ta: false,
// //   });
// //   const [activeTab, setActiveTab] = useState("without_bill"); // 'with_bill' or 'without_bill'
// //   const navigate = useNavigate();
// //   const { language } = useContext(LanguageContext);

// //   // Translations
// //   const translations = {
// //     en: {
// //       title: "Add Vendor Payment",
// //       withBillTab: "With Bill",
// //       withoutBillTab: "Without Bill",
// //       vendorLabel: "Vendor",
// //       billLabel: "Bill",
// //       paymentDateLabel: "Payment Date",
// //       paymentMethodLabel: "Payment Method",
// //       amountLabel: "Amount",
// //       noteLabel: "Note (English)",
// //       noteTamilLabel: "Note (Tamil)",
// //       submitButton: "Add Payment",
// //       cancelButton: "Cancel",
// //       loadingText: "Processing...",
// //       successTitle: "Success!",
// //       successText: "Vendor payment added successfully",
// //       errorTitle: "Error",
// //       requiredField: "This field is required",
// //       invalidNumber: "Please enter a valid number",
// //       translationError: "Translation failed. Please enter manually.",
// //       manualEditNotice: "Manual edit mode - translation disabled",
// //       vendorBalance: "Vendor Balance",
// //       fetchDetails: "Fetch Details",
// //       totalBilled: "Total Billed",
// //       totalPaid: "Total Paid",
// //       currentBalance: "Current Balance",
// //       dueAmount: "Due Amount",
// //       billAmount: "Bill Amount",
// //     },
// //     ta: {
// //       title: "விற்பனையாளர் கட்டணம் சேர்க்கவும்",
// //       withBillTab: "பில் உடன்",
// //       withoutBillTab: "பில் இல்லாமல்",
// //       vendorLabel: "விற்பனையாளர்",
// //       billLabel: "பில்",
// //       paymentDateLabel: "கட்டணம் தேதி",
// //       paymentMethodLabel: "கட்டணம் முறை",
// //       amountLabel: "தொகை",
// //       noteLabel: "குறிப்பு (ஆங்கிலம்)",
// //       noteTamilLabel: "குறிப்பு (தமிழ்)",
// //       submitButton: "கட்டணம் சேர்க்கவும்",
// //       cancelButton: "ரத்து செய்",
// //       loadingText: "செயலாக்குகிறது...",
// //       successTitle: "வெற்றி!",
// //       successText: "விற்பனையாளர் கட்டணம் வெற்றிகரமாக சேர்க்கப்பட்டது",
// //       errorTitle: "பிழை",
// //       requiredField: "இந்த புலம் தேவையானது",
// //       invalidNumber: "சரியான எண்ணை உள்ளிடவும்",
// //       translationError: "மொழிபெயர்ப்பு தோல்வியுற்றது. கைமுறையாக உள்ளிடவும்.",
// //       manualEditNotice: "கைமுறை திருத்தம் - மொழிபெயர்ப்பு முடக்கப்பட்டது",
// //       vendorBalance: "விற்பனையாளர் இருப்பு",
// //       fetchDetails: "விவரங்களைப் பெறுக",
// //       totalBilled: "மொத்த பில்",
// //       totalPaid: "மொத்தம் செலுத்தப்பட்டது",
// //       currentBalance: "தற்போதைய இருப்பு",
// //       dueAmount: "பாக்கி தொகை",
// //       billAmount: "பில் தொகை",
// //     },
// //   };

// //   // Payment method options
// //   const paymentMethods = [
// //     { value: "cash", label: { en: "Cash", ta: "பணம்" } },
// //     { value: "bank", label: { en: "Bank Transfer", ta: "வங்கி பரிமாற்றம்" } },
// //     { value: "cheque", label: { en: "Cheque", ta: "செக்" } },
// //     { value: "upi", label: { en: "UPI", ta: "யுபிஐ" } },
// //     { value: "other", label: { en: "Other", ta: "மற்றவை" } },
// //   ];

// //   // Fetch vendors and bills
// //   useEffect(() => {
// //     const fetchData = async () => {
// //       try {
// //         const token = localStorage.getItem("access");
// //         const branchId = localStorage.getItem("branch_id") || "";

// //         // Fetch vendors
// //         const vendorsResponse = await fetch(
// //           `https://bill.shiaamalastore.com/api/api/vendor/list/${branchId}/`,
// //           {
// //             headers: {
// //               Authorization: `Bearer ${token}`,
// //             },
// //           }
// //         );
// //         const vendorsData = await vendorsResponse.json();
// //         setVendors(vendorsData);

// //         // Fetch bills only if needed
// //         if (activeTab === "with_bill") {
// //           const billsResponse = await fetch(
// //             `https://bill.shiaamalastore.com/api/api/vendor/bill/list/${branchId}/`,
// //             {
// //               headers: {
// //                 Authorization: `Bearer ${token}`,
// //               },
// //             }
// //           );
// //           const billsData = await billsResponse.json();
// //           setBills(billsData);
// //         }
// //       } catch (error) {
// //         Swal.fire({
// //           title: translations[language].errorTitle,
// //           text: error.message,
// //           icon: "error",
// //         });
// //       }
// //     };

// //     fetchData();
// //   }, [activeTab, language]);

// //   // Function to fetch vendor due amount details
// //   const fetchVendorDetails = async () => {
// //     if (!formData.vendor) return;

// //     try {
// //       const token = localStorage.getItem("access");
// //       const branchId = localStorage.getItem("branch_id") || "";

// //       const response = await fetch(
// //         `https://bill.shiaamalastore.com/api/api/vendor/due/amount/${branchId}/${formData.vendor}/`,
// //         {
// //           headers: {
// //             Authorization: `Bearer ${token}`,
// //           },
// //         }
// //       );

// //       if (response.ok) {
// //         const data = await response.json();
// //         setVendorDetails(data);
// //       } else {
// //         throw new Error("Failed to fetch vendor details");
// //       }
// //     } catch (error) {
// //       Swal.fire({
// //         title: translations[language].errorTitle,
// //         text: error.message,
// //         icon: "error",
// //       });
// //     }
// //   };

// //   // Function to translate English to Tamil using Google Translate API
// //   const translateToTamil = async (text, field) => {
// //     if (!text || isManualEdit[`${field}_ta`]) return;

// //     try {
// //       const response = await fetch(
// //         `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=ta&dt=t&q=${encodeURIComponent(
// //           text
// //         )}`
// //       );

// //       if (!response.ok) {
// //         throw new Error("Translation API error");
// //       }

// //       const data = await response.json();
// //       const translatedText = data[0]?.map((item) => item[0]).join("");

// //       if (translatedText) {
// //         setFormData((prev) => ({
// //           ...prev,
// //           [`${field}_ta`]: translatedText,
// //         }));
// //       }
// //     } catch (error) {
// //       console.error("Translation error:", error);
// //       Swal.fire({
// //         title: translations[language].errorTitle,
// //         text: translations[language].translationError,
// //         icon: "warning",
// //       });
// //     }
// //   };

// //   // Debounce function to limit API calls
// //   const debounce = (func, delay) => {
// //     let timer;
// //     return function (...args) {
// //       clearTimeout(timer);
// //       timer = setTimeout(() => func.apply(this, args), delay);
// //     };
// //   };

// //   const debouncedTranslate = {
// //     note: debounce((text) => translateToTamil(text, "note"), 500),
// //   };

// //   useEffect(() => {
// //     const handleResize = () => {
// //       const mobile = window.innerWidth <= 768;
// //       setIsMobileView(mobile);
// //       if (mobile) setIsCollapsed(false);
// //       else setIsMobileSidebarVisible(false);
// //     };

// //     window.addEventListener("resize", handleResize);
// //     handleResize();
// //     return () => window.removeEventListener("resize", handleResize);
// //   }, []);

// //   // Effect to handle translation when English note changes
// //   useEffect(() => {
// //     if (formData.note) {
// //       setIsManualEdit((prev) => ({ ...prev, note_ta: false }));
// //       debouncedTranslate.note(formData.note);
// //     }
// //   }, [formData.note]);

// //   const toggleSidebar = () => {
// //     if (isMobileView) setIsMobileSidebarVisible((prev) => !prev);
// //     else setIsCollapsed((prev) => !prev);
// //   };

// //   const closeMobileSidebar = () => setIsMobileSidebarVisible(false);

// //   const handleChange = (e) => {
// //     const { name, value } = e.target;

// //     setFormData((prev) => ({
// //       ...prev,
// //       [name]: value,
// //     }));

// //     // Detect manual edit of Tamil fields
// //     if (name.endsWith("_ta")) {
// //       const field = name.replace("_ta", "");
// //       if (document.activeElement === e.target) {
// //         setIsManualEdit((prev) => ({ ...prev, [name]: true }));
// //       }
// //     }
// //   };

// //   // Filter bills based on selected vendor
// //   const filteredBills = formData.vendor
// //     ? bills.filter((bill) => bill.vendor === parseInt(formData.vendor))
// //     : [];

// //   // Get selected bill details
// //   const selectedBill = filteredBills.find(
// //     (bill) => bill.id === parseInt(formData.bill)
// //   );

// //   const validateForm = () => {
// //     const t = translations[language];

// //     if (!formData.vendor) {
// //       Swal.fire(t.errorTitle, `${t.requiredField} (${t.vendorLabel})`, "error");
// //       return false;
// //     }

// //     if (activeTab === "with_bill" && !formData.bill) {
// //       Swal.fire(t.errorTitle, `${t.requiredField} (${t.billLabel})`, "error");
// //       return false;
// //     }

// //     if (!formData.payment_date) {
// //       Swal.fire(
// //         t.errorTitle,
// //         `${t.requiredField} (${t.paymentDateLabel})`,
// //         "error"
// //       );
// //       return false;
// //     }

// //     if (formData.amount <= 0) {
// //       Swal.fire(t.errorTitle, t.invalidNumber, "error");
// //       return false;
// //     }

// //     if (activeTab === "with_bill" && selectedBill) {
// //       if (parseFloat(formData.amount) > parseFloat(selectedBill.due_amount)) {
// //         Swal.fire(
// //           t.errorTitle,
// //           `Payment amount cannot exceed due amount (₹${selectedBill.due_amount})`,
// //           "error"
// //         );
// //         return false;
// //       }
// //     }

// //     return true;
// //   };

// //   const handleSubmit = async (e) => {
// //     e.preventDefault();
// //     setLoading(true);

// //     if (!validateForm()) {
// //       setLoading(false);
// //       return;
// //     }

// //     try {
// //       const token = localStorage.getItem("access");
// //       const branchId = localStorage.getItem("branch_id") || "";

// //       let response;
// //       let endpoint;
// //       let requestBody;

// //       if (activeTab === "without_bill") {
// //         endpoint = `https://bill.shiaamalastore.com/api/api/vendor/due/pay/${branchId}/`;
// //         requestBody = {
// //           vendor: formData.vendor,
// //           payment_date: formData.payment_date,
// //           payment_method: formData.payment_method,
// //           amount: parseFloat(formData.amount),
// //           note: formData.note,
// //         };
// //       } else {
// //         endpoint = `https://bill.shiaamalastore.com/api/api/vendor/payment/create/${branchId}/`;
// //         requestBody = {
// //           vendor: formData.vendor,
// //           bill: formData.bill,
// //           payment_date: formData.payment_date,
// //           payment_method: formData.payment_method,
// //           amount_paid: parseFloat(formData.amount),
// //           note: formData.note,
// //           note_ta: formData.note_ta,
// //         };
// //       }

// //       response = await fetch(endpoint, {
// //         method: "POST",
// //         headers: {
// //           "Content-Type": "application/json",
// //           Authorization: `Bearer ${token}`,
// //         },
// //         body: JSON.stringify(requestBody),
// //       });

// //       const data = await response.json();

// //       if (response.ok) {
// //         // Reset the form data
// //         setFormData({
// //           vendor: "",
// //           bill: "",
// //           payment_date: new Date().toISOString().split("T")[0],
// //           payment_method: "cash",
// //           amount: 0,
// //           note: "",
// //           note_ta: "",
// //         });

// //         // Reset manual edit tracking
// //         setIsManualEdit({
// //           note_ta: false,
// //         });

// //         // Reset vendor details
// //         setVendorDetails(null);

// //         Swal.fire({
// //           title: translations[language].successTitle,
// //           text: translations[language].successText,
// //           icon: "success",
// //         }).then(() => navigate("/vendorbilllist"));
// //       } else {
// //         throw new Error(data.detail || "Failed to add vendor payment");
// //       }
// //     } catch (error) {
// //       Swal.fire({
// //         title: translations[language].errorTitle,
// //         text: error.message,
// //         icon: "error",
// //       });
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   return (
// //     <div className="admin-container">
// //       <Header
// //         isCollapsed={isCollapsed}
// //         setIsCollapsed={toggleSidebar}
// //         isMobile={isMobileView}
// //         isMobileSidebarVisible={isMobileSidebarVisible}
// //       />

// //       <Sidenav
// //         isCollapsed={!isMobileView && isCollapsed}
// //         isMobileVisible={isMobileSidebarVisible}
// //         closeMobileSidebar={closeMobileSidebar}
// //       />

// //       <main
// //         className={`admin-main ${
// //           !isMobileView && isCollapsed ? "collapsed" : ""
// //         }`}
// //       >
// //         <div className="vendor-bill-container">
// //           <h1 className="page-title">{translations[language].title}</h1>

// //           <div className="payment-tabs">
// //             <button
// //               className={`tab-button ${
// //                 activeTab === "without_bill" ? "active" : ""
// //               }`}
// //               onClick={() => setActiveTab("without_bill")}
// //             >
// //               {translations[language].withoutBillTab}
// //             </button>
// //             <button
// //               className={`tab-button ${
// //                 activeTab === "with_bill" ? "active" : ""
// //               }`}
// //               onClick={() => setActiveTab("with_bill")}
// //             >
// //               {translations[language].withBillTab}
// //             </button>
// //           </div>

// //           <form onSubmit={handleSubmit} className="vendor-bill-form">
// //             {/* Vendor Info */}
// //             <div className="form-section">
// //               <div className="form-group">
// //                 <label htmlFor="vendor">
// //                   {translations[language].vendorLabel}
// //                 </label>
// //                 <select
// //                   id="vendor"
// //                   name="vendor"
// //                   value={formData.vendor}
// //                   onChange={handleChange}
// //                   required
// //                 >
// //                   <option value="">{translations[language].vendorLabel}</option>
// //                   {vendors.map((vendor) => (
// //                     <option key={vendor.id} value={vendor.id}>
// //                       {language === "ta" && vendor.name_ta
// //                         ? vendor.name_ta
// //                         : vendor.name}
// //                     </option>
// //                   ))}
// //                 </select>
// //               </div>

// //               {formData.vendor && (
// //                 <div className="form-group">
// //                   <button
// //                     type="button"
// //                     className="fetch-details-btn"
// //                     onClick={fetchVendorDetails}
// //                   >
// //                     {translations[language].fetchDetails}
// //                   </button>
// //                 </div>
// //               )}

// //               {vendorDetails && (
// //                 <div className="vendor-balance-info">
// //                   <h4>{translations[language].vendorBalance}</h4>
// //                   <p>
// //                     {translations[language].totalBilled}: ₹
// //                     {vendorDetails.total_billed.toFixed(2)}
// //                   </p>
// //                   <p>
// //                     {translations[language].totalPaid}: ₹
// //                     {vendorDetails.total_paid.toFixed(2)}
// //                   </p>
// //                   <p>
// //                     {translations[language].currentBalance}: ₹
// //                     {vendorDetails.balance.toFixed(2)}
// //                   </p>
// //                 </div>
// //               )}
// //             </div>

// //             {/* Bill Selection (only for with_bill tab) */}
// //             {activeTab === "with_bill" && (
// //               <div className="form-section">
// //                 <div className="form-group">
// //                   <label htmlFor="bill">
// //                     {translations[language].billLabel}
// //                   </label>
// //                   <select
// //                     id="bill"
// //                     name="bill"
// //                     value={formData.bill}
// //                     onChange={handleChange}
// //                     required
// //                     disabled={!formData.vendor}
// //                   >
// //                     <option value="">{translations[language].billLabel}</option>
// //                     {filteredBills.map((bill) => (
// //                       <option key={bill.id} value={bill.id}>
// //                         {translations[language].billLabel} #{bill.id} - ₹
// //                         {parseFloat(bill.total_amount).toFixed(2)} (
// //                         {translations[language].dueAmount}: ₹
// //                         {parseFloat(bill.actual_due_amount).toFixed(2)})
// //                       </option>
// //                     ))}
// //                   </select>
// //                 </div>

// //                 {selectedBill && (
// //                   <div className="bill-details-info">
// //                     <p>
// //                       {translations[language].billAmount}: ₹
// //                       {selectedBill.total_amount}
// //                     </p>
// //                     <p>
// //                       {translations[language].dueAmount}: ₹
// //                       {selectedBill.due_amount}
// //                     </p>
// //                   </div>
// //                 )}
// //               </div>
// //             )}

// //             {/* Payment Info */}
// //             <div className="form-section">
// //               <div className="form-group">
// //                 <label htmlFor="payment_date">
// //                   {translations[language].paymentDateLabel}
// //                 </label>
// //                 <input
// //                   type="date"
// //                   id="payment_date"
// //                   name="payment_date"
// //                   style={{ color: "black" }}
// //                   value={formData.payment_date}
// //                   onChange={handleChange}
// //                   required
// //                 />
// //               </div>

// //               <div className="form-group">
// //                 <label htmlFor="payment_method">
// //                   {translations[language].paymentMethodLabel}
// //                 </label>
// //                 <select
// //                   id="payment_method"
// //                   name="payment_method"
// //                   value={formData.payment_method}
// //                   onChange={handleChange}
// //                   required
// //                 >
// //                   {paymentMethods.map((method) => (
// //                     <option key={method.value} value={method.value}>
// //                       {method.label[language]}
// //                     </option>
// //                   ))}
// //                 </select>
// //               </div>

// //               <div className="form-group">
// //                 <label htmlFor="amount">
// //                   {translations[language].amountLabel}
// //                 </label>
// //                 <input
// //                   type="number"
// //                   id="amount"
// //                   name="amount"
// //                   min="0.01"
// //                   step="0.01"
// //                   style={{ color: "black" }}
// //                   value={formData.amount}
// //                   onChange={handleChange}
// //                   required
// //                 />
// //                 {activeTab === "with_bill" && selectedBill && (
// //                   <small>
// //                     {translations[language].dueAmount}: ₹
// //                     {selectedBill.due_amount}
// //                   </small>
// //                 )}
// //               </div>
// //             </div>

// //             {/* Notes Section */}
// //             <div className="form-section">
// //               <div className="form-group">
// //                 <label htmlFor="note">{translations[language].noteLabel}</label>
// //                 <textarea
// //                   id="note"
// //                   name="note"
// //                   value={formData.note}
// //                   onChange={handleChange}
// //                   placeholder={translations[language].noteLabel}
// //                 />
// //               </div>

// //               <div className="form-group">
// //                 <label htmlFor="note_ta">
// //                   {translations[language].noteTamilLabel}
// //                 </label>
// //                 <textarea
// //                   id="note_ta"
// //                   name="note_ta"
// //                   value={formData.note_ta}
// //                   onChange={handleChange}
// //                   placeholder={translations[language].noteTamilLabel}
// //                 />
// //                 {isManualEdit.note_ta && (
// //                   <small className="manual-edit-notice">
// //                     {translations[language].manualEditNotice}
// //                   </small>
// //                 )}
// //               </div>
// //             </div>

// //             {/* Form Actions */}
// //             <div className="form-actions">
// //               <button type="submit" className="submit-btn" disabled={loading}>
// //                 {loading
// //                   ? translations[language].loadingText
// //                   : translations[language].submitButton}
// //               </button>
// //               <button
// //                 type="button"
// //                 className="cancel-btn"
// //                 onClick={() => navigate(-1)}
// //               >
// //                 {translations[language].cancelButton}
// //               </button>
// //             </div>
// //           </form>
// //         </div>
// //       </main>
// //     </div>
// //   );
// // };

// // export default Vendorpayment;

// import React, { useEffect, useState, useContext } from "react";
// import { useNavigate } from "react-router-dom";
// import Swal from "sweetalert2";
// import Header from "../../mainpages/Header";
// import Sidenav from "../../mainpages/Sidenav";
// import { LanguageContext } from "../../../LanguageContext";
// import "./Vendorbill.css";

// const Vendorpayment = () => {
//   // Layout state
//   const [isCollapsed, setIsCollapsed] = useState(false);
//   const [isMobileView, setIsMobileView] = useState(false);
//   const [isMobileSidebarVisible, setIsMobileSidebarVisible] = useState(false);

//   // Form state
//   const [formData, setFormData] = useState({
//     vendor: "",
//     bill: "",
//     payment_date: new Date().toISOString().split("T")[0],
//     payment_method: "cash",
//     amount: 0,
//     note: "",
//     note_ta: "",
//   });

//   const [vendors, setVendors] = useState([]);
//   const [bills, setBills] = useState([]);
//   const [vendorDetails, setVendorDetails] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [isManualEdit, setIsManualEdit] = useState({
//     note_ta: false,
//   });
//   const [activeTab, setActiveTab] = useState("without_bill"); // 'with_bill' or 'without_bill'
//   const navigate = useNavigate();
//   const { language } = useContext(LanguageContext);

//   // Translations
//   const translations = {
//     en: {
//       title: "Add Vendor Payment",
//       withBillTab: "With Bill",
//       withoutBillTab: "Without Bill",
//       vendorLabel: "Vendor",
//       billLabel: "Bill",
//       paymentDateLabel: "Payment Date",
//       paymentMethodLabel: "Payment Method",
//       amountLabel: "Amount",
//       noteLabel: "Note (English)",
//       noteTamilLabel: "Note (Tamil)",
//       submitButton: "Add Payment",
//       cancelButton: "Cancel",
//       loadingText: "Processing...",
//       successTitle: "Success!",
//       successText: "Vendor payment added successfully",
//       errorTitle: "Error",
//       requiredField: "This field is required",
//       invalidNumber: "Please enter a valid number",
//       translationError: "Translation failed. Please enter manually.",
//       manualEditNotice: "Manual edit mode - translation disabled",
//       vendorBalance: "Vendor Balance",
//       fetchDetails: "Fetch Details",
//       totalBilled: "Total Billed",
//       totalPaid: "Total Paid",
//       currentBalance: "Current Balance",
//       dueAmount: "Due Amount",
//       billAmount: "Bill Amount",
//       paymentExceedsDue: "Payment amount cannot exceed due amount",
//     },
//     ta: {
//       title: "விற்பனையாளர் கட்டணம் சேர்க்கவும்",
//       withBillTab: "பில் உடன்",
//       withoutBillTab: "பில் இல்லாமல்",
//       vendorLabel: "விற்பனையாளர்",
//       billLabel: "பில்",
//       paymentDateLabel: "கட்டணம் தேதி",
//       paymentMethodLabel: "கட்டணம் முறை",
//       amountLabel: "தொகை",
//       noteLabel: "குறிப்பு (ஆங்கிலம்)",
//       noteTamilLabel: "குறிப்பு (தமிழ்)",
//       submitButton: "கட்டணம் சேர்க்கவும்",
//       cancelButton: "ரத்து செய்",
//       loadingText: "செயலாக்குகிறது...",
//       successTitle: "வெற்றி!",
//       successText: "விற்பனையாளர் கட்டணம் வெற்றிகரமாக சேர்க்கப்பட்டது",
//       errorTitle: "பிழை",
//       requiredField: "இந்த புலம் தேவையானது",
//       invalidNumber: "சரியான எண்ணை உள்ளிடவும்",
//       translationError: "மொழிபெயர்ப்பு தோல்வியுற்றது. கைமுறையாக உள்ளிடவும்.",
//       manualEditNotice: "கைமுறை திருத்தம் - மொழிபெயர்ப்பு முடக்கப்பட்டது",
//       vendorBalance: "விற்பனையாளர் இருப்பு",
//       fetchDetails: "விவரங்களைப் பெறுக",
//       totalBilled: "மொத்த பில்",
//       totalPaid: "மொத்தம் செலுத்தப்பட்டது",
//       currentBalance: "தற்போதைய இருப்பு",
//       dueAmount: "பாக்கி தொகை",
//       billAmount: "பில் தொகை",
//       paymentExceedsDue:
//         "கட்டணத் தொகை நிலுவைத் தொகையை விட அதிகமாக இருக்க முடியாது",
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

//   // Fetch vendors and bills
//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const token = localStorage.getItem("access");
//         const branchId = localStorage.getItem("branch_id") || "";

//         // Fetch vendors
//         const vendorsResponse = await fetch(
//           `https://bill.shiaamalastore.com/api/api/vendor/list/${branchId}/`,
//           {
//             headers: {
//               Authorization: `Bearer ${token}`,
//             },
//           }
//         );
//         const vendorsData = await vendorsResponse.json();
//         setVendors(vendorsData);

//         // Fetch bills only if needed
//         if (activeTab === "with_bill") {
//           const billsResponse = await fetch(
//             `https://bill.shiaamalastore.com/api/api/vendor/bill/list/${branchId}/`,
//             {
//               headers: {
//                 Authorization: `Bearer ${token}`,
//               },
//             }
//           );
//           const billsData = await billsResponse.json();
//           setBills(billsData);
//         }
//       } catch (error) {
//         Swal.fire({
//           title: translations[language].errorTitle,
//           text: error.message,
//           icon: "error",
//         });
//       }
//     };

//     fetchData();
//   }, [activeTab, language]);

//   // Function to fetch vendor due amount details
//   const fetchVendorDetails = async () => {
//     if (!formData.vendor) return;

//     try {
//       const token = localStorage.getItem("access");
//       const branchId = localStorage.getItem("branch_id") || "";

//       const response = await fetch(
//         `https://bill.shiaamalastore.com/api/api/vendor/due/amount/${branchId}/${formData.vendor}/`,
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         }
//       );

//       if (response.ok) {
//         const data = await response.json();
//         setVendorDetails(data);
//       } else {
//         throw new Error("Failed to fetch vendor details");
//       }
//     } catch (error) {
//       Swal.fire({
//         title: translations[language].errorTitle,
//         text: error.message,
//         icon: "error",
//       });
//     }
//   };

//   // Function to translate English to Tamil using Google Translate API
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
//     note: debounce((text) => translateToTamil(text, "note"), 500),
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

//   // Effect to handle translation when English note changes
//   useEffect(() => {
//     if (formData.note) {
//       setIsManualEdit((prev) => ({ ...prev, note_ta: false }));
//       debouncedTranslate.note(formData.note);
//     }
//   }, [formData.note]);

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
//   };

//   // Filter bills based on selected vendor
//   // const filteredBills = formData.vendor
//   //   ? bills.filter((bill) => bill.vendor === parseInt(formData.vendor))
//   //   : [];

//   // // Get selected bill details
//   // const selectedBill = filteredBills.find(
//   //   (bill) => bill.id === parseInt(formData.bill)
//   // );

//   const filteredBills = formData.vendor
//     ? bills
//         .filter(
//           (bill) =>
//             bill.vendor === parseInt(formData.vendor) &&
//             parseFloat(bill.total_due_amount) > 0
//         )
//         .sort((a, b) => b.bill_id - a.bill_id) // Sort by bill_id descending
//     : [];

//   // Get selected bill details
//   const selectedBill = filteredBills.find(
//     (bill) => bill.bill_id === parseInt(formData.bill)
//   );

//   const validateForm = () => {
//     const t = translations[language];

//     if (!formData.vendor) {
//       Swal.fire(t.errorTitle, `${t.requiredField} (${t.vendorLabel})`, "error");
//       return false;
//     }

//     if (activeTab === "with_bill" && !formData.bill) {
//       Swal.fire(t.errorTitle, `${t.requiredField} (${t.billLabel})`, "error");
//       return false;
//     }

//     if (!formData.payment_date) {
//       Swal.fire(
//         t.errorTitle,
//         `${t.requiredField} (${t.paymentDateLabel})`,
//         "error"
//       );
//       return false;
//     }

//     if (formData.amount <= 0) {
//       Swal.fire(t.errorTitle, t.invalidNumber, "error");
//       return false;
//     }

//     if (activeTab === "with_bill" && selectedBill) {
//       const dueAmount = parseFloat(selectedBill.due_amount);
//       const paymentAmount = parseFloat(formData.amount);

//       if (paymentAmount > dueAmount) {
//         Swal.fire(
//           t.errorTitle,
//           `${t.paymentExceedsDue} (₹${dueAmount.toFixed(2)})`,
//           "error"
//         );
//         return false;
//       }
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
//       const branchId = localStorage.getItem("branch_id") || "";
//       let endpoint, requestBody;

//       if (activeTab === "with_bill") {
//         // Payment with bill ID
//         endpoint = `https://bill.shiaamalastore.com/api/api/transaction/create/${branchId}/${formData.bill}/`;
//         requestBody = {
//           bill: parseInt(formData.bill), // Include bill ID in the request body
//           paid_amount: parseFloat(formData.amount),
//           date: formData.payment_date,
//         };
//       } else {
//         // Payment without bill ID
//         endpoint = `https://bill.shiaamalastore.com/api/api/transaction/create/${branchId}/`;
//         requestBody = {
//           vendor: parseInt(formData.vendor),
//           paid_amount: parseFloat(formData.amount),
//           date: formData.payment_date,
//         };
//       }

//       const response = await fetch(endpoint, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: `Bearer ${token}`,
//         },
//         body: JSON.stringify(requestBody),
//       });

//       const data = await response.json();

//       if (response.ok) {
//         // Reset the form data
//         setFormData({
//           vendor: "",
//           bill: "",
//           payment_date: new Date().toISOString().split("T")[0],
//           payment_method: "cash",
//           amount: 0,
//           note: "",
//           note_ta: "",
//         });

//         // Reset manual edit tracking
//         setIsManualEdit({
//           note_ta: false,
//         });

//         // Reset vendor details
//         setVendorDetails(null);

//         Swal.fire({
//           title: translations[language].successTitle,
//           text: translations[language].successText,
//           icon: "success",
//         }).then(() => navigate("/vendorbilllist"));
//       } else {
//         throw new Error(
//           data.detail || JSON.stringify(data) || "Failed to add vendor payment"
//         );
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

//   // const handleSubmit = async (e) => {
//   //   e.preventDefault();
//   //   setLoading(true);

//   //   if (!validateForm()) {
//   //     setLoading(false);
//   //     return;
//   //   }

//   //   try {
//   //     const token = localStorage.getItem("access");
//   //     const branchId = localStorage.getItem("branch_id") || "";
//   //     let endpoint, requestBody;

//   //     if (activeTab === "with_bill") {
//   //       // Payment with bill ID
//   //       endpoint = `https://bill.shiaamalastore.com/api/api/transaction/create/${branchId}/${formData.bill}/`;
//   //       requestBody = {
//   //         paid_amount: parseFloat(formData.amount),
//   //         date: formData.payment_date,
//   //       };
//   //     } else {
//   //       // Payment without bill ID
//   //       endpoint = `https://bill.shiaamalastore.com/api/api/transaction/create/${branchId}/`;
//   //       requestBody = {
//   //         vendor: parseInt(formData.vendor),
//   //         paid_amount: parseFloat(formData.amount),
//   //         date: formData.payment_date,
//   //       };
//   //     }

//   //     const response = await fetch(endpoint, {
//   //       method: "POST",
//   //       headers: {
//   //         "Content-Type": "application/json",
//   //         Authorization: `Bearer ${token}`,
//   //       },
//   //       body: JSON.stringify(requestBody),
//   //     });

//   //     const data = await response.json();

//   //     if (response.ok) {
//   //       // Reset the form data
//   //       setFormData({
//   //         vendor: "",
//   //         bill: "",
//   //         payment_date: new Date().toISOString().split("T")[0],
//   //         payment_method: "cash",
//   //         amount: 0,
//   //         note: "",
//   //         note_ta: "",
//   //       });

//   //       // Reset manual edit tracking
//   //       setIsManualEdit({
//   //         note_ta: false,
//   //       });

//   //       // Reset vendor details
//   //       setVendorDetails(null);

//   //       Swal.fire({
//   //         title: translations[language].successTitle,
//   //         text: translations[language].successText,
//   //         icon: "success",
//   //       }).then(() => navigate("/vendorbilllist"));
//   //     } else {
//   //       throw new Error(data.detail || "Failed to add vendor payment");
//   //     }
//   //   } catch (error) {
//   //     Swal.fire({
//   //       title: translations[language].errorTitle,
//   //       text: error.message,
//   //       icon: "error",
//   //     });
//   //   } finally {
//   //     setLoading(false);
//   //   }
//   // };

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
//           <h1 className="page-title">{translations[language].title}</h1>

//           <div className="payment-tabs">
//             <button
//               className={`tab-button ${
//                 activeTab === "without_bill" ? "active" : ""
//               }`}
//               onClick={() => setActiveTab("without_bill")}
//             >
//               {translations[language].withoutBillTab}
//             </button>
//             <button
//               className={`tab-button ${
//                 activeTab === "with_bill" ? "active" : ""
//               }`}
//               onClick={() => setActiveTab("with_bill")}
//             >
//               {translations[language].withBillTab}
//             </button>
//           </div>

//           <form onSubmit={handleSubmit} className="vendor-bill-form">
//             {/* Vendor Info */}
//             <div className="form-section">
//               <div className="form-group">
//                 <label htmlFor="vendor">
//                   {translations[language].vendorLabel}
//                 </label>
//                 <select
//                   id="vendor"
//                   name="vendor"
//                   value={formData.vendor}
//                   onChange={handleChange}
//                   required
//                 >
//                   <option value="">{translations[language].vendorLabel}</option>
//                   {vendors.map((vendor) => (
//                     <option key={vendor.id} value={vendor.id}>
//                       {language === "ta" && vendor.name_ta
//                         ? vendor.name_ta
//                         : vendor.name}
//                     </option>
//                   ))}
//                 </select>
//               </div>

//               {formData.vendor && (
//                 <div className="form-group">
//                   <button
//                     type="button"
//                     className="fetch-details-btn"
//                     onClick={fetchVendorDetails}
//                   >
//                     {translations[language].fetchDetails}
//                   </button>
//                 </div>
//               )}

//               {vendorDetails && (
//                 <div className="vendor-balance-info">
//                   <h4>{translations[language].vendorBalance}</h4>
//                   <p>
//                     {translations[language].totalBilled}: ₹
//                     {vendorDetails.total_billed.toFixed(2)}
//                   </p>
//                   <p>
//                     {translations[language].totalPaid}: ₹
//                     {vendorDetails.total_paid.toFixed(2)}
//                   </p>
//                   <p>
//                     {translations[language].currentBalance}: ₹
//                     {vendorDetails.balance.toFixed(2)}
//                   </p>
//                 </div>
//               )}
//             </div>

//             {/* Bill Selection (only for with_bill tab) */}
//             {activeTab === "with_bill" && (
//               <div className="form-section">
//                 <div className="form-group">
//                   <label htmlFor="bill">
//                     {translations[language].billLabel}
//                   </label>
//                   <select
//                     id="bill"
//                     name="bill"
//                     value={formData.bill}
//                     onChange={handleChange}
//                     required
//                     disabled={!formData.vendor || filteredBills.length === 0}
//                   >
//                     <option value="">{translations[language].billLabel}</option>
//                     {filteredBills.map((bill) => (
//                       <option key={bill.bill_id} value={bill.bill_id}>
//                         {translations[language].billLabel} #{bill.bill_id} - ₹
//                         {parseFloat(bill.bill_amount).toFixed(2)} (
//                         {translations[language].dueAmount}: ₹
//                         {parseFloat(bill.total_due_amount).toFixed(2)})
//                       </option>
//                     ))}
//                   </select>
//                   {formData.vendor && filteredBills.length === 0 && (
//                     <small className="no-bills-notice">
//                       No bills with due amount found for this vendor
//                     </small>
//                   )}
//                 </div>

//                 {selectedBill && (
//                   <div className="bill-details-info">
//                     <p>
//                       {translations[language].billAmount}: ₹
//                       {parseFloat(selectedBill.bill_amount).toFixed(2)}
//                     </p>
//                     <p>
//                       {translations[language].dueAmount}: ₹
//                       {parseFloat(selectedBill.total_due_amount).toFixed(2)}
//                     </p>
//                   </div>
//                 )}
//               </div>
//             )}

//             {/* Payment Info */}
//             <div className="form-section">
//               <div className="form-group">
//                 <label htmlFor="payment_date">
//                   {translations[language].paymentDateLabel}
//                 </label>
//                 <input
//                   type="date"
//                   id="payment_date"
//                   name="payment_date"
//                   style={{ color: "black" }}
//                   value={formData.payment_date}
//                   onChange={handleChange}
//                   required
//                 />
//               </div>

//               <div className="form-group">
//                 <label htmlFor="payment_method">
//                   {translations[language].paymentMethodLabel}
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

//               <div className="form-group">
//                 <label htmlFor="amount">
//                   {translations[language].amountLabel}
//                 </label>
//                 <input
//                   type="number"
//                   id="amount"
//                   name="amount"
//                   min="0.01"
//                   step="0.01"
//                   style={{ color: "black" }}
//                   value={formData.amount}
//                   onChange={handleChange}
//                   required
//                 />
//                 {activeTab === "with_bill" && selectedBill && (
//                   <small>
//                     {translations[language].dueAmount}: ₹
//                     {selectedBill.due_amount}
//                   </small>
//                 )}
//               </div>
//             </div>

//             {/* Notes Section */}
//             <div className="form-section">
//               <div className="form-group">
//                 <label htmlFor="note">{translations[language].noteLabel}</label>
//                 <textarea
//                   id="note"
//                   name="note"
//                   value={formData.note}
//                   onChange={handleChange}
//                   placeholder={translations[language].noteLabel}
//                 />
//               </div>

//               <div className="form-group">
//                 <label htmlFor="note_ta">
//                   {translations[language].noteTamilLabel}
//                 </label>
//                 <textarea
//                   id="note_ta"
//                   name="note_ta"
//                   value={formData.note_ta}
//                   onChange={handleChange}
//                   placeholder={translations[language].noteTamilLabel}
//                 />
//                 {isManualEdit.note_ta && (
//                   <small className="manual-edit-notice">
//                     {translations[language].manualEditNotice}
//                   </small>
//                 )}
//               </div>
//             </div>

//             {/* Form Actions */}
//             <div className="form-actions">
//               <button type="submit" className="submit-btn" disabled={loading}>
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

// export default Vendorpayment;

import React, { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import Header from "../../mainpages/Header";
import Sidenav from "../../mainpages/Sidenav";
import { LanguageContext } from "../../../LanguageContext";
import "./Vendorbill.css";

const Vendorpayment = () => {
  // Layout state
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileView, setIsMobileView] = useState(false);
  const [isMobileSidebarVisible, setIsMobileSidebarVisible] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    vendor: "",
    bill: "",
    payment_date: new Date().toISOString().split("T")[0],
    payment_method: "cash",
    amount: 0,
    note: "",
    note_ta: "",
    payment_history: "",
  });

  const [vendors, setVendors] = useState([]);
  const [bills, setBills] = useState([]);
  const [vendorDetails, setVendorDetails] = useState(null);
  const [loading, setLoading] = useState(false);
  const [isManualEdit, setIsManualEdit] = useState({
    note_ta: false,
    payment_history: false,
  });
  const [activeTab, setActiveTab] = useState("without_bill");
  const navigate = useNavigate();
  const { language } = useContext(LanguageContext);

  // Translations
  const translations = {
    en: {
      title: "Add Vendor Payment",
      withBillTab: "With Bill",
      withoutBillTab: "Without Bill",
      vendorLabel: "Vendor",
      billLabel: "Bill",
      paymentDateLabel: "Payment Date",
      paymentMethodLabel: "Payment Method",
      amountLabel: "Amount",
      noteLabel: "Note (English)",
      noteTamilLabel: "Note (Tamil)",
      paymentHistoryLabel: "Payment History (English)",
      paymentHistoryTamilLabel: "Payment History (Tamil)",
      submitButton: "Add Payment",
      cancelButton: "Cancel",
      loadingText: "Processing...",
      successTitle: "Success!",
      successText: "Vendor payment added successfully",
      errorTitle: "Error",
      requiredField: "This field is required",
      invalidNumber: "Please enter a valid number",
      translationError: "Translation failed. Please enter manually.",
      manualEditNotice: "Manual edit mode - translation disabled",
      vendorBalance: "Vendor Balance",
      fetchDetails: "Fetch Details",
      totalBilled: "Total Billed",
      totalPaid: "Total Paid",
      currentBalance: "Current Balance",
      dueAmount: "Due Amount",
      billAmount: "Bill Amount",
      paymentExceedsDue: "Payment amount cannot exceed due amount",
      paymentExceedsBalance: "Payment amount cannot exceed current balance",
    },
    ta: {
      title: "விற்பனையாளர் கட்டணம் சேர்க்கவும்",
      withBillTab: "பில் உடன்",
      withoutBillTab: "பில் இல்லாமல்",
      vendorLabel: "விற்பனையாளர்",
      billLabel: "பில்",
      paymentDateLabel: "கட்டணம் தேதி",
      paymentMethodLabel: "கட்டணம் முறை",
      amountLabel: "தொகை",
      noteLabel: "குறிப்பு (ஆங்கிலம்)",
      noteTamilLabel: "குறிப்பு (தமிழ்)",
      paymentHistoryLabel: "கட்டண வரலாறு (ஆங்கிலம்)",
      paymentHistoryTamilLabel: "கட்டண வரலாறு (தமிழ்)",
      submitButton: "கட்டணம் சேர்க்கவும்",
      cancelButton: "ரத்து செய்",
      loadingText: "செயலாக்குகிறது...",
      successTitle: "வெற்றி!",
      successText: "விற்பனையாளர் கட்டணம் வெற்றிகரமாக சேர்க்கப்பட்டது",
      errorTitle: "பிழை",
      requiredField: "இந்த புலம் தேவையானது",
      invalidNumber: "சரியான எண்ணை உள்ளிடவும்",
      translationError: "மொழிபெயர்ப்பு தோல்வியுற்றது. கைமுறையாக உள்ளிடவும்.",
      manualEditNotice: "கைமுறை திருத்தம் - மொழிபெயர்ப்பு முடக்கப்பட்டது",
      vendorBalance: "விற்பனையாளர் இருப்பு",
      fetchDetails: "விவரங்களைப் பெறுக",
      totalBilled: "மொத்த பில்",
      totalPaid: "மொத்தம் செலுத்தப்பட்டது",
      currentBalance: "தற்போதைய இருப்பு",
      dueAmount: "பாக்கி தொகை",
      billAmount: "பில் தொகை",
      paymentExceedsDue:
        "கட்டணத் தொகை நிலுவைத் தொகையை விட அதிகமாக இருக்க முடியாது",
      paymentExceedsBalance:
        "கட்டணத் தொகை தற்போதைய இருப்பை விட அதிகமாக இருக்க முடியாது",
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

  // Fetch vendors and bills
  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("access");
        const branchId = localStorage.getItem("branch_id") || "";

        // Fetch vendors
        const vendorsResponse = await fetch(
          `https://bill.shiaamalastore.com/api/api/vendor/list/${branchId}/`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        const vendorsData = await vendorsResponse.json();
        setVendors(vendorsData);

        // Fetch bills only if needed
        if (activeTab === "with_bill") {
          const billsResponse = await fetch(
            `https://bill.shiaamalastore.com/api/api/vendor/bill/list/${branchId}/`,
            {
              headers: {
                Authorization: `Bearer ${token}`,
              },
            }
          );
          const billsData = await billsResponse.json();
          setBills(billsData);
        }
      } catch (error) {
        Swal.fire({
          title: translations[language].errorTitle,
          text: error.message,
          icon: "error",
        });
      }
    };

    fetchData();
  }, [activeTab, language]);

  // Function to fetch vendor due amount details
  const fetchVendorDetails = async () => {
    if (!formData.vendor) return;

    try {
      const token = localStorage.getItem("access");
      const branchId = localStorage.getItem("branch_id") || "";

      const response = await fetch(
        `https://bill.shiaamalastore.com/api/api/vendor/due/amount/${branchId}/${formData.vendor}/`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.ok) {
        const data = await response.json();
        setVendorDetails(data);
      } else {
        throw new Error("Failed to fetch vendor details");
      }
    } catch (error) {
      Swal.fire({
        title: translations[language].errorTitle,
        text: error.message,
        icon: "error",
      });
    }
  };

  // Function to translate English to Tamil using Google Translate API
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
    note: debounce((text) => translateToTamil(text, "note"), 500),
    payment_history: debounce(
      (text) => translateToTamil(text, "payment_history"),
      500
    ),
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

  // Effect to handle translation when English note changes
  useEffect(() => {
    if (formData.note) {
      setIsManualEdit((prev) => ({ ...prev, note_ta: false }));
      debouncedTranslate.note(formData.note);
    }
  }, [formData.note]);

  // Effect to handle translation when payment history changes
  useEffect(() => {
    if (formData.payment_history) {
      setIsManualEdit((prev) => ({ ...prev, payment_history_ta: false }));
      debouncedTranslate.payment_history(formData.payment_history);
    }
  }, [formData.payment_history]);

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
  };

  // Filter bills based on selected vendor
  const filteredBills = formData.vendor
    ? bills
        .filter(
          (bill) =>
            bill.vendor === parseInt(formData.vendor) &&
            parseFloat(bill.total_due_amount) > 0
        )
        .sort((a, b) => b.bill_id - a.bill_id)
    : [];

  // Get selected bill details
  const selectedBill = filteredBills.find(
    (bill) => bill.bill_id === parseInt(formData.bill)
  );

  const validateForm = () => {
    const t = translations[language];

    if (!formData.vendor) {
      Swal.fire(t.errorTitle, `${t.requiredField} (${t.vendorLabel})`, "error");
      return false;
    }

    if (activeTab === "with_bill" && !formData.bill) {
      Swal.fire(t.errorTitle, `${t.requiredField} (${t.billLabel})`, "error");
      return false;
    }

    if (!formData.payment_date) {
      Swal.fire(
        t.errorTitle,
        `${t.requiredField} (${t.paymentDateLabel})`,
        "error"
      );
      return false;
    }

    if (formData.amount <= 0) {
      Swal.fire(t.errorTitle, t.invalidNumber, "error");
      return false;
    }

    // Validate payment amount doesn't exceed due amount for with_bill
    if (activeTab === "with_bill" && selectedBill) {
      const dueAmount = parseFloat(selectedBill.total_due_amount);
      const paymentAmount = parseFloat(formData.amount);

      if (paymentAmount > dueAmount) {
        Swal.fire(
          t.errorTitle,
          `${t.paymentExceedsDue} (₹${dueAmount.toFixed(2)})`,
          "error"
        );
        return false;
      }
    }

    // Validate payment amount doesn't exceed current balance for without_bill
    if (activeTab === "without_bill" && vendorDetails) {
      const currentBalance = parseFloat(vendorDetails.balance);
      const paymentAmount = parseFloat(formData.amount);

      if (paymentAmount > currentBalance) {
        Swal.fire(
          t.errorTitle,
          `${t.paymentExceedsBalance} (₹${currentBalance.toFixed(2)})`,
          "error"
        );
        return false;
      }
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
      const branchId = localStorage.getItem("branch_id") || "";
      let endpoint, requestBody;

      if (activeTab === "with_bill") {
        // Payment with bill ID
        endpoint = `https://bill.shiaamalastore.com/api/api/transaction/create/${branchId}/${formData.bill}/`;
        requestBody = {
          bill: parseInt(formData.bill),
          paid_amount: parseFloat(formData.amount),
          date: formData.payment_date,
          payment_method: formData.payment_method,
          note: formData.note,
          note_ta: formData.note_ta,
          payment_history: formData.payment_history,
          payment_history_ta: formData.payment_history_ta || "",
        };
      } else {
        // Payment without bill ID
        endpoint = `https://bill.shiaamalastore.com/api/api/transaction/create/${branchId}/`;
        requestBody = {
          vendor: parseInt(formData.vendor),
          paid_amount: parseFloat(formData.amount),
          date: formData.payment_date,
          payment_method: formData.payment_method,
          note: formData.note,
          note_ta: formData.note_ta,
          payment_history: formData.payment_history,
          payment_history_ta: formData.payment_history_ta || "",
        };
      }

      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(requestBody),
      });

      const data = await response.json();

      if (response.ok) {
        // Reset the form data
        setFormData({
          vendor: "",
          bill: "",
          payment_date: new Date().toISOString().split("T")[0],
          payment_method: "cash",
          amount: 0,
          note: "",
          note_ta: "",
          payment_history: "",
          payment_history_ta: "",
        });

        // Reset manual edit tracking
        setIsManualEdit({
          note_ta: false,
          payment_history_ta: false,
        });

        // Reset vendor details
        setVendorDetails(null);

        Swal.fire({
          title: translations[language].successTitle,
          text: translations[language].successText,
          icon: "success",
        }).then(() => navigate("/vendorbilllist"));
      } else {
        throw new Error(
          data.detail || JSON.stringify(data) || "Failed to add vendor payment"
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
          <h1 className="page-title">{translations[language].title}</h1>

          <div className="payment-tabs">
            <button
              className={`tab-button ${
                activeTab === "without_bill" ? "active" : ""
              }`}
              onClick={() => setActiveTab("without_bill")}
            >
              {translations[language].withoutBillTab}
            </button>
            <button
              className={`tab-button ${
                activeTab === "with_bill" ? "active" : ""
              }`}
              onClick={() => setActiveTab("with_bill")}
            >
              {translations[language].withBillTab}
            </button>
          </div>

          <form onSubmit={handleSubmit} className="vendor-bill-form">
            {/* Vendor Info */}
            <div className="form-section">
              <div className="form-group">
                <label htmlFor="vendor">
                  {translations[language].vendorLabel}
                </label>
                <select
                  id="vendor"
                  name="vendor"
                  value={formData.vendor}
                  onChange={handleChange}
                  required
                >
                  <option value="">{translations[language].vendorLabel}</option>
                  {vendors.map((vendor) => (
                    <option key={vendor.id} value={vendor.id}>
                      {language === "ta" && vendor.name_ta
                        ? vendor.name_ta
                        : vendor.name}
                    </option>
                  ))}
                </select>
              </div>

              {formData.vendor && (
                <div className="form-group">
                  <button
                    type="button"
                    className="fetch-details-btn"
                    onClick={fetchVendorDetails}
                  >
                    {translations[language].fetchDetails}
                  </button>
                </div>
              )}

              {vendorDetails && (
                <div className="vendor-balance-info">
                  <h4>{translations[language].vendorBalance}</h4>
                  <p>
                    {translations[language].totalBilled}: ₹
                    {vendorDetails.total_billed.toFixed(2)}
                  </p>
                  <p>
                    {translations[language].totalPaid}: ₹
                    {vendorDetails.total_paid.toFixed(2)}
                  </p>
                  <p>
                    {translations[language].currentBalance}: ₹
                    {vendorDetails.balance.toFixed(2)}
                  </p>
                </div>
              )}
            </div>

            {/* Bill Selection (only for with_bill tab) */}
            {activeTab === "with_bill" && (
              <div className="form-section">
                <div className="form-group">
                  <label htmlFor="bill">
                    {translations[language].billLabel}
                  </label>
                  <select
                    id="bill"
                    name="bill"
                    value={formData.bill}
                    onChange={handleChange}
                    required
                    disabled={!formData.vendor || filteredBills.length === 0}
                  >
                    <option value="">{translations[language].billLabel}</option>
                    {filteredBills.map((bill) => (
                      <option key={bill.bill_id} value={bill.bill_id}>
                        {translations[language].billLabel} #{bill.bill_id} - ₹
                        {parseFloat(bill.bill_amount).toFixed(2)} (
                        {translations[language].dueAmount}: ₹
                        {parseFloat(bill.total_due_amount).toFixed(2)})
                      </option>
                    ))}
                  </select>
                  {formData.vendor && filteredBills.length === 0 && (
                    <small className="no-bills-notice">
                      No bills with due amount found for this vendor
                    </small>
                  )}
                </div>

                {selectedBill && (
                  <div className="bill-details-info">
                    <p>
                      {translations[language].billAmount}: ₹
                      {parseFloat(selectedBill.bill_amount).toFixed(2)}
                    </p>
                    <p>
                      {translations[language].dueAmount}: ₹
                      {parseFloat(selectedBill.total_due_amount).toFixed(2)}
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* Payment Info */}
            <div className="form-section">
              <div className="form-group">
                <label htmlFor="payment_date">
                  {translations[language].paymentDateLabel}
                </label>
                <input
                  type="date"
                  id="payment_date"
                  name="payment_date"
                  style={{ color: "black" }}
                  value={formData.payment_date}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="payment_method">
                  {translations[language].paymentMethodLabel}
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
              {/* Payment History Section */}
              <div className="form-section">
                <div className="form-group">
                  <label htmlFor="payment_history">
                    {translations[language].paymentHistoryLabel}
                  </label>
                  <textarea
                    id="payment_history"
                    name="payment_history"
                    value={formData.payment_history}
                    onChange={handleChange}
                    placeholder={translations[language].paymentHistoryLabel}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="payment_history_ta">
                    {translations[language].paymentHistoryTamilLabel}
                  </label>
                  <textarea
                    id="payment_history_ta"
                    name="payment_history_ta"
                    value={formData.payment_history_ta}
                    onChange={handleChange}
                    placeholder={
                      translations[language].paymentHistoryTamilLabel
                    }
                  />
                  {isManualEdit.payment_history_ta && (
                    <small className="manual-edit-notice">
                      {translations[language].manualEditNotice}
                    </small>
                  )}
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="amount">
                  {translations[language].amountLabel}
                </label>
                <input
                  type="number"
                  id="amount"
                  name="amount"
                  min="0.01"
                  step="0.01"
                  style={{ color: "black" }}
                  value={formData.amount}
                  onChange={handleChange}
                  required
                />
                {activeTab === "with_bill" && selectedBill && (
                  <small>
                    {translations[language].dueAmount}: ₹
                    {parseFloat(selectedBill.total_due_amount).toFixed(2)}
                  </small>
                )}
                {activeTab === "without_bill" && vendorDetails && (
                  <small>
                    {translations[language].currentBalance}: ₹
                    {parseFloat(vendorDetails.balance).toFixed(2)}
                  </small>
                )}
              </div>
            </div>

            {/* Notes Section */}
            <div className="form-section">
              <div className="form-group">
                <label htmlFor="note">{translations[language].noteLabel}</label>
                <textarea
                  id="note"
                  name="note"
                  value={formData.note}
                  onChange={handleChange}
                  placeholder={translations[language].noteLabel}
                />
              </div>

              <div className="form-group">
                <label htmlFor="note_ta">
                  {translations[language].noteTamilLabel}
                </label>
                <textarea
                  id="note_ta"
                  name="note_ta"
                  value={formData.note_ta}
                  onChange={handleChange}
                  placeholder={translations[language].noteTamilLabel}
                />
                {isManualEdit.note_ta && (
                  <small className="manual-edit-notice">
                    {translations[language].manualEditNotice}
                  </small>
                )}
              </div>
            </div>

            {/* Form Actions */}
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

export default Vendorpayment;
