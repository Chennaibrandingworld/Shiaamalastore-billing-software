// import React, { useEffect, useState, useContext, useRef } from "react";
// import { useNavigate } from "react-router-dom";
// import Swal from "sweetalert2";
// import Header from "../../mainpages/Header";
// import Sidenav from "../../mainpages/Sidenav";
// import { LanguageContext } from "../../../LanguageContext";
// import "./Vendorbill.css";
// import ProductCreate from "../Reuseablepages/Productcreate";

// const Vendorbillcreate = () => {
//   // Layout state
//   const [isCollapsed, setIsCollapsed] = useState(false);
//   const [isMobileView, setIsMobileView] = useState(false);
//   const [isMobileSidebarVisible, setIsMobileSidebarVisible] = useState(false);
//   const [showProductCreate, setShowProductCreate] = useState(false);
//   const [showPaymentModal, setShowPaymentModal] = useState(false);
//   const [createdBillId, setCreatedBillId] = useState(null);
//   const [paymentData, setPaymentData] = useState({
//     paid_amount: "",
//     date: new Date().toISOString().split("T")[0],
//   });

//   // Form state
//   const [formData, setFormData] = useState({
//     vendor: "",
//     bill_date: new Date().toISOString().split("T")[0],
//     total_amount: 0,
//     paid_amount: 0,
//     note: "",
//     note_ta: "",
//     items: [
//       {
//         product: "",
//         quantity: 1,
//         rate: 0,
//         total: 0,
//       },
//     ],
//   });

//   const [vendors, setVendors] = useState([]);
//   const [products, setProducts] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [paymentLoading, setPaymentLoading] = useState(false);
//   const [isManualEdit, setIsManualEdit] = useState({
//     note_ta: false,
//   });
//   const navigate = useNavigate();
//   const { language } = useContext(LanguageContext);

//   // Refs for Tamil fields
//   const noteTaInputRef = useRef(null);

//   // Translations
//   const translations = {
//     en: {
//       title: "Create Vendor Bill",
//       vendorLabel: "Vendor",
//       billDateLabel: "Bill Date",
//       totalAmountLabel: "Total Amount",
//       paidAmountLabel: "Paid Amount",
//       balanceLabel: "Balance",
//       noteLabel: "Note (English)",
//       noteTamilLabel: "Note (Tamil)",
//       itemsLabel: "Items",
//       productLabel: "Product",
//       quantityLabel: "Quantity",
//       rateLabel: "Rate",
//       totalLabel: "Total",
//       addItem: "Add Item",
//       removeItem: "Remove",
//       submitButton: "Create Bill",
//       cancelButton: "Cancel",
//       loadingText: "Creating...",
//       successTitle: "Success!",
//       successText: "Vendor bill created successfully",
//       errorTitle: "Error",
//       requiredField: "This field is required",
//       invalidNumber: "Please enter a valid number",
//       translationError: "Translation failed. Please enter manually.",
//       manualEditNotice: "Manual edit mode - translation disabled",
//       addNewProduct: "+ Add New Product",
//       paymentTitle: "Make Payment",
//       paymentButton: "Make Payment",
//       paymentSuccessTitle: "Payment Successful!",
//       paymentSuccessText: "Payment has been recorded successfully",
//       paymentDateLabel: "Payment Date",
//       paymentAmountLabel: "Payment Amount",
//       skipPayment: "Skip Payment",
//       remainingBalance: "Remaining Balance",
//     },
//     ta: {
//       title: "விற்பனையாளர் பில் உருவாக்கு",
//       vendorLabel: "விற்பனையாளர்",
//       billDateLabel: "பில் தேதி",
//       totalAmountLabel: "மொத்த தொகை",
//       paidAmountLabel: "செலுத்திய தொகை",
//       balanceLabel: "மீதி",
//       noteLabel: "குறிப்பு (ஆங்கிலம்)",
//       noteTamilLabel: "குறிப்பு (தமிழ்)",
//       itemsLabel: "பொருட்கள்",
//       productLabel: "பொருள்",
//       quantityLabel: "அளவு",
//       rateLabel: "விலை",
//       totalLabel: "மொத்தம்",
//       addItem: "பொருளை சேர்",
//       removeItem: "நீக்கு",
//       submitButton: "பில் உருவாக்கு",
//       cancelButton: "ரத்து செய்",
//       loadingText: "உருவாக்குகிறது...",
//       successTitle: "வெற்றி!",
//       successText: "விற்பனையாளர் பில் வெற்றிகரமாக உருவாக்கப்பட்டது",
//       errorTitle: "பிழை",
//       requiredField: "இந்த புலம் தேவையானது",
//       invalidNumber: "சரியான எண்ணை உள்ளிடவும்",
//       translationError: "மொழிபெயர்ப்பு தோல்வியுற்றது. கைமுறையாக உள்ளிடவும்.",
//       manualEditNotice: "கைமுறை திருத்தம் - மொழிபெயர்ப்பு முடக்கப்பட்டது",
//       addNewProduct: "+ புதிய பொருளைச் சேர்க்கவும்",
//       paymentTitle: "கட்டணம் செலுத்து",
//       paymentButton: "கட்டணம் செலுத்து",
//       paymentSuccessTitle: "கட்டணம் வெற்றிகரமாக!",
//       paymentSuccessText: "கட்டணம் வெற்றிகரமாக பதிவு செய்யப்பட்டது",
//       paymentDateLabel: "கட்டணம் தேதி",
//       paymentAmountLabel: "கட்டணம் தொகை",
//       skipPayment: "கட்டணத்தை தவிர்க்கவும்",
//       remainingBalance: "மீதமுள்ள இருப்பு",
//     },
//   };

