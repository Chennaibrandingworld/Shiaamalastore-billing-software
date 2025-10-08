import React, { useContext, useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Header from "../../mainpages/Header";
import Sidenav from "../../mainpages/Sidenav";
import { LanguageContext } from "../../../LanguageContext";
import * as XLSX from "xlsx";
import { jsPDF } from "jspdf";
import "jspdf-autotable";
import "./Vendorreport.css";
import Swal from "sweetalert2";

const Vendorbilldata = () => {
  const { branchId, billId } = useParams();
  const navigate = useNavigate();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileView, setIsMobileView] = useState(false);
  const [isMobileSidebarVisible, setIsMobileSidebarVisible] = useState(false);
  const { language } = useContext(LanguageContext);
  const [billData, setBillData] = useState(null);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [bills, setBills] = useState([]);
  // Translations
  const translations = {
    en: {
      title: "Vendor Bill Detail",
      backButton: "Back to Vendor Report",
      billInfo: "Bill Information",
      transactionsInfo: "Payment Transactions",
      itemsInfo: "Bill Items",
      billId: "Bill ID",
      billAmount: "Bill Amount",
      totalPaid: "Total Paid",
      totalDue: "Total Due",
      vendor: "Vendor",
      note: "Note",
      billDate: "Bill Date",
      receivedDate: "Received Date",
      product: "Product",
      quantity: "Quantity",
      rate: "Rate",
      total: "Total",
      transactionId: "Transaction ID",
      paidAmount: "Paid Amount",
      date: "Date",
      loading: "Loading...",
      error: "Error",
      noData: "No bill data found",
      exportPDF: "Export PDF",
      exportExcel: "Export Excel",
      paymentHistory: "Payment History",
      status: "Status",
      paid: "Paid",
      partial: "Partial",
      pending: "Pending",
      paymentMethod: "Payment Method",
      actions: "Actions",
      edit: "Edit",
      delete: "Delete",
      deleteConfirmTitle: "Are you sure?",
      deleteConfirmText: "You won't be able to revert this!",
      deleteConfirmButton: "Yes, delete it!",
      deleteCancelButton: "Cancel",
      deleteSuccessTitle: "Deleted!",
      deleteSuccessText: "Transaction has been deleted.",
    },
    ta: {
      title: "விற்பனையாளர் பில் விவரம்",
      backButton: "விற்பனையாளர் அறிக்கைக்கு திரும்பு",
      billInfo: "பில் தகவல்",
      transactionsInfo: "கட்டண பரிவர்த்தனைகள்",
      itemsInfo: "பில் பொருட்கள்",
      billId: "பில் ஐடி",
      billAmount: "பில் தொகை",
      totalPaid: "மொத்தம் செலுத்தப்பட்டது",
      totalDue: "மொத்தம் நிலுவை",
      vendor: "விற்பனையாளர்",
      note: "குறிப்பு",
      billDate: "பில் தேதி",
      receivedDate: "பெறப்பட்ட தேதி",
      product: "தயாரிப்பு",
      quantity: "அளவு",
      rate: "விகிதம்",
      total: "மொத்தம்",
      transactionId: "பரிவர்த்தனை ஐடி",
      paidAmount: "செலுத்தப்பட்ட தொகை",
      date: "தேதி",
      loading: "ஏற்றுகிறது...",
      error: "பிழை",
      noData: "பில் தரவு கிடைக்கவில்லை",
      exportPDF: "PDF ஏற்றுமதி",
      exportExcel: "Excel ஏற்றுமதி",
      paymentHistory: "கட்டண வரலாறு",
      status: "நிலை",
      paid: "செலுத்தப்பட்டது",
      partial: "பகுதியளவு",
      pending: "நிலுவையில்",
      paymentMethod: "கட்டண முறை",
      actions: "செயல்கள்",
      edit: "திருத்து",
      delete: "அழி",
      deleteConfirmTitle: "நீங்கள் உறுதியாக இருக்கிறீர்களா?",
      deleteConfirmText: "இதை மீண்டும் மீட்டெடுக்க முடியாது!",
      deleteConfirmButton: "ஆம், அழிக்கவும்!",
      deleteCancelButton: "ரத்து செய்",
      deleteSuccessTitle: "அழிக்கப்பட்டது!",
      deleteSuccessText: "பரிவர்த்தனை அழிக்கப்பட்டது.",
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

  // Fetch product list
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const token = localStorage.getItem("access");
        const url = `https://bill.shiaamalastore.com/api/api/product-list/branch_id=1/`;

        const response = await fetch(url, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (response.ok) {
          const data = await response.json();
          setProducts(data);
        } else {
          console.error("Failed to fetch products");
        }
      } catch (err) {
        console.error("Error fetching products:", err);
      }
    };

    fetchProducts();
  }, []);

  // Fetch bill detail data
  const fetchBillDetail = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("access");
      const url = `https://bill.shiaamalastore.com/api/api/vendor/bill/list/${branchId}/${billId}/`;

      const response = await fetch(url, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.ok) {
        const data = await response.json();
        setBillData(data);
      } else {
        throw new Error("Failed to fetch bill details");
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBillDetail();
  }, [branchId, billId]);

  // Function to get product name based on language
  const getProductName = (productId) => {
    const product = products.find((p) => p.id === productId);
    if (!product) return "Product Not Found";

    if (language === "ta" && product.name_ta) {
      return product.name_ta;
    } else if (language === "ta" && product.product_name_ta) {
      return product.product_name_ta;
    }

    return product.name || "Unnamed Product";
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
    if (!dateString) return "-";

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

  // Get payment status
  const getPaymentStatus = () => {
    if (!billData) return "";

    if (parseFloat(billData.total_due_amount) === 0) {
      return translations[language].paid;
    } else if (parseFloat(billData.total_paid_amount) > 0) {
      return translations[language].partial;
    } else {
      return translations[language].pending;
    }
  };

  // Delete transaction function
  const handleDeleteTransaction = async (transactionId) => {
    const result = await Swal.fire({
      title: translations[language].deleteConfirmTitle,
      text: translations[language].deleteConfirmText,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: translations[language].deleteConfirmButton,
      cancelButtonText: translations[language].deleteCancelButton,
    });

    if (result.isConfirmed) {
      try {
        const token = localStorage.getItem("access");
        const url = `https://bill.shiaamalastore.com/api/api/transaction/delete/${branchId}/${billId}/${transactionId}/`;

        const response = await fetch(url, {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (response.ok) {
          Swal.fire(
            translations[language].deleteSuccessTitle,
            translations[language].deleteSuccessText,
            "success"
          );
          // Refresh the bill data
          fetchBillDetail();
        } else {
          const errorData = await response.json();
          throw new Error(errorData.detail || "Failed to delete transaction");
        }
      } catch (error) {
        Swal.fire({
          title: translations[language].errorTitle,
          text: error.message,
          icon: "error",
        });
      }
    }
  };

  // Export to PDF
  const exportToPDF = () => {
    if (!billData) return;

    const doc = new jsPDF();

    // Add title
    doc.setFontSize(16);
    doc.text(`${translations[language].title} - ${billData.bill_id}`, 14, 15);

    // Add bill info
    doc.setFontSize(12);
    doc.text(`${translations[language].billId}: ${billData.bill_id}`, 14, 25);
    doc.text(
      `${translations[language].billAmount}: ${formatCurrency(
        parseFloat(billData.bill_amount)
      )}`,
      14,
      32
    );
    doc.text(
      `${translations[language].totalPaid}: ${formatCurrency(
        billData.total_paid_amount
      )}`,
      14,
      39
    );
    doc.text(
      `${translations[language].totalDue}: ${formatCurrency(
        billData.total_due_amount
      )}`,
      14,
      46
    );
    doc.text(`${translations[language].status}: ${getPaymentStatus()}`, 14, 53);
    doc.text(
      `${translations[language].billDate}: ${formatDate(billData.bill_date)}`,
      14,
      60
    );
    doc.text(
      `${translations[language].receivedDate}: ${formatDate(
        billData.received_date
      )}`,
      14,
      67
    );

    // Add items table
    const itemsTableColumn = [
      translations[language].product,
      translations[language].quantity,
      translations[language].rate,
      translations[language].total,
    ];

    const itemsTableRows = [];

    billData.items.forEach((item) => {
      const itemData = [
        getProductName(item.product_id || item.product),
        item.quantity,
        formatCurrency(parseFloat(item.rate)),
        formatCurrency(parseFloat(item.total)),
      ];
      itemsTableRows.push(itemData);
    });

    doc.autoTable({
      head: [itemsTableColumn],
      body: itemsTableRows,
      startY: 75,
      styles: { fontSize: 10 },
      headStyles: { fillColor: [41, 128, 185] },
      theme: "grid",
    });

    // Add transactions table if exists
    if (billData.transactions && billData.transactions.length > 0) {
      const transactionsTableColumn = [
        translations[language].transactionId,
        translations[language].paidAmount,
        translations[language].date,
        translations[language].paymentMethod,
        translations[language].paymentHistory,
        translations[language].note,
      ];

      const transactionsTableRows = [];

      billData.transactions.forEach((transaction) => {
        const transactionData = [
          transaction.id,
          formatCurrency(parseFloat(transaction.paid_amount)),
          formatDate(transaction.date),
          transaction.payment_method || "-",
          transaction.payment_history || "-",
          transaction.note || "-",
        ];
        transactionsTableRows.push(transactionData);
      });

      doc.autoTable({
        head: [transactionsTableColumn],
        body: transactionsTableRows,
        startY: doc.lastAutoTable.finalY + 15,
        styles: { fontSize: 8 },
        headStyles: { fillColor: [58, 166, 42] },
        theme: "grid",
        tableWidth: "wrap",
      });
    }

    // Save the PDF
    doc.save(`Vendor_Bill_${billData.bill_id}.pdf`);
  };

  // Export to Excel
  const exportToExcel = () => {
    if (!billData) return;

    const workbook = XLSX.utils.book_new();

    // Add bill info as first sheet
    const billInfoSheet = XLSX.utils.json_to_sheet([
      {
        [translations[language].billId]: billData.bill_id,
        [translations[language].billAmount]: parseFloat(billData.bill_amount),
        [translations[language].totalPaid]: billData.total_paid_amount,
        [translations[language].totalDue]: billData.total_due_amount,
        [translations[language].status]: getPaymentStatus(),
        [translations[language].vendor]: billData.vendor,
        [translations[language].billDate]: formatDate(billData.bill_date),
        [translations[language].receivedDate]: formatDate(
          billData.received_date
        ),
        [translations[language].note]:
          language === "ta" && billData.note_ta
            ? billData.note_ta
            : billData.note,
      },
    ]);

    XLSX.utils.book_append_sheet(workbook, billInfoSheet, "Bill Info");

    // Add items as second sheet
    const itemsSheet = XLSX.utils.json_to_sheet(
      billData.items.map((item) => ({
        [translations[language].product]: getProductName(
          item.product_id || item.product
        ),
        [translations[language].quantity]: item.quantity,
        [translations[language].rate]: parseFloat(item.rate),
        [translations[language].total]: parseFloat(item.total),
      }))
    );

    XLSX.utils.book_append_sheet(workbook, itemsSheet, "Items");

    // Add transactions as third sheet if exists
    if (billData.transactions && billData.transactions.length > 0) {
      const transactionsSheet = XLSX.utils.json_to_sheet(
        billData.transactions.map((transaction) => ({
          [translations[language].transactionId]: transaction.id,
          [translations[language].paidAmount]: parseFloat(
            transaction.paid_amount
          ),
          [translations[language].date]: transaction.date,
          [translations[language].paymentMethod]:
            transaction.payment_method || "",
          [translations[language].paymentHistory]:
            transaction.payment_history || "",
          [translations[language].note]: transaction.note || "",
        }))
      );

      XLSX.utils.book_append_sheet(workbook, transactionsSheet, "Transactions");
    }

    XLSX.writeFile(workbook, `Vendor_Bill_${billData.bill_id}.xlsx`);
  };

  const handleEdit = (transactionId) => {
    navigate(`/Vendortransactionedit/${branchId}/${billId}/${transactionId}`);
  };

  const handlebillEdit = (billId) => {
    const branchId = localStorage.getItem("branch_id") || "";
    navigate(`/vendorbilledit/${branchId}/${billId}`);
  };

  // Handle delete bill
  const handleDelete = async (billId) => {
    const branchId = localStorage.getItem("branch_id") || "";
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
        const response = await fetch(
          `https://bill.shiaamalastore.com/api/api/vendor/bill/delete/${branchId}/${billId}/`,
          {
            method: "DELETE",
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (response.ok) {
          setBills(bills.filter((bill) => bill.bill_id !== billId));
          Swal.fire(
            translations[language].deleteSuccessTitle,
            translations[language].deleteSuccessText,
            "success"
          );
          navigate(-1);
        } else {
          const errorData = await response.json();
          throw new Error(errorData.detail || "Failed to delete bill");
        }
      }
    } catch (error) {
      Swal.fire(translations[language].error, error.message, "error");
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
        <div className="vendor-bill-container">
          <div className="detail-header">
            <h1>{translations[language].title}</h1>
            <div className="header-buttons">
              <button className="back-button" onClick={() => navigate(-1)}>
                {translations[language].backButton}
              </button>
              {billData && (
                <div className="export-buttons">
                  <button className="export-btn pdf" onClick={exportToPDF}>
                    {translations[language].exportPDF}
                  </button>
                  <button className="export-btn excel" onClick={exportToExcel}>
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
          ) : billData ? (
            <>
              <div className="bill-info-section">
                <h2>{translations[language].billInfo}</h2>
                <div className="info-grid">
                  <div className="info-item">
                    <span className="info-label">
                      {translations[language].billId}:
                    </span>
                    <span className="info-value">{billData.bill_id}</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">
                      {translations[language].billAmount}:
                    </span>
                    <span className="info-value">
                      {formatCurrency(parseFloat(billData.bill_amount))}
                    </span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">
                      {translations[language].totalPaid}:
                    </span>
                    <span className="info-value">
                      {formatCurrency(billData.total_paid_amount)}
                    </span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">
                      {translations[language].totalDue}:
                    </span>
                    <span className="info-value">
                      {formatCurrency(billData.total_due_amount)}
                    </span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">
                      {translations[language].status}:
                    </span>
                    <span className="info-value">{getPaymentStatus()}</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">
                      {translations[language].vendor}:
                    </span>
                    <span className="info-value">{billData.vendor}</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">
                      {translations[language].billDate}:
                    </span>
                    <span className="info-value">
                      {formatDate(billData.bill_date)}
                    </span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">
                      {translations[language].receivedDate}:
                    </span>
                    <span className="info-value">
                      {formatDate(billData.received_date)}
                    </span>
                  </div>
                  <div className="info-item full-width">
                    <span className="info-label">
                      {translations[language].note}:
                    </span>
                    <span className="info-value">
                      {language === "ta" && billData.note_ta
                        ? billData.note_ta
                        : billData.note || "-"}
                    </span>
                  </div>
                  <button
                    className="edit-btn"
                    onClick={() => handlebillEdit(billData.bill_id)}
                  >
                    {translations[language].edit}
                  </button>
                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(billData.bill_id)}
                  >
                    {translations[language].delete}
                  </button>
                </div>
              </div>

              <div className="items-section">
                <h2>{translations[language].itemsInfo}</h2>
                {billData.items && billData.items.length > 0 ? (
                  <div className="items-table-container">
                    <table className="items-table">
                      <thead>
                        <tr>
                          <th>{translations[language].product}</th>
                          <th>{translations[language].quantity}</th>
                          <th>{translations[language].rate}</th>
                          <th>{translations[language].total}</th>
                        </tr>
                      </thead>
                      <tbody>
                        {billData.items.map((item, index) => (
                          <tr key={index}>
                            <td>
                              {getProductName(item.product_id || item.product)}
                            </td>
                            <td>{item.quantity}</td>
                            <td>{formatCurrency(parseFloat(item.rate))}</td>
                            <td>{formatCurrency(parseFloat(item.total))}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="no-data">{translations[language].noData}</div>
                )}
              </div>

              <div className="transactions-section">
                <h2>{translations[language].paymentHistory}</h2>
                {billData.transactions && billData.transactions.length > 0 ? (
                  <div className="transactions-table-container">
                    <table className="transactions-table">
                      <thead>
                        <tr>
                          <th>{translations[language].transactionId}</th>
                          <th>{translations[language].paidAmount}</th>
                          <th>{translations[language].date}</th>
                          <th>{translations[language].paymentMethod}</th>
                          <th>{translations[language].paymentHistory}</th>
                          <th>{translations[language].note}</th>
                          <th>{translations[language].actions}</th>
                        </tr>
                      </thead>
                      <tbody>
                        {billData.transactions.map((transaction) => (
                          <tr key={transaction.id}>
                            <td>{transaction.id}</td>
                            <td>
                              {formatCurrency(
                                parseFloat(transaction.paid_amount)
                              )}
                            </td>
                            <td>{formatDate(transaction.date)}</td>
                            <td>{transaction.payment_method || "-"}</td>
                            <td>{transaction.payment_history || "-"}</td>
                            <td>{transaction.note || "-"}</td>
                            <td>
                              <div className="action-buttons">
                                <button
                                  className="edit-btn"
                                  onClick={() => handleEdit(transaction.id)}
                                >
                                  {translations[language].edit}
                                </button>
                                <button
                                  className="delete-btn"
                                  onClick={() =>
                                    handleDeleteTransaction(transaction.id)
                                  }
                                >
                                  {translations[language].delete}
                                </button>
                              </div>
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

export default Vendorbilldata;
