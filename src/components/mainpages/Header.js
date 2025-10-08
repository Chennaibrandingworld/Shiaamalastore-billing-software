import React, { useState, useEffect, useRef, useContext } from "react";
import { Menu, User, ChevronDown, LogOut, BookCopy } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { LanguageContext } from "../../LanguageContext"; // Make sure to create this context
import "./Header.css";

const Header = ({
  isCollapsed,
  setIsCollapsed,
  isMobile,
  isMobileSidebarVisible,
}) => {
  const { language, toggleLanguage } = useContext(LanguageContext);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [userData, setUserData] = useState({
    username: "",
    email: "",
    mobile: "",
  });
  const [loading, setLoading] = useState(true);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  // Translations
  const translations = {
    en: {
      menu: "Menu",
      close: "Close",
      profile: "Profile",

      logout: "Logout",
      loading: "Loading...",
      english: "English",
      tamil: "தமிழ்",
    },
    ta: {
      menu: "பட்டியல்",
      close: "மூடு",
      profile: "சுயவிவரம்",

      logout: "வெளியேறு",
      loading: "ஏற்றுகிறது...",
      english: "English",
      tamil: "தமிழ்",
    },
  };

  const toggleSidebar = () => {
    setIsCollapsed(!isCollapsed);
  };

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);
  useEffect(() => {
    const savedUser = JSON.parse(localStorage.getItem("user") || "{}");
    if (savedUser.username) {
      setUserData(savedUser);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    const accessToken = localStorage.getItem("access");
    if (!accessToken) {
      // Clear any remaining user data
      localStorage.removeItem("refresh");
      localStorage.removeItem("user");
      navigate("/login");
    }
  }, [navigate]);

  const handleLogout = async () => {
    try {
      const accessToken = localStorage.getItem("access");
      const response = await fetch(
        "https://bill.shiaamalastore.com/api/api/logout/",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${accessToken}`,
          },
          body: JSON.stringify({
            refresh: localStorage.getItem("refresh"),
          }),
        }
      );

      if (response.ok) {
        localStorage.removeItem("access");
        localStorage.removeItem("refresh");
        localStorage.removeItem("user");
        navigate("/login");
      } else {
        throw new Error("Logout failed");
      }
    } catch (error) {
      console.error("Logout error:", error);
      localStorage.removeItem("access");
      localStorage.removeItem("refresh");
      localStorage.removeItem("user");
      navigate("/login");
    }
  };

  return (
    <header className="admin-header">
      <div className="admin-brand">
        <div className="admin-logo">
          <img
            src="../../assets/sblogo.png"
            alt="Shiyamala Store logo"
            className="logo-image"
          />
        </div>
      </div>

      <div className="header-right">
        {/* Language Toggle Button */}
        <button
          className="language-toggle"
          onClick={toggleLanguage}
          aria-label={
            language === "en" ? "Switch to Tamil" : "Switch to English"
          }
        >
          {language === "en" ? translations.en.tamil : translations.ta.english}
        </button>

        {/* Menu Button */}
        <button className="menu-button" onClick={toggleSidebar}>
          <Menu size={24} />
          {isMobile && (
            <span>
              {isMobileSidebarVisible
                ? translations[language].close
                : translations[language].menu}
            </span>
          )}
        </button>

        {/* Profile Dropdown */}
        <div className="profile-dropdown-container" ref={dropdownRef}>
          <button className="profile-button" onClick={toggleDropdown}>
            <div className="profile-icon">
              <User size={20} />
            </div>
            <span className="username">
              {loading ? translations[language].loading : userData.username}
            </span>
            <ChevronDown
              size={16}
              className={`dropdown-icon ${isDropdownOpen ? "open" : ""}`}
            />
          </button>

          <div className={`dropdown-menu ${isDropdownOpen ? "show" : ""}`}>
            <div className="dropdown-header">
              <div className="profile-icon-large">
                <User size={24} />
              </div>
              <div className="user-info">
                <div className="user-name">
                  {userData.name || userData.username}
                </div>
                <div className="user-email">{userData.role}</div>
              </div>
            </div>
            <div className="dropdown-divider"></div>
            <a href="/profile" className="dropdown-item">
              <User size={16} className="dropdown-item-icon" />
              <span>{translations[language].profile}</span>
            </a>

            <button className="dropdown-item" onClick={handleLogout}>
              <LogOut size={16} className="dropdown-item-icon" />
              <span>{translations[language].logout}</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
