// import React, { useEffect, useState, useContext } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import Header from "../../mainpages/Header";
// import Sidenav from "../../mainpages/Sidenav";
// import { LanguageContext } from "../../../LanguageContext";
// import "./Billview.css";
// import Swal from "sweetalert2";

// const Billview = () => {
//   const { id } = useParams();
//   const navigate = useNavigate();
//   const { language } = useContext(LanguageContext);
//   const [billData, setBillData] = useState({
//     bill_id: null,
//     products: [],
//     branch_name: null,
//     subtotal: 0,
//     discount: 0,
//     tax: 0,
//     total: 0,
//     payment_amount: 0,
//     balance: 0,
//   });
//   const [customerData, setCustomerData] = useState(null);
//   const [createdByData, setCreatedByData] = useState(null);
//   const [isLoading, setIsLoading] = useState(true);
//   const [error, setError] = useState(null);

//   // Layout states
//   const [isCollapsed, setIsCollapsed] = useState(false);
//   const [isMobileView, setIsMobileView] = useState(false);
//   const [isMobileSidebarVisible, setIsMobileSidebarVisible] = useState(false);

//   // Translations
//   const translations = {
//     en: {
//       hsnCode: "HSN Code",
//       billReceipt: "Bill Receipt",
//       date: "Date",
//       customerDetails: "Customer Details",
//       name: "Name",
//       phone: "Phone",
//       address: "Address",
//       billItems: "Bill Items",
//       item: "Item",
//       price: "Price",
//       quantity: "Qty",
//       total: "Total",
//       billSummary: "Bill Summary",
//       subtotal: "Subtotal",
//       discount: "Discount",
//       tax: "Tax",
//       grandTotal: "Grand Total",
//       paymentMethod: "Payment Method",
//       paymentAmount: "Paid Amount",
//       balance: "Balance",
//       printBill: "Print Bill",
//       back: "Back",
//       createdBy: "Created By",
//       branch: "Branch",
//       cash: "Cash",
//       upi: "UPI",
//       card: "Card",
//       credit: "Credit",
//       fullPayment: "Full Payment",
//       partialPayment: "Partial Payment",
//       noProducts: "No products in this bill",
//       loading: "Loading...",
//       billNotFound: "Bill not found",
//       dataError: "Error loading bill data",
//     },
//     ta: {
//       hsnCode: "HSN குறியீடு",
//       billReceipt: "பில் ரசீது",
//       date: "தேதி",
//       customerDetails: "வாடிக்கையாளர் விவரங்கள்",
//       name: "பெயர்",
//       phone: "தொலைபேசி",
//       address: "முகவரி",
//       billItems: "பொருட்கள்",
//       item: "பொருள்",
//       price: "விலை",
//       quantity: "அளவு",
//       total: "மொத்தம்",
//       billSummary: "பில் சுருக்கம்",
//       subtotal: "உபரி",
//       discount: "தள்ளுபடி",
//       tax: "வரி",
//       grandTotal: "மொத்த தொகை",
//       paymentMethod: "கட்டண முறை",
//       paymentAmount: "செலுத்திய தொகை",
//       balance: "மீதம்",
//       printBill: "பில் அச்சிடு",
//       back: "திரும்பிச் செல்",
//       createdBy: "உருவாக்கியவர்",
//       branch: "கிளை",
//       cash: "பணம்",
//       upi: "யூபிஐ",
//       card: "அட்டை",
//       credit: "கடன்",
//       fullPayment: "முழு கட்டணம்",
//       partialPayment: "பகுதி கட்டணம்",
//       noProducts: "இந்த பில்லில் பொருட்கள் இல்லை",
//       loading: "லோடிங்...",
//       billNotFound: "பில் கிடைக்கவில்லை",
//       dataError: "பில் தரவு ஏற்றப்படுவதில் பிழை",
//     },
//   };

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         setIsLoading(true);
//         setError(null);

//         const token = localStorage.getItem("access");
//         const branchId = localStorage.getItem("branch_id");

//         // Fetch bill data
//         const billResponse = await fetch(
//           `https://bill.shiaamalastore.com/api/api/bill/list/branch_id=${branchId}/bill_id=${id}/`,
//           {
//             headers: {
//               Authorization: `Bearer ${token}`,
//             },
//           }
//         );

//         if (!billResponse.ok) {
//           throw new Error("Failed to fetch bill data");
//         }

//         const billData = await billResponse.json();

//         // Convert string numbers to actual numbers
//         const processedBillData = {
//           ...billData,
//           subtotal: parseFloat(billData.subtotal) || 0,
//           discount: parseFloat(billData.discount) || 0,
//           tax: parseFloat(billData.tax) || 0,
//           total: parseFloat(billData.total) || 0,
//           payment_amount: parseFloat(billData.payment_amount) || 0,
//           balance: parseFloat(billData.balance) || 0,
//         };

//         setBillData((prev) => ({ ...prev, ...processedBillData }));

//         // Fetch products using the correct endpoint
//         const productsResponse = await fetch(
//           `https://bill.shiaamalastore.com/api/api/bill/products/branch_id=${branchId}/bill_id=${id}/`,
//           {
//             headers: {
//               Authorization: `Bearer ${token}`,
//             },
//           }
//         );

//         if (!productsResponse.ok) {
//           throw new Error("Failed to fetch products data");
//         }

//         const productsData = await productsResponse.json();
//         setBillData((prev) => ({ ...prev, products: productsData }));

//         // Fetch customer data if customer exists
//         if (billData.customer) {
//           const customerResponse = await fetch(
//             `https://bill.shiaamalastore.com/api/api/customer/list/branch_id=${branchId}/`,
//             {
//               headers: {
//                 Authorization: `Bearer ${token}`,
//               },
//             }
//           );

