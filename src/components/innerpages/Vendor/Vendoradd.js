// // import React, { useEffect, useState } from "react";
// // import Header from "../../mainpages/Header";
// // import Sidenav from "../../mainpages/Sidenav";
// // import "./Vendor.css";

// // const Vendoradd = () => {
// //   const [isCollapsed, setIsCollapsed] = useState(false);
// //   const [isMobileView, setIsMobileView] = useState(false);
// //   const [isMobileSidebarVisible, setIsMobileSidebarVisible] = useState(false);

// //   useEffect(() => {
// //     const handleResize = () => {
// //       const mobile = window.innerWidth <= 768;
// //       setIsMobileView(mobile);

// //       // Reset states when switching between mobile and desktop
// //       if (mobile) {
// //         setIsCollapsed(false);
// //       } else {
// //         setIsMobileSidebarVisible(false);
// //       }
// //     };

// //     window.addEventListener("resize", handleResize);
// //     handleResize(); // Initial check

// //     return () => window.removeEventListener("resize", handleResize);
// //   }, []);

// //   const toggleSidebar = () => {
// //     if (isMobileView) {
// //       setIsMobileSidebarVisible((prev) => !prev);
// //     } else {
// //       setIsCollapsed((prev) => !prev);
// //     }
// //   };

// //   const closeMobileSidebar = () => {
// //     setIsMobileSidebarVisible(false);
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
// //         <h1>Vendoradd</h1>
// //       </main>
// //     </div>
// //   );
// // };

// // export default Vendoradd;

// import React, { useEffect, useState, useContext, useRef } from "react";
// import { useNavigate } from "react-router-dom";
// import Swal from "sweetalert2";
// import Header from "../../mainpages/Header";
// import Sidenav from "../../mainpages/Sidenav";
// import { LanguageContext } from "../../../LanguageContext";
// import "./Vendor.css";

// const Vendoradd = () => {
//   // Layout state
//   const [isCollapsed, setIsCollapsed] = useState(false);
//   const [isMobileView, setIsMobileView] = useState(false);
//   const [isMobileSidebarVisible, setIsMobileSidebarVisible] = useState(false);

//   // Form state
//   const [formData, setFormData] = useState({
//     name: "",
//     name_ta: "",
//     email: "",
//     phone: "",
//     address: "",
//     address_ta: "",
//     gst_number: "",
//     branch_id: localStorage.getItem("branch_id") || "",
//   });

//   const [loading, setLoading] = useState(false);
//   const [isManualEdit, setIsManualEdit] = useState({
//     name_ta: false,
//     address_ta: false,
//   });
//   const navigate = useNavigate();
//   const { language } = useContext(LanguageContext);

//   // Refs for Tamil fields
//   const nameTaInputRef = useRef(null);
//   const addressTaInputRef = useRef(null);

//   // Translations
//   const translations = {
//     en: {
//       title: "Add New Vendor",
//       nameLabel: "Name (English)",
//       nameTamilLabel: "Name (Tamil)",
//       emailLabel: "Email",
//       phoneLabel: "Phone",
//       addressLabel: "Address (English)",
//       addressTamilLabel: "Address (Tamil)",
//       gstLabel: "GST Number",
//       branchLabel: "Branch ID",
//       submitButton: "Create Vendor",
//       cancelButton: "Cancel",
//       loadingText: "Creating...",
//       successTitle: "Success!",
//       successText: "Vendor created successfully",
//       errorTitle: "Error",
//       requiredField: "This field is required",
//       invalidEmail: "Please enter a valid email",
//       invalidPhone: "Please enter a valid phone number",
//       invalidGST: "Please enter a valid GST number",
//       translationError: "Translation failed. Please enter manually.",
//       manualEditNotice: "Manual edit mode - translation disabled",
//     },
//     ta: {
//       title: "புதிய விற்பனையாளரைச் சேர்க்கவும்",
//       nameLabel: "பெயர் (ஆங்கிலம்)",
//       nameTamilLabel: "பெயர் (தமிழ்)",
//       emailLabel: "மின்னஞ்சல்",
//       phoneLabel: "தொலைபேசி",
//       addressLabel: "முகவரி (ஆங்கிலம்)",
//       addressTamilLabel: "முகவரி (தமிழ்)",
//       gstLabel: "ஜிஎஸ்டி எண்",
//       branchLabel: "கிளை ஐடி",
//       submitButton: "விற்பனையாளரை உருவாக்கு",
//       cancelButton: "ரத்து செய்",
//       loadingText: "உருவாக்குகிறது...",
//       successTitle: "வெற்றி!",
//       successText: "விற்பனையாளர் வெற்றிகரமாக உருவாக்கப்பட்டது",
//       errorTitle: "பிழை",
//       requiredField: "இந்த புலம் தேவையானது",
//       invalidEmail: "சரியான மின்னஞ்சலை உள்ளிடவும்",
//       invalidPhone: "சரியான தொலைபேசி எண்ணை உள்ளிடவும்",
//       invalidGST: "சரியான ஜிஎஸ்டி எண்ணை உள்ளிடவும்",
//       translationError: "மொழிபெயர்ப்பு தோல்வியுற்றது. கைமுறையாக உள்ளிடவும்.",
//       manualEditNotice: "கைமுறை திருத்தம் - மொழிபெயர்ப்பு முடக்கப்பட்டது",
//     },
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
//     name: debounce((text) => translateToTamil(text, "name"), 500),
//     address: debounce((text) => translateToTamil(text, "address"), 500),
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