//   // Fetch vendors and products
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

//         // Fetch products
//         const productsResponse = await fetch(
//           `https://bill.shiaamalastore.com/api/api/product-list/branch_id=${branchId}/`,
//           {
//             headers: {
//               Authorization: `Bearer ${token}`,
//             },
//           }
//         );
//         const productsData = await productsResponse.json();
//         setProducts(productsData);
//       } catch (error) {
//         Swal.fire({
//           title: translations[language].errorTitle,
//           text: error.message,
//           icon: "error",
//         });
//       }
//     };

//     fetchData();
//   }, [language]);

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

//   const handlePaymentChange = (e) => {
//     const { name, value } = e.target;
//     setPaymentData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   const handleItemChange = (index, e) => {
//     const { name, value } = e.target;
//     const newItems = [...formData.items];
//     newItems[index] = {
//       ...newItems[index],
//       [name]:
//         name === "product" || name === "quantity" || name === "rate"
//           ? name === "quantity" || name === "rate"
//             ? parseFloat(value) || 0
//             : value
//           : value,
//     };

//     // Calculate total if quantity or rate changes
//     if (name === "quantity" || name === "rate") {
//       newItems[index].total = newItems[index].quantity * newItems[index].rate;
//     }

//     setFormData((prev) => ({
//       ...prev,
//       items: newItems,
//     }));

//     // Recalculate total amount
//     const newTotalAmount = newItems.reduce((sum, item) => sum + item.total, 0);
//     setFormData((prev) => ({
//       ...prev,
//       total_amount: newTotalAmount,
//     }));
//   };

//   const addItem = () => {
//     setFormData((prev) => ({
//       ...prev,
//       items: [
//         ...prev.items,
//         {
//           product: "",
//           quantity: 1,
//           rate: 0,
//           total: 0,
//         },
//       ],
//     }));
//   };

//   const removeItem = (index) => {
//     if (formData.items.length <= 1) return;

//     const newItems = formData.items.filter((_, i) => i !== index);
//     const newTotalAmount = newItems.reduce((sum, item) => sum + item.total, 0);

//     setFormData((prev) => ({
//       ...prev,
//       items: newItems,
//       total_amount: newTotalAmount,
//     }));
//   };

//   const validateForm = () => {
//     const t = translations[language];

//     if (!formData.vendor) {
//       Swal.fire(t.errorTitle, `${t.requiredField} (${t.vendorLabel})`, "error");
//       return false;
//     }

//     if (!formData.bill_date) {
//       Swal.fire(
//         t.errorTitle,
//         `${t.requiredField} (${t.billDateLabel})`,
//         "error"
//       );
//       return false;
//     }

//     if (formData.items.some((item) => !item.product)) {
//       Swal.fire(
//         t.errorTitle,
//         `${t.requiredField} (${t.productLabel})`,
//         "error"
//       );
//       return false;
//     }

//     if (formData.items.some((item) => item.quantity <= 0)) {
//       Swal.fire(t.errorTitle, t.invalidNumber, "error");
//       return false;
//     }

//     if (formData.items.some((item) => item.rate < 0)) {
//       Swal.fire(t.errorTitle, t.invalidNumber, "error");
//       return false;
//     }

//     return true;
//   };

//   const validatePaymentForm = () => {
//     const t = translations[language];

//     if (!paymentData.paid_amount || parseFloat(paymentData.paid_amount) <= 0) {
//       Swal.fire(t.errorTitle, t.invalidNumber, "error");
//       return false;
//     }

//     if (!paymentData.date) {
//       Swal.fire(
//         t.errorTitle,
//         `${t.requiredField} (${t.paymentDateLabel})`,
//         "error"
//       );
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
//       const branchId = localStorage.getItem("branch_id") || "";

//       const response = await fetch(
//         `https://bill.shiaamalastore.com/api/api/vendor/bill/create/${branchId}/`,
//         {
//           method: "POST",
//           headers: {
//             "Content-Type": "application/json",
//             Authorization: `Bearer ${token}`,
//           },
//           body: JSON.stringify({
//             vendor: formData.vendor,
//             bill_date: formData.bill_date,
//             total_amount: formData.total_amount,
//             paid_amount: formData.paid_amount,
//             note: formData.note,
//             note_ta: formData.note_ta,
//             items: formData.items,
//           }),
//         }
//       );

//       const data = await response.json();

