import React, { useEffect, useState, useContext } from "react";
import Header from "../mainpages/Header";
import Sidenav from "../mainpages/Sidenav";
import "./Profile.css";
import { LanguageContext } from "../../LanguageContext";
import Swal from "sweetalert2";

const Profile = () => {
  // Layout state
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileView, setIsMobileView] = useState(false);
  const [isMobileSidebarVisible, setIsMobileSidebarVisible] = useState(false);

  // Profile state
  const [profileData, setProfileData] = useState({
    username: "",
    first_name: "",
    last_name: "",
    email: "",
    phone: "",
    role: "",
    is_active: false,
    branch_id: "",
    branch_name: "",
  });
  const [loading, setLoading] = useState(true);
  const { language } = useContext(LanguageContext);

  // Translations
  const translations = {
    en: {
      title: "My Profile",
      username: "Username",
      firstName: "First Name",
      lastName: "Last Name",
      email: "Email",
      phone: "Phone",
      role: "Role",
      status: "Status",
      branch: "Branch",
      active: "Active",
      inactive: "Inactive",
      loading: "Loading profile...",
      errorTitle: "Error",
      fetchError: "Failed to load profile data",
      editProfile: "Edit Profile",
    },
    ta: {
      title: "எனது சுயவிவரம்",
      username: "பயனர்பெயர்",
      firstName: "முதல் பெயர்",
      lastName: "கடைசி பெயர்",
      email: "மின்னஞ்சல்",
      phone: "தொலைபேசி",
      role: "பங்கு",
      status: "நிலை",
      branch: "கிளை",
      active: "செயலில்",
      inactive: "செயலற்ற",
      loading: "சுயவிவரத்தை ஏற்றுகிறது...",
      errorTitle: "பிழை",
      fetchError: "சுயவிவர தரவை ஏற்ற முடியவில்லை",
      editProfile: "சுயவிவரத்தை திருத்து",
    },
  };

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

  // Fetch profile data
  useEffect(() => {
    const fetchProfileData = async () => {
      try {
        const token = localStorage.getItem("access");
        const userId = JSON.parse(localStorage.getItem("user")).id;
        const branchId = localStorage.getItem("branch_id") || "";

        const response = await fetch(
          `https://bill.shiaamalastore.com/api/api/profile/${userId}/branch_id=${branchId}/`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (response.ok) {
          const data = await response.json();
          setProfileData(data);
        } else {
          throw new Error(translations[language].fetchError);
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

    fetchProfileData();
  }, [language]);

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
        <div className="profile-container">
          <h1 className="profile-title">{translations[language].title}</h1>

          {loading ? (
            <div className="loading-indicator">
              {translations[language].loading}
            </div>
          ) : (
            <div className="profile-card">
              <div className="profile-details">
                <div className="profile-row">
                  <span className="profile-label">
                    {translations[language].username}:
                  </span>
                  <span className="profile-value">{profileData.username}</span>
                </div>
                <div className="profile-row">
                  <span className="profile-label">
                    {translations[language].firstName}:
                  </span>
                  <span className="profile-value">
                    {profileData.first_name}
                  </span>
                </div>
                <div className="profile-row">
                  <span className="profile-label">
                    {translations[language].lastName}:
                  </span>
                  <span className="profile-value">{profileData.last_name}</span>
                </div>
                <div className="profile-row">
                  <span className="profile-label">
                    {translations[language].email}:
                  </span>
                  <span className="profile-value">{profileData.email}</span>
                </div>
                <div className="profile-row">
                  <span className="profile-label">
                    {translations[language].phone}:
                  </span>
                  <span className="profile-value">{profileData.phone}</span>
                </div>
                <div className="profile-row">
                  <span className="profile-label">
                    {translations[language].role}:
                  </span>
                  <span className="profile-value">{profileData.role}</span>
                </div>
                <div className="profile-row">
                  <span className="profile-label">
                    {translations[language].status}:
                  </span>
                  <span
                    className={`status-badge ${
                      profileData.is_active ? "active" : "inactive"
                    }`}
                  >
                    {profileData.is_active
                      ? translations[language].active
                      : translations[language].inactive}
                  </span>
                </div>
                <div className="profile-row">
                  <span className="profile-label">
                    {translations[language].branch}:
                  </span>
                  <span className="profile-value">
                    {profileData.branch_name} (ID: {profileData.branch_id})
                  </span>
                </div>
              </div>

              {/* <button className="edit-profile-btn">
                {translations[language].editProfile}
              </button> */}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Profile;