//   // Effect to handle translation when English fields change
//   useEffect(() => {
//     if (formData.name) {
//       setIsManualEdit((prev) => ({ ...prev, name_ta: false }));
//       debouncedTranslate.name(formData.name);
//     }
//   }, [formData.name]);

//   useEffect(() => {
//     if (formData.address) {
//       setIsManualEdit((prev) => ({ ...prev, address_ta: false }));
//       debouncedTranslate.address(formData.address);
//     }
//   }, [formData.address]);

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

//   const validateForm = () => {
//     const t = translations[language];

//     if (!formData.name) {
//       Swal.fire(t.errorTitle, t.requiredField, "error");
//       return false;
//     }

//     if (formData.email && !/^\S+@\S+\.\S+$/.test(formData.email)) {
//       Swal.fire(t.errorTitle, t.invalidEmail, "error");
//       return false;
//     }

//     if (!formData.phone || !/^\d{10}$/.test(formData.phone)) {
//       Swal.fire(t.errorTitle, t.invalidPhone, "error");
//       return false;
//     }

//     if (
//       formData.gst_number &&
//       !/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/.test(
//         formData.gst_number
//       )
//     ) {
//       Swal.fire(t.errorTitle, t.invalidGST, "error");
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
//       const branchId = formData.branch_id || localStorage.getItem("branch_id");

//       const response = await fetch(
//         `
//shiaamala.mediarocket.in/api/api/vendor/create/${branchId}/`,
//         {
//           method: "POST",
//           headers: {
//             "Content-Type": "application/json",
//             Authorization: `Bearer ${token}`,
//           },
//           body: JSON.stringify({
//             name: formData.name,
//             name_ta: formData.name_ta,
//             email: formData.email,
//             phone: formData.phone,
//             address: formData.address,
//             address_ta: formData.address_ta,
//             gst_number: formData.gst_number,
//           }),
//         }
//       );

//       const data = await response.json();

//       if (response.ok) {
//         Swal.fire({
//           title: translations[language].successTitle,
//           text: translations[language].successText,
//           icon: "success",
//         }).then(() => navigate("/vendorlist"));
//       } else {
//         throw new Error(data.detail || "Failed to create vendor");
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
//         <div className="vendor-add-container">
//           <h1 className="page-title">{translations[language].title}</h1>

//           <form onSubmit={handleSubmit} className="vendor-form">
//             {/* Name */}
//             <div className="form-group">
//               <label htmlFor="name">{translations[language].nameLabel}</label>
//               <input
//                 type="text"
//                 id="name"
//                 name="name"
//                 style={{ color: "black" }}
//                 value={formData.name}
//                 onChange={handleChange}
//                 required
//                 placeholder={translations[language].nameLabel}
//               />
//             </div>

//             <div className="form-group">
//               <label htmlFor="name_ta">
//                 {translations[language].nameTamilLabel}
//               </label>
//               <input
//                 type="text"
//                 id="name_ta"
//                 name="name_ta"
//                 style={{ color: "black" }}
//                 ref={nameTaInputRef}
//                 value={formData.name_ta}
//                 onChange={handleChange}
//                 required
//                 placeholder={translations[language].nameTamilLabel}
//               />
//               {isManualEdit.name_ta && (
//                 <small className="manual-edit-notice">
//                   {translations[language].manualEditNotice}
//                 </small>
//               )}
//             </div>

//             {/* Email */}
//             <div className="form-group">
//               <label htmlFor="email">{translations[language].emailLabel}</label>
//               <input
//                 type="email"
//                 id="email"
//                 name="email"
//                 style={{ color: "black" }}
//                 value={formData.email}
//                 onChange={handleChange}
//                 placeholder={translations[language].emailLabel}
//               />
//             </div>

