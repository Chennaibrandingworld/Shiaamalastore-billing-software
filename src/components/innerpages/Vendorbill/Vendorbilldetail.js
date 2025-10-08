// import React, { useEffect, useState, useContext } from "react";
// import { useParams } from "react-router-dom";
// import Header from "../../mainpages/Header";
// import Sidenav from "../../mainpages/Sidenav";
// import { LanguageContext } from "../../../LanguageContext";
// import "./Vendorbill.css";

// const Vendorbilldetail = () => {
//   const [isCollapsed, setIsCollapsed] = useState(false);
//   const [isMobileView, setIsMobileView] = useState(false);
//   const [isMobileSidebarVisible, setIsMobileSidebarVisible] = useState(false);
//   const [vendorData, setVendorData] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const { branchId, vendorId } = useParams();
//   const { language } = useContext(LanguageContext);

//   // Translations
//   const translations = {
//     en: {
//       title: "Vendor Payment Details",
//       vendorInfo: "Vendor Information",
//       paymentHistory: "Payment History",
//       vendorId: "Vendor ID",
//       billId: "Bill ID",
//       billAmount: "Bill Amount",
//       totalPaid: "Total Paid",
//       totalDue: "Total Due",
//       transactionId: "Transaction ID",
//       date: "Date",
//       paidAmount: "Paid Amount",
//       dueAmount: "Due Amount",
//       loading: "Loading...",
//       error: "Error",
//       phone: "Phone",
//       email: "Email",
//       address: "Address",
//       noData: "No payment history available",
//     },
//     ta: {
//       title: "விற்பனையாளர் கட்டண விவரங்கள்",
//       vendorInfo: "விற்பனையாளர் தகவல்",
//       paymentHistory: "கட்டண வரலாறு",
//       vendorId: "விற்பனையாளர் ஐடி",
//       billId: "பில் ஐடி",
//       billAmount: "பில் தொகை",
//       totalPaid: "மொத்தம் செலுத்தியது",
//       totalDue: "மொத்தம் நிலுவை",
//       transactionId: "பரிவர்த்தனை ஐடி",
//       date: "தேதி",
//       paidAmount: "செலுத்திய தொகை",
//       dueAmount: "நிலுவை தொகை",
//       loading: "ஏற்றுகிறது...",
//       error: "பிழை",
//       phone: "தொலைபேசி",
//       email: "மின்னஞ்சல்",
//       address: "முகவரி",
//       noData: "கட்டண வரலாறு இல்லை",
//     },
//   };

//   useEffect(() => {
//     const handleResize = () => {
//       const mobile = window.innerWidth <= 768;
//       setIsMobileView(mobile);

//       if (mobile) {
//         setIsCollapsed(false);
//       } else {
//         setIsMobileSidebarVisible(false);
//       }
//     };

//     window.addEventListener("resize", handleResize);
//     handleResize();
//     return () => window.removeEventListener("resize", handleResize);
//   }, []);

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         setLoading(true);
//         const token = localStorage.getItem("access");

//         // Fetch vendor payment details
//         const response = await fetch(
//           `https://bill.shiaamalastore.com/api/api/vendor/payment-detail/list/${branchId}/${vendorId}/`,
//           {
//             headers: {
//               Authorization: `Bearer ${token}`,
//             },
//           }
//         );

//         if (!response.ok) {
//           throw new Error("Failed to fetch vendor payment details");
//         }

//         const data = await response.json();
//         setVendorData(data);
//       } catch (err) {
//         setError(err.message);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchData();
//   }, [branchId, vendorId]);

//   const toggleSidebar = () => {
//     if (isMobileView) {
//       setIsMobileSidebarVisible((prev) => !prev);
//     } else {
//       setIsCollapsed((prev) => !prev);
//     }
//   };

//   const closeMobileSidebar = () => {
//     setIsMobileSidebarVisible(false);
//   };

//   // Get translated vendor name
//   const getTranslatedVendorName = (vendor) => {
//     if (!vendor) return "";
//     return language === "ta" && vendor.name_ta ? vendor.name_ta : vendor.name;
//   };

//   // Get translated vendor address
//   const getTranslatedVendorAddress = (vendor) => {
//     if (!vendor) return "";
//     return language === "ta" && vendor.address_ta
//       ? vendor.address_ta
//       : vendor.address;
//   };

//   // Flatten the bills and transactions into a single array for the table
//   const getPaymentHistory = () => {
//     if (!vendorData || !vendorData.bills) return [];

//     const history = [];
//     vendorData.bills.forEach((bill) => {
//       // Add bill row
//       history.push({
//         vendorId: bill.vendor,
//         billId: bill.bill_id,
//         billAmount: parseFloat(bill.bill_amount),
//         totalPaid: bill.total_paid_amount,
//         totalDue: bill.total_due_amount,
//         isBillRow: true,
//       });

