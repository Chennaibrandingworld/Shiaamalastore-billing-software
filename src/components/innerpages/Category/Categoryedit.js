// import React, { useEffect, useState, useContext, useRef } from "react";
// import { useNavigate, useParams } from "react-router-dom";
// import Swal from "sweetalert2";
// import Header from "../../mainpages/Header";
// import Sidenav from "../../mainpages/Sidenav";
// import { LanguageContext } from "../../../LanguageContext";
// import "./Category.css";

// const Categoryedit = () => {
//   /* Layout state */
//   const [isCollapsed, setIsCollapsed] = useState(false);
//   const [isMobileView, setIsMobileView] = useState(false);
//   const [isMobileSidebarVisible, setIsMobileSidebarVisible] = useState(false);

//   /* Form state */
//   const { branchId, categoryId } = useParams();
//   const navigate = useNavigate();
//   const { language } = useContext(LanguageContext);

//   const [formData, setFormData] = useState({
//     name: "",
//     name_ta: "",
//     is_active: true,
//     branch: branchId || localStorage.getItem("branch_id") || "",
//   });

//   const [loading, setLoading] = useState(false);
//   const [isManualEdit, setIsManualEdit] = useState(false);
//   const [initialDataLoaded, setInitialDataLoaded] = useState(false);

//   const nameInputRef = useRef(null);
//   const nameTaInputRef = useRef(null);

//   /* Translations */
//   const t = {
//     en: {
//       title: "Edit Category",
//       nameLabel: "Category Name (English)",
//       nameTamilLabel: "Category Name (Tamil)",
//       activeLabel: "Active",
//       branchLabel: "Branch ID",
//       submitButton: "Update Category",
//       cancelButton: "Cancel",
//       loadingText: "Updating...",
//       successTitle: "Success!",
//       successText: "Category updated successfully",
//       errorTitle: "Error",
//       requiredField: "This field is required",
//       translationError: "Translation failed. Please enter manually.",
//       fetchError: "Failed to load category details",
//     },
//     ta: {
//       title: "வகையை திருத்து",
//       nameLabel: "வகை பெயர் (ஆங்கிலம்)",
//       nameTamilLabel: "வகை பெயர் (தமிழ்)",
//       activeLabel: "செயலில்",
//       branchLabel: "கிளை ஐடி",
//       submitButton: "வகையை புதுப்பிக்கவும்",
//       cancelButton: "ரத்து செய்",
//       loadingText: "புதுப்பிக்கிறது...",
//       successTitle: "வெற்றி!",
//       successText: "வகை வெற்றிகரமாக புதுப்பிக்கப்பட்டது",
//       errorTitle: "பிழை",
//       requiredField: "இந்த புலம் தேவையானது",
//       translationError: "மொழிபெயர்ப்பு தோல்வியுற்றது. கைமுறையாக உள்ளிடவும்.",
//       fetchError: "வகை விவரங்களை ஏற்ற முடியவில்லை",
//     },
//   }[language];

//   /* Translation function */
//   const translateToTamil = async (text) => {
//     if (!text || isManualEdit || !initialDataLoaded) return;
//     try {
//       const res = await fetch(
//         `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=ta&dt=t&q=${encodeURIComponent(
//           text
//         )}`
//       );
//       if (!res.ok) throw new Error("Translation API error");
//       const json = await res.json();
//       const translated = json[0]?.map((x) => x[0]).join("");
//       if (translated) setFormData((p) => ({ ...p, name_ta: translated }));
//     } catch (err) {
//       console.error(err);
//       Swal.fire({
//         title: t.errorTitle,
//         text: t.translationError,
//         icon: "warning",
//       });
//     }
//   };

//   const debounce = (fn, ms) => {
//     let timer;
//     return (...a) => {
//       clearTimeout(timer);
//       timer = setTimeout(() => fn(...a), ms);
//     };
//   };
//   const debouncedTranslate = debounce(translateToTamil, 500);

//   /* Effects */
//   useEffect(() => {
//     const onResize = () => {
//       const mobile = window.innerWidth <= 768;
//       setIsMobileView(mobile);
//       if (mobile) setIsCollapsed(false);
//       else setIsMobileSidebarVisible(false);
//     };
//     window.addEventListener("resize", onResize);
//     onResize();
//     return () => window.removeEventListener("resize", onResize);
//   }, []);

//   // Load current category
//   useEffect(() => {
//     const fetchCategoryData = async () => {
//       try {
//         const token = localStorage.getItem("access");
//         const url = `https://bill.shiaamalastore.com/api/api/category-list/branch_id=${branchId}/category_id=${categoryId}/`;