//             {/* Phone */}
//             <div className="form-group">
//               <label htmlFor="phone">{translations[language].phoneLabel}</label>
//               <input
//                 type="tel"
//                 id="phone"
//                 name="phone"
//                 style={{ color: "black" }}
//                 value={formData.phone}
//                 onChange={handleChange}
//                 required
//                 placeholder={translations[language].phoneLabel}
//                 pattern="[0-9]{10}"
//               />
//             </div>

//             {/* Address */}
//             <div className="form-group">
//               <label htmlFor="address">
//                 {translations[language].addressLabel}
//               </label>
//               <input
//                 type="text"
//                 id="address"
//                 name="address"
//                 style={{ color: "black" }}
//                 value={formData.address}
//                 onChange={handleChange}
//                 required
//                 placeholder={translations[language].addressLabel}
//               />
//             </div>

//             <div className="form-group">
//               <label htmlFor="address_ta">
//                 {translations[language].addressTamilLabel}
//               </label>
//               <input
//                 type="text"
//                 id="address_ta"
//                 name="address_ta"
//                 style={{ color: "black" }}
//                 ref={addressTaInputRef}
//                 value={formData.address_ta}
//                 onChange={handleChange}
//                 required
//                 placeholder={translations[language].addressTamilLabel}
//               />
//               {isManualEdit.address_ta && (
//                 <small className="manual-edit-notice">
//                   {translations[language].manualEditNotice}
//                 </small>
//               )}
//             </div>

//             {/* GST */}
//             <div className="form-group">
//               <label htmlFor="gst_number">
//                 {translations[language].gstLabel}
//               </label>
//               <input
//                 type="text"
//                 id="gst_number"
//                 name="gst_number"
//                 style={{ color: "black" }}
//                 value={formData.gst_number}
//                 onChange={handleChange}
//                 placeholder={translations[language].gstLabel}
//               />
//             </div>

//             {/* Branch (only for admins) */}
//             {localStorage.getItem("user") &&
//               JSON.parse(localStorage.getItem("user")).role === "admin" && (
//                 <div className="form-group">
//                   <label htmlFor="branch_id">
//                     {translations[language].branchLabel}
//                   </label>
//                   <input
//                     type="text"
//                     id="branch_id"
//                     name="branch_id"
//                     style={{ color: "black" }}
//                     value={formData.branch_id}
//                     onChange={handleChange}
//                     required
//                     placeholder={translations[language].branchLabel}
//                   />
//                 </div>
//               )}

//             {/* Buttons */}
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

// export default Vendorad
//

import React, { useEffect, useState, useContext, useRef } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import Header from "../../mainpages/Header";
import Sidenav from "../../mainpages/Sidenav";
import { LanguageContext } from "../../../LanguageContext";
import "./Vendor.css";