//       // Add transaction rows
//       bill.transactions.forEach((transaction) => {
//         history.push({
//           transactionId: transaction.id,
//           date: transaction.date,
//           paidAmount: parseFloat(transaction.paid_amount),
//           dueAmount: bill.total_due_amount,
//           isTransactionRow: true,
//         });
//       });
//     });

//     return history;
//   };

//   if (loading) {
//     return (
//       <div className="admin-container">
//         <Header
//           isCollapsed={isCollapsed}
//           setIsCollapsed={toggleSidebar}
//           isMobile={isMobileView}
//           isMobileSidebarVisible={isMobileSidebarVisible}
//         />
//         <Sidenav
//           isCollapsed={!isMobileView && isCollapsed}
//           isMobileVisible={isMobileSidebarVisible}
//           closeMobileSidebar={closeMobileSidebar}
//         />
//         <main
//           className={`admin-main ${
//             !isMobileView && isCollapsed ? "collapsed" : ""
//           }`}
//         >
//           <div className="loading">{translations[language].loading}</div>
//         </main>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="admin-container">
//         <Header
//           isCollapsed={isCollapsed}
//           setIsCollapsed={toggleSidebar}
//           isMobile={isMobileView}
//           isMobileSidebarVisible={isMobileSidebarVisible}
//         />
//         <Sidenav
//           isCollapsed={!isMobileView && isCollapsed}
//           isMobileVisible={isMobileSidebarVisible}
//           closeMobileSidebar={closeMobileSidebar}
//         />
//         <main
//           className={`admin-main ${
//             !isMobileView && isCollapsed ? "collapsed" : ""
//           }`}
//         >
//           <div className="error">
//             {translations[language].error}: {error}
//           </div>
//         </main>
//       </div>
//     );
//   }

//   const paymentHistory = getPaymentHistory();

//   return (
//     <div className="admin-container">
//       <Header
//         isCollapsed={isCollapsed}
//         setIsCollapsed={toggleSidebar}
//         isMobile={isMobileView}
//         isMobileSidebarVisible={isMobileSidebarVisible}
//       />

//       <Sidenav
//         isCollapsed={!isMobileView && isCollapsed}
//         isMobileVisible={isMobileSidebarVisible}
//         closeMobileSidebar={closeMobileSidebar}
//       />

//       <main
//         className={`admin-main ${
//           !isMobileView && isCollapsed ? "collapsed" : ""
//         }`}
//       >
//         <div className="vendor-detail-container">
//           <h1>{translations[language].title}</h1>

//           {vendorData && (
//             <div className="vendor-info">
//               <h2>
//                 {translations[language].vendorId}: {vendorId}
//               </h2>
//               <p>
//                 {translations[language].totalPaid}:{" "}
//                 {vendorData.vendor_total_paid_amount.toFixed(2)}
//               </p>
//               <p>
//                 {translations[language].totalDue}:{" "}
//                 {vendorData.vendor_total_due_amount.toFixed(2)}
//               </p>
//             </div>
//           )}

