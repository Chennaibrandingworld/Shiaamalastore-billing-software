import React, { useContext, useState } from "react";
import {
  Layout,
  Users,
  BookOpen,
  LogOut,
  ChevronDown,
  ChevronUp,
  FolderPlus,
  List,
  Home,
  Box,
  Layers,
  ShoppingCart,
  FileText,
  PieChart,
  Truck,
  CreditCard,
  UserPlus,
  Bookmark,
  FilePlus,
  FileMinus,
  DollarSign,
} from "lucide-react";
import { LanguageContext } from "../../LanguageContext";
import "./Sidenav.css";
import { useNavigate } from "react-router-dom";

const Sidenav = ({
  isCollapsed,
  isMobileVisible,
  closeMobileSidebar,
  activeItem = "dashboard",
}) => {
  const { language } = useContext(LanguageContext);
  const navigate = useNavigate();
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);
  const [isProductOpen, setIsProductOpen] = useState(false);
  const [isInventoryOpen, setIsInventoryOpen] = useState(false);
  const [isCustomerOpen, setIsCustomerOpen] = useState(false);
  const [isBillingOpen, setIsBillingOpen] = useState(false);
  const [issalesreportOpen, setIssalesreportOpen] = useState(false);
  const [isVendorOpen, setIsVendorOpen] = useState(false);
  const [isVendorBillOpen, setIsVendorBillOpen] = useState(false);
  const [isVendorReportOpen, setIsVendorReportOpen] = useState(false);
  // Get user role from localStorage
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const isAdmin = user.role === "admin";

  // Translations for sidebar items
  const translations = {
    en: {
      dashboard: "Dashboard",
      users: "Users",
      login: "Login",
      register: "Register",
      categories: "Categories",
      categoryadd: "Add Category",
      categorylist: "Category List",
      products: "Products",
      productadd: "Add Product",
      productlist: "Product List",
      report: "Report",
      courses: "Courses",
      logout: "Logout",
      Inventory: "Inventory",
      inventoryadd: "Add Inventory",
      inventorylist: "Inventory List",
      userlist: "User List",
      customers: "Customers",
      customeradd: "Add Customer",
      customerlist: "Customer List",
      billing: "Billing",
      billadd: "Add Bill",
      billlist: "Bill List",
      customerreport: "Customer Report",
      salesreport: "Sales Report",
      vendoradd: "Add Vendor",
      vendorlist: "Vendor List",
      vendors: "Vendors",
      vendorbills: "Vendor Bills",
      vendorbilladd: "Add Vendor Bill",
      vendorbilllist: "Vendor Bill List",
      vendorpayment: "vendor Payment",
      vendorreports: "Vendor Reports",
      vendorreport: "Vendor Report",
      customsalesreport: "Custom Sales Report",
    },
    ta: {
      dashboard: "டாஷ்போர்டு",
      users: "பயனர்கள்",
      login: "உள்நுழைய",
      register: "பதிவு செய்க",
      categories: "வகைகள்",
      categoryadd: "வகையைச் சேர்க்கவும்",
      categorylist: "வகை பட்டியல்",
      products: "தயாரிப்புகள்",
      productadd: "தயாரிப்பு சேர்க்க",
      productlist: "தயாரிப்பு பட்டியல்",
      report: "அறிக்கை",
      courses: "படிப்புகள்",
      logout: "வெளியேறு",
      Inventory: "இன்வென்டரி",
      inventoryadd: "இன்வென்டரி சேர்க்க",
      inventorylist: "இன்வென்டரி பட்டியல்",
      userlist: "பயனர் பட்டியல்",
      customers: "வாடிக்கையாளர்கள்",
      customeradd: "வாடிக்கையாளர் சேர்க்க",
      customerlist: "வாடிக்கையாளர் பட்டியல்",
      billing: "பில்லிங்",
      billadd: "பில் சேர்க்க",
      billlist: "பில் பட்டியல்",
      customerreport: "வாடிக்கையாளர் அறிக்கை",
      salesreport: "விற்பனை அறிக்கை",
      vendoradd: "விற்பனையாளர் சேர்க்க",
      vendorlist: "விற்பனையாளர் பட்டியல்",
      vendors: "விற்பனையாளர்கள்",
      vendorbills: "விற்பனையாளர் பில்கள்",
      vendorbilladd: "விற்பனையாளர் பில் சேர்க்க",
      vendorbilllist: "விற்பனையாளர் பில் பட்டியல்",
      vendorpayment: "விற்பனையாளர் கட்டணம் உருவாக்கம்",
      vendorreports: "விற்பனையாளர் அறிக்கைகள்",
      vendorreport: "விற்பனையாளர் அறிக்கை",
      customsalesreport: "தனிப்பயன் விற்பனை அறிக்கை",
    },
  };

  const sidebarClasses = `admin-sidebar ${isCollapsed ? "collapsed" : ""} ${
    isMobileVisible ? "mobile-visible" : ""
  }`;

  const handleLinkClick = () => {
    if (window.innerWidth <= 768) {
      closeMobileSidebar();
    }
  };

  const handleNavigation = (path) => {
    navigate(path);
    handleLinkClick();
  };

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

  // Main menu items
  const mainMenuItems = [
    {
      icon: <Home size={20} className="icon" />, // Changed from Layout to Home
      label: translations[language].dashboard,
      href: "/home",
      id: "dashboard",
    },
  ];

  // Category submenu items
  const categoryItems = [
    {
      icon: <FolderPlus size={16} className="icon" />,
      label: translations[language].categoryadd,
      href: "/categoryadd",
      id: "categoryadd",
    },
    {
      icon: <List size={16} className="icon" />,
      label: translations[language].categorylist,
      href: "/categorylist",
      id: "categorylist",
    },
  ];

  const customerItems = [
    {
      icon: <UserPlus size={16} className="icon" />, // Changed icon
      label: translations[language].customeradd,
      href: "/customeradd",
      id: "customeradd",
    },
    {
      icon: <Users size={16} className="icon" />, // Changed icon
      label: translations[language].customerlist,
      href: "/customerlist",
      id: "customerlist",
    },
  ];

  const productItems = [
    {
      icon: <Box size={16} className="icon" />, // Changed icon
      label: translations[language].productadd,
      href: "/productadd",
      id: "productadd",
    },
    {
      icon: <List size={16} className="icon" />,
      label: translations[language].productlist,
      href: "/productlist",
      id: "productlist",
    },
  ];

  const inventoryItems = [
    {
      icon: <Layers size={16} className="icon" />, // Changed icon
      label: translations[language].inventoryadd,
      href: "/inventoryadd",
      id: "inventoryadd",
    },
    {
      icon: <List size={16} className="icon" />,
      label: translations[language].inventorylist,
      href: "/inventorylist",
      id: "inventorylist",
    },
  ];

  const billingItems = [
    {
      icon: <ShoppingCart size={16} className="icon" />, // Changed icon
      label: translations[language].billadd,
      href: "/billing",
      id: "billing",
    },
    {
      icon: <FileText size={16} className="icon" />, // Changed icon
      label: translations[language].billlist,
      href: "/billlist",
      id: "billlist",
    },
  ];

  // Admin items - only visible to admins
  const adminItems = isAdmin
    ? [
        {
          icon: <UserPlus size={16} className="icon" />, // Changed icon
          label: translations[language].register,
          href: "/register",
          id: "register",
        },
        {
          icon: <Users size={16} className="icon" />,
          label: translations[language].userlist,
          href: "/userlist",
          id: "userlist",
        },
      ]
    : [];

  const reportItems = [
    {
      icon: <PieChart size={16} className="icon" />, // Changed icon
      label: translations[language].customerreport,
      href: "/customerreport",
      id: "customerreport",
    },
    {
      icon: <FileText size={16} className="icon" />,
      label: translations[language].salesreport,
      href: "/salesreport",
      id: "salesreport",
    },
    {
      icon: <FilePlus size={16} className="icon" />, // New Icon
      label: translations[language].customsalesreport,
      href: "/customsalesreport",
      id: "customsalesreport",
    },
  ];

  const vendorItems = [
    {
      icon: <Truck size={16} className="icon" />, // Changed icon
      label: translations[language].vendoradd,
      href: "/vendoradd",
      id: "vendoradd",
    },
    {
      icon: <List size={16} className="icon" />,
      label: translations[language].vendorlist,
      href: "/vendorlist",
      id: "vendorlist",
    },
  ];

  const vendorBillItems = [
    {
      icon: <CreditCard size={16} className="icon" />, // Changed icon
      label: translations[language].vendorbilladd,
      href: "/vendorbillcreate",
      id: "vendorbillcreate",
    },
    {
      icon: <FileMinus size={16} className="icon" />, // Changed icon
      label: translations[language].vendorbilllist,
      href: "/vendorbilllist",
      id: "vendorbilllist",
    },
    {
      icon: <DollarSign size={16} className="icon" />, // Changed icon
      label: translations[language].vendorpayment,
      href: "/vendorpayment",
      id: "vendorpayment",
    },
  ];

  // Bottom menu items
  const bottomMenuItems = [
    {
      icon: <LogOut size={20} className="icon" />,
      label: translations[language].logout,
      onClick: handleLogout,
      id: "logout",
    },
  ];
  const vendorReportItems = [
    {
      icon: <PieChart size={16} className="icon" />,
      label: translations[language].vendorreport,
      href: "/vendorreport",
      id: "vendorreport",
    },
  ];

  return (
    <>
      {isMobileVisible && (
        <div
          className="sidebar-overlay active"
          onClick={closeMobileSidebar}
        ></div>
      )}
      <div className={sidebarClasses}>
        <nav className="sidebar-nav">
          {/* Main Menu Items */}
          {mainMenuItems.map((item) => (
            <div
              key={item.id}
              className={`nav-link ${activeItem === item.id ? "active" : ""}`}
              onClick={() => handleNavigation(item.href)}
            >
              {item.icon}
              <span>{item.label}</span>
            </div>
          ))}

          {/* Category Dropdown */}
          <div className="nav-dropdown">
            <div
              className={`nav-link ${isCategoryOpen ? "active" : ""}`}
              onClick={() => setIsCategoryOpen(!isCategoryOpen)}
            >
              <Bookmark size={20} className="icon" /> {/* Changed icon */}
              <span>{translations[language].categories}</span>
              {isCategoryOpen ? (
                <ChevronUp size={16} className="dropdown-icon" />
              ) : (
                <ChevronDown size={16} className="dropdown-icon" />
              )}
            </div>

            <div className={`dropdown-content ${isCategoryOpen ? "open" : ""}`}>
              {categoryItems.map((item) => (
                <div
                  key={item.id}
                  className={`nav-link sub-item ${
                    activeItem === item.id ? "active" : ""
                  }`}
                  onClick={() => handleNavigation(item.href)}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Product Dropdown */}
          <div className="nav-dropdown">
            <div
              className={`nav-link ${isProductOpen ? "active" : ""}`}
              onClick={() => setIsProductOpen(!isProductOpen)}
            >
              <Box size={20} className="icon" /> {/* Changed icon */}
              <span>{translations[language].products}</span>
              {isProductOpen ? (
                <ChevronUp size={16} className="dropdown-icon" />
              ) : (
                <ChevronDown size={16} className="dropdown-icon" />
              )}
            </div>

            <div className={`dropdown-content ${isProductOpen ? "open" : ""}`}>
              {productItems.map((item) => (
                <div
                  key={item.id}
                  className={`nav-link sub-item ${
                    activeItem === item.id ? "active" : ""
                  }`}
                  onClick={() => handleNavigation(item.href)}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Inventory Dropdown */}
          <div className="nav-dropdown">
            <div
              className={`nav-link ${isInventoryOpen ? "active" : ""}`}
              onClick={() => setIsInventoryOpen(!isInventoryOpen)}
            >
              <Layers size={20} className="icon" /> {/* Changed icon */}
              <span>{translations[language].Inventory}</span>
              {isInventoryOpen ? (
                <ChevronUp size={16} className="dropdown-icon" />
              ) : (
                <ChevronDown size={16} className="dropdown-icon" />
              )}
            </div>
            <div
              className={`dropdown-content ${isInventoryOpen ? "open" : ""}`}
            >
              {inventoryItems.map((item) => (
                <div
                  key={item.id}
                  className={`nav-link sub-item ${
                    activeItem === item.id ? "active" : ""
                  }`}
                  onClick={() => handleNavigation(item.href)}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Customer Dropdown */}
          <div className="nav-dropdown">
            <div
              className={`nav-link ${isCustomerOpen ? "active" : ""}`}
              onClick={() => setIsCustomerOpen(!isCustomerOpen)}
            >
              <Users size={20} className="icon" />
              <span>{translations[language].customers}</span>
              {isCustomerOpen ? (
                <ChevronUp size={16} className="dropdown-icon" />
              ) : (
                <ChevronDown size={16} className="dropdown-icon" />
              )}
            </div>

            <div className={`dropdown-content ${isCustomerOpen ? "open" : ""}`}>
              {customerItems.map((item) => (
                <div
                  key={item.id}
                  className={`nav-link sub-item ${
                    activeItem === item.id ? "active" : ""
                  }`}
                  onClick={() => handleNavigation(item.href)}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Billing Dropdown */}
          <div className="nav-dropdown">
            <div
              className={`nav-link ${
                activeItem === "billing" || activeItem === "billlist"
                  ? "active"
                  : ""
              }`}
              onClick={() => setIsBillingOpen((prev) => !prev)}
            >
              <CreditCard size={20} className="icon" /> {/* Changed icon */}
              <span>{translations[language].billing}</span>
              {isBillingOpen ? (
                <ChevronUp size={16} className="dropdown-icon" />
              ) : (
                <ChevronDown size={16} className="dropdown-icon" />
              )}
            </div>

            <div className={`dropdown-content ${isBillingOpen ? "open" : ""}`}>
              {billingItems.map((item) => (
                <div
                  key={item.id}
                  className={`nav-link sub-item ${
                    activeItem === item.id ? "active" : ""
                  }`}
                  onClick={() => handleNavigation(item.href)}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Report Dropdown */}
          <div className="nav-dropdown">
            <div
              className={`nav-link ${
                activeItem === "customerreport" || activeItem === "salesreport"
                  ? "active"
                  : ""
              }`}
              onClick={() => setIssalesreportOpen((prev) => !prev)}
            >
              <PieChart size={20} className="icon" /> {/* Changed icon */}
              <span>{translations[language].report}</span>
              {issalesreportOpen ? (
                <ChevronUp size={16} className="dropdown-icon" />
              ) : (
                <ChevronDown size={16} className="dropdown-icon" />
              )}
            </div>

            <div
              className={`dropdown-content ${issalesreportOpen ? "open" : ""}`}
            >
              {reportItems.map((item) => (
                <div
                  key={item.id}
                  className={`nav-link sub-item ${
                    activeItem === item.id ? "active" : ""
                  }`}
                  onClick={() => handleNavigation(item.href)}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Vendor Dropdown */}
          {isAdmin && (
            <div className="nav-dropdown">
              <div
                className={`nav-link ${isVendorOpen ? "active" : ""}`}
                onClick={() => setIsVendorOpen(!isVendorOpen)}
              >
                <Truck size={20} className="icon" /> {/* Changed icon */}
                <span>{translations[language].vendors}</span>
                {isVendorOpen ? (
                  <ChevronUp size={16} className="dropdown-icon" />
                ) : (
                  <ChevronDown size={16} className="dropdown-icon" />
                )}
              </div>

              <div className={`dropdown-content ${isVendorOpen ? "open" : ""}`}>
                {vendorItems.map((item) => (
                  <div
                    key={item.id}
                    className={`nav-link sub-item ${
                      activeItem === item.id ? "active" : ""
                    }`}
                    onClick={() => handleNavigation(item.href)}
                  >
                    {item.icon}
                    <span>{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Vendor Bill Dropdown */}
          {isAdmin && (
            <div className="nav-dropdown">
              <div
                className={`nav-link ${
                  activeItem === "vendorbillcreate" ||
                  activeItem === "vendorbilllist"
                    ? "active"
                    : ""
                }`}
                onClick={() => setIsVendorBillOpen(!isVendorBillOpen)}
              >
                <FilePlus size={20} className="icon" /> {/* Changed icon */}
                <span>{translations[language].vendorbills}</span>
                {isVendorBillOpen ? (
                  <ChevronUp size={16} className="dropdown-icon" />
                ) : (
                  <ChevronDown size={16} className="dropdown-icon" />
                )}
              </div>

              <div
                className={`dropdown-content ${isVendorBillOpen ? "open" : ""}`}
              >
                {vendorBillItems.map((item) => (
                  <div
                    key={item.id}
                    className={`nav-link sub-item ${
                      activeItem === item.id ? "active" : ""
                    }`}
                    onClick={() => handleNavigation(item.href)}
                  >
                    {item.icon}
                    <span>{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Vendor Report Dropdown */}

          {isAdmin && (
            <div className="nav-dropdown">
              <div
                className={`nav-link ${isVendorReportOpen ? "active" : ""}`}
                onClick={() => setIsVendorReportOpen(!isVendorReportOpen)}
              >
                <PieChart size={20} className="icon" /> {/* Changed icon */}
                <span>{translations[language].vendorreports}</span>
                {isVendorReportOpen ? (
                  <ChevronUp size={16} className="dropdown-icon" />
                ) : (
                  <ChevronDown size={16} className="dropdown-icon" />
                )}
              </div>

              <div
                className={`dropdown-content ${
                  isVendorReportOpen ? "open" : ""
                }`}
              >
                {vendorReportItems.map((item) => (
                  <div
                    key={item.id}
                    className={`nav-link sub-item ${
                      activeItem === item.id ? "active" : ""
                    }`}
                    onClick={() => handleNavigation(item.href)}
                  >
                    {item.icon}
                    <span>{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
          {/* Admin Section - only visible to admins */}
          {adminItems.map((item) => (
            <div
              key={item.id}
              className={`nav-link ${activeItem === item.id ? "active" : ""}`}
              onClick={() => handleNavigation(item.href)}
            >
              {item.icon}
              <span>{item.label}</span>
            </div>
          ))}

          {/* Bottom Menu Items */}
          {bottomMenuItems.map((item) => (
            <div
              key={item.id}
              className={`nav-link ${activeItem === item.id ? "active" : ""}`}
              onClick={item.onClick}
            >
              {item.icon}
              <span>{item.label}</span>
            </div>
          ))}
        </nav>
      </div>
    </>
  );
};

export default Sidenav;
