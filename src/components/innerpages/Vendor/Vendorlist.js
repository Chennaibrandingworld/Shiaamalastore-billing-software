import React, { useEffect, useState, useContext } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import Header from "../../mainpages/Header";
import Sidenav from "../../mainpages/Sidenav";
import { LanguageContext } from "../../../LanguageContext";
import * as XLSX from "xlsx";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import "./Vendor.css";

const Vendorlist = () => {
  // Layout state
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileView, setIsMobileView] = useState(false);
  const [isMobileSidebarVisible, setIsMobileSidebarVisible] = useState(false);

  // Data state
  const [vendors, setVendors] = useState([]);
  const [filteredVendors, setFilteredVendors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAllPhones, setShowAllPhones] = useState(false); // Toggle for phone display
  const navigate = useNavigate();
  const { language } = useContext(LanguageContext);
  const [highlightedVendor, setHighlightedVendor] = useState(null);
  const location = useLocation();

  // Filter states
  const [filters, setFilters] = useState({
    searchName: "",
    searchPhone: "",
    searchGST: "",
    fromDate: "",
    toDate: "",
  });

  // Translations
  const translations = {
    en: {
      title: "Vendor List",
      addButton: "Add New Vendor",
      id: "ID",
      sno: "S.No",
      name: "Name",
      email: "Email",
      phone: "Phone",
      allPhones: "All Phone Numbers",
      address: "Address",
      gst: "GST Number",
      created: "Created At",
      actions: "Actions",
      edit: "Edit",
      delete: "Delete",
      noData: "No vendors found",
      loading: "Loading...",
      deleteConfirm: "Are you sure?",
      deleteConfirmText: "You won't be able to revert this!",
      deleteSuccess: "Deleted!",
      deleteSuccessText: "Vendor has been deleted.",
      error: "Error",
      filters: "Filters",
      searchByName: "Search by Name",
      searchByPhone: "Search by Phone",
      searchByGST: "Search by GST",
      fromDate: "From Date",
      toDate: "To Date",
      clearFilters: "Clear Filters",
      exportExcel: "Export to Excel",
      exportPDF: "Export to PDF",
      exportedFileName: "vendors",
      status: "Status",
      active: "Active",
      inactive: "Inactive",
      showAllPhones: "Show All Phones",
      hideAllPhones: "Hide Additional Phones",
    },
    ta: {
      title: "விற்பனையாளர் பட்டியல்",
      addButton: "புதிய விற்பனையாளரைச் சேர்க்கவும்",
      id: "ஐடி",
      sno: "வரிசை எண்",
      name: "பெயர்",
      email: "மின்னஞ்சல்",
      phone: "தொலைபேசி",
      allPhones: "அனைத்து தொலைபேசி எண்கள்",
      address: "முகவரி",
      gst: "ஜிஎஸ்டி எண்",
      created: "உருவாக்கப்பட்ட தேதி",
      actions: "செயல்கள்",
      edit: "திருத்து",
      delete: "நீக்கு",
      noData: "விற்பனையாளர்கள் எதுவும் கிடைக்கவில்லை",
      loading: "ஏற்றுகிறது...",
      deleteConfirm: "நீக்கவா?",
      deleteConfirmText: "இதை மீண்டும் மீட்க முடியாது!",
      deleteSuccess: "நீக்கப்பட்டது!",
      deleteSuccessText: "விற்பனையாளர் நீக்கப்பட்டது.",
      error: "பிழை",
      filters: "வடிகட்டிகள்",
      searchByName: "பெயரால் தேடுக",
      searchByPhone: "தொலைபேசி மூலம் தேடுக",
      searchByGST: "ஜிஎஸ்டி மூலம் தேடுக",
      fromDate: "தொடக்கம் தேதி",
      toDate: "இறுதி தேதி",
      clearFilters: "வடிகட்டிகளை அழி",
      exportExcel: "எக்செல் ஏற்றுமதி",
      exportPDF: "PDF ஏற்றுமதி",
      exportedFileName: "விற்பனையாளர்கள்",
      status: "நிலை",
      active: "செயலில்",
      inactive: "செயலற்ற",
      showAllPhones: "அனைத்து தொலைபேசி எண்களைக் காட்டு",
      hideAllPhones: "கூடுதல் தொலைபேசி எண்களை மறை",
    },
  };

  // Fetch vendors data
  useEffect(() => {
    const fetchVendors = async () => {
      try {
        setLoading(true);
        const token = localStorage.getItem("access");
        const branchId = localStorage.getItem("branch_id") || "";
        const url = `https://bill.shiaamalastore.com/api/api/vendor/list/${branchId}/`;

        const response = await fetch(url, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (response.ok) {
          const data = await response.json();
          setVendors(data);
          setFilteredVendors(data);
        } else {
          throw new Error("Failed to fetch vendors");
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

    fetchVendors();
  }, [language]);

  // Apply filters whenever filters or vendors change
  useEffect(() => {
    const filtered = vendors.filter((vendor) => {
      // Filter by name (supports both English and Tamil names)
      if (filters.searchName) {
        const vendorName = vendor.name?.toLowerCase() || "";
        const vendorNameTa = vendor.name_ta?.toLowerCase() || "";
        const searchTerm = filters.searchName.toLowerCase();
        if (
          !vendorName.includes(searchTerm) &&
          !vendorNameTa.includes(searchTerm)
        ) {
          return false;
        }
      }

      // Filter by phone number (search in both main phone and additional phones)
      if (filters.searchPhone) {
        const searchTerm = filters.searchPhone.toLowerCase();
        const mainPhoneMatch = vendor.phone?.toLowerCase().includes(searchTerm);

        let additionalPhonesMatch = false;
        if (vendor.phones && vendor.phones.length > 0) {
          additionalPhonesMatch = vendor.phones.some((phone) =>
            phone.number?.toLowerCase().includes(searchTerm)
          );
        }

        if (!mainPhoneMatch && !additionalPhonesMatch) {
          return false;
        }
      }

      // Filter by GST number
      if (
        filters.searchGST &&
        !vendor.gst_number
          ?.toLowerCase()
          .includes(filters.searchGST.toLowerCase())
      ) {
        return false;
      }

      // Filter by date range
      if (filters.fromDate || filters.toDate) {
        const vendorDate = new Date(vendor.created_at);
        const fromDate = filters.fromDate ? new Date(filters.fromDate) : null;
        const toDate = filters.toDate ? new Date(filters.toDate) : null;

        if (fromDate && vendorDate < fromDate) return false;
        if (toDate && vendorDate > toDate) return false;
      }

      return true;
    });

    setFilteredVendors(filtered);
  }, [vendors, filters, language]);

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const clearFilters = () => {
    setFilters({
      searchName: "",
      searchPhone: "",
      searchGST: "",
      fromDate: "",
      toDate: "",
    });
  };

  // Toggle phone display
  const togglePhoneDisplay = () => {
    setShowAllPhones(!showAllPhones);
  };

  // Format phone numbers for display
  const formatPhoneNumbers = (vendor) => {
    if (!showAllPhones) {
      return vendor.phone || "-";
    }

    let phones = [];
    if (vendor.phone) {
      phones.push(`Main: ${vendor.phone}`);
    }

    if (vendor.phones && vendor.phones.length > 0) {
      vendor.phones.forEach((phone, index) => {
        phones.push(`${phone.label || `Phone ${index + 1}`}: ${phone.number}`);
      });
    }

    return phones.length > 0 ? phones.join("\n") : "-";
  };

  // Handle edit vendor
  const handleEdit = (vendorId) => {
    const branchId = localStorage.getItem("branch_id") || "";
    navigate(`/vendoredit/${branchId}/${vendorId}`);
  };

  const handleDelete = async (vendorId) => {
    try {
      const token = localStorage.getItem("access");
      const branchId = localStorage.getItem("branch_id") || "";

      // First check the vendor's balance summary
      const summaryResponse = await fetch(
        `https://bill.shiaamalastore.com/api/api/vendor/oversummary/${branchId}/${vendorId}/`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!summaryResponse.ok) {
        throw new Error("Failed to fetch vendor balance summary");
      }

      const summaryData = await summaryResponse.json();

      // Check if there's any due amount (not allowed to delete)
      if (summaryData.total_due > 0) {
        Swal.fire({
          title: translations[language].error,
          text: "Cannot delete vendor with unpaid balances. Please clear all payments first.",
          icon: "error",
        });
        return;
      }

      // Confirm deletion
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
        // Before deleting, export the transaction history
        await exportVendorHistory(vendorId);

        // Proceed with deletion
        const response = await fetch(
          `https://bill.shiaamalastore.com/api/api/vendor/delete/${branchId}/${vendorId}/`,
          {
            method: "DELETE",
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (response.ok) {
          setVendors(vendors.filter((vendor) => vendor.id !== vendorId));
          Swal.fire(
            translations[language].deleteSuccess,
            translations[language].deleteSuccessText,
            "success"
          );
        } else {
          throw new Error("Failed to delete vendor");
        }
      }
    } catch (error) {
      Swal.fire({
        title: translations[language].error,
        text: error.message,
        icon: "error",
      });
    }
  };

  // const handleDelete = async (vendorId) => {
  //   try {
  //     const token = localStorage.getItem("access");
  //     const branchId = localStorage.getItem("branch_id") || "";

  //     // First check the vendor's balance summary
  //     const summaryResponse = await fetch(
  //       `https://bill.shiaamalastore.com/api/api/vendor/oversummary/${branchId}/${vendorId}/`,
  //       {
  //         headers: {
  //           Authorization: `Bearer ${token}`,
  //         },
  //       }
  //     );

  //     if (!summaryResponse.ok) {
  //       throw new Error("Failed to fetch vendor balance summary");
  //     }

  //     const summaryData = await summaryResponse.json();

  //     // Check if there's a positive balance (not allowed to delete)
  //     if (summaryData.total_balance > 0) {
  //       Swal.fire({
  //         title: translations[language].error,
  //         text: "Cannot delete vendor with unpaid balances. Please clear all payments first.",
  //         icon: "error",
  //       });
  //       return;
  //     }

  //     // Confirm deletion
  //     const result = await Swal.fire({
  //       title: translations[language].deleteConfirm,
  //       text: translations[language].deleteConfirmText,
  //       icon: "warning",
  //       showCancelButton: true,
  //       confirmButtonColor: "#3085d6",
  //       cancelButtonColor: "#d33",
  //       confirmButtonText: translations[language].delete,
  //     });

  //     if (result.isConfirmed) {
  //       // Before deleting, export the transaction history
  //       await exportVendorHistory(vendorId);

  //       // Proceed with deletion
  //       const response = await fetch(
  //         `https://bill.shiaamalastore.com/api/api/vendor/delete/${branchId}/${vendorId}/`,
  //         {
  //           method: "DELETE",
  //           headers: {
  //             Authorization: `Bearer ${token}`,
  //           },
  //         }
  //       );

  //       if (response.ok) {
  //         setVendors(vendors.filter((vendor) => vendor.id !== vendorId));
  //         Swal.fire(
  //           translations[language].deleteSuccess,
  //           translations[language].deleteSuccessText,
  //           "success"
  //         );
  //       } else {
  //         throw new Error("Failed to delete vendor");
  //       }
  //     }
  //   } catch (error) {
  //     Swal.fire({
  //       title: translations[language].error,
  //       text: error.message,
  //       icon: "error",
  //     });
  //   }
  // };

  const exportVendorHistory = async (vendorId) => {
    try {
      const token = localStorage.getItem("access");
      const branchId = localStorage.getItem("branch_id") || "";

      const response = await fetch(
        `https://bill.shiaamalastore.com/api/api/vendor/payment-detail/list/${branchId}/${vendorId}/`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!response.ok) {
        throw new Error("Failed to fetch payment details");
      }

      const data = await response.json();

      const exportData = data.map((item, index) => ({
        "S.No": index + 1,
        Date: item.date,
        "Bill Amount": item.bills,
        "Payment Amount": item.payments,
        "Previous Balance": item.previous_balance,
        "Current Balance": item.current_balance,
        Note: item.note,
        "பில் தொகை": item["பில்ல் தொகை"],
        "செலுத்திய தொகை": item["செலுத்திய தொகை"],
        "முந்தைய நிலுவை": item["முந்தைய நிலுவை"],
        "தற்போதைய நிலுவை": item["தற்போதைய நிலுவை"],
      }));

      const wb = XLSX.utils.book_new();
      const ws = XLSX.utils.json_to_sheet(exportData);
      XLSX.utils.book_append_sheet(wb, ws, "Transaction History");

      const fileName = `vendor_${vendorId}_transactions_${new Date()
        .toISOString()
        .slice(0, 10)}.xlsx`;
      XLSX.writeFile(wb, fileName);

      await sendEmailWithAttachment(vendorId, fileName, exportData);
    } catch (error) {
      console.error("Error exporting vendor history:", error);
    }
  };

  const sendEmailWithAttachment = async (vendorId, fileName, data) => {
    try {
      const emailData = {
        to: "barathi.brandingworld@gmail.com",
        subject: `Vendor ${vendorId} Transaction History`,
        text: `Please find attached the transaction history for vendor ${vendorId}`,
        attachment: {
          filename: fileName,
          content: JSON.stringify(data, null, 2),
        },
      };

      console.log("Email sent with attachment:", fileName);
    } catch (error) {
      console.error("Error sending email:", error);
    }
  };

  // Get translated name based on language
  const getTranslatedName = (vendor) => {
    return language === "ta" && vendor.name_ta ? vendor.name_ta : vendor.name;
  };

  // Get translated address based on language
  const getTranslatedAddress = (vendor) => {
    return language === "ta" && vendor.address_ta
      ? vendor.address_ta
      : vendor.address;
  };
  const toggleSidebar = () => {
    if (isMobileView) setIsMobileSidebarVisible((prev) => !prev);
    else setIsCollapsed((prev) => !prev);
  };

  const closeMobileSidebar = () => setIsMobileSidebarVisible(false);
  // Export to Excel function
  const exportToExcel = () => {
    const fileName = `${translations[language].exportedFileName}_${new Date()
      .toISOString()
      .slice(0, 10)}.xlsx`;

    const dataForExport = filteredVendors.map((vendor, index) => ({
      [translations[language].sno]: index + 1,
      [translations[language].id]: vendor.id,
      [translations[language].name]: getTranslatedName(vendor),
      [translations[language].phone]: vendor.phone,
      [translations[language].allPhones]: vendor.phones
        ? vendor.phones
            .map((phone) => `${phone.label}: ${phone.number}`)
            .join(", ")
        : "-",
      [translations[language].address]: getTranslatedAddress(vendor),
      [translations[language].gst]: vendor.gst_number || "-",
      [translations[language].created]: new Date(
        vendor.created_at
      ).toLocaleDateString(),
      [translations[language].status]: vendor.is_active
        ? translations[language].active
        : translations[language].inactive,
    }));

    const ws = XLSX.utils.json_to_sheet(dataForExport);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Vendors");
    XLSX.writeFile(wb, fileName);
  };

  // Export to PDF function
  const exportToPDF = () => {
    const doc = new jsPDF();
    const fileName = `${translations[language].exportedFileName}_${new Date()
      .toISOString()
      .slice(0, 10)}.pdf`;

    doc.setFontSize(18);
    doc.text(translations[language].title, 14, 15);
    doc.setFontSize(11);
    doc.setTextColor(100);
    doc.text(`Exported on: ${new Date().toLocaleString()}`, 14, 22);

    const headers = [
      translations[language].sno,
      translations[language].id,
      translations[language].name,
      showAllPhones
        ? translations[language].allPhones
        : translations[language].phone,
      translations[language].address,
      translations[language].gst,
      translations[language].created,
    ];

    const data = filteredVendors.map((vendor, index) => [
      index + 1,
      vendor.id,
      getTranslatedName(vendor),
      showAllPhones
        ? formatPhoneNumbers(vendor).replace(/\n/g, ", ")
        : vendor.phone || "-",
      getTranslatedAddress(vendor),
      vendor.gst_number || "-",
      new Date(vendor.created_at).toLocaleDateString(),
    ]);

    autoTable(doc, {
      head: [headers],
      body: data,
      startY: 25,
      styles: {
        fontSize: 8,
        cellPadding: 2,
      },
      headStyles: {
        fillColor: [41, 128, 185],
        textColor: 255,
        fontStyle: "bold",
      },
      alternateRowStyles: {
        fillColor: [245, 245, 245],
      },
      columnStyles: {
        0: { cellWidth: 10 },
        1: { cellWidth: 15 },
        2: { cellWidth: 30 },
        3: { cellWidth: 35 },
        4: { cellWidth: 40 },
        5: { cellWidth: 25 },
        6: { cellWidth: 20 },
      },
      margin: { left: 10 },
    });

    doc.save(fileName);
  };
  useEffect(() => {
    if (location.state?.highlightVendor) {
      setHighlightedVendor(location.state.highlightVendor);

      // Scroll to the vendor after a short delay
      setTimeout(() => {
        const element = document.getElementById(
          `vendor-${location.state.highlightVendor}`
        );
        if (element) {
          element.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      }, 500);
    }
  }, [location.state]);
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
        <div className="vendor-list-container">
          <div className="vendor-header">
            <h1>{translations[language].title}</h1>
            <div className="header-actions">
              <button
                className="add-vendor-btn"
                onClick={() => navigate("/vendoradd")}
              >
                {translations[language].addButton}
              </button>
              <button
                className="toggle-phones-btn"
                onClick={togglePhoneDisplay}
              >
                {showAllPhones
                  ? translations[language].hideAllPhones
                  : translations[language].showAllPhones}
              </button>
            </div>
          </div>

          {/* Filter Section */}
          <div className="filter-section">
            <h3>{translations[language].filters}</h3>
            <div className="filter-grid">
              <div className="filter-group">
                <label>{translations[language].searchByName}</label>
                <input
                  type="text"
                  name="searchName"
                  value={filters.searchName}
                  onChange={handleFilterChange}
                  placeholder={translations[language].searchByName}
                />
              </div>

              <div className="filter-group">
                <label>{translations[language].searchByPhone}</label>
                <input
                  type="text"
                  name="searchPhone"
                  value={filters.searchPhone}
                  onChange={handleFilterChange}
                  placeholder={translations[language].searchByPhone}
                />
              </div>

              <div className="filter-group">
                <label>{translations[language].searchByGST}</label>
                <input
                  type="text"
                  name="searchGST"
                  value={filters.searchGST}
                  onChange={handleFilterChange}
                  placeholder={translations[language].searchByGST}
                />
              </div>

              <div className="filter-group">
                <label>{translations[language].fromDate}</label>
                <input
                  type="date"
                  name="fromDate"
                  value={filters.fromDate}
                  onChange={handleFilterChange}
                />
              </div>

              <div className="filter-group">
                <label>{translations[language].toDate}</label>
                <input
                  type="date"
                  name="toDate"
                  value={filters.toDate}
                  onChange={handleFilterChange}
                />
              </div>
              <div className="export-button">
                <button
                  className="vendor-export-btn-excel"
                  onClick={exportToExcel}
                >
                  {translations[language].exportExcel}
                </button>
              </div>
              <div className="export-button">
                <button className="vendor-export-btn-pdf" onClick={exportToPDF}>
                  {translations[language].exportPDF}
                </button>
              </div>
              <button className="clear-filters-btn" onClick={clearFilters}>
                {translations[language].clearFilters}
              </button>
            </div>
          </div>

          {loading ? (
            <div className="containerspinner">
              <div className="spinner-square">
                <div className="square-1 square"></div>
                <div className="square-2 square"></div>
                <div className="square-3 square"></div>
              </div>
            </div>
          ) : (
            <div className="vendor-table-container">
              <table className="vendor-table">
                <thead>
                  <tr>
                    <th>{translations[language].sno}</th>
                    <th>{translations[language].id}</th>
                    <th>{translations[language].name}</th>
                    <th>
                      {showAllPhones
                        ? translations[language].allPhones
                        : translations[language].phone}
                    </th>
                    <th>{translations[language].address}</th>
                    <th>{translations[language].gst}</th>
                    <th>{translations[language].created}</th>
                    <th>{translations[language].actions}</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredVendors.length > 0 ? (
                    filteredVendors.map((vendor, index) => (
                      // <tr key={vendor.id}>
                      <tr
                        key={vendor.id}
                        id={`vendor-${vendor.id}`}
                        className={
                          highlightedVendor === vendor.id
                            ? "highlighted-vendor"
                            : ""
                        }
                      >
                        <td>{index + 1}</td>
                        <td>{vendor.id}</td>
                        <td>{getTranslatedName(vendor)}</td>
                        <td className="phone-cell">
                          {showAllPhones ? (
                            <div className="all-phones">
                              {formatPhoneNumbers(vendor)
                                .split("\n")
                                .map((phone, i) => (
                                  <div key={i}>{phone}</div>
                                ))}
                            </div>
                          ) : (
                            vendor.phone || "-"
                          )}
                        </td>
                        <td>{getTranslatedAddress(vendor)}</td>
                        <td>{vendor.gst_number || "-"}</td>
                        <td>
                          {new Date(vendor.created_at).toLocaleDateString()}
                        </td>
                        <td className="actions">
                          <button
                            className="edit-btn"
                            onClick={() => handleEdit(vendor.id)}
                          >
                            {translations[language].edit}
                          </button>
                          <button
                            className="delete-btn"
                            onClick={() => handleDelete(vendor.id)}
                          >
                            {translations[language].delete}
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="8" className="no-data">
                        {translations[language].noData}
                      </td>
                    </tr>
                  )}
                  {location.state?.vendorName && (
                    <div className="vendor-alert">
                      <p>
                        {translations[language].contactVendor}:{" "}
                        <strong>{location.state.vendorName}</strong>
                      </p>
                    </div>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Vendorlist;