//           if (customerResponse.ok) {
//             const customers = await customerResponse.json();
//             const customer = customers.find((c) => c.id === billData.customer);
//             setCustomerData(customer || null);
//           }
//         }

//         // Fetch created by user data if created_by exists
//         if (billData.created_by) {
//           const userResponse = await fetch(
//             `https://bill.shiaamalastore.com/api/api/profile/${billData.created_by}/branch_id=${branchId}/`,
//             {
//               headers: {
//                 Authorization: `Bearer ${token}`,
//               },
//             }
//           );

//           if (userResponse.ok) {
//             const userData = await userResponse.json();
//             setCreatedByData(userData);
//           }
//         }
//       } catch (error) {
//         console.error("Error fetching data:", error);
//         setError(error.message);
//         Swal.fire({
//           title: translations[language].error,
//           text: translations[language].dataError,
//           icon: "error",
//         });
//       } finally {
//         setIsLoading(false);
//       }
//     };

//     fetchData();
//     const handleResize = () => {
//       const mobile = window.innerWidth <= 768;
//       setIsMobileView(mobile);
//       if (mobile) {
//         setIsCollapsed(false);
//       } else {
//         setIsMobileSidebarVisible(false);
//       }
//     };

//     window.addEventListener("resize", handleResize);
//     handleResize();

//     return () => window.removeEventListener("resize", handleResize);
//   }, [id, language]);

//   const handlePrint = () => {
//     window.print();
//   };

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

//   // Fixed getProductName function
//   const getProductName = (product) => {
//     if (product.type === "dummy") {
//       return language === "ta" && product.productname_ta
//         ? product.productname_ta
//         : product.productname || "Product";
//     }
//     return language === "ta" && product.product_name_ta
//       ? product.product_name_ta
//       : product.product_name || `Product ${product.product}`;
//   };

//   const formatNumber = (value) => {
//     const num = typeof value === "string" ? parseFloat(value) : value;
//     return isNaN(num) ? "0.00" : num.toFixed(2);
//   };

//   if (isLoading) {
//     return <div className="loading">{translations[language].loading}</div>;
//   }

//   if (error) {
//     return <div className="error">{translations[language].dataError}</div>;
//   }

//   if (!billData || billData.bill_id === null) {
//     return <div className="error">{translations[language].billNotFound}</div>;
//   }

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
//         <div className="bill-view-container">
//           {/* Bill Header */}
//           <div className="bill-header">
//             <h2>
//               {translations[language].billReceipt} #{billData.bill_id}
//             </h2>
//             <p>
//               {translations[language].date}:{" "}
//               {new Date(
//                 billData.payment_date || billData.created_at
//               ).toLocaleDateString()}
//             </p>
//           </div>

//           {/* Branch and Created By */}
//           <div className="bill-meta">
//             <p>
//               <strong>{translations[language].branch}:</strong>{" "}
//               {billData.branch_name || "N/A"}
//             </p>
//             {createdByData && (
//               <p>
//                 <strong>{translations[language].createdBy}:</strong>{" "}
//                 {`${createdByData.first_name || ""} ${
//                   createdByData.last_name || ""
//                 }`.trim() || "N/A"}
//               </p>
//             )}
//           </div>

//           {/* Customer Details */}
//           <div className="customer-details">
//             <h3>{translations[language].customerDetails}</h3>
//             {customerData ? (
//               <div>
//                 <p>
//                   <strong>{translations[language].name}:</strong>{" "}
//                   {language === "ta" && customerData.name_ta
//                     ? customerData.name_ta
//                     : customerData.name || "N/A"}
//                 </p>
//                 <p>
//                   <strong>{translations[language].phone}:</strong>{" "}
//                   {customerData.phone || "N/A"}
//                 </p>
//                 <p>
//                   <strong>{translations[language].address}:</strong>{" "}
//                   {language === "ta" && customerData.address_ta
//                     ? customerData.address_ta
//                     : customerData.address || "N/A"}
//                 </p>
//               </div>
//             ) : (
//               <p>
//                 {billData.customer
//                   ? "Customer data not available"
//                   : "No customer selected"}
//               </p>
//             )}
//           </div>

//           {/* Bill Items */}
//           <div className="bill-items-section">
//             <h3>{translations[language].billItems}</h3>
//             {billData.products && billData.products.length > 0 ? (
//               <table className="bill-items-table">
//                 <thead>
//                   <tr>
//                     <th>{translations[language].hsnCode}</th>
//                     <th>{translations[language].item}</th>
//                     <th>{translations[language].price}</th>
//                     <th>{translations[language].quantity}</th>
//                     <th>{translations[language].total}</th>
//                   </tr>
//                 </thead>