//         const response = await fetch(url, {
//           method: "GET",
//           headers: {
//             "Content-Type": "application/json",
//             Authorization: `Bearer ${token}`,
//           },
//         });

//         if (!response.ok) {
//           const errorData = await response.json();
//           throw new Error(errorData.detail || t.fetchError);
//         }

//         const data = await response.json();

//         setFormData({
//           name: data.name || "",
//           name_ta: data.name_ta || "",
//           is_active: data.is_active !== undefined ? data.is_active : true,
//           branch:
//             data.branch || branchId || localStorage.getItem("branch_id") || "",
//         });

//         setInitialDataLoaded(true);
//       } catch (err) {
//         console.error("Fetch error:", err);
//         Swal.fire({
//           title: t.errorTitle,
//           text: err.message || t.fetchError,
//           icon: "error",
//         }).then(() => navigate("/categorylist"));
//       }
//     };

//     fetchCategoryData();
//   }, [branchId, categoryId, navigate, t]);

//   // Translate when English name changes
//   useEffect(() => {
//     if (formData.name && initialDataLoaded) {
//       debouncedTranslate(formData.name);
//     }
//   }, [formData.name, initialDataLoaded]);

//   /* Handlers */
//   const toggleSidebar = () => {
//     if (isMobileView) setIsMobileSidebarVisible((p) => !p);
//     else setIsCollapsed((p) => !p);
//   };

//   const closeMobileSidebar = () => setIsMobileSidebarVisible(false);

//   const handleChange = (e) => {
//     const { name, value, type, checked } = e.target;
//     setFormData((p) => ({
//       ...p,
//       [name]: type === "checkbox" ? checked : value,
//     }));

//     if (
//       name === "name_ta" &&
//       document.activeElement === nameTaInputRef.current
//     ) {
//       setIsManualEdit(true);
//     }