//           <div className="payment-history">
//             <h2>{translations[language].paymentHistory}</h2>
//             <div className="table-container">
//               {paymentHistory.length > 0 ? (
//                 <table className="payment-table">
//                   <thead>
//                     <tr>
//                       <th>{translations[language].vendorId}</th>
//                       <th>{translations[language].billId}</th>
//                       <th>{translations[language].billAmount}</th>
//                       <th>{translations[language].totalPaid}</th>
//                       <th>{translations[language].totalDue}</th>
//                       <th>{translations[language].transactionId}</th>
//                       <th>{translations[language].date}</th>
//                       <th>{translations[language].paidAmount}</th>
//                       <th>{translations[language].dueAmount}</th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {paymentHistory.map((item, index) => (
//                       <tr
//                         key={index}
//                         className={
//                           item.isBillRow ? "bill-row" : "transaction-row"
//                         }
//                       >
//                         {item.isBillRow ? (
//                           <>
//                             <td>{item.vendorId}</td>
//                             <td>{item.billId}</td>
//                             <td className="amount">
//                               {item.billAmount.toFixed(2)}
//                             </td>
//                             <td className="amount">
//                               {item.totalPaid.toFixed(2)}
//                             </td>
//                             <td className="amount">
//                               {item.totalDue.toFixed(2)}
//                             </td>
//                             <td colSpan="4"></td>
//                           </>
//                         ) : (
//                           <>
//                             <td colSpan="2"></td>
//                             <td colSpan="3"></td>
//                             <td>{item.transactionId}</td>
//                             <td>{item.date}</td>
//                             <td className="amount">
//                               {item.paidAmount.toFixed(2)}
//                             </td>
//                             <td className="amount">
//                               {item.dueAmount.toFixed(2)}
//                             </td>
//                           </>
//                         )}
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               ) : (
//                 <div className="no-data">{translations[language].noData}</div>
//               )}
//             </div>
//           </div>
//         </div>
//       </main>
//     </div>
//   );
// };

// export default Vendorbilldetail;

import React, { useEffect, useState, useContext } from "react";
import { useParams } from "react-router-dom";
import Header from "../../mainpages/Header";
import Sidenav from "../../mainpages/Sidenav";
import { LanguageContext } from "../../../LanguageContext";
import * as XLSX from "xlsx";

import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import "./Vendorbill.css";

import "jspdf-autotable";
const Vendorbilldetail = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileView, setIsMobileView] = useState(false);
  const [isMobileSidebarVisible, setIsMobileSidebarVisible] = useState(false);
  const [vendorData, setVendorData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { branchId, vendorId } = useParams();
  const { language } = useContext(LanguageContext);

  // Translations
  const translations = {
    en: {
      title: "Vendor Payment Details",
      vendorInfo: "Vendor Information",
      paymentHistory: "Payment History",
      vendorId: "Vendor ID",
      billId: "Bill ID",
      billAmount: "Bill Amount",
      totalPaid: "Total Paid",
      totalDue: "Total Due",
      transactionId: "Transaction ID",
      date: "Date",
      paidAmount: "Paid Amount",
      dueAmount: "Due Amount",
      loading: "Loading...",
      error: "Error",
      phone: "Phone",
      email: "Email",
      address: "Address",
      noData: "No payment history available",
      exportExcel: "Export to Excel",
      exportPDF: "Export to PDF",
    },
    ta: {
      title: "விற்பனையாளர் கட்டண விவரங்கள்",
      vendorInfo: "விற்பனையாளர் தகவல்",
      paymentHistory: "கட்டண வரலாறு",
      vendorId: "விற்பனையாளர் ஐடி",
      billId: "பில் ஐடி",
      billAmount: "பில் தொகை",
      totalPaid: "மொத்தம் செலுத்தியது",
      totalDue: "மொத்தம் நிலுவை",
      transactionId: "பரிவர்த்தனை ஐடி",
      date: "தேதி",
      paidAmount: "செலுத்திய தொகை",
      dueAmount: "நிலுவை தொகை",
      loading: "ஏற்றுகிறது...",
      error: "பிழை",
      phone: "தொலைபேசி",
      email: "மின்னஞ்சல்",
      address: "முகவரி",
      noData: "கட்டண வரலாறு இல்லை",
      exportExcel: "எக்செல் ஏற்றுமதி",
      exportPDF: "PDF ஏற்றுமதி",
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

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const token = localStorage.getItem("access");

        const response = await fetch(
          `https://bill.shiaamalastore.com/api/api/vendor/payment-detail/list/${branchId}/${vendorId}/`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch vendor payment details");
        }

        const data = await response.json();
        setVendorData(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [branchId, vendorId]);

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

  // Flatten the bills and transactions into a single array for the table
  const getPaymentHistory = () => {
    if (!vendorData || !vendorData.bills) return [];

    const history = [];
    vendorData.bills.forEach((bill) => {
      // Add bill row
      history.push({
        vendorId: bill.vendor,
        billId: bill.bill_id,
        billAmount: parseFloat(bill.bill_amount),
        totalPaid: bill.total_paid_amount,
        totalDue: bill.total_due_amount,
        isBillRow: true,
      });

      // Add transaction rows
      bill.transactions.forEach((transaction) => {
        history.push({
          transactionId: transaction.id,
          date: transaction.date,
          paidAmount: parseFloat(transaction.paid_amount),
          dueAmount: bill.total_due_amount,
          isTransactionRow: true,
        });
      });
    });

    return history;
  };

  const exportToExcel = () => {
    const paymentHistory = getPaymentHistory();
    const data = paymentHistory.map((item) => ({
      "Vendor ID": item.vendorId || "",
      "Bill ID": item.billId || "",
      "Bill Amount": item.isBillRow ? item.billAmount.toFixed(2) : "",
      "Total Paid": item.isBillRow ? item.totalPaid.toFixed(2) : "",
      "Total Due": item.isBillRow ? item.totalDue.toFixed(2) : "",
      "Transaction ID": item.transactionId || "",
      Date: item.date || "",
      "Paid Amount": item.paidAmount ? item.paidAmount.toFixed(2) : "",
      "Due Amount": item.dueAmount ? item.dueAmount.toFixed(2) : "",
    }));

    const worksheet = XLSX.utils.json_to_sheet(data);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "PaymentHistory");
    XLSX.writeFile(workbook, `Vendor_Payment_History_${vendorId}.xlsx`);
  };

  const exportToPDF = () => {
    const paymentHistory = getPaymentHistory();
    const doc = new jsPDF();

    // Add title
    doc.setFontSize(16);
    doc.text(`Vendor Payment Details - Vendor ID: ${vendorId}`, 14, 15);

    // Prepare data for the table
    const tableData = paymentHistory.map((item) => [
      item.vendorId || "",
      item.billId || "",
      item.isBillRow ? item.billAmount.toFixed(2) : "",
      item.isBillRow ? item.totalPaid.toFixed(2) : "",
      item.isBillRow ? item.totalDue.toFixed(2) : "",
      item.transactionId || "",
      item.date || "",
      item.paidAmount ? item.paidAmount.toFixed(2) : "",
      item.dueAmount ? item.dueAmount.toFixed(2) : "",
    ]);

    // Define table columns
    const headers = [
      "Vendor ID",
      "Bill ID",
      "Bill Amount",
      "Total Paid",
      "Total Due",
      "Transaction ID",
      "Date",
      "Paid Amount",
      "Due Amount",
    ];

    // Add the table using autoTable
    autoTable(doc, {
      head: [headers],
      body: tableData,
      startY: 25,
      styles: {
        fontSize: 8,
        cellPadding: 2,
        valign: "middle",
      },
      headStyles: {
        fillColor: [41, 128, 185],
        textColor: 255,
        fontStyle: "bold",
      },
      alternateRowStyles: {
        fillColor: [245, 245, 245],
      },
    });

    doc.save(`Vendor_Payment_History_${vendorId}.pdf`);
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
          <div className="loading">{translations[language].loading}</div>
        </main>
      </div>
    );
  }

  if (error) {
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
          <div className="error">
            {translations[language].error}: {error}
          </div>
        </main>
      </div>
    );
  }

  const paymentHistory = getPaymentHistory();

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
          <h1>{translations[language].title}</h1>

          {vendorData && (
            <div className="vendor-info">
              <h2>
                {translations[language].vendorId}: {vendorId}
              </h2>
              <p>
                {translations[language].totalPaid}:{" "}
                {vendorData.vendor_total_paid_amount.toFixed(2)}
              </p>
              <p>
                {translations[language].totalDue}:{" "}
                {vendorData.vendor_total_due_amount.toFixed(2)}
              </p>
            </div>
          )}

          <div className="payment-history">
            <div className="export-buttons">
              <button
                className="export-btn export-btn-excel"
                onClick={exportToExcel}
              >
                <i className="fas fa-file-excel"></i>
                {translations[language].exportExcel}
              </button>
              <button
                className="export-btn export-btn-pdf"
                onClick={exportToPDF}
              >
                <i className="fas fa-file-pdf"></i>
                {translations[language].exportPDF}
              </button>
            </div>

            <h2>{translations[language].paymentHistory}</h2>
            <div className="table-container">
              {paymentHistory.length > 0 ? (
                <table className="payment-table">
                  <thead>
                    <tr>
                      <th>{translations[language].vendorId}</th>
                      <th>{translations[language].billId}</th>
                      <th>{translations[language].billAmount}</th>
                      <th>{translations[language].totalPaid}</th>
                      <th>{translations[language].totalDue}</th>
                      <th>{translations[language].transactionId}</th>
                      <th>{translations[language].date}</th>
                      <th>{translations[language].paidAmount}</th>
                      <th>{translations[language].dueAmount}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {paymentHistory.map((item, index) => (
                      <tr
                        key={index}
                        className={
                          item.isBillRow ? "bill-row" : "transaction-row"
                        }
                      >
                        <td>{item.isBillRow ? item.vendorId : ""}</td>
                        <td>{item.isBillRow ? item.billId : ""}</td>
                        <td className="amount">
                          {item.isBillRow ? item.billAmount.toFixed(2) : ""}
                        </td>
                        <td className="amount">
                          {item.isBillRow ? item.totalPaid.toFixed(2) : ""}
                        </td>
                        <td className="amount">
                          {item.isBillRow ? item.totalDue.toFixed(2) : ""}
                        </td>
                        <td>
                          {item.isTransactionRow ? item.transactionId : ""}
                        </td>
                        <td>{item.isTransactionRow ? item.date : ""}</td>
                        <td className="amount">
                          {item.isTransactionRow
                            ? item.paidAmount.toFixed(2)
                            : ""}
                        </td>
                        <td className="amount">
                          {item.isTransactionRow
                            ? item.dueAmount.toFixed(2)
                            : ""}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <div className="no-data">{translations[language].noData}</div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Vendorbilldetail;
