import React, { useContext, useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Header from "../../mainpages/Header";
import Sidenav from "../../mainpages/Sidenav";
import "./Customerreport.css";
import { LanguageContext } from "../../../LanguageContext";

const Customerreportdetail = () => {
  const { branchId, customerId } = useParams();
  const navigate = useNavigate();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileView, setIsMobileView] = useState(false);
  const [isMobileSidebarVisible, setIsMobileSidebarVisible] = useState(false);
  const { language } = useContext(LanguageContext);
  const [customerData, setCustomerData] = useState(null);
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
      title: "Customer Report Detail",
      backButton: "Back to Report",
      customerInfo: "Customer Information",
      billsInfo: "Bills Information",
      customerId: "Customer ID",
      customerName: "Customer Name",
      phone: "Phone",
      type: "Type",
      totalBilled: "Total Billed",
      totalPaid: "Total Paid",
      creditBalance: "Credit Balance",
      billId: "Bill ID",
      billType: "Bill Type",
      subtotal: "Subtotal",
      discount: "Discount",
      tax: "Tax",
      total: "Total",
      paymentMethod: "Payment Method",
      paymentAmount: "Payment Amount",
      balance: "Balance",
      paymentDate: "Payment Date",
      loading: "Loading...",
      error: "Error",
      noData: "No customer data found",
      retail: "Retail",
      wholesale: "Wholesale",
      cash: "Cash",
      card: "Card",
      upi: "UPI",
      other: "Other",
      actions: "Actions",
      view: "View",
      paymentHistory: "Payment History",
      date: "Date",
      paidAmount: "Paid Amount",
      pendingBalance: "Pending Balance",
      dateFilter: "Date Filter",
      startDate: "Start Date",
      endDate: "End Date",
      applyFilter: "Apply Filter",
      clearFilter: "Clear Filter",
      filterByDate: "Filter by Date Range",
    },
    ta: {
      title: "வாடிக்கையாளர் அறிக்கை விவரம்",
      backButton: "அறிக்கைக்கு திரும்பு",
      customerInfo: "வாடிக்கையாளர் தகவல்",
      billsInfo: "பில் தகவல்",
      customerId: "வாடிக்கையாளர் ஐடி",
      customerName: "வாடிக்கையாளர் பெயர்",
      phone: "தொலைபேசி",
      type: "வகை",
      totalBilled: "மொத்த பில்",
      totalPaid: "மொத்த பணம்",
      creditBalance: "கடன் இருப்பு",
      billId: "பில் ஐடி",
      billType: "பில் வகை",
      subtotal: "உபத் தொகை",
      discount: "தள்ளுபடி",
      tax: "வரி",
      total: "மொத்தம்",
      paymentMethod: "கட்டண முறை",
      paymentAmount: "கட்டண தொகை",
      balance: "இருப்பு",
      paymentDate: "கட்டண தேதி",
      loading: "ஏற்றுகிறது...",
      error: "பிழை",
      noData: "வாடிக்கையாளர் தரவு கிடைக்கவில்லை",
      retail: "சில்லறை",
      wholesale: "மொத்த விற்பனை",
      cash: "பணம்",
      card: "கார்டு",
      upi: "யுபிஐ",
      other: "மற்றவை",
      actions: "செயல்கள்",
      view: "காண்க",
      paymentHistory: "கட்டண வரலாறு",
      date: "தேதி",
      paidAmount: "செலுத்தப்பட்ட தொகை",
      pendingBalance: "நிலுவை இருப்பு",
      dateFilter: "தேதி வடிகட்டி",
      startDate: "தொடக்க தேதி",
      endDate: "முடிவு தேதி",
      applyFilter: "வடிகட்டி பயன்படுத்து",
      clearFilter: "வடிகட்டி அழி",
      filterByDate: "தேதி வரம்பால் வடிகட்டு",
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

  // Fetch customer detail data
  useEffect(() => {
    const fetchCustomerDetail = async () => {
      try {
        setLoading(true);
        const token = localStorage.getItem("access");
        const url = `https://bill.shiaamalastore.com/api/api/customer-report/branch_id=${branchId}/customer-id=${customerId}/`;

        const response = await fetch(url, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (response.ok) {
          const data = await response.json();
          setCustomerData(data);
          setFilteredData(data);
        } else {
          throw new Error("Failed to fetch customer details");
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchCustomerDetail();
  }, [branchId, customerId]);

  // Handle date filter change
  const handleDateFilterChange = (e) => {
    const { name, value } = e.target;
    setDateRange((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Apply date filter
  const applyDateFilter = () => {
    if (!customerData) return;

    const { startDate, endDate } = dateRange;

    if (!startDate && !endDate) {
      setFilteredData(customerData);
      return;
    }

    const filtered = { ...customerData };

    // Filter bills
    if (customerData.bills && customerData.bills.length > 0) {
      filtered.bills = customerData.bills.filter((bill) => {
        const billDate = new Date(bill.payment_date);
        const start = startDate ? new Date(startDate) : null;
        const end = endDate ? new Date(endDate) : null;

        if (start && end) {
          return billDate >= start && billDate <= end;
        } else if (start) {
          return billDate >= start;
        } else if (end) {
          return billDate <= end;
        }
        return true;
      });
    }

    // Filter payment history
    if (
      customerData.daily_payment_history &&
      customerData.daily_payment_history.length > 0
    ) {
      filtered.daily_payment_history =
        customerData.daily_payment_history.filter((payment) => {
          if (payment.date === "Totals") return true; // Keep the totals row

          const paymentDate = new Date(payment.date);
          const start = startDate ? new Date(startDate) : null;
          const end = endDate ? new Date(endDate) : null;

          if (start && end) {
            return paymentDate >= start && paymentDate <= end;
          } else if (start) {
            return paymentDate >= start;
          } else if (end) {
            return paymentDate <= end;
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
    setFilteredData(customerData);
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
    if (dateString === "Totals") {
      return translations[language].total;
    }

    const options = {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    };
    return new Date(dateString).toLocaleDateString(
      language === "ta" ? "ta-IN" : "en-IN",
      options
    );
  };

  // Get translated payment method
  const getPaymentMethod = (method) => {
    switch (method) {
      case "cash":
        return translations[language].cash;
      case "card":
        return translations[language].card;
      case "upi":
        return translations[language].upi;
      default:
        return translations[language].other;
    }
  };

  const handleView = (billId) => {
    navigate(`/billview/${billId}`);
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
        <div className="customer-detail-container">
          <div className="detail-header">
            <h1>{translations[language].title}</h1>
            <button
              className="back-button"
              onClick={() => navigate("/customerreport")}
            >
              {translations[language].backButton}
            </button>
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
              <div className="customer-info-section">
                <h2>{translations[language].customerInfo}</h2>
                <div className="info-grid">
                  <div className="info-item">
                    <span className="info-label">
                      {translations[language].customerId}:
                    </span>
                    <span className="info-value">
                      {filteredData.customer_id}
                    </span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">
                      {translations[language].customerName}:
                    </span>
                    <span className="info-value">
                      {language === "ta" && filteredData.customer_name_ta
                        ? filteredData.customer_name_ta
                        : filteredData.customer_name}
                    </span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">
                      {translations[language].phone}:
                    </span>
                    <span className="info-value">{filteredData.phone}</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">
                      {translations[language].type}:
                    </span>
                    <span className="info-value">
                      {filteredData.type === "retail"
                        ? translations[language].retail
                        : translations[language].wholesale}
                    </span>
                  </div>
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
                      {translations[language].creditBalance}:
                    </span>
                    <span className="info-value">
                      {formatCurrency(filteredData.credit_balance)}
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

              <div className="payment-history-section">
                <h2>{translations[language].paymentHistory}</h2>
                {filteredData.daily_payment_history &&
                filteredData.daily_payment_history.length > 0 ? (
                  <div className="payment-history-table-container">
                    <table className="payment-history-table">
                      <thead>
                        <tr>
                          <th>{translations[language].date}</th>
                          <th>{translations[language].paidAmount}</th>
                          <th>{translations[language].pendingBalance}</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredData.daily_payment_history.map(
                          (payment, index) => (
                            <tr key={index}>
                              <td>{formatDate(payment.date)}</td>
                              <td>{formatCurrency(payment.payments)}</td>
                              <td>{formatCurrency(payment.current_balance)}</td>
                            </tr>
                          )
                        )}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="no-data">{translations[language].noData}</div>
                )}
              </div>

              <div className="bills-section">
                <h2>{translations[language].billsInfo}</h2>
                {filteredData.bills && filteredData.bills.length > 0 ? (
                  <div className="bills-table-container">
                    <table className="bills-table">
                      <thead>
                        <tr>
                          <th>{translations[language].billId}</th>
                          <th>{translations[language].billType}</th>
                          <th>{translations[language].subtotal}</th>
                          <th>{translations[language].discount}</th>
                          <th>{translations[language].tax}</th>
                          <th>{translations[language].total}</th>
                          <th>{translations[language].paymentMethod}</th>
                          <th>{translations[language].paymentAmount}</th>
                          <th>{translations[language].balance}</th>
                          <th>{translations[language].paymentDate}</th>
                          <th>{translations[language].actions}</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredData.bills.map((bill) => (
                          <tr key={bill.bill_id}>
                            <td>{bill.bill_id}</td>
                            <td>
                              {bill.bill_type === "retail"
                                ? translations[language].retail
                                : translations[language].wholesale}
                            </td>
                            <td>{formatCurrency(bill.subtotal)}</td>
                            <td>{formatCurrency(bill.discount)}</td>
                            <td>{formatCurrency(bill.tax)}</td>
                            <td>{formatCurrency(bill.total)}</td>
                            <td>{getPaymentMethod(bill.payment_method)}</td>
                            <td>{formatCurrency(bill.payment_amount)}</td>
                            <td>{formatCurrency(bill.balance)}</td>
                            <td>{formatDate(bill.payment_date)}</td>
                            <td className="actions">
                              <button
                                className="view-btn"
                                onClick={() => handleView(bill.bill_id)}
                              >
                                {translations[language].view}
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

export default Customerreportdetail;