//     if (name === "name") setIsManualEdit(false);
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!formData.name) {
//       Swal.fire({ title: t.errorTitle, text: t.requiredField, icon: "error" });
//       return;
//     }

//     setLoading(true);
//     try {
//       const token = localStorage.getItem("access");
//       const url = `https://bill.shiaamalastore.com/api/api/category-edit/${branchId}/${categoryId}/`;

//       const response = await fetch(url, {
//         method: "PUT",
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: `Bearer ${token}`,
//         },
//         body: JSON.stringify({
//           name: formData.name,
//           name_ta: formData.name_ta,
//           is_active: formData.is_active,
//           branch: formData.branch,
//         }),
//       });

//       if (!response.ok) {
//         const errorData = await response.json();
//         throw new Error(errorData.detail || "Failed to update category");
//       }

//       Swal.fire({
//         title: t.successTitle,
//         text: t.successText,
//         icon: "success",
//       }).then(() => navigate("/categorylist"));
//     } catch (err) {
//       console.error("Update error:", err);
//       Swal.fire({
//         title: t.errorTitle,
//         text: err.message,
//         icon: "error",
//       });
//     } finally {
//       setLoading(false);
//     }
//   };

//   /* Render */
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
//         <div className="category-add-container">
//           <h1 className="page-title">{t.title}</h1>

//           {initialDataLoaded ? (
//             <form onSubmit={handleSubmit} className="category-form">
//               {/* English name */}
//               <div className="form-group">
//                 <label htmlFor="name">{t.nameLabel}</label>
//                 <input
//                   id="name"
//                   name="name"
//                   style={{ color: "black" }}
//                   ref={nameInputRef}
//                   value={formData.name}
//                   onChange={handleChange}
//                   placeholder={t.nameLabel}
//                   required
//                 />
//               </div>

//               {/* Tamil name */}
//               <div className="form-group">
//                 <label htmlFor="name_ta">{t.nameTamilLabel}</label>
//                 <input
//                   id="name_ta"
//                   name="name_ta"
//                   style={{ color: "black" }}
//                   ref={nameTaInputRef}
//                   value={formData.name_ta}
//                   onChange={handleChange}
//                   placeholder={t.nameTamilLabel}
//                 />
//                 {isManualEdit && (
//                   <small className="manual-edit-notice">
//                     {language === "en"
//                       ? "Manual edit mode - translation disabled"
//                       : "கைமுறை திருத்தம் - மொழிபெயர்ப்பு முடக்கப்பட்டது"}
//                   </small>
//                 )}
//               </div>

//               {/* Active toggle */}
//               <div className="form-group checkbox-group">
//                 <input
//                   type="checkbox"
//                   id="is_active"
//                   name="is_active"
//                   checked={formData.is_active}
//                   onChange={handleChange}
//                 />
//                 <label htmlFor="is_active">{t.activeLabel}</label>
//               </div>

//               {/* Branch (only for admins) */}
//               {localStorage.getItem("user") &&
//                 JSON.parse(localStorage.getItem("user")).role === "admin" && (
//                   <div className="form-group">
//                     <label htmlFor="branch">{t.branchLabel}</label>
//                     <input
//                       id="branch"
//                       name="branch"
//                       value={formData.branch}
//                       onChange={handleChange}
//                       placeholder={t.branchLabel}
//                       required
//                       readOnly
//                     />
//                   </div>
//                 )}

//               {/* Buttons */}
//               <div className="form-actions">
//                 <button type="submit" className="submit-btn" disabled={loading}>
//                   {loading ? t.loadingText : t.submitButton}
//                 </button>
//                 <button
//                   type="button"
//                   className="cancel-btn"
//                   onClick={() => navigate(-1)}
//                 >
//                   {t.cancelButton}
//                 </button>
//               </div>
//             </form>
//           ) : (
//             <div className="loading-indicator">Loading category data...</div>
//           )}
//         </div>
//       </main>
//     </div>
//   );
// };

// export default Categoryedit;

import React, { useEffect, useState, useContext, useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Swal from "sweetalert2";
import Header from "../../mainpages/Header";
import Sidenav from "../../mainpages/Sidenav";
import { LanguageContext } from "../../../LanguageContext";
import "./Category.css";

const Categoryedit = () => {
  /* Layout state */
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileView, setIsMobileView] = useState(false);
  const [isMobileSidebarVisible, setIsMobileSidebarVisible] = useState(false);

  /* Form state */
  const { branchId, categoryId } = useParams();
  const navigate = useNavigate();
  const { language } = useContext(LanguageContext);

  const [formData, setFormData] = useState({
    name: "",
    name_ta: "",
    is_active: true,
    branch: branchId || localStorage.getItem("branch_id") || "",
  });

  const [loading, setLoading] = useState(false);
  const [isManualEdit, setIsManualEdit] = useState(false);
  const [initialDataLoaded, setInitialDataLoaded] = useState(false);

  const nameInputRef = useRef(null);
  const nameTaInputRef = useRef(null);

  /* Translations - Move outside component or use useMemo */
  const getTranslations = (lang) =>
    ({
      en: {
        title: "Edit Category",
        nameLabel: "Category Name (English)",
        nameTamilLabel: "Category Name (Tamil)",
        activeLabel: "Active",
        branchLabel: "Branch ID",
        submitButton: "Update Category",
        cancelButton: "Cancel",
        loadingText: "Updating...",
        successTitle: "Success!",
        successText: "Category updated successfully",
        errorTitle: "Error",
        requiredField: "This field is required",
        translationError: "Translation failed. Please enter manually.",
        fetchError: "Failed to load category details",
      },
      ta: {
        title: "வகையை திருத்து",
        nameLabel: "வகை பெயர் (ஆங்கிலம்)",
        nameTamilLabel: "வகை பெயர் (தமிழ்)",
        activeLabel: "செயலில்",
        branchLabel: "கிளை ஐடி",
        submitButton: "வகையை புதுப்பிக்கவும்",
        cancelButton: "ரத்து செய்",
        loadingText: "புதுப்பிக்கிறது...",
        successTitle: "வெற்றி!",
        successText: "வகை வெற்றிகரமாக புதுப்பிக்கப்பட்டது",
        errorTitle: "பிழை",
        requiredField: "இந்த புலம் தேவையானது",
        translationError: "மொழிபெயர்ப்பு தோல்வியுற்றது. கைமுறையாக உள்ளிடவும்.",
        fetchError: "வகை விவரங்களை ஏற்ற முடியவில்லை",
      },
    }[lang]);

  /* Translation function */
  const translateToTamil = async (text) => {
    if (!text || isManualEdit || !initialDataLoaded) return;
    try {
      const res = await fetch(
        `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=ta&dt=t&q=${encodeURIComponent(
          text
        )}`
      );
      if (!res.ok) throw new Error("Translation API error");
      const json = await res.json();
      const translated = json[0]?.map((x) => x[0]).join("");
      if (translated) setFormData((p) => ({ ...p, name_ta: translated }));
    } catch (err) {
      console.error(err);
      const t = getTranslations(language);
      Swal.fire({
        title: t.errorTitle,
        text: t.translationError,
        icon: "warning",
      });
    }
  };

  const debounce = (fn, ms) => {
    let timer;
    return (...a) => {
      clearTimeout(timer);
      timer = setTimeout(() => fn(...a), ms);
    };
  };
  const debouncedTranslate = debounce(translateToTamil, 500);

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

  // Load current category - FIXED: Remove 't' from dependencies
  useEffect(() => {
    const fetchCategoryData = async () => {
      try {
        const token = localStorage.getItem("access");
        const url = `https://bill.shiaamalastore.com/api/api/category-list/branch_id=${branchId}/category_id=${categoryId}/`;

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

        setFormData({
          name: data.name || "",
          name_ta: data.name_ta || "",
          is_active: data.is_active !== undefined ? data.is_active : true,
          branch:
            data.branch || branchId || localStorage.getItem("branch_id") || "",
        });

        setInitialDataLoaded(true);
      } catch (err) {
        console.error("Fetch error:", err);
        const t = getTranslations(language);
        Swal.fire({
          title: t.errorTitle,
          text: err.message || t.fetchError,
          icon: "error",
        }).then(() => navigate("/categorylist"));
      }
    };

    // Only fetch if we have the required parameters and haven't loaded yet
    if (branchId && categoryId && !initialDataLoaded) {
      fetchCategoryData();
    }
  }, [branchId, categoryId, language, navigate, initialDataLoaded]); // Removed 't' from dependencies

  // Translate when English name changes
  useEffect(() => {
    if (formData.name && initialDataLoaded) {
      debouncedTranslate(formData.name);
    }
  }, [formData.name, initialDataLoaded]);

  /* Handlers */
  const toggleSidebar = () => {
    if (isMobileView) setIsMobileSidebarVisible((p) => !p);
    else setIsCollapsed((p) => !p);
  };

  const closeMobileSidebar = () => setIsMobileSidebarVisible(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((p) => ({
      ...p,
      [name]: type === "checkbox" ? checked : value,
    }));

    if (
      name === "name_ta" &&
      document.activeElement === nameTaInputRef.current
    ) {
      setIsManualEdit(true);
    }

    if (name === "name") setIsManualEdit(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const t = getTranslations(language);

    if (!formData.name) {
      Swal.fire({ title: t.errorTitle, text: t.requiredField, icon: "error" });
      return;
    }

    setLoading(true);
    try {
      const token = localStorage.getItem("access");
      const url = `https://bill.shiaamalastore.com/api/api/category-edit/${branchId}/${categoryId}/`;

      const response = await fetch(url, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          name: formData.name,
          name_ta: formData.name_ta,
          is_active: formData.is_active,
          branch: formData.branch,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || "Failed to update category");
      }

      Swal.fire({
        title: t.successTitle,
        text: t.successText,
        icon: "success",
      }).then(() => navigate("/categorylist"));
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
        <div className="category-add-container">
          <h1 className="page-title">{t.title}</h1>

          {initialDataLoaded ? (
            <form onSubmit={handleSubmit} className="category-form">
              {/* English name */}
              <div className="form-group">
                <label htmlFor="name">{t.nameLabel}</label>
                <input
                  id="name"
                  name="name"
                  style={{ color: "black" }}
                  ref={nameInputRef}
                  value={formData.name}
                  onChange={handleChange}
                  placeholder={t.nameLabel}
                  required
                />
              </div>

              {/* Tamil name */}
              <div className="form-group">
                <label htmlFor="name_ta">{t.nameTamilLabel}</label>
                <input
                  id="name_ta"
                  name="name_ta"
                  style={{ color: "black" }}
                  ref={nameTaInputRef}
                  value={formData.name_ta}
                  onChange={handleChange}
                  placeholder={t.nameTamilLabel}
                />
                {isManualEdit && (
                  <small className="manual-edit-notice">
                    {language === "en"
                      ? "Manual edit mode - translation disabled"
                      : "கைமுறை திருத்தம் - மொழிபெயர்ப்பு முடக்கப்பட்டது"}
                  </small>
                )}
              </div>

              {/* Active toggle */}
              <div className="form-group checkbox-group">
                <input
                  type="checkbox"
                  id="is_active"
                  name="is_active"
                  checked={formData.is_active}
                  onChange={handleChange}
                />
                <label htmlFor="is_active">{t.activeLabel}</label>
              </div>

              {/* Branch (only for admins) */}
              {localStorage.getItem("user") &&
                JSON.parse(localStorage.getItem("user")).role === "admin" && (
                  <div className="form-group">
                    <label htmlFor="branch">{t.branchLabel}</label>
                    <input
                      id="branch"
                      name="branch"
                      value={formData.branch}
                      onChange={handleChange}
                      placeholder={t.branchLabel}
                      required
                      readOnly
                    />
                  </div>
                )}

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
            <div className="loading-indicator">Loading category data...</div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Categoryedit;