//                 <tbody>
//                   {billData.products.map((item, index) => (
//                     <tr key={index}>
//                       <td>{item.hsn_code || 0}</td>
//                       <td>{getProductName(item)}</td>
//                       <td>{formatNumber(item.price)}</td>
//                       <td>{item.quantity || 0}</td>
//                       <td>
//                         {formatNumber(item.total || item.price * item.quantity)}
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             ) : (
//               <p>{translations[language].noProducts}</p>
//             )}
//           </div>

//           {/* Bill Summary */}
//           <div className="bill-summary">
//             <h3>{translations[language].billSummary}</h3>
//             <div className="summary-row">
//               <span>{translations[language].subtotal}:</span>
//               <span>{formatNumber(billData.subtotal)}</span>
//             </div>

//             {(billData.discount || 0) > 0 && (
//               <div className="summary-row">
//                 <span>{translations[language].discount}:</span>
//                 <span>-{formatNumber(billData.discount)}</span>
//               </div>
//             )}

//             {(billData.tax || 0) > 0 && (
//               <div className="summary-row">
//                 <span>{translations[language].tax}:</span>
//                 <span>{formatNumber(billData.tax)}</span>
//               </div>
//             )}

//             <div className="summary-row total">
//               <span>{translations[language].grandTotal}:</span>
//               <span>{formatNumber(billData.total)}</span>
//             </div>
//           </div>

//           {/* Payment Details */}
//           <div className="payment-details">
//             <h3>Payment Information</h3>
//             <div className="summary-row">
//               <span>{translations[language].paymentMethod}:</span>
//               <span>
//                 {billData.payment_method === "cash" &&
//                   translations[language].cash}
//                 {billData.payment_method === "upi" &&
//                   translations[language].upi}
//                 {billData.payment_method === "card" &&
//                   translations[language].card}
//                 {billData.payment_method === "credit" &&
//                   translations[language].credit}
//                 {!billData.payment_method && "N/A"}
//               </span>
//             </div>
//             <div className="summary-row">
//               <span>{translations[language].paymentAmount}:</span>
//               <span>{formatNumber(billData.payment_amount)}</span>
//             </div>
//             <div className="summary-row">
//               <span>{translations[language].balance}:</span>
//               <span>{formatNumber(billData.balance)}</span>
//             </div>
//             <div className="summary-row">
//               <span>Payment Type:</span>
//               <span>
//                 {(billData.balance || 0) === 0
//                   ? translations[language].fullPayment
//                   : translations[language].partialPayment}
//               </span>
//             </div>
//           </div>

//           {/* Action Buttons */}
//           <div className="bill-actions no-print">
//             <button onClick={() => navigate(-1)} className="back-btn">
//               {translations[language].back}
//             </button>
//             <button onClick={handlePrint} className="print-btn">
//               {translations[language].printBill}
//             </button>
//           </div>
//         </div>
//       </main>
//     </div>
//   );
// };

// export default Billview;

// import React, { useEffect, useState, useContext } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import Header from "../../mainpages/Header";
// import Sidenav from "../../mainpages/Sidenav";
// import { LanguageContext } from "../../../LanguageContext";
// import "./Billview.css";
// import Swal from "sweetalert2";

// const Billview = () => {
//   const { id } = useParams();
//   const navigate = useNavigate();
//   const { language } = useContext(LanguageContext);
//   const [billData, setBillData] = useState({
//     bill_id: null,
//     products: [],
//     branch_name: null,
//     subtotal: 0,
//     discount: 0,
//     tax: 0,
//     total: 0,
//     payment_amount: 0,
//     balance: 0,
//   });
//   const [customerData, setCustomerData] = useState(null);
//   const [createdByData, setCreatedByData] = useState(null);
//   const [branchData, setBranchData] = useState(null);
//   const [isLoading, setIsLoading] = useState(true);
//   const [error, setError] = useState(null);

//   // Layout states
//   const [isCollapsed, setIsCollapsed] = useState(false);
//   const [isMobileView, setIsMobileView] = useState(false);
//   const [isMobileSidebarVisible, setIsMobileSidebarVisible] = useState(false);

//   // Translations
//   const translations = {
//     en: {
//       hsnCode: "HSN Code",
//       billReceipt: "Bill Receipt",
//       date: "Date",
//       time: "Time",
//       customerDetails: "Customer Details",
//       name: "Name",
//       phone: "Phone",
//       address: "Address",
//       billItems: "Bill Items",
//       item: "Item",
//       price: "Price",
//       quantity: "Qty",
//       total: "Total",
//       billSummary: "Bill Summary",
//       subtotal: "Subtotal",
//       discount: "Discount",
//       tax: "Tax",
//       grandTotal: "Grand Total",
//       paymentMethod: "Payment Method",
//       paymentAmount: "Paid Amount",
//       balance: "Balance",
//       printBill: "Print Bill",
//       back: "Back",
//       createdBy: "Created By",
//       branch: "Branch",
//       cash: "Cash",
//       upi: "UPI",
//       card: "Card",
//       credit: "Credit",
//       fullPayment: "Full Payment",
//       partialPayment: "Partial Payment",
//       noProducts: "No products in this bill",
//       loading: "Loading...",
//       billNotFound: "Bill not found",
//       dataError: "Error loading bill data",
//       branchDetails: "Branch Details",
//       gstNumber: "GST Number",
//       contactNumber: "Contact Number",
//       location: "Location",
//       totalItems: "Total Items",
//       totalQuantity: "Total Quantity",
//       billInformation: "Bill Information",
//     },
//     ta: {
//       hsnCode: "HSN குறியீடு",
//       billReceipt: "பில் ரசீது",
//       date: "தேதி",
//       time: "நேரம்",
//       customerDetails: "வாடிக்கையாளர் விவரங்கள்",
//       name: "பெயர்",
//       phone: "தொலைபேசி",
//       address: "முகவரி",
//       billItems: "பொருட்கள்",
//       item: "பொருள்",
//       price: "விலை",
//       quantity: "அளவு",
//       total: "மொத்தம்",
//       billSummary: "பில் சுருக்கம்",
//       subtotal: "உபரி",
//       discount: "தள்ளுபடி",
//       tax: "வரி",
//       grandTotal: "மொத்த தொகை",
//       paymentMethod: "கட்டண முறை",
//       paymentAmount: "செலுத்திய தொகை",
//       balance: "மீதம்",
//       printBill: "பில் அச்சிடு",
//       back: "திரும்பிச் செல்",
//       createdBy: "உருவாக்கியவர்",
//       branch: "கிளை",
//       cash: "பணம்",
//       upi: "யூபிஐ",
//       card: "அட்டை",
//       credit: "கடன்",
//       fullPayment: "முழு கட்டணம்",
//       partialPayment: "பகுதி கட்டணம்",
//       noProducts: "இந்த பில்லில் பொருட்கள் இல்லை",
//       loading: "லோடிங்...",
//       billNotFound: "பில் கிடைக்கவில்லை",
//       dataError: "பில் தரவு ஏற்றப்படுவதில் பிழை",
//       branchDetails: "கிளை விவரங்கள்",
//       gstNumber: "ஜிஎஸ்டி எண்",
//       contactNumber: "தொடர்பு எண்",
//       location: "இடம்",
//       totalItems: "மொத்த பொருட்கள்",
//       totalQuantity: "மொத்த அளவு",
//       billInformation: "பில் தகவல்",
//     },
//   };

//   // Format date from YYYY-MM-DD to DD.MM.YYYY
//   const formatDate = (dateString) => {
//     if (!dateString) return "N/A";
//     const [year, month, day] = dateString.split("-");
//     return `${day}.${month}.${year}`;
//   };

//   // Format time from HH:MM:SS to HH:MM
//   const formatTime = (timeString) => {
//     if (!timeString) return "N/A";
//     return timeString.slice(0, 5);
//   };

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         setIsLoading(true);
//         setError(null);

//         const token = localStorage.getItem("access");
//         const branchId = localStorage.getItem("branch_id");

//         // Fetch bill data
//         const billResponse = await fetch(
//           `https://bill.shiaamalastore.com/api/api/bill/list/branch_id=${branchId}/bill_id=${id}/`,
//           {
//             headers: {
//               Authorization: `Bearer ${token}`,
//             },
//           }
//         );

//         if (!billResponse.ok) {
//           throw new Error("Failed to fetch bill data");
//         }

//         const billData = await billResponse.json();
//         console.log("Bill Data:", billData); // Debug log

//         // Convert string numbers to actual numbers
//         const processedBillData = {
//           ...billData,
//           subtotal: parseFloat(billData.subtotal) || 0,
//           discount: parseFloat(billData.discount) || 0,
//           tax: parseFloat(billData.tax) || 0,
//           total: parseFloat(billData.total) || 0,
//           payment_amount: parseFloat(billData.payment_amount) || 0,
//           balance: parseFloat(billData.balance) || 0,
//         };

//         setBillData(processedBillData);

//         // Fetch branch details
//         if (billData.branch) {
//           const branchResponse = await fetch(
//             `https://bill.shiaamalastore.com/api/api/branch-list/${billData.branch}/`,
//             {
//               headers: {
//                 Authorization: `Bearer ${token}`,
//               },
//             }
//           );

//           if (branchResponse.ok) {
//             const branchData = await branchResponse.json();
//             setBranchData(branchData);
//           }
//         }

//         // Fetch customer data if customer exists
//         if (billData.customer) {
//           const customerResponse = await fetch(
//             `https://bill.shiaamalastore.com/api/api/customer/list/branch_id=${branchId}/`,
//             {
//               headers: {
//                 Authorization: `Bearer ${token}`,
//               },
//             }
//           );

//           if (customerResponse.ok) {
//             const customers = await customerResponse.json();
//             const customer = customers.find((c) => c.id === billData.customer);
//             setCustomerData(customer || null);
//           }
//         }

//         // Fetch created by user data if created_by exists
//         if (billData.created_by) {
//           const userResponse = await fetch(
//             `https://bill.shiaamalastore.com/api/api/profile/${billData.created_by}/branch_id=${branchId}/`,
//             {
//               headers: {
//                 Authorization: `Bearer ${token}`,
//               },
//             }
//           );

//           if (userResponse.ok) {
//             const userData = await userResponse.json();
//             setCreatedByData(userData);
//           }
//         }
//       } catch (error) {
//         console.error("Error fetching data:", error);
//         setError(error.message);
//         Swal.fire({
//           title: "Error",
//           text: translations[language].dataError,
//           icon: "error",
//         });
//       } finally {
//         setIsLoading(false);
//       }
//     };

//     fetchData();

//     const handleResize = () => {
//       const mobile = window.innerWidth <= 768;
//       setIsMobileView(mobile);
//       if (mobile) {
//         setIsCollapsed(false);
//       } else {
//         setIsMobileSidebarVisible(false);
//       }
//     };

//     window.addEventListener("resize", handleResize);
//     handleResize();

//     return () => window.removeEventListener("resize", handleResize);
//   }, [id, language]);

//   const handlePrint = () => {
//     window.print();
//   };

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

//   const getProductName = (product) => {
//     if (product.type === "dummy") {
//       return language === "ta" && product.productname_ta
//         ? product.productname_ta
//         : product.productname || "Product";
//     }
//     return language === "ta" && product.product_name_ta
//       ? product.product_name_ta
//       : product.product_name || `Product ${product.product}`;
//   };

//   const formatNumber = (value) => {
//     const num = typeof value === "string" ? parseFloat(value) : value;
//     return isNaN(num) ? "0.00" : num.toFixed(2);
//   };

//   // Calculate total items and quantities
//   const calculateTotals = () => {
//     const productsDetail = billData.products_detail || [];
//     const dummyItems = billData.dummyitems || [];

//     const totalItems = productsDetail.length + dummyItems.length;

//     const productQuantity = productsDetail.reduce(
//       (sum, product) => sum + (parseInt(product.quantity) || 0),
//       0
//     );

//     const dummyQuantity = dummyItems.reduce(
//       (sum, item) => sum + (parseFloat(item.quantity) || 0),
//       0
//     );

//     const totalQuantity = productQuantity + dummyQuantity;

//     return {
//       totalItems,
//       totalQuantity,
//       productQuantity,
//       dummyQuantity,
//     };
//   };

//   const totals = calculateTotals();

//   if (isLoading) {
//     return <div className="loading">{translations[language].loading}</div>;
//   }

//   if (error) {
//     return <div className="error">{translations[language].dataError}</div>;
//   }

//   if (!billData || billData.bill_id === null) {
//     return <div className="error">{translations[language].billNotFound}</div>;
//   }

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
//         <div className="bill-view-container">
//           {/* Bill Header */}
//           <div className="bill-header">
//             <h2>
//               {translations[language].billReceipt} #{billData.bill_id}
//             </h2>
//           </div>

//           {/* Branch Details */}
//           {branchData && (
//             <div className="branch-details">
//               <h3>{translations[language].branchDetails}</h3>

//               <div className="branch-info">
//                 <p>
//                   <strong>{translations[language].branch}:</strong>{" "}
//                   {branchData.name || branchData.branch_name || "N/A"}
//                 </p>
//                 <p>
//                   <strong>{translations[language].gstNumber}:</strong>{" "}
//                   {branchData.gst_number || "N/A"}
//                 </p>
//                 <p>
//                   <strong>{translations[language].contactNumber}:</strong>{" "}
//                   {branchData.mobile || branchData.shop_number || "N/A"}
//                 </p>
//                 <p>
//                   <strong>{translations[language].location}:</strong>{" "}
//                   {branchData.location || "N/A"}
//                 </p>
//                 <p>
//                   <strong>{translations[language].createdBy}:</strong>{" "}
//                   {billData.created_by_name ||
//                     (createdByData
//                       ? `${createdByData.first_name || ""} ${
//                           createdByData.last_name || ""
//                         }`.trim()
//                       : "N/A")}
//                 </p>
//                 <p>
//                   <strong>{translations[language].date}:</strong>{" "}
//                   {formatDate(billData.bill_date)}
//                 </p>
//                 <p>
//                   <strong>{translations[language].time}:</strong>{" "}
//                   {formatTime(billData.bill_time)}
//                 </p>
//               </div>
//             </div>
//           )}

//           {/* Customer Details */}
//           <div className="customer-details">
//             <h3>{translations[language].customerDetails}</h3>
//             {customerData ? (
//               <div>
//                 <p>
//                   <strong>{translations[language].name}:</strong>{" "}
//                   {language === "ta" && customerData.name_ta
//                     ? customerData.name_ta
//                     : customerData.name || billData.customer_name || "N/A"}
//                 </p>
//                 <p>
//                   <strong>{translations[language].phone}:</strong>{" "}
//                   {customerData.phone || "N/A"}
//                 </p>
//                 <p>
//                   <strong>{translations[language].address}:</strong>{" "}
//                   {language === "ta" && customerData.address_ta
//                     ? customerData.address_ta
//                     : customerData.address || "N/A"}
//                 </p>
//               </div>
//             ) : (
//               <p>
//                 {billData.customer_name ||
//                   (billData.customer
//                     ? "Customer data not available"
//                     : "No customer selected")}
//               </p>
//             )}
//           </div>

//           {/* Bill Items */}
//           <div className="bill-items-section">
//             <h3>{translations[language].billItems}</h3>
//             {(billData.products_detail &&
//               billData.products_detail.length > 0) ||
//             (billData.dummyitems && billData.dummyitems.length > 0) ? (
//               <table className="bill-items-table">
//                 <thead>
//                   <tr>
//                     <th>{translations[language].hsnCode}</th>
//                     <th>{translations[language].item}</th>
//                     <th>{translations[language].price}</th>
//                     <th>{translations[language].quantity}</th>
//                     <th>{translations[language].total}</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {/* Regular Products */}
//                   {billData.products_detail &&
//                     billData.products_detail.map((item, index) => (
//                       <tr key={`product-${index}`}>
//                         <td>{item.hsn_code || "N/A"}</td>
//                         <td>{getProductName(item)}</td>
//                         <td>{formatNumber(item.price)}</td>
//                         <td>{item.quantity || 0}</td>
//                         <td>
//                           {formatNumber(
//                             item.total || item.price * item.quantity
//                           )}
//                         </td>
//                       </tr>
//                     ))}

//                   {/* Dummy Items */}
//                   {billData.dummyitems &&
//                     billData.dummyitems.map((item, index) => (
//                       <tr key={`dummy-${index}`}>
//                         <td>-</td>
//                         <td>
//                           {language === "ta" && item.productname_ta
//                             ? item.productname_ta
//                             : item.productname || "Dummy Product"}
//                         </td>
//                         <td>{formatNumber(item.price)}</td>
//                         <td>{item.quantity || 0}</td>
//                         <td>{formatNumber(item.quantity * item.price)}</td>
//                       </tr>
//                     ))}
//                 </tbody>
//               </table>
//             ) : (
//               <p>{translations[language].noProducts}</p>
//             )}
//           </div>

//           {/* Financial Summary */}
//           <div className="financial-summary">
//             <h3>{translations[language].billSummary}</h3>

//             {/* {billData.final_total_items && (
//               <div className="summary-item">
//                 <span>Final Total Items:</span>
//                 <span>{billData.final_total_items}</span>
//               </div>
//             )}
//             {billData.total_quantity && (
//               <div className="summary-item">
//                 <span>Total Quantity:</span>
//                 <span>{billData.total_quantity}</span>
//               </div>
//             )} */}
//             <div className="summary-row">
//               <span>Total Items:</span>
//               <span>{billData.final_total_items}</span>
//             </div>
//             <div className="summary-row">
//               <span>Total Quantity:</span>
//               <span>{billData.total_quantity}</span>
//             </div>
//             <div className="summary-row">
//               <span>{translations[language].subtotal}:</span>
//               <span>{formatNumber(billData.subtotal)}</span>
//             </div>

//             {(billData.discount || 0) > 0 && (
//               <div className="summary-row">
//                 <span>{translations[language].discount}:</span>
//                 <span>-{formatNumber(billData.discount)}</span>
//               </div>
//             )}

//             {(billData.tax || 0) > 0 && (
//               <div className="summary-row">
//                 <span>{translations[language].tax}:</span>
//                 <span>{formatNumber(billData.tax)}</span>
//               </div>
//             )}

//             <div className="summary-row total">
//               <span>{translations[language].grandTotal}:</span>
//               <span>{formatNumber(billData.total)}</span>
//             </div>
//           </div>

//           {/* Payment Details */}
//           <div className="payment-details">
//             <h3>Payment Information</h3>
//             <div className="summary-row">
//               <span>{translations[language].paymentMethod}:</span>
//               <span>
//                 {billData.payment_method === "cash" &&
//                   translations[language].cash}
//                 {billData.payment_method === "upi" &&
//                   translations[language].upi}
//                 {billData.payment_method === "card" &&
//                   translations[language].card}
//                 {billData.payment_method === "credit" &&
//                   translations[language].credit}
//                 {!billData.payment_method && "N/A"}
//               </span>
//             </div>
//             <div className="summary-row">
//               <span>{translations[language].paymentAmount}:</span>
//               <span>{formatNumber(billData.payment_amount)}</span>
//             </div>
//             <div className="summary-row">
//               <span>{translations[language].balance}:</span>
//               <span>{formatNumber(billData.balance)}</span>
//             </div>
//             <div className="summary-row">
//               <span>Payment Type:</span>
//               <span>
//                 {(billData.balance || 0) === 0
//                   ? translations[language].fullPayment
//                   : translations[language].partialPayment}
//               </span>
//             </div>
//           </div>

//           {/* Action Buttons */}
//           <div className="bill-actions no-print">
//             <button onClick={() => navigate(-1)} className="back-btn">
//               {translations[language].back}
//             </button>
//             <button onClick={handlePrint} className="print-btn">
//               {translations[language].printBill}
//             </button>
//           </div>
//         </div>
//       </main>
//     </div>
//   );
// };

// export default Billview;

import React, { useEffect, useState, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Header from "../../mainpages/Header";
import Sidenav from "../../mainpages/Sidenav";
import { LanguageContext } from "../../../LanguageContext";
import "./Billview.css";
import Swal from "sweetalert2";

const Billview = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { language } = useContext(LanguageContext);
  const [billData, setBillData] = useState({
    bill_id: null,
    products: [],
    branch_name: null,
    subtotal: 0,
    discount: 0,
    tax: 0,
    total: 0,
    payment_amount: 0,
    balance: 0,
  });
  const [customerData, setCustomerData] = useState(null);
  const [createdByData, setCreatedByData] = useState(null);
  const [branchData, setBranchData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Layout states
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileView, setIsMobileView] = useState(false);
  const [isMobileSidebarVisible, setIsMobileSidebarVisible] = useState(false);

  // Translations
  const translations = {
    en: {
      sno: "S.No",
      hsnCode: "HSN Code",
      billReceipt: "Bill Receipt",
      date: "Date",
      time: "Time",
      customerDetails: "Customer Details",
      name: "Name",
      phone: "Phone",
      address: "Address",
      billItems: "Bill Items",
      item: "Item",
      price: "Price",
      quantity: "Qty",
      total: "Total",
      billSummary: "Bill Summary",
      subtotal: "Subtotal",
      discount: "Discount",
      tax: "Tax",
      grandTotal: "Grand Total",
      paymentMethod: "Payment Method",
      paymentAmount: "Paid Amount",
      balance: "Balance",
      printBill: "Print Bill",
      back: "Back",
      createdBy: "Created By",
      branch: "Branch",
      cash: "Cash",
      upi: "UPI",
      card: "Card",
      credit: "Credit",
      fullPayment: "Full Payment",
      partialPayment: "Partial Payment",
      noProducts: "No products in this bill",
      loading: "Loading...",
      billNotFound: "Bill not found",
      dataError: "Error loading bill data",
      branchDetails: "Branch Details",
      gstNumber: "GST Number",
      contactNumber: "Contact Number",
      location: "Location",
      totalItems: "Total Items",
      totalQuantity: "Total Quantity",
      billInformation: "Bill Information",
      paymentInfo: "Payment Information",
      paymentType: "Payment Type",
      totalItems: "Total Items",
      totalQuantity: "Total Quantity",
    },
    ta: {
      sno: "வரிசை எண்",
      hsnCode: "HSN குறியீடு",
      billReceipt: "பில் ரசீது",
      date: "தேதி",
      time: "நேரம்",
      customerDetails: "வாடிக்கையாளர் விவரங்கள்",
      name: "பெயர்",
      phone: "தொலைபேசி",
      address: "முகவரி",
      billItems: "பொருட்கள்",
      item: "பொருள்",
      price: "விலை",
      quantity: "அளவு",
      total: "மொத்தம்",
      billSummary: "பில் சுருக்கம்",
      subtotal: "உபரி",
      discount: "தள்ளுபடி",
      tax: "வரி",
      grandTotal: "மொத்த தொகை",
      paymentMethod: "கட்டண முறை",
      paymentAmount: "செலுத்திய தொகை",
      balance: "மீதம்",
      printBill: "பில் அச்சிடு",
      back: "திரும்பிச் செல்",
      createdBy: "உருவாக்கியவர்",
      branch: "கிளை",
      cash: "பணம்",
      upi: "யூபிஐ",
      card: "அட்டை",
      credit: "கடன்",
      fullPayment: "முழு கட்டணம்",
      partialPayment: "பகுதி கட்டணம்",
      noProducts: "இந்த பில்லில் பொருட்கள் இல்லை",
      loading: "லோடிங்...",
      billNotFound: "பில் கிடைக்கவில்லை",
      dataError: "பில் தரவு ஏற்றப்படுவதில் பிழை",
      branchDetails: "கிளை விவரங்கள்",
      gstNumber: "ஜிஎஸ்டி எண்",
      contactNumber: "தொடர்பு எண்",
      location: "இடம்",
      totalItems: "மொத்த பொருட்கள்",
      totalQuantity: "மொத்த அளவு",
      billInformation: "பில் தகவல்",
      paymentInfo: "கட்டணத் தகவல்",
      paymentType: "கட்டண வகை",
      totalItems: "மொத்த பொருட்கள்",
      totalQuantity: "மொத்த அளவு",
    },
  };

  // Format date from YYYY-MM-DD to DD.MM.YYYY
  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    const [year, month, day] = dateString.split("-");
    return `${day}.${month}.${year}`;
  };

  // Format time from HH:MM:SS to HH:MM
  const formatTime = (timeString) => {
    if (!timeString) return "N/A";
    return timeString.slice(0, 5);
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        setError(null);

        const token = localStorage.getItem("access");
        const branchId = localStorage.getItem("branch_id");

        // Fetch bill data
        const billResponse = await fetch(
          `https://bill.shiaamalastore.com/api/api/bill/list/branch_id=${branchId}/bill_id=${id}/`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (!billResponse.ok) {
          throw new Error("Failed to fetch bill data");
        }

        const billData = await billResponse.json();
        console.log("Bill Data:", billData); // Debug log

        // Convert string numbers to actual numbers
        const processedBillData = {
          ...billData,
          subtotal: parseFloat(billData.subtotal) || 0,
          discount: parseFloat(billData.discount) || 0,
          tax: parseFloat(billData.tax) || 0,
          total: parseFloat(billData.total) || 0,
          payment_amount: parseFloat(billData.payment_amount) || 0,
          balance: parseFloat(billData.balance) || 0,
        };

        setBillData(processedBillData);

        // Fetch branch details
        if (billData.branch) {
          const branchResponse = await fetch(
            `https://bill.shiaamalastore.com/api/api/branch-list/${billData.branch}/`,
            {
              headers: {
                Authorization: `Bearer ${token}`,
              },
            }
          );

          if (branchResponse.ok) {
            const branchData = await branchResponse.json();
            setBranchData(branchData);
          }
        }

        // Fetch customer data if customer exists
        if (billData.customer) {
          const customerResponse = await fetch(
            `https://bill.shiaamalastore.com/api/api/customer/list/branch_id=${branchId}/`,
            {
              headers: {
                Authorization: `Bearer ${token}`,
              },
            }
          );

          if (customerResponse.ok) {
            const customers = await customerResponse.json();
            const customer = customers.find((c) => c.id === billData.customer);
            setCustomerData(customer || null);
          }
        }

        // Fetch created by user data if created_by exists
        if (billData.created_by) {
          const userResponse = await fetch(
            `https://bill.shiaamalastore.com/api/api/profile/${billData.created_by}/branch_id=${branchId}/`,
            {
              headers: {
                Authorization: `Bearer ${token}`,
              },
            }
          );

          if (userResponse.ok) {
            const userData = await userResponse.json();
            setCreatedByData(userData);
          }
        }
      } catch (error) {
        console.error("Error fetching data:", error);
        setError(error.message);
        Swal.fire({
          title: "Error",
          text: translations[language].dataError,
          icon: "error",
        });
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();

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
  }, [id, language]);

  const handlePrint = () => {
    window.print();
  };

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

  const getProductName = (product) => {
    if (product.type === "dummy") {
      return language === "ta" && product.productname_ta
        ? product.productname_ta
        : product.productname || "Product";
    }
    return language === "ta" && product.product_name_ta
      ? product.product_name_ta
      : product.product_name || `Product ${product.product}`;
  };

  const formatNumber = (value) => {
    const num = typeof value === "string" ? parseFloat(value) : value;
    return isNaN(num) ? "0.00" : num.toFixed(2);
  };

  // Calculate total items and quantities
  const calculateTotals = () => {
    const productsDetail = billData.products_detail || [];
    const dummyItems = billData.dummyitems || [];

    const totalItems = productsDetail.length + dummyItems.length;

    const productQuantity = productsDetail.reduce(
      (sum, product) => sum + (parseInt(product.quantity) || 0),
      0
    );

    const dummyQuantity = dummyItems.reduce(
      (sum, item) => sum + (parseFloat(item.quantity) || 0),
      0
    );

    const totalQuantity = productQuantity + dummyQuantity;

    return {
      totalItems,
      totalQuantity,
      productQuantity,
      dummyQuantity,
    };
  };

  const totals = calculateTotals();

  if (isLoading) {
    return <div className="loading">{translations[language].loading}</div>;
  }

  if (error) {
    return <div className="error">{translations[language].dataError}</div>;
  }

  if (!billData || billData.bill_id === null) {
    return <div className="error">{translations[language].billNotFound}</div>;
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
        <div className="bill-view-container">
          {/* Bill Header */}
          <div className="bill-header">
            <h2>
              {translations[language].billReceipt} #{billData.bill_id}
            </h2>
          </div>

          {/* Branch Details */}
          {branchData && (
            <div className="branch-details">
              <h3>{translations[language].branchDetails}</h3>

              <div className="branch-info">
                <p>
                  <strong>{translations[language].branch}:</strong>{" "}
                  {branchData.name || branchData.branch_name || "N/A"}
                </p>
                <p>
                  <strong>{translations[language].gstNumber}:</strong>{" "}
                  {branchData.gst_number || "N/A"}
                </p>
                <p>
                  <strong>{translations[language].contactNumber}:</strong>{" "}
                  {branchData.mobile || branchData.shop_number || "N/A"}
                </p>
                <p>
                  <strong>{translations[language].location}:</strong>{" "}
                  {branchData.location || "N/A"}
                </p>
                <p>
                  <strong>{translations[language].createdBy}:</strong>{" "}
                  {billData.created_by_name ||
                    (createdByData
                      ? `${createdByData.first_name || ""} ${
                          createdByData.last_name || ""
                        }`.trim()
                      : "N/A")}
                </p>
                <p>
                  <strong>{translations[language].date}:</strong>{" "}
                  {formatDate(billData.bill_date)}
                </p>
                <p>
                  <strong>{translations[language].time}:</strong>{" "}
                  {formatTime(billData.bill_time)}
                </p>
              </div>
            </div>
          )}

          {/* Customer Details */}
          <div className="customer-details">
            <h3>{translations[language].customerDetails}</h3>
            {customerData ? (
              <div>
                <p>
                  <strong>{translations[language].name}:</strong>{" "}
                  {language === "ta" && customerData.name_ta
                    ? customerData.name_ta
                    : customerData.name || billData.customer_name || "N/A"}
                </p>
                <p>
                  <strong>{translations[language].phone}:</strong>{" "}
                  {customerData.phone || "N/A"}
                </p>
                <p>
                  <strong>{translations[language].address}:</strong>{" "}
                  {language === "ta" && customerData.address_ta
                    ? customerData.address_ta
                    : customerData.address || "N/A"}
                </p>
              </div>
            ) : (
              <p>
                {billData.customer_name ||
                  (billData.customer
                    ? "Customer data not available"
                    : "No customer selected")}
              </p>
            )}
          </div>

          {/* Bill Items */}
          <div className="bill-items-section">
            <h3>{translations[language].billItems}</h3>
            {(billData.products_detail &&
              billData.products_detail.length > 0) ||
            (billData.dummyitems && billData.dummyitems.length > 0) ? (
              <table className="bill-items-table">
                <thead>
                  <tr>
                    <th>{translations[language].sno}</th>
                    <th>{translations[language].hsnCode}</th>
                    <th>{translations[language].item}</th>
                    <th>{translations[language].price}</th>
                    <th>{translations[language].quantity}</th>
                    <th>{translations[language].total}</th>
                  </tr>
                </thead>
                <tbody>
                  {/* Regular Products */}
                  {billData.products_detail &&
                    billData.products_detail.map((item, index) => (
                      <tr key={`product-${index}`}>
                        <td>{index + 1}</td>
                        <td>{item.hsn_code || "N/A"}</td>
                        <td>{getProductName(item)}</td>
                        <td>{formatNumber(item.price)}</td>
                        <td>{item.quantity || 0}</td>
                        <td>
                          {formatNumber(
                            item.total || item.price * item.quantity
                          )}
                        </td>
                      </tr>
                    ))}

                  {/* Dummy Items */}
                  {billData.dummyitems &&
                    billData.dummyitems.map((item, index) => (
                      <tr key={`dummy-${index}`}>
                        <td>
                          {billData.products_detail
                            ? billData.products_detail.length + index + 1
                            : index + 1}
                        </td>
                        <td>-</td>
                        <td>
                          {language === "ta" && item.productname_ta
                            ? item.productname_ta
                            : item.productname || "Dummy Product"}
                        </td>
                        <td>{formatNumber(item.price)}</td>
                        <td>{item.quantity || 0}</td>
                        <td>{formatNumber(item.quantity * item.price)}</td>
                      </tr>
                    ))}
                </tbody>
              </table>
            ) : (
              <p>{translations[language].noProducts}</p>
            )}
          </div>

          {/* Financial Summary */}
          <div className="financial-summary">
            <h3>{translations[language].billSummary}</h3>
            <div className="summary-row">
              <span>{translations[language].totalItems}:</span>

              <span>{billData.final_total_items}</span>
            </div>
            <div className="summary-row">
              <span>{translations[language].totalQuantity}:</span>

              <span>{billData.total_quantity}</span>
            </div>
            <div className="summary-row">
              <span>{translations[language].subtotal}:</span>
              <span>{formatNumber(billData.subtotal)}</span>
            </div>

            {(billData.discount || 0) > 0 && (
              <div className="summary-row">
                <span>{translations[language].discount}:</span>
                <span>-{formatNumber(billData.discount)}</span>
              </div>
            )}

            {(billData.tax || 0) > 0 && (
              <div className="summary-row">
                <span>{translations[language].tax}:</span>
                <span>{formatNumber(billData.tax)}</span>
              </div>
            )}

            <div className="summary-row total">
              <span>{translations[language].grandTotal}:</span>
              <span>{formatNumber(billData.total)}</span>
            </div>
          </div>

          {/* Payment Details */}
          <div className="payment-details">
            <h3>{translations[language].paymentInfo}</h3>

            <div className="summary-row">
              <span>{translations[language].paymentMethod}:</span>
              <span>
                {billData.payment_method === "cash" &&
                  translations[language].cash}
                {billData.payment_method === "upi" &&
                  translations[language].upi}
                {billData.payment_method === "card" &&
                  translations[language].card}
                {billData.payment_method === "credit" &&
                  translations[language].credit}
                {!billData.payment_method && "N/A"}
              </span>
            </div>
            <div className="summary-row">
              <span>{translations[language].paymentAmount}:</span>
              <span>{formatNumber(billData.payment_amount)}</span>
            </div>
            <div className="summary-row">
              <span>{translations[language].balance}:</span>
              <span>{formatNumber(billData.balance)}</span>
            </div>
            <div className="summary-row">
              <span>{translations[language].paymentType}:</span>
              <br />
              <span>
                {(billData.balance || 0) === 0
                  ? translations[language].fullPayment
                  : translations[language].partialPayment}
              </span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="bill-actions no-print">
            <button onClick={() => navigate(-1)} className="back-btn">
              {translations[language].back}
            </button>
            <button onClick={handlePrint} className="print-btn">
              {translations[language].printBill}
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Billview;
