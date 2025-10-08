import React, { useContext, useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Header from "../../mainpages/Header";
import Sidenav from "../../mainpages/Sidenav";
import { LanguageContext } from "../../../LanguageContext";
import * as XLSX from "xlsx";
import { jsPDF } from "jspdf";
import "jspdf-autotable";
import "./Vendorreport.css";

const Vendorreportdetail = () => {
  const { branchId, vendorId } = useParams();
  const navigate = useNavigate();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileView, setIsMobileView] = useState(false);
  const [isMobileSidebarVisible, setIsMobileSidebarVisible] = useState(false);
  const { language } = useContext(LanguageContext);
  const [vendorData, setVendorData] = useState(null);
  const [filteredData, setFilteredData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [dateRange, setDateRange] = useState({
    startDate: "",
    endDate: "",
  });

  // Translations
  const translations = {
    en: {
      title: "Vendor Report Detail",
      backButton: "Back to Report",
      vendorInfo: "Vendor Information",
      billsInfo: "Bills Information",
      vendorId: "Vendor ID",
      vendorName: "Vendor Name",
      phone: "Phone",
      totalBilled: "Total Billed",
      totalPaid: "Total Paid",
      totalCredit: "Total Credit",
      billId: "Bill ID",
      billDate: "Bill Date",
      receivedDate: "Received Date",
      totalAmount: "Total Amount",
      paidAmount: "Paid Amount",
      note: "Note",
      product: "Product",
      quantity: "Quantity",
      rate: "Rate",
      total: "Total",
      loading: "Loading...",
      error: "Error",
      noData: "No vendor data found",
      actions: "Actions",
      view: "View",
      viewpayment: "View Payment Detail",
      dateFilter: "Date Filter",
      startDate: "Start Date",
      endDate: "End Date",
      applyFilter: "Apply Filter",
      clearFilter: "Clear Filter",
      filterByDate: "Filter by Receiving Date Range",
      exportPDF: "Export PDF",
      exportExcel: "Export Excel",
      export: "Export",
      items: "Items",
      noReceivedDate: "Not Received",
    },
    ta: {
      title: "விற்பனையாளர் அறிக்கை விவரம்",
      backButton: "அறிக்கைக்கு திரும்பு",
      vendorInfo: "விற்பனையாளர் தகவல்",
      billsInfo: "பில் தகவல்",
      vendorId: "விற்பனையாளர் ஐடி",
      vendorName: "விற்பனையாளர் பெயர்",
      phone: "தொலைபேசி",
      totalBilled: "மொத்த பில்",
      totalPaid: "மொத்த பணம்",
      totalCredit: "மொத்த கடன்",
      billId: "பில் ஐடி",
      billDate: "பில் தேதி",
      receivedDate: "பெறப்பட்ட தேதி",
      totalAmount: "மொத்த தொகை",
      paidAmount: "செலுத்தப்பட்ட தொகை",
      note: "குறிப்பு",
      product: "தயாரிப்பு",
      quantity: "அளவு",
      rate: "விகிதம்",
      total: "மொத்தம்",
      loading: "ஏற்றுகிறது...",
      error: "பிழை",
      noData: "விற்பனையாளர் தரவு கிடைக்கவில்லை",
      actions: "செயல்கள்",
      view: "காண்க",
      viewpayment: "கொடுப்பனவு விவரம் காண்க",
      dateFilter: "தேதி வடிகட்டி",
      startDate: "தொடக்க தேதி",
      endDate: "முடிவு தேதி",
      applyFilter: "வடிகட்டி பயன்படுத்து",
      clearFilter: "வடிகட்டி அழி",
      filterByDate: "பெறப்பட்ட தேதி வரம்பால் வடிகட்டு",
      exportPDF: "PDF ஏற்றுமதி",
      exportExcel: "Excel ஏற்றுமதி",
      export: "ஏற்றுமதி",
      items: "பொருட்கள்",
      noReceivedDate: "பெறப்படவில்லை",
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

  const toggleSidebar = () => {
    if (isMobileView) setIsMobileSidebarVisible((prev) => !prev);
    else setIsCollapsed((prev) => !prev);
  };

  const closeMobileSidebar = () => setIsMobileSidebarVisible(false);

  // Fetch vendor detail data
  useEffect(() => {
    const fetchVendorDetail = async () => {
      try {
        setLoading(true);
        const token = localStorage.getItem("access");
        const url = `https://bill.shiaamalastore.com/api/api/vendor/bill/full/${branchId}/${vendorId}/`;

        const response = await fetch(url, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (response.ok) {
          const data = await response.json();
          setVendorData(data);
          setFilteredData(data);
        } else {
          throw new Error("Failed to fetch vendor details");
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchVendorDetail();
  }, [branchId, vendorId]);

  // Handle date filter change
  const handleDateFilterChange = (e) => {
    const { name, value } = e.target;
    setDateRange((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Apply date filter based on receiving date
  const applyDateFilter = () => {
    if (!vendorData) return;

    const { startDate, endDate } = dateRange;

    if (!startDate && !endDate) {
      setFilteredData(vendorData);
      return;
    }

    const filtered = { ...vendorData };

    // Filter bills by receiving date
    if (vendorData.bills && vendorData.bills.length > 0) {
      filtered.bills = vendorData.bills.filter((bill) => {
        // If no received date, check if we should include based on filter settings
        if (!bill.received_date) {
          // If filtering for bills without received date
          if (!startDate && !endDate) return true;
          // If we have a start date but no received date, exclude
          if (startDate) return false;
          // If we have only end date but no received date, exclude
          if (endDate) return false;
        }

        const receivedDate = new Date(bill.received_date);
        const start = startDate ? new Date(startDate) : null;
        const end = endDate ? new Date(endDate) : null;

        if (start && end) {
          return receivedDate >= start && receivedDate <= end;
        } else if (start) {
          return receivedDate >= start;
        } else if (end) {
          return receivedDate <= end;
        }
        return true;
      });
    }

    setFilteredData(filtered);
  };

  // Clear date filter
  const clearDateFilter = () => {
    setDateRange({
      startDate: "",
      endDate: "",
    });
    setFilteredData(vendorData);
  };

  // Format currency values
  const formatCurrency = (value) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value);
  };

  // Format date
  const formatDate = (dateString) => {
    if (!dateString) return translations[language].noReceivedDate;

    const options = {
      year: "numeric",
      month: "short",
      day: "numeric",
    };
    return new Date(dateString).toLocaleDateString(
      language === "ta" ? "ta-IN" : "en-IN",
      options
    );
  };

  const handleViewBill = (billId) => {
    navigate(`/vendorbilldata/${branchId}/${billId}`);
  };

  // Export to PDF
  const exportToPDF = () => {
    const doc = new jsPDF();

    // Add title
    doc.setFontSize(16);
    doc.text(
      `${translations[language].title} - ${vendorData.vendor_name}`,
      14,
      15
    );

    // Add vendor info
    doc.setFontSize(12);
    doc.text(
      `${translations[language].vendorId}: ${vendorData.vendor_id}`,
      14,
      25
    );
    doc.text(
      `${translations[language].vendorName}: ${
        language === "ta" && vendorData.vendor_name_ta
          ? vendorData.vendor_name_ta
          : vendorData.vendor_name
      }`,
      14,
      32
    );
    doc.text(`${translations[language].phone}: ${vendorData.phone}`, 14, 39);
    doc.text(
      `${translations[language].totalBilled}: ${formatCurrency(
        vendorData.total_billed
      )}`,
      14,
      46
    );
    doc.text(
      `${translations[language].totalPaid}: ${formatCurrency(
        vendorData.total_paid
      )}`,
      14,
      53
    );
    doc.text(
      `${translations[language].totalCredit}: ${formatCurrency(
        vendorData.total_credit
      )}`,
      14,
      60
    );

    // Add bills table
    const tableColumn = [
      translations[language].billId,
      translations[language].billDate,
      translations[language].receivedDate,
      translations[language].totalAmount,
      translations[language].paidAmount,
    ];

    const tableRows = [];

    filteredData.bills.forEach((bill) => {
      const billData = [
        bill.id,
        formatDate(bill.bill_date),
        formatDate(bill.received_date),
        formatCurrency(parseFloat(bill.total_amount)),
        formatCurrency(bill.paid_amount),
      ];
      tableRows.push(billData);
    });

    doc.autoTable({
      head: [tableColumn],
      body: tableRows,
      startY: 70,
      styles: { fontSize: 10 },
      headStyles: { fillColor: [41, 128, 185] },
    });

    // Save the PDF
    doc.save(`Vendor_Report_${vendorData.vendor_id}.pdf`);
  };

  // Export to Excel
  const exportToExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(
      filteredData.bills.map((bill) => ({
        [translations[language].billId]: bill.id,
        [translations[language].billDate]: formatDate(bill.bill_date),
        [translations[language].receivedDate]: formatDate(bill.received_date),
        [translations[language].totalAmount]: parseFloat(bill.total_amount),
        [translations[language].paidAmount]: bill.paid_amount,
        [translations[language].note]:
          language === "ta" && bill.note_ta ? bill.note_ta : bill.note,
      }))
    );

    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Vendor Bills");

    // Add vendor info as a second sheet
    const vendorInfoSheet = XLSX.utils.json_to_sheet([
      {
        [translations[language].vendorId]: vendorData.vendor_id,
        [translations[language].vendorName]:
          language === "ta" && vendorData.vendor_name_ta
            ? vendorData.vendor_name_ta
            : vendorData.vendor_name,
        [translations[language].phone]: vendorData.phone,
        [translations[language].totalBilled]: vendorData.total_billed,
        [translations[language].totalPaid]: vendorData.total_paid,
        [translations[language].totalCredit]: vendorData.total_credit,
      },
    ]);

    XLSX.utils.book_append_sheet(workbook, vendorInfoSheet, "Vendor Info");

    XLSX.writeFile(workbook, `Vendor_Report_${vendorData.vendor_id}.xlsx`);
  };
  const handlebill = (vendorId) => {
    const branchId = localStorage.getItem("branch_id") || "";
    navigate(`/vendorbilldetail/${branchId}/${vendorId}`);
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
        <div className="vendor-detail-container">
          <div className="detail-header">
            <h1>{translations[language].title}</h1>
            <div className="header-buttons">
              <button
                className="back-button"
                onClick={() => navigate("/vendorreport")}
              >
                {translations[language].backButton}
              </button>
              {filteredData &&
                filteredData.bills &&
                filteredData.bills.length > 0 && (
                  <div className="export-buttons">
                    <button className="export-btn pdf" onClick={exportToPDF}>
                      {translations[language].exportPDF}
                    </button>
                    <button
                      className="export-btn excel"
                      onClick={exportToExcel}
                    >
                      {translations[language].exportExcel}
                    </button>
                  </div>
                )}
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
          ) : error ? (
            <div className="error-message">
              {translations[language].error}: {error}
            </div>
          ) : filteredData ? (
            <>
              <div className="vendor-info-section">
                <h2>{translations[language].vendorInfo}</h2>
                <div className="info-grid">
                  <div className="info-item">
                    <span className="info-label">
                      {translations[language].vendorId}:
                    </span>
                    <span className="info-value">{filteredData.vendor_id}</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">
                      {translations[language].vendorName}:
                    </span>
                    <span className="info-value">
                      {language === "ta" && filteredData.vendor_name_ta
                        ? filteredData.vendor_name_ta
                        : filteredData.vendor_name}
                    </span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">
                      {translations[language].phone}:
                    </span>
                    <span className="info-value">{filteredData.phone}</span>
                  </div>
                  {filteredData.phones && filteredData.phones.length > 0 && (
                    <div className="info-item">
                      <span className="info-label">
                        {translations[language].phone}:
                      </span>
                      <span className="info-value">
                        {filteredData.phones.map((phone) => (
                          <div key={phone.id}>
                            {phone.label}: {phone.number}
                          </div>
                        ))}
                      </span>
                    </div>
                  )}
                  <div className="info-item">
                    <span className="info-label">
                      {translations[language].totalBilled}:
                    </span>
                    <span className="info-value">
                      {formatCurrency(filteredData.total_billed)}
                    </span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">
                      {translations[language].totalPaid}:
                    </span>
                    <span className="info-value">
                      {formatCurrency(filteredData.total_paid)}
                    </span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">
                      {translations[language].totalCredit}:
                    </span>
                    <span className="info-value">
                      {formatCurrency(filteredData.total_credit)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Date Filter Section */}
              <div className="date-filter-section">
                <h3>{translations[language].filterByDate}</h3>
                <div className="date-filter-controls">
                  <div className="date-input-group">
                    <label>{translations[language].startDate}</label>
                    <input
                      type="date"
                      name="startDate"
                      value={dateRange.startDate}
                      onChange={handleDateFilterChange}
                    />
                  </div>
                  <div className="date-input-group">
                    <label>{translations[language].endDate}</label>
                    <input
                      type="date"
                      name="endDate"
                      value={dateRange.endDate}
                      onChange={handleDateFilterChange}
                    />
                  </div>
                  <div className="filter-buttons">
                    <button
                      className="apply-filter-btn"
                      onClick={applyDateFilter}
                    >
                      {translations[language].applyFilter}
                    </button>
                    <button
                      className="clear-filter-btn"
                      onClick={clearDateFilter}
                    >
                      {translations[language].clearFilter}
                    </button>
                  </div>
                </div>
              </div>

              <div className="bills-section">
                <h2>{translations[language].billsInfo}</h2>
                {filteredData.bills && filteredData.bills.length > 0 ? (
                  <div className="bills-table-container">
                    <table className="bills-table">
                      <thead>
                        <tr>
                          <th>{translations[language].billId}</th>
                          <th>{translations[language].billDate}</th>
                          <th>{translations[language].receivedDate}</th>
                          <th>{translations[language].totalAmount}</th>
                          <th>{translations[language].paidAmount}</th>
                          <th>{translations[language].note}</th>
                          <th>{translations[language].items}</th>
                          <th>{translations[language].actions}</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredData.bills.map((bill) => (
                          <tr key={bill.id}>
                            <td>{bill.id}</td>
                            <td>{formatDate(bill.bill_date)}</td>
                            <td>{formatDate(bill.received_date)}</td>
                            <td>
                              {formatCurrency(parseFloat(bill.total_amount))}
                            </td>
                            <td>{formatCurrency(bill.paid_amount)}</td>
                            <td>
                              {language === "ta" && bill.note_ta
                                ? bill.note_ta
                                : bill.note || "-"}
                            </td>
                            <td>
                              {bill.items && bill.items.length > 0 ? (
                                <details>
                                  <summary>
                                    {bill.items.length}{" "}
                                    {translations[language].items}
                                  </summary>
                                  <ul className="items-list">
                                    {bill.items.map((item, index) => (
                                      <li key={index}>
                                        {translations[language].product}:{" "}
                                        {item.product},
                                        {translations[language].quantity}:{" "}
                                        {item.quantity},
                                        {translations[language].rate}:{" "}
                                        {formatCurrency(parseFloat(item.rate))},
                                        {translations[language].total}:{" "}
                                        {formatCurrency(parseFloat(item.total))}
                                      </li>
                                    ))}
                                  </ul>
                                </details>
                              ) : (
                                "-"
                              )}
                            </td>
                            <td className="actions">
                              <button
                                className="view-btn"
                                onClick={() => handleViewBill(bill.id)}
                              >
                                {translations[language].view}
                              </button>
                              <button
                                className="view-btn"
                                onClick={() =>
                                  handlebill(filteredData.vendor_id)
                                }
                              >
                                {translations[language].viewpayment}
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="no-data">{translations[language].noData}</div>
                )}
              </div>
            </>
          ) : (
            <div className="no-data">{translations[language].noData}</div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Vendorreportdetail;
