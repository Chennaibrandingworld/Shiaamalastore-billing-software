import React, { useState, useEffect, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import "../../Authpages/Auth.css";
import Header from "../../mainpages/Header";
import Sidenav from "../../mainpages/Sidenav";
import { LanguageContext } from "../../../LanguageContext";

const Useredit = () => {
  // Get user ID and branch ID from URL parameters
  const { userId, branchId } = useParams();
  const navigate = useNavigate();

  // Layout state
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileView, setIsMobileView] = useState(false);
  const [isMobileSidebarVisible, setIsMobileSidebarVisible] = useState(false);
  const { language } = useContext(LanguageContext);

  // Form state
  const [formData, setFormData] = useState({
    username: "",
    first_name: "",
    last_name: "",
    email: "",
    phone: "",
    password: "",
    role: "salesperson",
    branch: "",
    is_active: true,
  });

  const [branches, setBranches] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);

  // Translations
  const translations = {
    en: {
      title: "Edit User",
      usernameLabel: "Username",
      firstNameLabel: "First Name",
      lastNameLabel: "Last Name",
      emailLabel: "Email",
      phoneLabel: "Phone",
      passwordLabel: "Password (leave blank to keep current)",
      roleLabel: "Role",
      roleOptions: {
        admin: "Admin",
        salesperson: "Salesperson",
      },
      branchLabel: "Branch",
      selectBranch: "Select Branch",
      activeLabel: "Active",
      submitButton: "Update User",
      loadingText: "Updating...",
      successTitle: "Success!",
      successText: "User updated successfully",
      errorTitle: "Error",
      requiredField: "This field is required",
      updateFailed: "Update failed. Please try again.",
      unexpectedError: "An unexpected error occurred.",
      fetchError: "Failed to fetch user details",
    },
    ta: {
      title: "பயனரை திருத்து",
      usernameLabel: "பயனர்பெயர்",
      firstNameLabel: "முதல் பெயர்",
      lastNameLabel: "கடைசி பெயர்",
      emailLabel: "மின்னஞ்சல்",
      phoneLabel: "தொலைபேசி",
      passwordLabel: "கடவுச்சொல் (தற்போதையதை வைத்திருக்க வெற்றிடமாக விடவும்)",
      roleLabel: "பங்கு",
      roleOptions: {
        admin: "நிர்வாகி",
        salesperson: "விற்பனையாளர்",
      },
      branchLabel: "கிளை",
      selectBranch: "கிளையைத் தேர்ந்தெடுக்கவும்",
      activeLabel: "செயலில்",
      submitButton: "பயனரை புதுப்பிக்கவும்",
      loadingText: "புதுப்பிக்கிறது...",
      successTitle: "வெற்றி!",
      successText: "பயனர் வெற்றிகரமாக புதுப்பிக்கப்பட்டது",
      errorTitle: "பிழை",
      requiredField: "இந்த புலம் தேவையானது",
      updateFailed: "புதுப்பித்தல் தோல்வியடைந்தது. மீண்டும் முயற்சிக்கவும்.",
      unexpectedError: "எதிர்பாராத பிழை ஏற்பட்டது.",
      fetchError: "பயனர் விவரங்களைப் பெறுவதில் தோல்வி",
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

  // Fetch branches and user details on component mount
  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("access");

        // Fetch branches
        const branchesResponse = await fetch(
          "https://bill.shiaamalastore.com/api/api/branch-list/",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (branchesResponse.ok) {
          const branchesData = await branchesResponse.json();
          setBranches(branchesData);
        } else {
          console.error("Failed to fetch branches");
        }

        // Fetch user details
        const userResponse = await fetch(
          `https://bill.shiaamalastore.com/api/api/user-detail/${branchId}/${userId}/`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (userResponse.ok) {
          const userData = await userResponse.json();
          setFormData({
            username: userData.username,
            first_name: userData.first_name,
            last_name: userData.last_name,
            email: userData.email,
            phone: userData.phone,
            password: "", // Password is not returned in the response
            role: userData.role,
            branch: userData.branch,
            is_active: userData.is_active,
          });
        } else {
          console.error("Failed to fetch user details");
          Swal.fire({
            title: translations[language].errorTitle,
            text: translations[language].fetchError,
            icon: "error",
            confirmButtonText: "OK",
          }).then(() => {
            navigate(-1); // Go back on error
          });
        }
      } catch (error) {
        console.error("Error fetching data:", error);
        Swal.fire({
          title: translations[language].errorTitle,
          text: translations[language].unexpectedError,
          icon: "error",
          confirmButtonText: "OK",
        }).then(() => {
          navigate(-1); // Go back on error
        });
      } finally {
        setFetching(false);
      }
    };

    fetchData();
  }, [userId, branchId, language, navigate]);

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
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const payload = {
      first_name: formData.first_name,
      last_name: formData.last_name,
      email: formData.email,
      phone: formData.phone,
      role: formData.role,
      is_active: formData.is_active,
    };

    // Only include password if it's not empty
    if (formData.password) {
      payload.password = formData.password;
    }

    if (formData.role === "salesperson") {
      payload.branch = formData.branch;
    }

    try {
      const token = localStorage.getItem("access");
      const response = await fetch(
        `https://bill.shiaamalastore.com/api/api/register/edit/${userId}/`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(payload),
        }
      );

      const data = await response.json();

      if (response.ok) {
        Swal.fire({
          title: translations[language].successTitle,
          text: `${translations[language].successText}`,
          icon: "success",
          confirmButtonText: "OK",
        }).then(() => {
          navigate(-1); // Go back after successful update
        });
      } else {
        let errorMessage = translations[language].updateFailed;
        if (data.email) errorMessage = data.email[0];
        else if (data.non_field_errors) errorMessage = data.non_field_errors[0];

        Swal.fire({
          title: translations[language].errorTitle,
          text: errorMessage,
          icon: "error",
          confirmButtonText: "OK",
        });
      }
    } catch (error) {
      console.error("Update error:", error);
      Swal.fire({
        title: translations[language].errorTitle,
        text: translations[language].unexpectedError,
        icon: "error",
        confirmButtonText: "OK",
      });
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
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
          <div className="loading-container">
            <p>Loading user data...</p>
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
        <div className="register-container">
          <div className="register-card">
            <h2 className="register-title">{translations[language].title}</h2>

            <form onSubmit={handleSubmit} className="register-form">
              <div className="form-group">
                <label>{translations[language].usernameLabel}</label>
                <input
                  type="text"
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                  style={{ color: "black" }}
                  disabled // Username should not be editable
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>{translations[language].firstNameLabel}</label>
                  <input
                    type="text"
                    name="first_name"
                    value={formData.first_name}
                    onChange={handleChange}
                    style={{ color: "black" }}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>{translations[language].lastNameLabel}</label>
                  <input
                    type="text"
                    name="last_name"
                    value={formData.last_name}
                    onChange={handleChange}
                    style={{ color: "black" }}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label>{translations[language].emailLabel}</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  style={{ color: "black" }}
                  required
                />
              </div>

              <div className="form-group">
                <label>{translations[language].phoneLabel}</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  style={{ color: "black" }}
                  required
                />
              </div>

              <div className="form-group">
                <label>{translations[language].passwordLabel}</label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  style={{ color: "black" }}
                  placeholder="Enter new password (optional)"
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>{translations[language].roleLabel}</label>
                  <select
                    name="role"
                    value={formData.role}
                    onChange={handleChange}
                    required
                  >
                    {Object.entries(translations[language].roleOptions).map(
                      ([value, label]) => (
                        <option key={value} value={value}>
                          {label}
                        </option>
                      )
                    )}
                  </select>
                </div>

                <div className="form-group">
                  <label>{translations[language].activeLabel}</label>
                  <div className="checkbox-container">
                    <input
                      type="checkbox"
                      name="is_active"
                      checked={formData.is_active}
                      onChange={handleChange}
                      style={{ color: "black" }}
                    />
                  </div>
                </div>
              </div>

              {formData.role === "salesperson" && (
                <div className="form-group">
                  <label>{translations[language].branchLabel}</label>
                  <select
                    name="branch"
                    value={formData.branch}
                    onChange={handleChange}
                    required
                  >
                    <option value="">
                      {translations[language].selectBranch}
                    </option>
                    {branches.map((branch) => (
                      <option key={branch.id} value={branch.id}>
                        {branch.name} - {branch.location}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <button type="submit" className="submit-btn" disabled={loading}>
                {loading
                  ? translations[language].loadingText
                  : translations[language].submitButton}
              </button>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Useredit;
