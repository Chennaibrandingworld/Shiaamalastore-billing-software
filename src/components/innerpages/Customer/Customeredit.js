import React, { useEffect, useState, useContext, useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Swal from "sweetalert2";
import Header from "../../mainpages/Header";
import Sidenav from "../../mainpages/Sidenav";
import { LanguageContext } from "../../../LanguageContext";
import "./Customer.css";

const Customeredit = () => {
  // Layout state
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileView, setIsMobileView] = useState(false);
  const [isMobileSidebarVisible, setIsMobileSidebarVisible] = useState(false);

  // Form state
  const { branchId, CustomerId } = useParams();
  const navigate = useNavigate();
  const { language } = useContext(LanguageContext);

  const [formData, setFormData] = useState({
    customer_type: "retail",
    name: "",
    name_ta: "",
    email: "",
    phone: "",
    address: "",
    address_ta: "",
    delivery_name: "",
    delivery_name_ta: "",
    delivery_address: "",
    delivery_address_ta: "",
    gst: "",
    branch_id: branchId || localStorage.getItem("branch_id") || "",
    same_as_billing: false,
  });

  const [loading, setLoading] = useState(false);
  const [initialDataLoaded, setInitialDataLoaded] = useState(false);
  const [isManualEdit, setIsManualEdit] = useState({
    name_ta: false,
    address_ta: false,
    delivery_name_ta: false,
    delivery_address_ta: false,
  });

  // Refs for Tamil fields
  const nameTaInputRef = useRef(null);
  const addressTaInputRef = useRef(null);
  const deliveryNameTaInputRef = useRef(null);
  const deliveryAddressTaInputRef = useRef(null);

  // Translations
  const translations = {
    en: {
      title: "Edit Customer",
      customerTypeLabel: "Customer Type",
      retail: "Retail",
      wholesale: "Wholesale",
      nameLabel: "Name (English)",
      nameTamilLabel: "Name (Tamil)",
      emailLabel: "Email",
      phoneLabel: "Phone",
      addressLabel: "Address (English)",
      addressTamilLabel: "Address (Tamil)",
      deliveryNameLabel: "Delivery Name (English)",
      deliveryNameTamilLabel: "Delivery Name (Tamil)",
      deliveryAddressLabel: "Delivery Address (English)",
      deliveryAddressTamilLabel: "Delivery Address (Tamil)",
      gstLabel: "GST Number",
      branchLabel: "Branch ID",
      submitButton: "Update Customer",
      cancelButton: "Cancel",
      loadingText: "Updating...",
      successTitle: "Success!",
      successText: "Customer updated successfully",
      errorTitle: "Error",
      requiredField: "This field is required",
      invalidEmail: "Please enter a valid email",
      invalidPhone: "Please enter a valid phone number",
      translationError: "Translation failed. Please enter manually.",
      manualEditNotice: "Manual edit mode - translation disabled",
      sameAsBilling: "Same as billing name & address",
      fetchError: "Failed to load customer details",
    },
    ta: {
      title: "வாடிக்கையாளரை திருத்து",
      customerTypeLabel: "வாடிக்கையாளர் வகை",
      retail: "சில்லறை",
      wholesale: "மொத்த விற்பனை",
      nameLabel: "பெயர் (ஆங்கிலம்)",
      nameTamilLabel: "பெயர் (தமிழ்)",
      emailLabel: "மின்னஞ்சல்",
      phoneLabel: "தொலைபேசி",
      addressLabel: "முகவரி (ஆங்கிலம்)",
      addressTamilLabel: "முகவரி (தமிழ்)",
      deliveryNameLabel: "டெலிவரி பெயர் (ஆங்கிலம்)",
      deliveryNameTamilLabel: "டெலிவரி பெயர் (தமிழ்)",
      deliveryAddressLabel: "டெலிவரி முகவரி (ஆங்கிலம்)",
      deliveryAddressTamilLabel: "டெலிவரி முகவரி (தமிழ்)",
      gstLabel: "ஜிஎஸ்டி எண்",
      branchLabel: "கிளை ஐடி",
      submitButton: "வாடிக்கையாளரை புதுப்பிக்கவும்",
      cancelButton: "ரத்து செய்",
      loadingText: "புதுப்பிக்கிறது...",
      successTitle: "வெற்றி!",
      successText: "வாடிக்கையாளர் வெற்றிகரமாக புதுப்பிக்கப்பட்டது",
      errorTitle: "பிழை",
      requiredField: "இந்த புலம் தேவையானது",
      invalidEmail: "சரியான மின்னஞ்சலை உள்ளிடவும்",
      invalidPhone: "சரியான தொலைபேசி எண்ணை உள்ளிடவும்",
      translationError: "மொழிபெயர்ப்பு தோல்வியுற்றது. கைமுறையாக உள்ளிடவும்.",
      manualEditNotice: "கைமுறை திருத்தம் - மொழிபெயர்ப்பு முடக்கப்பட்டது",
      sameAsBilling: "பில் செய்யும் பெயர் மற்றும் முகவரியைப் போலவே",
      fetchError: "வாடிக்கையாளர் விவரங்களை ஏற்ற முடியவில்லை",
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
    delivery_name: debounce(
      (text) => translateToTamil(text, "delivery_name"),
      500
    ),
    delivery_address: debounce(
      (text) => translateToTamil(text, "delivery_address"),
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

  // Load current customer data
  useEffect(() => {
    const fetchCustomerData = async () => {
      try {
        const token = localStorage.getItem("access");
        const url = `https://bill.shiaamalastore.com/api/api/customer/list/branch_id=${branchId}/`;

        const response = await fetch(url, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!response.ok) {
          throw new Error(translations[language].fetchError);
        }

        const data = await response.json();
        const customer = data.find((c) => c.id.toString() === CustomerId);

        if (customer) {
          setFormData({
            customer_type: customer.customer_type,
            name: customer.name,
            name_ta: customer.name_ta,
            email: customer.email,
            phone: customer.phone,
            address: customer.address,
            address_ta: customer.address_ta,
            delivery_name: customer.delivery_name,
            delivery_name_ta: customer.delivery_name_ta,
            delivery_address: customer.delivery_address,
            delivery_address_ta: customer.delivery_address_ta,
            gst: customer.gst || "",
            branch_id: customer.branch,
            same_as_billing: false, // Initialize as false
          });
          setInitialDataLoaded(true);
        } else {
          throw new Error("Customer not found");
        }
      } catch (err) {
        console.error("Fetch error:", err);
        Swal.fire({
          title: translations[language].errorTitle,
          text: err.message || translations[language].fetchError,
          icon: "error",
        }).then(() => navigate("/customerlist"));
      }
    };

    if (branchId && CustomerId && !initialDataLoaded) {
      fetchCustomerData();
    }
  }, [branchId, CustomerId, language, navigate, initialDataLoaded]);

  // Effect to handle translation when English fields change
  useEffect(() => {
    if (formData.name && initialDataLoaded) {
      setIsManualEdit((prev) => ({ ...prev, name_ta: false }));
      debouncedTranslate.name(formData.name);
    }
  }, [formData.name, initialDataLoaded]);

  useEffect(() => {
    if (formData.address && initialDataLoaded) {
      setIsManualEdit((prev) => ({ ...prev, address_ta: false }));
      debouncedTranslate.address(formData.address);
    }
  }, [formData.address, initialDataLoaded]);

  useEffect(() => {
    if (formData.delivery_name && initialDataLoaded) {
      setIsManualEdit((prev) => ({ ...prev, delivery_name_ta: false }));
      debouncedTranslate.delivery_name(formData.delivery_name);
    }
  }, [formData.delivery_name, initialDataLoaded]);

  useEffect(() => {
    if (formData.delivery_address && initialDataLoaded) {
      setIsManualEdit((prev) => ({ ...prev, delivery_address_ta: false }));
      debouncedTranslate.delivery_address(formData.delivery_address);
    }
  }, [formData.delivery_address, initialDataLoaded]);

  // Effect to handle "Same as billing" checkbox
  useEffect(() => {
    if (formData.same_as_billing && initialDataLoaded) {
      setFormData((prev) => ({
        ...prev,
        delivery_name: prev.name,
        delivery_name_ta: prev.name_ta,
        delivery_address: prev.address,
        delivery_address_ta: prev.address_ta,
      }));
      // Disable manual edit for Tamil fields when copying
      setIsManualEdit((prev) => ({
        ...prev,
        delivery_name_ta: false,
        delivery_address_ta: false,
      }));
    }
  }, [
    formData.same_as_billing,
    formData.name,
    formData.name_ta,
    formData.address,
    formData.address_ta,
    initialDataLoaded,
  ]);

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

    // Detect manual edit of Tamil fields
    if (name.endsWith("_ta")) {
      const field = name.replace("_ta", "");
      if (document.activeElement === e.target) {
        setIsManualEdit((prev) => ({ ...prev, [name]: true }));
      }
    }

    // If "Same as billing" is checked and billing fields change, update delivery fields
    if (
      formData.same_as_billing &&
      (name === "name" ||
        name === "name_ta" ||
        name === "address" ||
        name === "address_ta")
    ) {
      const field = name.replace("_ta", "");
      setFormData((prev) => ({
        ...prev,
        [`delivery_${field}`]: value,
        [`delivery_${field}_ta`]: name.endsWith("_ta")
          ? value
          : prev[`${field}_ta`],
      }));
    }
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

    if (!formData.phone || !/^\d{10}$/.test(formData.phone)) {
      Swal.fire(t.errorTitle, t.invalidPhone, "error");
      return false;
    }

    if (formData.customer_type === "wholesale" && !formData.gst) {
      Swal.fire(t.errorTitle, t.requiredField, "error");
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

      // Prepare request data based on customer type
      const requestData = {
        customer_type: formData.customer_type,
        name: formData.name,
        name_ta: formData.name_ta,
        email: formData.email,
        phone: formData.phone,
        address: formData.address,
        address_ta: formData.address_ta,
        delivery_name: formData.delivery_name,
        delivery_name_ta: formData.delivery_name_ta,
        delivery_address: formData.delivery_address,
        delivery_address_ta: formData.delivery_address_ta,
      };

      // Add GST only for wholesale customers
      if (formData.customer_type === "wholesale") {
        requestData.gst = formData.gst;
      }

      const response = await fetch(
        `https://bill.shiaamalastore.com/api/api/customer/edit/${branchId}/${CustomerId}/`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(requestData),
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || "Failed to update customer");
      }

      Swal.fire({
        title: translations[language].successTitle,
        text: translations[language].successText,
        icon: "success",
      }).then(() => navigate("/customerlist"));
    } catch (error) {
      console.error("Update error:", error);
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
        <div className="customer-add-container">
          <h1 className="page-title">{translations[language].title}</h1>

          {initialDataLoaded ? (
            <form onSubmit={handleSubmit} className="customer-form">
              {/* Customer Type */}
              <div className="form-group">
                <label>{translations[language].customerTypeLabel}</label>
                <div className="radio-group">
                  <label>
                    <input
                      type="radio"
                      name="customer_type"
                      value="retail"
                      checked={formData.customer_type === "retail"}
                      onChange={handleChange}
                    />
                    {translations[language].retail}
                  </label>
                  <label>
                    <input
                      type="radio"
                      name="customer_type"
                      value="wholesale"
                      checked={formData.customer_type === "wholesale"}
                      onChange={handleChange}
                    />
                    {translations[language].wholesale}
                  </label>
                </div>
              </div>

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
                <label htmlFor="email">
                  {translations[language].emailLabel}
                </label>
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

              {/* Phone */}
              <div className="form-group">
                <label htmlFor="phone">
                  {translations[language].phoneLabel}
                </label>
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

              {/* Delivery Section */}
              <div className="delivery-section">
                <div className="form-group checkbox-group">
                  <input
                    type="checkbox"
                    id="same_as_billing"
                    name="same_as_billing"
                    checked={formData.same_as_billing}
                    onChange={handleChange}
                  />
                  <label htmlFor="same_as_billing">
                    {translations[language].sameAsBilling}
                  </label>
                </div>

                {/* Delivery Name */}
                <div className="form-group">
                  <label htmlFor="delivery_name">
                    {translations[language].deliveryNameLabel}
                  </label>
                  <input
                    type="text"
                    id="delivery_name"
                    name="delivery_name"
                    style={{ color: "black" }}
                    value={formData.delivery_name}
                    onChange={handleChange}
                    required
                    placeholder={translations[language].deliveryNameLabel}
                    disabled={formData.same_as_billing}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="delivery_name_ta">
                    {translations[language].deliveryNameTamilLabel}
                  </label>
                  <input
                    type="text"
                    id="delivery_name_ta"
                    name="delivery_name_ta"
                    style={{ color: "black" }}
                    ref={deliveryNameTaInputRef}
                    value={formData.delivery_name_ta}
                    onChange={handleChange}
                    required
                    placeholder={translations[language].deliveryNameTamilLabel}
                    disabled={formData.same_as_billing}
                  />
                  {isManualEdit.delivery_name_ta && (
                    <small className="manual-edit-notice">
                      {translations[language].manualEditNotice}
                    </small>
                  )}
                </div>

                {/* Delivery Address */}
                <div className="form-group">
                  <label htmlFor="delivery_address">
                    {translations[language].deliveryAddressLabel}
                  </label>
                  <input
                    type="text"
                    id="delivery_address"
                    name="delivery_address"
                    style={{ color: "black" }}
                    value={formData.delivery_address}
                    onChange={handleChange}
                    required
                    placeholder={translations[language].deliveryAddressLabel}
                    disabled={formData.same_as_billing}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="delivery_address_ta">
                    {translations[language].deliveryAddressTamilLabel}
                  </label>
                  <input
                    type="text"
                    id="delivery_address_ta"
                    name="delivery_address_ta"
                    style={{ color: "black" }}
                    ref={deliveryAddressTaInputRef}
                    value={formData.delivery_address_ta}
                    onChange={handleChange}
                    required
                    placeholder={
                      translations[language].deliveryAddressTamilLabel
                    }
                    disabled={formData.same_as_billing}
                  />
                  {isManualEdit.delivery_address_ta && (
                    <small className="manual-edit-notice">
                      {translations[language].manualEditNotice}
                    </small>
                  )}
                </div>
              </div>

              {/* GST (only for wholesale) */}
              {formData.customer_type === "wholesale" && (
                <div className="form-group">
                  <label htmlFor="gst">{translations[language].gstLabel}</label>
                  <input
                    type="text"
                    id="gst"
                    name="gst"
                    style={{ color: "black" }}
                    value={formData.gst}
                    onChange={handleChange}
                    required={formData.customer_type === "wholesale"}
                    placeholder={translations[language].gstLabel}
                  />
                </div>
              )}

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
                      readOnly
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
          ) : (
            <div className="loading-indicator">Loading customer data...</div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Customeredit;