//       if (response.ok) {
//         // Use bill_id from the response instead of id
//         setCreatedBillId(data.bill_id); // Changed from data.id to data.bill_id
//         setShowPaymentModal(true);
//         Swal.fire({
//           title: translations[language].successTitle,
//           text: translations[language].successText,
//           icon: "success",
//         });
//       } else {
//         throw new Error(data.detail || "Failed to create vendor bill");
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

//   const handlePaymentSubmit = async (e) => {
//     e.preventDefault();
//     setPaymentLoading(true);

//     if (!validatePaymentForm()) {
//       setPaymentLoading(false);
//       return;
//     }

//     try {
//       const token = localStorage.getItem("access");
//       const branchId = localStorage.getItem("branch_id") || "";

//       // Make sure createdBillId is not undefined
//       if (!createdBillId) {
//         throw new Error("Bill ID is missing");
//       }

//       const response = await fetch(
//         `https://bill.shiaamalastore.com/api/api/transaction/create/${branchId}/${createdBillId}/`,
//         {
//           method: "POST",
//           headers: {
//             "Content-Type": "application/json",
//             Authorization: `Bearer ${token}`,
//           },
//           body: JSON.stringify({
//             bill: createdBillId, // Include bill ID in the request body
//             paid_amount: paymentData.paid_amount,
//             date: paymentData.date,
//           }),
//         }
//       );

//       const data = await response.json();

//       if (response.ok) {
//         Swal.fire({
//           title: translations[language].paymentSuccessTitle,
//           text: translations[language].paymentSuccessText,
//           icon: "success",
//         }).then(() => {
//           setShowPaymentModal(false);
//           navigate("/vendorbilllist");
//         });
//       } else {
//         throw new Error(data.detail || "Failed to record payment");
//       }
//     } catch (error) {
//       Swal.fire({
//         title: translations[language].errorTitle,
//         text: error.message,
//         icon: "error",
//       });
//     } finally {
//       setPaymentLoading(false);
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

//   //     const response = await fetch(
//   //       `https://bill.shiaamalastore.com/api/api/vendor/bill/create/${branchId}/`,
//   //       {
//   //         method: "POST",
//   //         headers: {
//   //           "Content-Type": "application/json",
//   //           Authorization: `Bearer ${token}`,
//   //         },
//   //         body: JSON.stringify({
//   //           vendor: formData.vendor,
//   //           bill_date: formData.bill_date,
//   //           total_amount: formData.total_amount,
//   //           paid_amount: formData.paid_amount,
//   //           note: formData.note,
//   //           note_ta: formData.note_ta,
//   //           items: formData.items,
//   //         }),
//   //       }
//   //     );

//   //     const data = await response.json();

//   //     if (response.ok) {
//   //       setCreatedBillId(data.id);
//   //       setShowPaymentModal(true);
//   //       Swal.fire({
//   //         title: translations[language].successTitle,
//   //         text: translations[language].successText,
//   //         icon: "success",
//   //       });
//   //     } else {
//   //       throw new Error(data.detail || "Failed to create vendor bill");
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

//   // const handlePaymentSubmit = async (e) => {
//   //   e.preventDefault();
//   //   setPaymentLoading(true);

//   //   if (!validatePaymentForm()) {
//   //     setPaymentLoading(false);
//   //     return;
//   //   }

//   //   try {
//   //     const token = localStorage.getItem("access");
//   //     const branchId = localStorage.getItem("branch_id") || "";

//   //     const response = await fetch(
//   //       `https://bill.shiaamalastore.com/api/api/transaction/create/${branchId}/${createdBillId}/`,
//   //       {
//   //         method: "POST",
//   //         headers: {
//   //           "Content-Type": "application/json",
//   //           Authorization: `Bearer ${token}`,
//   //         },
//   //         body: JSON.stringify({
//   //           paid_amount: paymentData.paid_amount,
//   //           date: paymentData.date,
//   //         }),
//   //       }
//   //     );

//   //     const data = await response.json();

//   //     if (response.ok) {
//   //       Swal.fire({
//   //         title: translations[language].paymentSuccessTitle,
//   //         text: translations[language].paymentSuccessText,
//   //         icon: "success",
//   //       }).then(() => {
//   //         setShowPaymentModal(false);
//   //         navigate("/vendorbilllist");
//   //       });
//   //     } else {
//   //       throw new Error(data.detail || "Failed to record payment");
//   //     }
//   //   } catch (error) {
//   //     Swal.fire({
//   //       title: translations[language].errorTitle,
//   //       text: error.message,
//   //       icon: "error",
//   //     });
//   //   } finally {
//   //     setPaymentLoading(false);
//   //   }
//   // };

//   const skipPayment = () => {
//     setShowPaymentModal(false);
//     navigate("/vendorbilllist");
//   };

//   const handleProductCreated = (newProduct) => {
//     // Add the new product to your products list
//     setProducts((prev) => [...prev, newProduct]);
//     setShowProductCreate(false);

//     // Optionally select the new product in the current item
//     const newItems = [...formData.items];
//     const lastItemIndex = newItems.length - 1;
//     if (newItems[lastItemIndex].product === "") {
//       newItems[lastItemIndex].product = newProduct.id;
//       setFormData((prev) => ({ ...prev, items: newItems }));
//     }
//   };