const Vendoradd = () => {
  // Layout state
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileView, setIsMobileView] = useState(false);
  const [isMobileSidebarVisible, setIsMobileSidebarVisible] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    name: "",
    name_ta: "",
    email: "",
    phone: "",
    phones: [{ label: "", number: "" }], // Initialize with one empty phone entry
    address: "",
    address_ta: "",
    gst_number: "",
    branch_id: localStorage.getItem("branch_id") || "",
  });

  const [loading, setLoading] = useState(false);
  const [isManualEdit, setIsManualEdit] = useState({
    name_ta: false,
    address_ta: false,
  });
  const navigate = useNavigate();
  const { language } = useContext(LanguageContext);

  // Refs for Tamil fields
  const nameTaInputRef = useRef(null);
  const addressTaInputRef = useRef(null);

  // Translations
  const translations = {
    en: {
      title: "Add New Vendor",
      nameLabel: "Name (English)",
      nameTamilLabel: "Name (Tamil)",
      emailLabel: "Email",
      phoneLabel: "Phone",
      phoneLabelLabel: "Label (e.g., Accounts, Sales)",
      phoneNumberLabel: "Phone Number",
      addPhoneButton: "Add Another Phone",
      removePhoneButton: "Remove",
      addressLabel: "Address (English)",
      addressTamilLabel: "Address (Tamil)",
      gstLabel: "GST Number",
      branchLabel: "Branch ID",
      submitButton: "Create Vendor",
      cancelButton: "Cancel",
      loadingText: "Creating...",
      successTitle: "Success!",
      successText: "Vendor created successfully",
      errorTitle: "Error",
      requiredField: "This field is required",
      invalidEmail: "Please enter a valid email",
      invalidPhone: "Please enter a valid phone number",
      invalidGST: "Please enter a valid GST number",
      translationError: "Translation failed. Please enter manually.",
      manualEditNotice: "Manual edit mode - translation disabled",
    },
    ta: {
      title: "புதிய விற்பனையாளரைச் சேர்க்கவும்",
      nameLabel: "பெயர் (ஆங்கிலம்)",
      nameTamilLabel: "பெயர் (தமிழ்)",
      emailLabel: "மின்னஞ்சல்",
      phoneLabel: "தொலைபேசி",
      phoneLabelLabel: "லேபிள் (எ.கா., கணக்குகள், விற்பனை)",
      phoneNumberLabel: "தொலைபேசி எண்",
      addPhoneButton: "மற்றொரு தொலைபேசியைச் சேர்க்கவும்",
      removePhoneButton: "நீக்கு",
      addressLabel: "முகவரி (ஆங்கிலம்)",
      addressTamilLabel: "முகவரி (தமிழ்)",
      gstLabel: "ஜிஎஸ்டி எண்",
      branchLabel: "கிளை ஐடி",
      submitButton: "விற்பனையாளரை உருவாக்கு",
      cancelButton: "ரத்து செய்",
      loadingText: "உருவாக்குகிறது...",
      successTitle: "வெற்றி!",
      successText: "விற்பனையாளர் வெற்றிகரமாக உருவாக்கப்பட்டது",
      errorTitle: "பிழை",
      requiredField: "இந்த புலம் தேவையானது",
      invalidEmail: "சரியான மின்னஞ்சலை உள்ளிடவும்",
      invalidPhone: "சரியான தொலைபேசி எண்ணை உள்ளிடவும்",
      invalidGST: "சரியான ஜிஎஸ்டி எண்ணை உள்ளிடவும்",
      translationError: "மொழிபெயர்ப்பு தோல்வியுற்றது. கைமுறையாக உள்ளிடவும்.",
      manualEditNotice: "கைமுறை திருத்தம் - மொழிபெயர்ப்பு முடக்கப்பட்டது",
    },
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
    name: debounce((text) => translateToTamil(text, "name"), 500),
    address: debounce((text) => translateToTamil(text, "address"), 500),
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

  // Effect to handle translation when English fields change
  useEffect(() => {
    if (formData.name) {
      setIsManualEdit((prev) => ({ ...prev, name_ta: false }));
      debouncedTranslate.name(formData.name);
    }
  }, [formData.name]);

  useEffect(() => {
    if (formData.address) {
      setIsManualEdit((prev) => ({ ...prev, address_ta: false }));
      debouncedTranslate.address(formData.address);
    }
  }, [formData.address]);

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

  // Handle phone array changes
  const handlePhoneChange = (index, field, value) => {
    const updatedPhones = [...formData.phones];
    updatedPhones[index][field] = value;
    setFormData((prev) => ({
      ...prev,
      phones: updatedPhones,
    }));
  };

  // Add new phone entry
  const addPhone = () => {
    setFormData((prev) => ({
      ...prev,
      phones: [...prev.phones, { label: "", number: "" }],
    }));
  };

  // Remove phone entry
  const removePhone = (index) => {
    if (formData.phones.length <= 1) return;
    const updatedPhones = [...formData.phones];
    updatedPhones.splice(index, 1);
    setFormData((prev) => ({
      ...prev,
      phones: updatedPhones,
    }));
  };

  const validateForm = () => {
    const t = translations[language];

    if (!formData.name) {
      Swal.fire(t.errorTitle, t.requiredField, "error");
      return false;
    }

    if (formData.email && !/^\S+@\S+\.\S+$/.test(formData.email)) {
      Swal.fire(t.errorTitle, t.invalidEmail, "error");
      return false;
    }

    // Validate main phone
    if (!formData.phone || !/^\d{10}$/.test(formData.phone)) {
      Swal.fire(t.errorTitle, t.invalidPhone, "error");
      return false;
    }

    // Validate additional phones
    for (const phone of formData.phones) {
      if (!phone.number || !/^\d{10}$/.test(phone.number)) {
        Swal.fire(t.errorTitle, t.invalidPhone, "error");
        return false;
      }
    }

    if (
      formData.gst_number &&
      !/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/.test(
        formData.gst_number
      )
    ) {
      Swal.fire(t.errorTitle, t.invalidGST, "error");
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
      const branchId = formData.branch_id || localStorage.getItem("branch_id");

      const response = await fetch(
        `https://bill.shiaamalastore.com/api/api/vendor/create/${branchId}/`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            name: formData.name,
            name_ta: formData.name_ta,
            email: formData.email,
            phone: formData.phone,
            phones: formData.phones.filter(
              (phone) => phone.label && phone.number
            ), // Only include phones with both label and number
            address: formData.address,
            address_ta: formData.address_ta,
            gst_number: formData.gst_number,
          }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        Swal.fire({
          title: translations[language].successTitle,
          text: translations[language].successText,
          icon: "success",
        }).then(() => navigate("/vendorlist"));
      } else {
        throw new Error(data.detail || "Failed to create vendor");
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
        <div className="vendor-add-container">
          <h1 className="page-title">{translations[language].title}</h1>

          <form onSubmit={handleSubmit} className="vendor-form">
            {/* Name */}
            <div className="form-group">
              <label htmlFor="name">{translations[language].nameLabel}</label>
              <input
                type="text"
                id="name"
                name="name"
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
                style={{ color: "black" }}
                ref={nameTaInputRef}
                value={formData.name_ta}
                onChange={handleChange}
                required
                placeholder={translations[language].nameTamilLabel}
              />
              {isManualEdit.name_ta && (
                <small className="manual-edit-notice">
                  {translations[language].manualEditNotice}
                </small>
              )}
            </div>

            {/* Email */}
            <div className="form-group">
              <label htmlFor="email">{translations[language].emailLabel}</label>
              <input
                type="email"
                id="email"
                name="email"
                style={{ color: "black" }}
                value={formData.email}
                onChange={handleChange}
                placeholder={translations[language].emailLabel}
              />
            </div>

            {/* Main Phone */}
            <div className="form-group">
              <label htmlFor="phone">{translations[language].phoneLabel}</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                style={{ color: "black" }}
                value={formData.phone}
                onChange={handleChange}
                required
                placeholder={translations[language].phoneLabel}
                pattern="[0-9]{10}"
              />
            </div>

            {/* Additional Phones */}
            {formData.phones.map((phone, index) => (
              <div key={index} className="phone-entry">
                <div className="form-group">
                  <label htmlFor={`phone-label-${index}`}>
                    {translations[language].phoneLabelLabel}
                  </label>
                  <input
                    type="text"
                    id={`phone-label-${index}`}
                    style={{ color: "black" }}
                    value={phone.label}
                    onChange={(e) =>
                      handlePhoneChange(index, "label", e.target.value)
                    }
                    placeholder={translations[language].phoneLabelLabel}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor={`phone-number-${index}`}>
                    {translations[language].phoneNumberLabel}
                  </label>
                  <div className="phone-input-container">
                    <input
                      type="tel"
                      id={`phone-number-${index}`}
                      style={{ color: "black" }}
                      value={phone.number}
                      onChange={(e) =>
                        handlePhoneChange(index, "number", e.target.value)
                      }
                      required
                      placeholder={translations[language].phoneNumberLabel}
                      pattern="[0-9]{10}"
                    />
                    {index > 0 && (
                      <button
                        type="button"
                        className="remove-phone-btn"
                        onClick={() => removePhone(index)}
                      >
                        {translations[language].removePhoneButton}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}

            <button type="button" className="add-phone-btn" onClick={addPhone}>
              {translations[language].addPhoneButton}
            </button>

            {/* Address */}
            <div className="form-group">
              <label htmlFor="address">
                {translations[language].addressLabel}
              </label>
              <input
                type="text"
                id="address"
                name="address"
                style={{ color: "black" }}
                value={formData.address}
                onChange={handleChange}
                required
                placeholder={translations[language].addressLabel}
              />
            </div>

            <div className="form-group">
              <label htmlFor="address_ta">
                {translations[language].addressTamilLabel}
              </label>
              <input
                type="text"
                id="address_ta"
                name="address_ta"
                style={{ color: "black" }}
                ref={addressTaInputRef}
                value={formData.address_ta}
                onChange={handleChange}
                required
                placeholder={translations[language].addressTamilLabel}
              />
              {isManualEdit.address_ta && (
                <small className="manual-edit-notice">
                  {translations[language].manualEditNotice}
                </small>
              )}
            </div>

            {/* GST */}
            <div className="form-group">
              <label htmlFor="gst_number">
                {translations[language].gstLabel}
              </label>
              <input
                type="text"
                id="gst_number"
                name="gst_number"
                style={{ color: "black" }}
                value={formData.gst_number}
                onChange={handleChange}
                placeholder={translations[language].gstLabel}
              />
            </div>

            {/* Branch (only for admins) */}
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
                    placeholder={translations[language].branchLabel}
                  />
                </div>
              )}

            {/* Buttons */}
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

export default Vendoradd;
