import React, { useEffect, useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import Header from "../mainpages/Header";
import Sidenav from "../mainpages/Sidenav";
import "./Home.css";
import { Bar, Line, Pie } from "react-chartjs-2";
import { Chart, registerables } from "chart.js";
import { LanguageContext } from "../../LanguageContext";
import Swal from "sweetalert2";
// Register chart components
Chart.register(...registerables);

const Home = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileView, setIsMobileView] = useState(false);
  const [isMobileSidebarVisible, setIsMobileSidebarVisible] = useState(false);
  const [dashboardData, setDashboardData] = useState(null);
  const [lowStockProducts, setLowStockProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { language } = useContext(LanguageContext);
  const navigate = useNavigate();
  const [showVendorDetails, setShowVendorDetails] = useState(false);
  const [selectedVendor, setSelectedVendor] = useState(null);

  // Translations
  const translations = {
    en: {
      title: "Dashboard",
      stats: "Quick Status",
      categories: "Categories",
      products: "Products",
      inventory: "Inventory",
      customers: "Customers",
      viewAll: "View All",
      salesTrend: "Sales Trend (Last 7 Days)",
      inventoryStatus: "Inventory Status",
      categoryDistribution: "Category Sales Distribution",
      recentActivity: "Recent Activity",
      viewReports: "View Reports",
      lastProduct: "Last Product Added",
      lastInventory: "Last Inventory Update",
      lastCustomer: "Last Customer Added",
      lastBill: "Last Bill Created",
      inStock: "In Stock",
      lowStock: "Low Stock",
      outOfStock: "Out of Stock",
      lowStockAlertTitle: "Low Stock Alert",
      lowStockAlertText: "You have {count} products with low inventory",
      viewLowStock: "View Low Stock Items",
      dismiss: "Dismiss",
      viewVendor: "View Vendor Details",
      contactVendor: "Contact this vendor for restocking",
      lowStockItems: "low stock items",
      vendorDetails: "Vendor Details",
    },
    ta: {
      title: "டாஷ்போர்டு",
      stats: "விரைவு புள்ளிவிவரங்கள்",
      categories: "வகைகள்",
      products: "தயாரிப்புகள்",
      inventory: "இருப்பு",
      customers: "வாடிக்கையாளர்கள்",
      viewAll: "அனைத்தையும் காட்டு",
      salesTrend: "விற்பனை போக்கு (கடந்த 7 நாட்கள்)",
      inventoryStatus: "இருப்பு நிலை",
      categoryDistribution: "வகை விற்பனை விநியோகம்",
      recentActivity: "சமீபத்திய செயல்பாடு",
      viewReports: "அறிக்கைகளைக் காட்டு",
      lastProduct: "கடைசியாக சேர்க்கப்பட்ட தயாரிப்பு",
      lastInventory: "கடைசி இருப்பு புதுப்பிப்பு",
      lastCustomer: "கடைசியாக சேர்க்கப்பட்ட வாடிக்கையாளர்",
      lastBill: "கடைசியாக உருவாக்கப்பட்ட பில்",
      inStock: "கைவசம் உள்ளவை",
      lowStock: "குறைவானவை",
      outOfStock: "இல்லாதவை",
      lowStockAlertTitle: "குறைந்த பங்கு எச்சரிக்கை",
      lowStockAlertText: "உங்களிடம் {count} பொருட்கள் குறைந்த பங்கு உள்ளது",
      viewLowStock: "குறைந்த பங்கு உருப்படிகளைக் காண்க",
      dismiss: "நிராகரி",
      viewVendor: "விற்பனையாளர் விவரங்களைக் காண்க",
      contactVendor:
        "மீண்டும் சரக்கு ஏற்ற இந்த விற்பனையாளரைத் தொடர்பு கொள்ளவும்",
      lowStockItems: "குறைந்த பங்கு உருப்படிகள்",
      vendorDetails: "விற்பனையாளர் விவரங்கள்",
    },
  };

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const token = localStorage.getItem("access");
        const branchId = localStorage.getItem("branch_id");

        if (!token) {
          navigate("/login");
          return;
        }

        // Fetch dashboard data
        const dashboardResponse = await fetch(
          `https://bill.shiaamalastore.com/api/api/dashboard/${branchId}/`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (dashboardResponse.status === 401) {
          localStorage.removeItem("access");
          localStorage.removeItem("refresh");
          localStorage.removeItem("user");
          navigate("/login");
          return;
        }

        if (!dashboardResponse.ok) {
          throw new Error("Failed to fetch dashboard data");
        }

        const dashboardData = await dashboardResponse.json();
        setDashboardData(dashboardData);

        // Fetch low quantity products
        const lowStockResponse = await fetch(
          `https://bill.shiaamalastore.com/api/api/inventory/low-quantity/${branchId}/`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (lowStockResponse.ok) {
          const lowStockData = await lowStockResponse.json();
          const lowStockProducts = lowStockData.low_quantity_products || [];
          setLowStockProducts(lowStockProducts);

          // Show notification if there are low stock items
          if (lowStockProducts.length > 0) {
            showLowStockNotification(lowStockProducts.length, lowStockProducts);
          }
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };

    //   const showLowStockNotification = (count, lowStockProducts) => {
    //     const firstVendor = lowStockProducts[0]?.vendors?.[0];
    //     Swal.fire({
    //       title: translations[language].lowStockAlertTitle,
    //       html: `
    //         <p>${translations[language].lowStockAlertText.replace(
    //           "{count}",
    //           count
    //         )}</p>
    //         ${firstVendor ? `<p>${firstVendor.name}</p>` : ""}
    //       `,
    //       icon: "warning",
    //       showDenyButton: true,
    //       showCancelButton: true,
    //       confirmButtonText: translations[language].viewVendor,
    //       denyButtonText: translations[language].viewLowStock,
    //       cancelButtonText: translations[language].dismiss,
    //       confirmButtonColor: "#3085d6",
    //       denyButtonColor: "#38a169",
    //       cancelButtonColor: "#d33",
    //     }).then((result) => {
    //       if (result.isConfirmed && firstVendor) {
    //         setSelectedVendor(firstVendor);
    //         setShowVendorDetails(true);
    //       } else if (result.isDenied) {
    //         // Optionally handle viewing low stock items
    //       }
    //     });
    //   };

    //   fetchDashboardData();
    // }, [navigate, language]);
    const showLowStockNotification = (count, lowStockProducts) => {
      const firstVendor = lowStockProducts[0]?.vendors?.[0];
      Swal.fire({
        title: translations[language].lowStockAlertTitle,
        html: `
      <p>${translations[language].lowStockAlertText.replace(
        "{count}",
        count
      )}</p>
      ${firstVendor ? `<p>${firstVendor.name}</p>` : ""}
    `,
        icon: "warning",
        showDenyButton: true,
        showCancelButton: true,
        confirmButtonText: translations[language].viewVendor,
        denyButtonText: translations[language].viewLowStock,
        cancelButtonText: translations[language].dismiss,
        confirmButtonColor: "#3085d6",
        denyButtonColor: "#38a169",
        cancelButtonColor: "#d33",
      }).then((result) => {
        if (result.isConfirmed && firstVendor) {
          setSelectedVendor(firstVendor);
          setShowVendorDetails(true);
        } else if (result.isDenied) {
          navigate("/inventorylist?filter=low");
        }
      });
    };
    fetchDashboardData();
  }, [navigate, language]);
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

  // Prepare chart data from API response
  const salesData = {
    labels: dashboardData?.sales_trend.map((item) => item.date) || [],
    datasets: [
      {
        label: translations[language].salesTrend,
        data: dashboardData?.sales_trend.map((item) => item.total_sales) || [],
        backgroundColor: "rgba(54, 162, 235, 0.5)",
        borderColor: "rgba(54, 162, 235, 1)",
        borderWidth: 1,
      },
    ],
  };

  const inventoryData = {
    labels: [
      translations[language].inStock,
      translations[language].lowStock,
      translations[language].outOfStock,
    ],
    datasets: [
      {
        data: [
          dashboardData?.inventory_status.in_stock || 0,
          dashboardData?.inventory_status.low_stock || 0,
          dashboardData?.inventory_status.out_of_stock || 0,
        ],
        backgroundColor: [
          "rgba(75, 192, 192, 0.5)",
          "rgba(255, 206, 86, 0.5)",
          "rgba(255, 99, 132, 0.5)",
        ],
        borderColor: [
          "rgba(75, 192, 192, 1)",
          "rgba(255, 206, 86, 1)",
          "rgba(255, 99, 132, 1)",
        ],
        borderWidth: 1,
      },
    ],
  };

  const categoryData = {
    labels:
      dashboardData?.category_sales.map((item) =>
        language === "ta" ? item.வகை : item.category
      ) || [],
    datasets: [
      {
        label: translations[language].categoryDistribution,
        data:
          dashboardData?.category_sales.map((item) => item.total_sales) || [],
        backgroundColor: [
          "rgba(255, 99, 132, 0.5)",
          "rgba(54, 162, 235, 0.5)",
          "rgba(255, 206, 86, 0.5)",
          "rgba(75, 192, 192, 0.5)",
          "rgba(153, 102, 255, 0.5)",
        ],
        borderColor: [
          "rgba(255, 99, 132, 1)",
          "rgba(54, 162, 235, 1)",
          "rgba(255, 206, 86, 1)",
          "rgba(75, 192, 192, 1)",
          "rgba(153, 102, 255, 1)",
        ],
        borderWidth: 1,
      },
    ],
  };

  if (loading) {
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
          <div className="dashboard-container">
            <div className="containerspinner">
              <div className="spinner-square">
                <div className="square-1 square"></div>
                <div className="square-2 square"></div>
                <div className="square-3 square"></div>
              </div>
            </div>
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
        <div className="dashboard-container">
          <h1 className="dashboard-title">{translations[language].title}</h1>

          {/* Quick Stats Cards */}
          <div className="stats-section">
            <h2 className="section-title">{translations[language].stats}</h2>
            <div className="stats-grid">
              <Link to="/categorylist" className="stat-card category-card">
                <div className="stat-content">
                  <h3>{translations[language].categories}</h3>
                  <p className="stat-value">
                    {language === "ta"
                      ? dashboardData?.["மொத்த வகைகள்"]
                      : dashboardData?.category_count}
                  </p>
                  <p className="stat-link">{translations[language].viewAll}</p>
                </div>
                <div className="stat-icon">
                  <i className="fas fa-tags"></i>
                </div>
              </Link>

              <Link to="/productlist" className="stat-card product-card">
                <div className="stat-content">
                  <h3>{translations[language].products}</h3>
                  <p className="stat-value">
                    {language === "ta"
                      ? dashboardData?.["மொத்த பொருட்கள்"]
                      : dashboardData?.product_count}
                  </p>
                  <p className="stat-link">{translations[language].viewAll}</p>
                </div>
                <div className="stat-icon">
                  <i className="fas fa-boxes"></i>
                </div>
              </Link>

              <Link to="/inventorylist" className="stat-card inventory-card">
                <div className="stat-content">
                  <h3>{translations[language].inventory}</h3>
                  <p className="stat-value">
                    {language === "ta"
                      ? dashboardData?.["மொத்த இன்வெண்டரி அளவு"]
                      : dashboardData?.inventory_quantity}
                  </p>
                  <p className="stat-link">{translations[language].viewAll}</p>
                </div>
                <div className="stat-icon">
                  <i className="fas fa-warehouse"></i>
                </div>
              </Link>

              <Link to="/customerlist" className="stat-card customer-card">
                <div className="stat-content">
                  <h3>{translations[language].customers}</h3>
                  <p className="stat-value">
                    {language === "ta"
                      ? dashboardData?.["வாடிக்கையாளர் எண்ணிக்கை"]
                      : dashboardData?.customer_count}
                  </p>
                  <p className="stat-link">{translations[language].viewAll}</p>
                </div>
                <div className="stat-icon">
                  <i className="fas fa-users"></i>
                </div>
              </Link>
            </div>
          </div>

          {/* Vendor Details Section */}
          {showVendorDetails && selectedVendor && (
            <div className="vendor-details-section">
              <h2 className="section-title">
                {translations[language].vendorDetails}
              </h2>
              <div className="vendor-details-card">
                <div className="vendor-info">
                  <h3>{selectedVendor.name}</h3>
                  <p>
                    <strong>Contact:</strong> {selectedVendor.phone || "N/A"}
                  </p>
                  {/* <p>
                          <strong>Email:</strong> {selectedVendor.email || "N/A"}
                        </p>
                        <p>
                          <strong>Address:</strong> {selectedVendor.address || "N/A"}
                        </p> */}
                  <p className="vendor-note">
                    <i className="fas fa-info-circle"></i>{" "}
                    {translations[language].contactVendor}
                  </p>
                </div>
                <button
                  className="close-vendor-btn"
                  onClick={() => setShowVendorDetails(false)}
                >
                  <i className="fas fa-times"></i>
                </button>
              </div>
            </div>
          )}
          {/* Charts Section */}
          <div className="charts-section">
            <div className="chart-card">
              <h3 className="chart-title">
                {translations[language].salesTrend}
              </h3>
              <div className="chart-container">
                <Line
                  data={salesData}
                  options={{
                    responsive: true,
                    plugins: {
                      legend: {
                        position: "top",
                      },
                    },
                    scales: {
                      y: {
                        beginAtZero: true,
                      },
                    },
                  }}
                />
              </div>
            </div>

            <div className="chart-card">
              <h3 className="chart-title">
                {translations[language].inventoryStatus}
              </h3>
              <div className="chart-container">
                <Pie
                  data={inventoryData}
                  options={{
                    responsive: true,
                    plugins: {
                      legend: {
                        position: "top",
                      },
                    },
                  }}
                />
              </div>
            </div>

            <div className="chart-card">
              <h3 className="chart-title">
                {translations[language].categoryDistribution}
              </h3>
              <div className="chart-container">
                <Bar
                  data={categoryData}
                  options={{
                    responsive: true,
                    plugins: {
                      legend: {
                        display: false,
                      },
                    },
                    scales: {
                      y: {
                        beginAtZero: true,
                      },
                    },
                  }}
                />
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="activity-section">
            <h2 className="section-title">
              {translations[language].recentActivity}
            </h2>
            <div className="activity-list">
              {dashboardData?.recent_activity && (
                <>
                  <div className="activity-item">
                    <div className="activity-dot"></div>
                    <div className="activity-content">
                      <p className="activity-action">
                        {translations[language].lastProduct}:{" "}
                        {dashboardData.recent_activity.last_product.name}
                      </p>
                      <p className="activity-time">
                        {dashboardData.recent_activity.last_product.added}
                      </p>
                    </div>
                  </div>
                  <div className="activity-item">
                    <div className="activity-dot"></div>
                    <div className="activity-content">
                      <p className="activity-action">
                        {translations[language].lastInventory}:{" "}
                        {dashboardData.recent_activity.last_inventory.product}
                      </p>
                      <p className="activity-time">
                        {dashboardData.recent_activity.last_inventory.added}
                      </p>
                    </div>
                  </div>
                  <div className="activity-item">
                    <div className="activity-dot"></div>
                    <div className="activity-content">
                      <p className="activity-action">
                        {translations[language].lastCustomer}:{" "}
                        {dashboardData.recent_activity.last_customer.name}
                      </p>
                      <p className="activity-time">
                        {dashboardData.recent_activity.last_customer.added}
                      </p>
                    </div>
                  </div>
                  <div className="activity-item">
                    <div className="activity-dot"></div>
                    <div className="activity-content">
                      <p className="activity-action">
                        {translations[language].lastBill}: #
                        {dashboardData.recent_activity.last_bill.id}
                      </p>
                      <p className="activity-time">
                        {dashboardData.recent_activity.last_bill.added}
                      </p>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        {lowStockProducts.length > 0 && (
          <div className="low-stock-indicator">
            <span className="badge bg-danger">
              {lowStockProducts.length} {translations[language].lowStockItems}
            </span>
          </div>
        )}
      </main>
    </div>
  );
};

export default Home;