//   const balance = formData.total_amount - formData.paid_amount;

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

//           <form onSubmit={handleSubmit} className="vendor-bill-form">
//             {/* Vendor and Bill Info */}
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

//               <div className="form-group">
//                 <label htmlFor="bill_date">
//                   {translations[language].billDateLabel}
//                 </label>
//                 <input
//                   type="date"
//                   id="bill_date"
//                   name="bill_date"
//                   style={{ color: "black" }}
//                   value={formData.bill_date}
//                   onChange={handleChange}
//                   required
//                 />
//               </div>
//             </div>

//             {/* Items Section */}
//             <div className="form-section">
//               <h3>{translations[language].itemsLabel}</h3>

//               {formData.items.map((item, index) => (
//                 <div key={index} className="item-row">
//                   <div className="form-group">
//                     <label>{translations[language].productLabel}</label>
//                     <div className="product-select-container">
//                       <select
//                         name="product"
//                         value={item.product}
//                         onChange={(e) => handleItemChange(index, e)}
//                         required
//                       >
//                         <option value="">
//                           {translations[language].productLabel}
//                         </option>
//                         {products.map((product) => (
//                           <option key={product.id} value={product.id}>
//                             {language === "ta" && product.name_ta
//                               ? product.name_ta
//                               : product.name}
//                           </option>
//                         ))}
//                       </select>
//                       <button
//                         type="button"
//                         className="add-product-btn"
//                         onClick={() => setShowProductCreate(true)}
//                       >
//                         {translations[language].addNewProduct}
//                       </button>
//                     </div>
//                   </div>

//                   <div className="form-group">
//                     <label>{translations[language].quantityLabel}</label>
//                     <input
//                       type="number"
//                       name="quantity"
//                       min="1"
//                       step="1"
//                       value={item.quantity}
//                       style={{ color: "black" }}
//                       onChange={(e) => handleItemChange(index, e)}
//                       required
//                     />
//                   </div>

//                   <div className="form-group">
//                     <label>{translations[language].rateLabel}</label>
//                     <input
//                       type="number"
//                       name="rate"
//                       min="0"
//                       step="0.01"
//                       value={item.rate}
//                       style={{ color: "black" }}
//                       onChange={(e) => handleItemChange(index, e)}
//                       required
//                     />
//                   </div>

//                   <div className="form-group">
//                     <label>{translations[language].totalLabel}</label>
//                     <div className="amount-display">
//                       {item.total.toFixed(2)}
//                     </div>
//                   </div>

//                   <button
//                     type="button"
//                     className="remove-item-btn"
//                     onClick={() => removeItem(index)}
//                     disabled={formData.items.length <= 1}
//                   >
//                     {translations[language].removeItem}
//                   </button>
//                 </div>
//               ))}

//               <button type="button" className="add-item-btn" onClick={addItem}>
//                 {translations[language].addItem}
//               </button>
//             </div>

//             {/* Amount Section */}
//             <div className="form-section amount-section">
//               <div className="form-group">
//                 <label>{translations[language].totalAmountLabel}</label>
//                 <div className="amount-display">
//                   {formData.total_amount.toFixed(2)}
//                 </div>
//               </div>

//               {/* <div className="form-group">
//                 <label htmlFor="paid_amount">
//                   {translations[language].paidAmountLabel}
//                 </label>
//                 <input
//                   type="number"
//                   id="paid_amount"
//                   name="paid_amount"
//                   min="0"
//                   step="0.01"
//                   style={{ color: "black" }}
//                   value={formData.paid_amount}
//                   onChange={handleChange}
//                 />
//               </div>

//               <div className="form-group">
//                 <label>{translations[language].balanceLabel}</label>
//                 <div
//                   className={`amount-display ${balance < 0 ? "negative" : ""}`}
//                 >
//                   {balance.toFixed(2)}
//                 </div>
//               </div> */}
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
//                   ref={noteTaInputRef}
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

//         {/* Product Creation Popup */}
//         {showProductCreate && (
//           <ProductCreate
//             onClose={() => setShowProductCreate(false)}
//             onProductCreated={handleProductCreated}
//           />
//         )}

//         {/* Payment Modal */}
//         {showPaymentModal && (
//           <div className="modal-overlay">
//             <div className="modal-content">
//               <h2>{translations[language].paymentTitle}</h2>
//               <p>
//                 {translations[language].remainingBalance}:{" "}
//                 <strong>
//                   {(formData.total_amount - formData.paid_amount).toFixed(2)}
//                 </strong>
//               </p>
//               <form onSubmit={handlePaymentSubmit}>
//                 <div className="form-group">
//                   <label htmlFor="payment-amount">
//                     {translations[language].paymentAmountLabel}
//                   </label>
//                   <input
//                     type="number"
//                     id="payment-amount"
//                     name="paid_amount"
//                     min="0"
//                     step="0.01"
//                     style={{ color: "black" }}
//                     max={formData.total_amount - formData.paid_amount}
//                     value={paymentData.paid_amount}
//                     onChange={handlePaymentChange}
//                     required
//                   />
//                 </div>
//                 <div className="form-group">
//                   <label htmlFor="payment-date">
//                     {translations[language].paymentDateLabel}
//                   </label>
//                   <input
//                     type="date"
//                     id="payment-date"
//                     name="date"
//                     style={{ color: "black" }}
//                     value={paymentData.date}
//                     onChange={handlePaymentChange}
//                     required
//                   />
//                 </div>
//                 <div className="modal-actions">
//                   <button
//                     type="button"
//                     className="cancel-btn"
//                     onClick={skipPayment}
//                   >
//                     {translations[language].skipPayment}
//                   </button>
//                   <button
//                     type="submit"
//                     className="submit-btn"
//                     disabled={paymentLoading}
//                   >
//                     {paymentLoading
//                       ? translations[language].loadingText
//                       : translations[language].paymentButton}
//                   </button>
//                 </div>
//               </form>
//             </div>
//           </div>
//         )}
//       </main>
//     </div>
//   );
// };

