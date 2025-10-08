import React, { useEffect, useState, useContext } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import Swal from "sweetalert2";
import Header from "../../mainpages/Header";
import Sidenav from "../../mainpages/Sidenav";
import { LanguageContext } from "../../../LanguageContext";
import * as XLSX from "xlsx";
import { jsPDF } from "jspdf";

import "./Inventory.css";

import autoTable from "jspdf-autotable";
const Inventorylist = () => {
  // Layout state
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileView, setIsMobileView] = useState(false);
  const [isMobileSidebarVisible, setIsMobileSidebarVisible] = useState(false);

  // Data state
  const [inventory, setInventory] = useState([]);
  const [filteredInventory, setFilteredInventory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isLowStockFilter, setIsLowStockFilter] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { language } = useContext(LanguageContext);

  const translations = {
    en: {
      title: "Inventory List",
      lowStockTitle: "Low Stock Inventory",
      addButton: "Add New Inventory",
      id: "ID",
      sno: "S.No",
      product: "Product",
      category: "Category",
      quantity: "Quantity",
      actions: "Actions",
      edit: "Edit",
      delete: "Delete",
      noData: "No inventory found",
      noLowStockData: "No low stock items found",
      loading: "Loading...",
      deleteConfirm: "Are you sure?",
      deleteConfirmText: "You won't be able to revert this!",
      deleteSuccess: "Deleted!",
      deleteSuccessText: "Inventory item has been deleted.",
      error: "Error",
      showAll: "Show All Inventory",
      showLowStock: "Show Low Stock Only",
      lowStockThreshold: "Low stock threshold: 10 units",
      exportExcel: "Export to Excel",
      exportPDF: "Export to PDF",
      exportedFileName: "inventory",
      status: "Status",
      normal: "Normal",
      lowStock: "Low Stock",
    },
    ta: {
      title: "இருப்பு பட்டியல்",
      lowStockTitle: "குறைந்த பங்கு இருப்பு",
      addButton: "புதிய இருப்பு சேர்க்கவும்",
      id: "ஐடி",
      sno: "வரிசை எண்",
      product: "தயாரிப்பு",
      category: "வகை",
      quantity: "அளவு",
      actions: "செயல்கள்",
      edit: "திருத்து",
      delete: "நீக்கு",
      noData: "இருப்பு எதுவும் கிடைக்கவில்லை",
      noLowStockData: "குறைந்த பங்கு உருப்படிகள் எதுவும் கிடைக்கவில்லை",
      loading: "ஏற்றுகிறது...",
      deleteConfirm: "நீக்கவா?",
      deleteConfirmText: "இதை மீண்டும் மீட்க முடியாது!",
      deleteSuccess: "நீக்கப்பட்டது!",
      deleteSuccessText: "இருப்பு பொருள் நீக்கப்பட்டது.",
      error: "பிழை",
      showAll: "அனைத்து இருப்பையும் காட்டு",
      showLowStock: "குறைந்த பங்கு மட்டும் காட்டு",
      lowStockThreshold: "குறைந்த பங்கு வரம்பு: 10 அலகுகள்",
      exportExcel: "எக்செல் ஏற்றுமதி",
      exportPDF: "PDF ஏற்றுமதி",
      exportedFileName: "இருப்பு",
      status: "நிலை",
      normal: "இயல்பான",
      lowStock: "குறைந்த பங்கு",
    },
  };

  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    setIsLowStockFilter(searchParams.get("filter") === "low");
  }, [location.search]);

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

  const toggleSidebar = () => {
    if (isMobileView) setIsMobileSidebarVisible((prev) => !prev);
    else setIsCollapsed((prev) => !prev);
  };

  const closeMobileSidebar = () => setIsMobileSidebarVisible(false);

  useEffect(() => {
    const fetchInventory = async () => {
      try {
        const token = localStorage.getItem("access");
        const branchId = localStorage.getItem("branch_id") || "";
        const url = `https://bill.shiaamalastore.com/api/api/inventory-list/branch_id=${branchId}/`;

        const response = await fetch(url, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (response.ok) {
          const data = await response.json();
          setInventory(data);

          if (isLowStockFilter) {
            const lowStockItems = data.filter((item) => item.quantity < 10);
            setFilteredInventory(lowStockItems);
          } else {
            setFilteredInventory(data);
          }
        } else {
          throw new Error("Failed to fetch inventory");
        }
      } catch (error) {
        Swal.fire({
          title: translations[language].error,
          text: error.message,
          icon: "error",
        });
      } finally {
        setLoading(false);
      }
    };

    fetchInventory();
  }, [language, isLowStockFilter]);

  // Export to Excel function
  const exportToExcel = () => {
    const fileName = `${translations[language].exportedFileName}_${new Date()
      .toISOString()
      .slice(0, 10)}.xlsx`;

    const dataForExport = filteredInventory.map((item, index) => ({
      [translations[language].sno]: index + 1,
      [translations[language].id]: item.id,
      [translations[language].product]: getTranslatedName(item),
      [translations[language].category]: getTranslatedCategory(item),
      [translations[language].quantity]: item.quantity,
      [translations[language].status]:
        item.quantity < 10
          ? translations[language].lowStock
          : translations[language].normal,
    }));

    const ws = XLSX.utils.json_to_sheet(dataForExport);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Inventory");
    XLSX.writeFile(wb, fileName);
  };

  // Export to PDF function
  const exportToPDF = () => {
    const doc = new jsPDF();
    const fileName = `${translations[language].exportedFileName}_${new Date()
      .toISOString()
      .slice(0, 10)}.pdf`;

    doc.setFontSize(18);
    doc.text(
      isLowStockFilter
        ? translations[language].lowStockTitle
        : translations[language].title,
      14,
      15
    );
    doc.setFontSize(11);
    doc.setTextColor(100);
    doc.text(`Exported on: ${new Date().toLocaleString()}`, 14, 22);

    const headers = [
      translations[language].sno,
      translations[language].id,
      translations[language].product,
      translations[language].category,
      translations[language].quantity,
      translations[language].status,
    ];

    const data = filteredInventory.map((item, index) => [
      index + 1,
      item.id,
      getTranslatedName(item),
      getTranslatedCategory(item),
      item.quantity,
      item.quantity < 10
        ? translations[language].lowStock
        : translations[language].normal,
    ]);

    autoTable(doc, {
      head: [headers],
      body: data,
      startY: 25,
      // ... rest of the config
    });

    doc.save(fileName);
  };

  const toggleFilter = () => {
    if (isLowStockFilter) {
      navigate("/inventorylist");
    } else {
      navigate("/inventorylist?filter=low");
    }
  };

  const handleEdit = (inventoryId) => {
    const branchId = localStorage.getItem("branch_id") || "";
    navigate(`/inventoryedit/${branchId}/${inventoryId}`);
  };

  const handleDelete = async (inventoryId) => {
    try {
      const result = await Swal.fire({
        title: translations[language].deleteConfirm,
        text: translations[language].deleteConfirmText,
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: translations[language].delete,
      });

      if (result.isConfirmed) {
        const token = localStorage.getItem("access");
        const branchId = localStorage.getItem("branch_id") || "";

        const response = await fetch(
          `https://bill.shiaamalastore.com/api/api/inventory/delete/${branchId}/${inventoryId}/`,
          {
            method: "DELETE",
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (response.ok) {
          setInventory(inventory.filter((item) => item.id !== inventoryId));
          setFilteredInventory(
            filteredInventory.filter((item) => item.id !== inventoryId)
          );
          Swal.fire(
            translations[language].deleteSuccess,
            translations[language].deleteSuccessText,
            "success"
          );
        } else {
          throw new Error("Failed to delete inventory item");
        }
      }
    } catch (error) {
      Swal.fire(translations[language].error, error.message, "error");
    }
  };

  const getTranslatedName = (item) => {
    return language === "ta"
      ? item.product_name_ta || item.name_ta || item.name
      : item.product_name || item.name;
  };

  const getTranslatedCategory = (item) => {
    return language === "ta"
      ? item.category_name_ta || item.category
      : item.category_name || item.category;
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
        <div className="inventory-list-container">
          <div className="inventory-header">
            <h1>
              {isLowStockFilter
                ? translations[language].lowStockTitle
                : translations[language].title}
            </h1>
            <div className="inventory-header-actions">
              <button className="filter-toggle-btn" onClick={toggleFilter}>
                {isLowStockFilter
                  ? translations[language].showAll
                  : translations[language].showLowStock}
              </button>
              <div className="export-buttons">
                <button className="export-btn excel" onClick={exportToExcel}>
                  {translations[language].exportExcel}
                </button>
                <button className="export-btn pdf" onClick={exportToPDF}>
                  {translations[language].exportPDF}
                </button>
              </div>
              <button
                className="add-inventory-btn"
                onClick={() => navigate("/inventoryadd")}
              >
                {translations[language].addButton}
              </button>
            </div>
          </div>

          {isLowStockFilter && (
            <div className="low-stock-info">
              <p>{translations[language].lowStockThreshold}</p>
            </div>
          )}

          <div className="inventory-table-container">
            <table className="inventory-table">
              <thead>
                <tr>
                  <th>{translations[language].sno}</th>
                  <th>{translations[language].id}</th>
                  <th>{translations[language].product}</th>
                  <th>{translations[language].category}</th>
                  <th>{translations[language].quantity}</th>
                  <th>{translations[language].status}</th>
                  <th>{translations[language].actions}</th>
                </tr>
              </thead>
              <tbody>
                {filteredInventory.length > 0 ? (
                  filteredInventory.map((item, index) => (
                    <tr
                      key={item.id}
                      className={item.quantity < 10 ? "low-stock-row" : ""}
                    >
                      <td>{index + 1}</td>
                      <td>{item.id}</td>
                      <td>{getTranslatedName(item)}</td>
                      <td>{getTranslatedCategory(item)}</td>
                      <td className={item.quantity < 10 ? "low-quantity" : ""}>
                        {item.quantity}
                      </td>
                      <td>
                        {item.quantity < 10 ? (
                          <span className="status-badge low-stock">
                            {translations[language].lowStock}
                          </span>
                        ) : (
                          <span className="status-badge normal">
                            {translations[language].normal}
                          </span>
                        )}
                      </td>
                      <td className="actions">
                        <button
                          className="edit-btn"
                          onClick={() => handleEdit(item.id)}
                        >
                          {translations[language].edit}
                        </button>
                        <button
                          className="delete-btn"
                          onClick={() => handleDelete(item.id)}
                        >
                          {translations[language].delete}
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="7" className="no-data">
                      {isLowStockFilter
                        ? translations[language].noLowStockData
                        : translations[language].noData}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Inventorylist;