// export default Vendorbillcreate;

import React, { useEffect, useState, useContext, useRef } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import Header from "../../mainpages/Header";
import Sidenav from "../../mainpages/Sidenav";
import { LanguageContext } from "../../../LanguageContext";
import "./Vendorbill.css";
import ProductCreate from "../Reuseablepages/Productcreate";

const Vendorbillcreate = () => {
  // Layout state
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileView, setIsMobileView] = useState(false);
  const [isMobileSidebarVisible, setIsMobileSidebarVisible] = useState(false);
  const [showProductCreate, setShowProductCreate] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [createdBillId, setCreatedBillId] = useState(null);
  const [paymentData, setPaymentData] = useState({
    paid_amount: "",
    date: new Date().toISOString().split("T")[0],
  });

  // Form state
  const [formData, setFormData] = useState({
    vendor: "",
    bill_date: new Date().toISOString().split("T")[0],
    received_date: new Date().toISOString().split("T")[0],
    total_amount: 0,
    paid_amount: 0,
    note: "",
    note_ta: "",
    items: [
      {
        product: "",
        quantity: 1,
        rate: 0,
        total: 0,
      },
    ],
  });

  const [vendors, setVendors] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [paymentLoading, setPaymentLoading] = useState(false);
  const [isManualEdit, setIsManualEdit] = useState({
    note_ta: false,
  });
  const navigate = useNavigate();
  const { language } = useContext(LanguageContext);

  // Refs for Tamil fields
  const noteTaInputRef = useRef(null);

  // Translations
  const translations = {
    en: {
      title: "Create Vendor Bill",
      vendorLabel: "Vendor",
      billDateLabel: "Bill Date",
      totalAmountLabel: "Total Amount",
      paidAmountLabel: "Paid Amount",
      balanceLabel: "Balance",
      noteLabel: "Note (English)",
      noteTamilLabel: "Note (Tamil)",
      itemsLabel: "Items",
      productLabel: "Product",
      quantityLabel: "Quantity",
      rateLabel: "Rate",
      totalLabel: "Total",
      addItem: "Add Item",
      removeItem: "Remove",
      submitButton: "Create Bill",
      cancelButton: "Cancel",
      loadingText: "Creating...",
      successTitle: "Success!",
      successText: "Vendor bill created successfully",
      errorTitle: "Error",
      requiredField: "This field is required",
      invalidNumber: "Please enter a valid number",
      translationError: "Translation failed. Please enter manually.",
      manualEditNotice: "Manual edit mode - translation disabled",
      addNewProduct: "+ Add New Product",
      paymentTitle: "Make Payment",
      paymentButton: "Make Payment",
      paymentSuccessTitle: "Payment Successful!",
      paymentSuccessText: "Payment has been recorded successfully",
      paymentDateLabel: "Payment Date",
      paymentAmountLabel: "Payment Amount",
      skipPayment: "Skip Payment",
      remainingBalance: "Remaining Balance",
      receivedDateLabel: "Received Date",
    },
    ta: {
      receivedDateLabel: "பெறப்பட்ட தேதி",
      title: "விற்பனையாளர் பில் உருவாக்கு",
      vendorLabel: "விற்பனையாளர்",
      billDateLabel: "பில் தேதி",
      totalAmountLabel: "மொத்த தொகை",
      paidAmountLabel: "செலுத்திய தொகை",
      balanceLabel: "மீதி",
      noteLabel: "குறிப்பு (ஆங்கிலம்)",
      noteTamilLabel: "குறிப்பு (தமிழ்)",
      itemsLabel: "பொருட்கள்",
      productLabel: "பொருள்",
      quantityLabel: "அளவு",
      rateLabel: "விலை",
      totalLabel: "மொத்தம்",
      addItem: "பொருளை சேர்",
      removeItem: "நீக்கு",
      submitButton: "பில் உருவாக்கு",
      cancelButton: "ரத்து செய்",
      loadingText: "உருவாக்குகிறது...",
      successTitle: "வெற்றி!",
      successText: "விற்பனையாளர் பில் வெற்றிகரமாக உருவாக்கப்பட்டது",
      errorTitle: "பிழை",
      requiredField: "இந்த புலம் தேவையானது",
      invalidNumber: "சரியான எண்ணை உள்ளிடவும்",
      translationError: "மொழிபெயர்ப்பு தோல்வியுற்றது. கைமுறையாக உள்ளிடவும்.",
      manualEditNotice: "கைமுறை திருத்தம் - மொழிபெயர்ப்பு முடக்கப்பட்டது",
      addNewProduct: "+ புதிய பொருளைச் சேர்க்கவும்",
      paymentTitle: "கட்டணம் செலுத்து",
      paymentButton: "கட்டணம் செலுத்து",
      paymentSuccessTitle: "கட்டணம் வெற்றிகரமாக!",
      paymentSuccessText: "கட்டணம் வெற்றிகரமாக பதிவு செய்யப்பட்டது",
      paymentDateLabel: "கட்டணம் தேதி",
      paymentAmountLabel: "கட்டணம் தொகை",
      skipPayment: "கட்டணத்தை தவிர்க்கவும்",
      remainingBalance: "மீதமுள்ள இருப்பு",
    },
  };

  // Fetch vendors and products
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

        // Fetch products
        const productsResponse = await fetch(
          `https://bill.shiaamalastore.com/api/api/product-list/branch_id=${branchId}/`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        const productsData = await productsResponse.json();
        setProducts(productsData);
      } catch (error) {
        Swal.fire({
          title: translations[language].errorTitle,
          text: error.message,
          icon: "error",
        });
      }
    };

    fetchData();
  }, [language]);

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

  const handlePaymentChange = (e) => {
    const { name, value } = e.target;
    setPaymentData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleItemChange = (index, e) => {
    const { name, value } = e.target;
    const newItems = [...formData.items];
    newItems[index] = {
      ...newItems[index],
      [name]:
        name === "product" || name === "quantity" || name === "rate"
          ? name === "quantity" || name === "rate"
            ? parseFloat(value) || 0
            : value
          : value,
    };

    // Calculate total if quantity or rate changes
    if (name === "quantity" || name === "rate") {
      newItems[index].total = newItems[index].quantity * newItems[index].rate;
    }

    setFormData((prev) => ({
      ...prev,
      items: newItems,
    }));

    // Recalculate total amount
    const newTotalAmount = newItems.reduce((sum, item) => sum + item.total, 0);
    setFormData((prev) => ({
      ...prev,
      total_amount: newTotalAmount,
    }));
  };

  const addItem = () => {
    setFormData((prev) => ({
      ...prev,
      items: [
        ...prev.items,
        {
          product: "",
          quantity: 1,
          rate: 0,
          total: 0,
        },
      ],
    }));
  };

  const removeItem = (index) => {
    if (formData.items.length <= 1) return;

    const newItems = formData.items.filter((_, i) => i !== index);
    const newTotalAmount = newItems.reduce((sum, item) => sum + item.total, 0);

    setFormData((prev) => ({
      ...prev,
      items: newItems,
      total_amount: newTotalAmount,
    }));
  };

  const validateForm = () => {
    const t = translations[language];

    if (!formData.vendor) {
      Swal.fire(t.errorTitle, `${t.requiredField} (${t.vendorLabel})`, "error");
      return false;
    }

    if (!formData.bill_date) {
      Swal.fire(
        t.errorTitle,
        `${t.requiredField} (${t.billDateLabel})`,
        "error"
      );
      return false;
    }
    if (!formData.received_date) {
      Swal.fire(
        t.errorTitle,
        `${t.requiredField} (${t.receivedDateLabel})`,
        "error"
      );
      return false;
    }

    if (formData.items.some((item) => !item.product)) {
      Swal.fire(
        t.errorTitle,
        `${t.requiredField} (${t.productLabel})`,
        "error"
      );
      return false;
    }

    if (formData.items.some((item) => item.quantity <= 0)) {
      Swal.fire(t.errorTitle, t.invalidNumber, "error");
      return false;
    }

    if (formData.items.some((item) => item.rate < 0)) {
      Swal.fire(t.errorTitle, t.invalidNumber, "error");
      return false;
    }

    return true;
  };

  const validatePaymentForm = () => {
    const t = translations[language];

    if (!paymentData.paid_amount || parseFloat(paymentData.paid_amount) <= 0) {
      Swal.fire(t.errorTitle, t.invalidNumber, "error");
      return false;
    }

    if (!paymentData.date) {
      Swal.fire(
        t.errorTitle,
        `${t.requiredField} (${t.paymentDateLabel})`,
        "error"
      );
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
      const branchId = localStorage.getItem("branch_id") || "";

      const response = await fetch(
        `https://bill.shiaamalastore.com/api/api/vendor/bill/create/${branchId}/`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            vendor: formData.vendor,
            bill_date: formData.bill_date,
            received_date: formData.received_date,
            total_amount: formData.total_amount,
            paid_amount: formData.paid_amount,
            note: formData.note,
            note_ta: formData.note_ta,
            items: formData.items,
          }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        // Use bill_id from the response instead of id
        setCreatedBillId(data.bill_id); // Changed from data.id to data.bill_id
        setShowPaymentModal(true);
        Swal.fire({
          title: translations[language].successTitle,
          text: translations[language].successText,
          icon: "success",
        });
      } else {
        throw new Error(data.detail || "Failed to create vendor bill");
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

  const handlePaymentSubmit = async (e) => {
    e.preventDefault();
    setPaymentLoading(true);

    if (!validatePaymentForm()) {
      setPaymentLoading(false);
      return;
    }

    try {
      const token = localStorage.getItem("access");
      const branchId = localStorage.getItem("branch_id") || "";

      // Make sure createdBillId is not undefined
      if (!createdBillId) {
        throw new Error("Bill ID is missing");
      }

      const response = await fetch(
        `https://bill.shiaamalastore.com/api/api/transaction/create/${branchId}/${createdBillId}/`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            bill: createdBillId, // Include bill ID in the request body
            paid_amount: paymentData.paid_amount,
            date: paymentData.date,
          }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        Swal.fire({
          title: translations[language].paymentSuccessTitle,
          text: translations[language].paymentSuccessText,
          icon: "success",
        }).then(() => {
          setShowPaymentModal(false);
          navigate("/vendorbilllist");
        });
      } else {
        throw new Error(data.detail || "Failed to record payment");
      }
    } catch (error) {
      Swal.fire({
        title: translations[language].errorTitle,
        text: error.message,
        icon: "error",
      });
    } finally {
      setPaymentLoading(false);
    }
  };
  // const handleSubmit = async (e) => {
  //   e.preventDefault();
  //   setLoading(true);

  //   if (!validateForm()) {
  //     setLoading(false);
  //     return;
  //   }

  //   try {
  //     const token = localStorage.getItem("access");
  //     const branchId = localStorage.getItem("branch_id") || "";

  //     const response = await fetch(
  //       `https://bill.shiaamalastore.com/api/api/vendor/bill/create/${branchId}/`,
  //       {
  //         method: "POST",
  //         headers: {
  //           "Content-Type": "application/json",
  //           Authorization: `Bearer ${token}`,
  //         },
  //         body: JSON.stringify({
  //           vendor: formData.vendor,
  //           bill_date: formData.bill_date,
  //           total_amount: formData.total_amount,
  //           paid_amount: formData.paid_amount,
  //           note: formData.note,
  //           note_ta: formData.note_ta,
  //           items: formData.items,
  //         }),
  //       }
  //     );

  //     const data = await response.json();

  //     if (response.ok) {
  //       setCreatedBillId(data.id);
  //       setShowPaymentModal(true);
  //       Swal.fire({
  //         title: translations[language].successTitle,
  //         text: translations[language].successText,
  //         icon: "success",
  //       });
  //     } else {
  //       throw new Error(data.detail || "Failed to create vendor bill");
  //     }
  //   } catch (error) {
  //     Swal.fire({
  //       title: translations[language].errorTitle,
  //       text: error.message,
  //       icon: "error",
  //     });
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  // const handlePaymentSubmit = async (e) => {
  //   e.preventDefault();
  //   setPaymentLoading(true);

  //   if (!validatePaymentForm()) {
  //     setPaymentLoading(false);
  //     return;
  //   }

  //   try {
  //     const token = localStorage.getItem("access");
  //     const branchId = localStorage.getItem("branch_id") || "";

  //     const response = await fetch(
  //       `https://bill.shiaamalastore.com/api/api/transaction/create/${branchId}/${createdBillId}/`,
  //       {
  //         method: "POST",
  //         headers: {
  //           "Content-Type": "application/json",
  //           Authorization: `Bearer ${token}`,
  //         },
  //         body: JSON.stringify({
  //           paid_amount: paymentData.paid_amount,
  //           date: paymentData.date,
  //         }),
  //       }
  //     );

  //     const data = await response.json();

  //     if (response.ok) {
  //       Swal.fire({
  //         title: translations[language].paymentSuccessTitle,
  //         text: translations[language].paymentSuccessText,
  //         icon: "success",
  //       }).then(() => {
  //         setShowPaymentModal(false);
  //         navigate("/vendorbilllist");
  //       });
  //     } else {
  //       throw new Error(data.detail || "Failed to record payment");
  //     }
  //   } catch (error) {
  //     Swal.fire({
  //       title: translations[language].errorTitle,
  //       text: error.message,
  //       icon: "error",
  //     });
  //   } finally {
  //     setPaymentLoading(false);
  //   }
  // };

  const skipPayment = () => {
    setShowPaymentModal(false);
    navigate("/vendorbilllist");
  };

  const handleProductCreated = (newProduct) => {
    // Add the new product to your products list
    setProducts((prev) => [...prev, newProduct]);
    setShowProductCreate(false);

    // Optionally select the new product in the current item
    const newItems = [...formData.items];
    const lastItemIndex = newItems.length - 1;
    if (newItems[lastItemIndex].product === "") {
      newItems[lastItemIndex].product = newProduct.id;
      setFormData((prev) => ({ ...prev, items: newItems }));
    }
  };

  const balance = formData.total_amount - formData.paid_amount;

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

          <form onSubmit={handleSubmit} className="vendor-bill-form">
            {/* Vendor and Bill Info */}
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

              <div className="form-group">
                <label htmlFor="bill_date">
                  {translations[language].billDateLabel}
                </label>
                <input
                  type="date"
                  id="bill_date"
                  name="bill_date"
                  style={{ color: "black" }}
                  value={formData.bill_date}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="received_date">
                  {translations[language].receivedDateLabel || "Received Date"}
                </label>
                <input
                  type="date"
                  id="received_date"
                  name="received_date"
                  style={{ color: "black" }}
                  value={formData.received_date}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            {/* Items Section */}
            <div className="form-section">
              <h3>{translations[language].itemsLabel}</h3>

              {formData.items.map((item, index) => (
                <div key={index} className="item-row">
                  <div className="form-group">
                    <label>{translations[language].productLabel}</label>
                    <div className="product-select-container">
                      <select
                        name="product"
                        value={item.product}
                        onChange={(e) => handleItemChange(index, e)}
                        required
                      >
                        <option value="">
                          {translations[language].productLabel}
                        </option>
                        {products.map((product) => (
                          <option key={product.id} value={product.id}>
                            {language === "ta" && product.name_ta
                              ? product.name_ta
                              : product.name}
                          </option>
                        ))}
                      </select>
                      <button
                        type="button"
                        className="add-product-btn"
                        onClick={() => setShowProductCreate(true)}
                      >
                        {translations[language].addNewProduct}
                      </button>
                    </div>
                  </div>

                  <div className="form-group">
                    <label>{translations[language].quantityLabel}</label>
                    <input
                      type="number"
                      name="quantity"
                      min="1"
                      step="1"
                      value={item.quantity}
                      style={{ color: "black" }}
                      onChange={(e) => handleItemChange(index, e)}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>{translations[language].rateLabel}</label>
                    <input
                      type="number"
                      name="rate"
                      min="0"
                      step="0.01"
                      value={item.rate}
                      style={{ color: "black" }}
                      onChange={(e) => handleItemChange(index, e)}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>{translations[language].totalLabel}</label>
                    <div className="amount-display">
                      {item.total.toFixed(2)}
                    </div>
                  </div>

                  <button
                    type="button"
                    className="remove-item-btn"
                    onClick={() => removeItem(index)}
                    disabled={formData.items.length <= 1}
                  >
                    {translations[language].removeItem}
                  </button>
                </div>
              ))}

              <button type="button" className="add-item-btn" onClick={addItem}>
                {translations[language].addItem}
              </button>
            </div>

            {/* Amount Section */}
            <div className="form-section amount-section">
              <div className="form-group">
                <label>{translations[language].totalAmountLabel}</label>
                <div className="amount-display">
                  {formData.total_amount.toFixed(2)}
                </div>
              </div>

              {/* <div className="form-group">
                <label htmlFor="paid_amount">
                  {translations[language].paidAmountLabel}
                </label>
                <input
                  type="number"
                  id="paid_amount"
                  name="paid_amount"
                  min="0"
                  step="0.01"
                  style={{ color: "black" }}
                  value={formData.paid_amount}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>{translations[language].balanceLabel}</label>
                <div
                  className={`amount-display ${balance < 0 ? "negative" : ""}`}
                >
                  {balance.toFixed(2)}
                </div>
              </div> */}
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
                  ref={noteTaInputRef}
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

        {/* Product Creation Popup */}
        {showProductCreate && (
          <ProductCreate
            onClose={() => setShowProductCreate(false)}
            onProductCreated={handleProductCreated}
          />
        )}

        {/* Payment Modal */}
        {showPaymentModal && (
          <div className="modal-overlay">
            <div className="modal-content">
              <h2>{translations[language].paymentTitle}</h2>
              <p>
                {translations[language].remainingBalance}:{" "}
                <strong>
                  {(formData.total_amount - formData.paid_amount).toFixed(2)}
                </strong>
              </p>
              <form onSubmit={handlePaymentSubmit}>
                <div className="form-group">
                  <label htmlFor="payment-amount">
                    {translations[language].paymentAmountLabel}
                  </label>
                  <input
                    type="number"
                    id="payment-amount"
                    name="paid_amount"
                    min="0"
                    step="0.01"
                    style={{ color: "black" }}
                    max={formData.total_amount - formData.paid_amount}
                    value={paymentData.paid_amount}
                    onChange={handlePaymentChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="payment-date">
                    {translations[language].paymentDateLabel}
                  </label>
                  <input
                    type="date"
                    id="payment-date"
                    name="date"
                    style={{ color: "black" }}
                    value={paymentData.date}
                    onChange={handlePaymentChange}
                    required
                  />
                </div>
                <div className="modal-actions">
                  <button
                    type="button"
                    className="cancel-btn"
                    onClick={skipPayment}
                  >
                    {translations[language].skipPayment}
                  </button>
                  <button
                    type="submit"
                    className="submit-btn"
                    disabled={paymentLoading}
                  >
                    {paymentLoading
                      ? translations[language].loadingText
                      : translations[language].paymentButton}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default Vendorbillcreate;
