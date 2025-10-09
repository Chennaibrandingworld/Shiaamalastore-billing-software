import React, { useEffect, useState, useContext, useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Swal from "sweetalert2";
import Header from "../../mainpages/Header";
import Sidenav from "../../mainpages/Sidenav";
import { LanguageContext } from "../../../LanguageContext";
import "./Bill.css";

const BillEdit = () => {
  const { branchId, billId } = useParams();
  const navigate = useNavigate();
  const { language } = useContext(LanguageContext);

  // Layout state
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileView, setIsMobileView] = useState(false);
  const [isMobileSidebarVisible, setIsMobileSidebarVisible] = useState(false);
  const [dummyProducts, setDummyProducts] = useState([]);
  // Add these state variables near your other state declarations
  const [billDate, setBillDate] = useState(
    new Date().toISOString().split("T")[0]
  );
  const [billTime, setBillTime] = useState(
    new Date().toTimeString().slice(0, 5)
  );
  const [isDateModified, setIsDateModified] = useState(false);
  const [isTimeModified, setIsTimeModified] = useState(false);
  const user = JSON.parse(localStorage.getItem("user"));
  const isAdmin = user?.role === "admin";
  const [newDummyProduct, setNewDummyProduct] = useState({
    productname: "",
    productname_ta: "",
    quantity: 1,
    unit: "pcs",
    unit_ta: "அடுக்கு",
    price: 0,
  });

  const unitOptions = {
    pcs: { en: "Pieces", ta: "அடுக்கு" },
    kg: { en: "Kilogram", ta: "கிலோகிராம்" },
    g: { en: "Gram", ta: "கிராம்" },
    l: { en: "Liter", ta: "லிட்டர்" },
    ml: { en: "Milliliter", ta: "மில்லிலிட்டர்" },
    m: { en: "Meter", ta: "மீட்டர்" },
  };

  // Bill state
  const [originalBill, setOriginalBill] = useState(null);
  const [bill, setBill] = useState({
    bill_type: "retail",
    customer: null,
    products: [],
    subtotal: 0,
    discount: 0,
    discount_type: "none",
    tax: 0,
    total: 0,
    payment_method: "cash",
    notes: "",
    payment_amount: 0,
    balance: 0,
    payment_date: new Date().toISOString().split("T")[0],
  });

  // Customer details state
  const [customerDetails, setCustomerDetails] = useState(null);
  const [loading, setLoading] = useState(true);

  // Data state
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [showProductDropdown, setShowProductDropdown] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [tempPayment, setTempPayment] = useState({
    amount: 0,
    method: "cash",
  });
  // Refs
  const productSearchRef = useRef(null);

  // Translations
  const translations = {
    en: {
      title: "Edit Bill",
      billTypeLabel: "Bill Type",
      retail: "Retail",
      wholesale: "Wholesale",
      productSearch: "Search Products (Name or HSN)",
      customerDetails: "Customer Details",
      customerName: "Name",
      customerPhone: "Phone",
      customerEmail: "Email",
      customerAddress: "Address",
      lastBillingDate: "Last Billing Date",
      productDetails: "Product Details",
      productName: "Product Name",
      price: "Price",
      quantity: "Quantity",
      unit: "Unit",
      total: "Total",
      subtotal: "Subtotal",
      discount: "Discount",
      tax: "Tax",
      grandTotal: "Grand Total",
      paymentMethod: "Payment Method",
      cash: "Cash",
      upi: "UPI",
      card: "Card",
      credit: "Credit",
      notes: "Notes",
      updateBill: "Update Bill",
      cancel: "Cancel",
      noCustomerSelected: "No customer selected",
      discountOptions: "Discount Options",
      flatDiscount: "Flat Discount",
      percentageDiscount: "Percentage Discount",
      noDiscount: "No Discount",
      gstIncluded: "GST Included",
      nonGst: "Non-GST",
      successTitle: "Success!",
      successText: "Bill updated successfully",
      errorTitle: "Error",
      selectProduct: "Please select at least one product",
      paymentDetails: "Payment Details",
      amountPaid: "Amount Paid",
      balance: "Balance",
      originalBill: "Original Bill",
      changesDetected: "Changes detected",
      noChanges: "No changes made",
      confirmUpdate: "Are you sure you want to update this bill?",
      adminOnly: "Only admin users can edit bills",
      billDate: "Bill Date",
      billTime: "Bill Time",
      onlyAdminCanEdit: "Only admin can edit",
    },
    ta: {
      title: "பில் திருத்தவும்",
      billTypeLabel: "பில் வகை",
      retail: "சில்லறை",
      wholesale: "மொத்த விற்பனை",
      productSearch: "தயாரிப்புகளை தேடு (பெயர் அல்லது HSN)",
      customerDetails: "வாடிக்கையாளர் விவரங்கள்",
      customerName: "பெயர்",
      customerPhone: "தொலைபேசி",
      customerEmail: "மின்னஞ்சல்",
      customerAddress: "முகவரி",
      lastBillingDate: "கடைசி பில் தேதி",
      productDetails: "தயாரிப்பு விவரங்கள்",
      productName: "தயாரிப்பு பெயர்",
      price: "விலை",
      quantity: "அளவு",
      unit: "அலகு",
      total: "மொத்தம்",
      subtotal: "உபரி",
      discount: "தள்ளுபடி",
      tax: "வரி",
      grandTotal: "மொத்த தொகை",
      paymentMethod: "கட்டண முறை",
      cash: "பணம்",
      upi: "UPI",
      card: "அட்டை",
      credit: "கடன்",
      notes: "குறிப்புகள்",
      updateBill: "பில்லை புதுப்பிக்கவும்",
      cancel: "ரத்து செய்",
      noCustomerSelected: "வாடிக்கையாளர் தேர்ந்தெடுக்கப்படவில்லை",
      discountOptions: "தள்ளுபடி விருப்பங்கள்",
      flatDiscount: "நிலையான தள்ளுபடி",
      percentageDiscount: "சதவீத தள்ளுபடி",
      noDiscount: "தள்ளுபடி இல்லை",
      gstIncluded: "GST உள்ளடக்கம்",
      nonGst: "GST இல்லை",
      successTitle: "வெற்றி!",
      successText: "பில் வெற்றிகரமாக புதுப்பிக்கப்பட்டது",
      errorTitle: "பிழை",
      selectProduct: "குறைந்தது ஒரு தயாரிப்பைத் தேர்ந்தெடுக்கவும்",
      paymentDetails: "கட்டண விவரங்கள்",
      amountPaid: "செலுத்திய தொகை",
      balance: "மீதம்",
      originalBill: "அசல் பில்",
      changesDetected: "மாற்றங்கள் கண்டறியப்பட்டன",
      noChanges: "மாற்றங்கள் எதுவும் செய்யப்படவில்லை",
      confirmUpdate: "இந்த பில்லை புதுப்பிக்க விரும்புகிறீர்களா?",
      adminOnly: "நிர்வாக பயனர்கள் மட்டுமே பில்களைத் திருத்த முடியும்",
      billDate: "பில் தேதி",
      billTime: "பில் நேரம்",
      onlyAdminCanEdit: "நிர்வாகி மட்டுமே திருத்த முடியும்",
    },
  };
  // Add this useEffect to handle automatic date/time updates
  useEffect(() => {
    if (!isAdmin) {
      // Non-admin users always get current date/time
      const now = new Date();
      setBillDate(now.toISOString().split("T")[0]);
      setBillTime(now.toTimeString().slice(0, 5));
    } else if (!isDateModified) {
      // Admin users get current date if not manually modified
      setBillDate(new Date().toISOString().split("T")[0]);
    } else if (!isTimeModified) {
      // Admin users get current time if not manually modified
      setBillTime(new Date().toTimeString().slice(0, 5));
    }
  }, [isAdmin, isDateModified, isTimeModified]);
  // Fetch bill data on component mount
  useEffect(() => {
    const fetchBillData = async () => {
      try {
        const token = localStorage.getItem("access");

        // Fetch bill details
        const billResponse = await fetch(
          `https://bill.shiaamalastore.com/api/api/bill/list/branch_id=${branchId}/bill_id=${billId}/`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const billData = await billResponse.json();

        if (!billResponse.ok) {
          throw new Error(billData.detail || "Failed to fetch bill");
        }
        // In fetchBillData function, after setting the bill state:
        // Set bill date and time from the fetched data
        if (billData.bill_date) {
          setBillDate(billData.bill_date);
        }
        if (billData.bill_time) {
          setBillTime(billData.bill_time.slice(0, 5)); // Extract HH:MM from HH:MM:SS
        }
        // Convert items to products format
        const billProducts = billData.items
          ? billData.items.map((item) => ({
              id: item.product,
              name: item.product_name,
              name_ta: item.product_name_ta,
              hsn_code: item.hsn_code,
              quantity: item.quantity,
              price: item.price,
              total: item.total,
              product_type: item.product_type,
              cgst: item.cgst,
              sgst: item.sgst,
              unit: item.unit,
            }))
          : [];

        // In fetchBillData function, after setting the bill state:
        if (billData.dummyitems && billData.dummyitems.length > 0) {
          setDummyProducts(
            billData.dummyitems.map((item) => ({
              productname: item.productname,
              productname_ta: item.productname_ta,
              quantity: item.quantity,
              unit: item.unit,
              unit_ta: item.unit_ta,
              price: parseFloat(item.price) || 0,
            }))
          );
        }

        // Set original bill for comparison
        setOriginalBill({
          ...billData,
          products: billProducts,
        });

        // Set current bill state
        setBill({
          bill_type: billData.bill_type,
          customer: billData.customer,
          products: billProducts,
          subtotal: Number(billData.subtotal) || 0,
          discount: Number(billData.discount) || 0,
          discount_type: billData.discount_type || "none",
          tax: Number(billData.tax) || 0,
          total: Number(billData.total) || 0,
          payment_method: billData.payment_method,
          notes: billData.notes,
          payment_amount: Number(billData.payment_amount) || 0,
          balance: Number(billData.balance) || 0,
          payment_date: billData.payment_date,
        });

        // Fetch customer details if customer exists
        if (billData.customer) {
          const customersResponse = await fetch(
            `https://bill.shiaamalastore.com/api/api/customer/list/branch_id=${branchId}/`,
            {
              headers: {
                Authorization: `Bearer ${token}`,
              },
            }
          );

          const customersData = await customersResponse.json();
          if (customersResponse.ok) {
            const customer = customersData.find(
              (c) => c.id === billData.customer
            );
            if (customer) {
              setCustomerDetails(customer);
            }
          }
        }

        // Fetch products
        const productsResponse = await fetch(
          `https://bill.shiaamalastore.com/api/api/product-list/branch_id=${branchId}/`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const productsData = await productsResponse.json();
        setProducts(productsData || []);
        setFilteredProducts(productsData || []);

        setLoading(false);
      } catch (error) {
        console.error("Error fetching bill data:", error);
        Swal.fire({
          title: translations[language].errorTitle,
          text: error.message,
          icon: "error",
        }).then(() => {
          navigate("/bills");
        });
      }
    };

    fetchBillData();
  }, [billId, branchId, language]);

  const addDummyProduct = () => {
    if (!newDummyProduct.productname || newDummyProduct.price <= 0) {
      Swal.fire({
        title: translations[language].errorTitle,
        text: "Please enter product name and valid price",
        icon: "warning",
      });
      return;
    }

    setDummyProducts([...dummyProducts, newDummyProduct]);
    setNewDummyProduct({
      productname: "",
      productname_ta: "",
      quantity: 1,
      unit: "pcs",
      unit_ta: "அடுக்கு",
      price: 0,
    });
    updateCalculations();
  };

  const removeDummyProduct = (index) => {
    setDummyProducts(dummyProducts.filter((_, i) => i !== index));
    updateCalculations();
  };

  const updateDummyProduct = (index, field, value) => {
    const updatedProducts = [...dummyProducts];
    updatedProducts[index] = {
      ...updatedProducts[index],
      [field]: value,
    };
    setDummyProducts(updatedProducts);
    updateCalculations();
  };

  const translateDummyProductName = async (text) => {
    if (!text) return;

    try {
      const response = await fetch(
        `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=ta&dt=t&q=${encodeURIComponent(
          text
        )}`
      );

      if (!response.ok) throw new Error("Translation API error");

      const data = await response.json();
      const translatedText = data[0]?.map((item) => item[0]).join("");

      if (translatedText) {
        setNewDummyProduct((prev) => ({
          ...prev,
          productname_ta: translatedText,
        }));
      }
    } catch (error) {
      console.error("Translation error:", error);
    }
  };

  // Filter products based on search term
  useEffect(() => {
    if (searchTerm === "") {
      setFilteredProducts(products);
    } else {
      const filtered = products.filter(
        (product) =>
          product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          product.hsn_code.includes(searchTerm)
      );
      setFilteredProducts(filtered);
    }
  }, [searchTerm, products]);

  // Handle window resize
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
    handleResize(); // Initial check

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        productSearchRef.current &&
        !productSearchRef.current.contains(event.target)
      ) {
        setShowProductDropdown(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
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

  // Add product to bill
  const addProduct = (product) => {
    const existingProduct = bill.products.find((p) => p.id === product.id);
    const price = Number(
      bill.bill_type === "retail"
        ? product.retail_price
        : product.wholesale_price
    );

    if (existingProduct) {
      setBill((prev) => ({
        ...prev,
        products: prev.products.map((p) =>
          p.id === product.id
            ? {
                ...p,
                quantity: p.quantity + 1,
                total: (p.quantity + 1) * price,
              }
            : p
        ),
      }));
    } else {
      setBill((prev) => ({
        ...prev,
        products: [
          ...prev.products,
          {
            ...product,
            quantity: 1,
            price: price,
            total: price,
          },
        ],
      }));
    }
    setSearchTerm("");
    setShowProductDropdown(false);
    updateCalculations();
  };

  // Update product quantity
  const updateQuantity = (id, quantity) => {
    if (quantity < 1) return;

    const product = products.find((p) => p.id === id);
    if (!product) return;

    const availableQty = product.total_quantity || 0;
    if (quantity > availableQty) {
      Swal.fire({
        title: translations[language].errorTitle,
        text: `Only ${availableQty} units available for this product`,
        icon: "warning",
      });
      return;
    }

    setBill((prev) => ({
      ...prev,
      products: prev.products.map((p) =>
        p.id === id
          ? {
              ...p,
              quantity: quantity,
              total: quantity * p.price,
            }
          : p
      ),
    }));
    updateCalculations();
  };

  // Increment quantity
  const incrementQuantity = (id) => {
    const product = products.find((p) => p.id === id);
    if (!product) return;

    const availableQty = product.total_quantity || 0;
    const currentItem = bill.products.find((p) => p.id === id);
    if (!currentItem) return;

    const newQuantity = currentItem.quantity + 1;

    if (newQuantity > availableQty) {
      Swal.fire({
        title: translations[language].errorTitle,
        text: `Only ${availableQty} units available for this product`,
        icon: "warning",
      });
      return;
    }

    setBill((prev) => ({
      ...prev,
      products: prev.products.map((p) =>
        p.id === id
          ? {
              ...p,
              quantity: newQuantity,
              total: newQuantity * p.price,
            }
          : p
      ),
    }));
    updateCalculations();
  };

  // Decrement quantity
  const decrementQuantity = (id) => {
    setBill((prev) => ({
      ...prev,
      products: prev.products.map((p) =>
        p.id === id && p.quantity > 1
          ? {
              ...p,
              quantity: p.quantity - 1,
              total: (p.quantity - 1) * p.price,
            }
          : p
      ),
    }));
    updateCalculations();
  };

  // Remove product from bill
  const removeProduct = (id) => {
    setBill((prev) => ({
      ...prev,
      products: prev.products.filter((p) => p.id !== id),
    }));
    updateCalculations();
  };

  // Update all calculations when products change
  const updateCalculations = () => {
    setBill((prev) => {
      const productsTotal = prev.products.reduce(
        (sum, p) => sum + Number(p.total),
        0
      );
      const dummyProductsTotal = dummyProducts.reduce(
        (sum, product) => sum + product.quantity * product.price,
        0
      );
      const subtotal = Number(productsTotal + dummyProductsTotal);
      const discount = calculateDiscount(
        subtotal,
        prev.discount_type,
        Number(prev.discount)
      );
      const tax = calculateTax(prev.products); // Note: Tax is only calculated for regular products
      const total = subtotal - discount + tax;
      const balance = total - Number(prev.payment_amount);

      return {
        ...prev,
        subtotal,
        discount,
        tax,
        total,
        balance,
      };
    });
  };

  // Calculate discount
  const calculateDiscount = (subtotal, type, value) => {
    if (type === "none") return 0;
    if (type === "flat") return parseFloat(value) || 0;
    if (type === "percentage")
      return (subtotal * (parseFloat(value) || 0)) / 100;
    return 0;
  };

  // Calculate tax
  const calculateTax = (products) => {
    return products.reduce((sum, product) => {
      if (
        product.product_type === "non_agricultural" &&
        product.cgst &&
        product.sgst
      ) {
        const taxRate =
          (parseFloat(product.cgst) + parseFloat(product.sgst)) / 100;
        return sum + product.total * taxRate;
      }
      return sum;
    }, 0);
  };

  // Handle discount type change
  const handleDiscountTypeChange = (type) => {
    setBill((prev) => ({
      ...prev,
      discount_type: type,
      discount: type === "none" ? 0 : prev.discount,
    }));
    updateCalculations();
  };

  // Handle discount value change
  const handleDiscountValueChange = (value) => {
    setBill((prev) => ({
      ...prev,
      discount: parseFloat(value) || 0,
    }));
    updateCalculations();
  };

  // Handle payment amount change
  const handlePaymentAmountChange = (amount) => {
    const paymentAmount = parseFloat(amount) || 0;
    setBill((prev) => ({
      ...prev,
      payment_amount: paymentAmount,
      balance: prev.total - paymentAmount,
    }));
  };

  // Check if there are changes from original bill
  // const hasChanges = () => {
  //   if (!originalBill) return false;

  //   return (
  //     JSON.stringify(bill.products) !== JSON.stringify(originalBill.products) ||
  //     bill.customer !== originalBill.customer ||
  //     bill.discount !== originalBill.discount ||
  //     bill.discount_type !== (originalBill.discount_type || "none") ||
  //     bill.payment_method !== originalBill.payment_method ||
  //     bill.notes !== originalBill.notes ||
  //     bill.payment_amount !== originalBill.payment_amount
  //   );
  // };
  // const hasChanges = () => {
  //   if (!originalBill) return false;

  //   // Check if dummy items have changed
  //   const originalDummyItems = originalBill.dummyitems || [];
  //   const currentDummyItems = dummyProducts.map((item) => ({
  //     productname: item.productname,
  //     productname_ta: item.productname_ta,
  //     quantity: item.quantity,
  //     unit: item.unit,
  //     unit_ta: item.unit_ta,
  //     price: item.price,
  //   }));

  //   return (
  //     JSON.stringify(bill.products) !== JSON.stringify(originalBill.products) ||
  //     JSON.stringify(currentDummyItems) !==
  //       JSON.stringify(originalDummyItems) ||
  //     bill.customer !== originalBill.customer ||
  //     bill.discount !== originalBill.discount ||
  //     bill.discount_type !== (originalBill.discount_type || "none") ||
  //     bill.payment_method !== originalBill.payment_method ||
  //     bill.notes !== originalBill.notes ||
  //     bill.payment_amount !== originalBill.payment_amount
  //   );
  // };
  const hasChanges = () => {
    if (!originalBill) return false;

    // Check if dummy items have changed
    const originalDummyItems = originalBill.dummyitems || [];
    const currentDummyItems = dummyProducts.map((item) => ({
      productname: item.productname,
      productname_ta: item.productname_ta,
      quantity: item.quantity,
      unit: item.unit,
      unit_ta: item.unit_ta,
      price: item.price,
    }));

    // Check date/time changes (only if admin modified them)
    const dateChanged =
      isAdmin &&
      (billDate !== originalBill.bill_date ||
        billTime !== originalBill.bill_time?.slice(0, 5));

    return (
      JSON.stringify(bill.products) !== JSON.stringify(originalBill.products) ||
      JSON.stringify(currentDummyItems) !==
        JSON.stringify(originalDummyItems) ||
      bill.customer !== originalBill.customer ||
      bill.discount !== originalBill.discount ||
      bill.discount_type !== (originalBill.discount_type || "none") ||
      bill.payment_method !== originalBill.payment_method ||
      bill.notes !== originalBill.notes ||
      bill.payment_amount !== originalBill.payment_amount ||
      dateChanged
    );
  };
  const updateBill = async () => {
    if (!hasChanges()) {
      Swal.fire({
        title: translations[language].errorTitle,
        text: translations[language].noChanges,
        icon: "info",
      });
      return;
    }

    const confirmation = await Swal.fire({
      title: translations[language].confirmUpdate,
      text: translations[language].changesDetected,
      icon: "question",
      showCancelButton: true,
      confirmButtonText: translations[language].updateBill,
      cancelButtonText: translations[language].cancel,
    });

    if (!confirmation.isConfirmed) return;

    // Show payment modal instead of directly submitting
    setTempPayment({
      amount: bill.payment_amount,
      method: bill.payment_method,
    });
    setShowPaymentModal(true);
  };

  // const submitBillWithPayment = async () => {
  //   try {
  //     const token = localStorage.getItem("access");

  //     const updatedBill = {
  //       ...bill,
  //       payment_amount: tempPayment.amount,
  //       payment_method: tempPayment.method,
  //       balance: bill.total - tempPayment.amount,
  //     };

  //     const billData = {
  //       customer: updatedBill.customer,
  //       bill_type: updatedBill.bill_type,
  //       products: updatedBill.products.map((product) => ({
  //         product: product.id,
  //         quantity: product.quantity,
  //         price: Number(product.price),
  //       })),
  //       dummyitems: dummyProducts.map((product) => ({
  //         productname: product.productname,
  //         productname_ta: product.productname_ta,
  //         quantity: product.quantity,
  //         unit: product.unit,
  //         unit_ta: product.unit_ta,
  //         price: product.price,
  //       })),
  //       subtotal: Number(updatedBill.subtotal),
  //       discount: Number(updatedBill.discount),
  //       discount_type: updatedBill.discount_type,
  //       tax: Number(updatedBill.tax),
  //       total: Number(updatedBill.total),
  //       payment_method: updatedBill.payment_method,
  //       notes: updatedBill.notes,
  //       payment_amount: Number(updatedBill.payment_amount),
  //       balance: Number(updatedBill.balance),
  //       payment_date: updatedBill.payment_date,
  //     };

  //     const response = await fetch(
  //       `https://bill.shiaamalastore.com/api/api/bill/edit/branch_id=${branchId}/bill_id=${billId}/`,
  //       {
  //         method: "PUT",
  //         headers: {
  //           "Content-Type": "application/json",
  //           Authorization: `Bearer ${token}`,
  //         },
  //         body: JSON.stringify(billData),
  //       }
  //     );

  //     const data = await response.json();

  //     if (!response.ok) {
  //       // Handle 403 Forbidden error specifically
  //       if (response.status === 403) {
  //         throw new Error("Only admin users can edit bills");
  //       }
  //       throw new Error(data.detail || "Failed to update bill");
  //     }

  //     setShowPaymentModal(false);
  //     Swal.fire({
  //       title: translations[language].successTitle,
  //       text: `${translations[language].successText} - Bill ID: ${data.bill_id}`,
  //       icon: "success",
  //     }).then(() => {
  //       navigate(`/billview/${data.bill_id}`);
  //     });
  //   } catch (error) {
  //     Swal.fire({
  //       title: translations[language].errorTitle,
  //       text: error.message,
  //       icon: "error",
  //     });
  //   }
  // };
  const submitBillWithPayment = async () => {
    try {
      const token = localStorage.getItem("access");

      const updatedBill = {
        ...bill,
        payment_amount: tempPayment.amount,
        payment_method: tempPayment.method,
        balance: bill.total - tempPayment.amount,
        bill_date: billDate, // Add date
        bill_time: `${billTime}:00`, // Add time with seconds
      };

      const billData = {
        customer: updatedBill.customer,
        bill_type: updatedBill.bill_type,
        bill_date: updatedBill.bill_date, // Include in API call
        bill_time: updatedBill.bill_time, // Include in API call
        products: updatedBill.products.map((product) => ({
          product: product.id,
          quantity: product.quantity,
          price: Number(product.price),
        })),
        dummyitems: dummyProducts.map((product) => ({
          productname: product.productname,
          productname_ta: product.productname_ta,
          quantity: product.quantity,
          unit: product.unit,
          unit_ta: product.unit_ta,
          price: product.price,
        })),
        subtotal: Number(updatedBill.subtotal),
        discount: Number(updatedBill.discount),
        discount_type: updatedBill.discount_type,
        tax: Number(updatedBill.tax),
        total: Number(updatedBill.total),
        payment_method: updatedBill.payment_method,
        notes: updatedBill.notes,
        payment_amount: Number(updatedBill.payment_amount),
        balance: Number(updatedBill.balance),
        payment_date: updatedBill.payment_date,
      };

      const response = await fetch(
        `https://bill.shiaamalastore.com/api/api/bill/edit/branch_id=${branchId}/bill_id=${billId}/`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(billData),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        // Handle 403 Forbidden error specifically
        if (response.status === 403) {
          throw new Error("Only admin users can edit bills");
        }
        throw new Error(data.detail || "Failed to update bill");
      }

      setShowPaymentModal(false);
      Swal.fire({
        title: translations[language].successTitle,
        text: `${translations[language].successText} - Bill ID: ${data.bill_id}`,
        icon: "success",
      }).then(() => {
        navigate(`/billview/${data.bill_id}`);
      });
    } catch (error) {
      Swal.fire({
        title: translations[language].errorTitle,
        text: error.message,
        icon: "error",
      });
    }
  };
  // Helper function to get the appropriate field based on language
  const getLocalizedField = (item, field, language) => {
    if (language === "ta" && item[`${field}_ta`]) {
      return item[`${field}_ta`];
    }
    return item[field];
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
        <main
          className={`admin-main ${
            !isMobileView && isCollapsed ? "collapsed" : ""
          }`}
        >
          <div className="loading-container">
            <p>Loading bill data...</p>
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
        <div className="billing-container">
          <h1 className="page-title">{translations[language].title}</h1>

          {/* Original Bill Info */}
          {originalBill && (
            <div className="original-bill-info">
              <h4>{translations[language].originalBill}</h4>
              <p>Bill ID: {originalBill.bill_id}</p>
              <p>Total: {originalBill.total}</p>
              <p>
                Date: {new Date(originalBill.created_at).toLocaleDateString()}
              </p>
            </div>
          )}

          {/* Bill Type Selection */}
          <div className="bill-type-section">
            <label>{translations[language].billTypeLabel}</label>
            <div className="radio-group">
              <label>
                <input
                  type="radio"
                  name="billType"
                  value="retail"
                  checked={bill.bill_type === "retail"}
                  onChange={() =>
                    setBill((prev) => ({ ...prev, bill_type: "retail" }))
                  }
                />
                {translations[language].retail}
              </label>
              <label>
                <input
                  type="radio"
                  name="billType"
                  value="wholesale"
                  checked={bill.bill_type === "wholesale"}
                  onChange={() =>
                    setBill((prev) => ({ ...prev, bill_type: "wholesale" }))
                  }
                />
                {translations[language].wholesale}
              </label>
            </div>
          </div>
          {/* Bill Date & Time Section */}
          <div className="bill-date-time-section">
            <h4>Bill Date & Time</h4>

            {/* Date Input */}
            <div className="form-group">
              <label>Bill Date</label>
              <input
                type="date"
                value={billDate}
                onChange={(e) => {
                  if (isAdmin) {
                    setBillDate(e.target.value);
                    setIsDateModified(true);
                  }
                }}
                disabled={!isAdmin}
                className="date-input"
                style={{ color: "black" }}
              />
              {!isAdmin && (
                <small className="lock-notice">
                  Only admin can modify date
                </small>
              )}
            </div>

            {/* Time Input */}
            <div className="form-group">
              <label>Bill Time</label>
              <input
                type="time"
                value={billTime}
                onChange={(e) => {
                  if (isAdmin) {
                    setBillTime(e.target.value);
                    setIsTimeModified(true);
                  }
                }}
                disabled={!isAdmin}
                className="time-input"
                style={{ color: "black" }}
              />
              {!isAdmin && (
                <small className="lock-notice">
                  Only admin can modify time
                </small>
              )}
            </div>
          </div>
          {/* Customer Section */}
          <div className="customer-section">
            <h3>{translations[language].customerDetails}</h3>

            {customerDetails ? (
              <div className="customer-details-card">
                <div className="customer-detail-row">
                  <span className="detail-label">
                    {translations[language].customerName}:
                  </span>
                  <span className="detail-value">
                    {language === "ta" && customerDetails.name_ta
                      ? customerDetails.name_ta
                      : customerDetails.name}
                  </span>
                </div>
                <div className="customer-detail-row">
                  <span className="detail-label">
                    {translations[language].customerPhone}:
                  </span>
                  <span className="detail-value">{customerDetails.phone}</span>
                </div>
                {customerDetails.email && (
                  <div className="customer-detail-row">
                    <span className="detail-label">
                      {translations[language].customerEmail}:
                    </span>
                    <span className="detail-value">
                      {customerDetails.email}
                    </span>
                  </div>
                )}
                <div className="customer-detail-row">
                  <span className="detail-label">
                    {translations[language].customerAddress}:
                  </span>
                  <span className="detail-value">
                    {language === "ta" && customerDetails.address_ta
                      ? customerDetails.address_ta
                      : customerDetails.address}
                  </span>
                </div>
                {/* <div className="customer-detail-row">
                  <span className="detail-label">
                    {translations[language].lastBillingDate}:
                  </span>
                  <span className="detail-value">
                    {new Date(bill.payment_date).toLocaleString()}
                  </span>
                </div> */}
                <div className="customer-detail-row">
                  <span className="detail-label">
                    {translations[language].lastBillingDate}:
                  </span>
                  <span className="detail-value">
                    {new Date(`${billDate}T${billTime}`).toLocaleString()}
                  </span>
                </div>
              </div>
            ) : (
              <div className="no-customer-selected">
                {translations[language].noCustomerSelected}
              </div>
            )}
          </div>

          {/* Product Selection */}
          <div className="product-section">
            <h3>{translations[language].productDetails}</h3>
            <div className="search-container" ref={productSearchRef}>
              <input
                type="text"
                placeholder={translations[language].productSearch}
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setShowProductDropdown(true);
                }}
                onFocus={() => setShowProductDropdown(true)}
                className="search-input"
              />

              {showProductDropdown && filteredProducts.length > 0 && (
                <div className="dropdown-list">
                  {filteredProducts.map((product) => {
                    const localizedName = getLocalizedField(
                      product,
                      "name",
                      language
                    );
                    const isOutOfStock = product.total_quantity <= 0;

                    return (
                      <div
                        key={product.id}
                        className={`dropdown-item product-item ${
                          isOutOfStock ? "out-of-stock" : ""
                        }`}
                        onClick={() => !isOutOfStock && addProduct(product)}
                      >
                        <div className="product-name">
                          {localizedName} ({product.hsn_code})
                          {isOutOfStock && (
                            <span className="out-of-stock-label">
                              {" "}
                              - No stock available
                            </span>
                          )}
                        </div>
                        <div className="product-price">
                          {bill.bill_type === "retail"
                            ? product.retail_price
                            : product.wholesale_price}
                        </div>
                        {!isOutOfStock && (
                          <div className="product-stock">
                            Available: {product.total_quantity}
                          </div>
                        )}
                        <div className="product-type">
                          {product.product_type === "agricultural"
                            ? translations[language].nonGst
                            : translations[language].gstIncluded}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
            {/* Add this section after the regular product section */}
            <div className="dummy-product-section">
              <h3>Add Dummy Product</h3>
              <div className="dummy-product-form">
                <div className="form-group">
                  <label>Product Name (English)</label>
                  <input
                    type="text"
                    value={newDummyProduct.productname}
                    style={{ color: "black" }}
                    onChange={(e) => {
                      setNewDummyProduct({
                        ...newDummyProduct,
                        productname: e.target.value,
                      });
                      translateDummyProductName(e.target.value);
                    }}
                  />
                </div>
                <div className="form-group">
                  <label>Product Name (Tamil)</label>
                  <input
                    type="text"
                    value={newDummyProduct.productname_ta}
                    style={{ color: "black" }}
                    onChange={(e) =>
                      setNewDummyProduct({
                        ...newDummyProduct,
                        productname_ta: e.target.value,
                      })
                    }
                  />
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Quantity</label>
                    <input
                      type="number"
                      min="1"
                      value={newDummyProduct.quantity}
                      style={{ color: "black" }}
                      onChange={(e) =>
                        setNewDummyProduct({
                          ...newDummyProduct,
                          quantity: parseInt(e.target.value) || 1,
                        })
                      }
                    />
                  </div>
                  <div className="form-group">
                    <label>Unit</label>
                    <select
                      value={newDummyProduct.unit}
                      onChange={(e) =>
                        setNewDummyProduct({
                          ...newDummyProduct,
                          unit: e.target.value,
                          unit_ta: unitOptions[e.target.value].ta,
                        })
                      }
                    >
                      {Object.entries(unitOptions).map(([key, value]) => (
                        <option key={key} value={key}>
                          {value.en}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Price</label>
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      value={newDummyProduct.price}
                      style={{ color: "black" }}
                      onChange={(e) =>
                        setNewDummyProduct({
                          ...newDummyProduct,
                          price: parseFloat(e.target.value) || 0,
                        })
                      }
                    />
                  </div>
                </div>
                <button
                  type="button"
                  className="add-dummy-btn"
                  onClick={addDummyProduct}
                >
                  Add Dummy Product
                </button>
              </div>
            </div>

            {/* Selected Products */}
            {bill.products.length > 0 && (
              <div className="selected-products">
                <table>
                  <thead>
                    <tr>
                      <th>{translations[language].productName}</th>
                      <th>{translations[language].price}</th>
                      <th>{translations[language].quantity}</th>
                      <th>{translations[language].unit}</th>
                      <th>{translations[language].total}</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    {bill.products.map((product) => {
                      const localizedName = getLocalizedField(
                        product,
                        "name",
                        language
                      );
                      const localizedUnit =
                        getLocalizedField(product, "unit", language) ||
                        product.unit;

                      return (
                        <tr key={product.id}>
                          <td>
                            {localizedName}
                            <br />
                            <small>{product.hsn_code}</small>
                          </td>
                          <td>{product.price.toFixed(2)}</td>
                          <td>
                            <div className="quantity-controls">
                              <button
                                onClick={() => decrementQuantity(product.id)}
                                className="quantity-btn"
                              >
                                -
                              </button>
                              <input
                                type="number"
                                min="1"
                                max={
                                  products.find((p) => p.id === product.id)
                                    ?.total_quantity
                                }
                                value={product.quantity}
                                onChange={(e) =>
                                  updateQuantity(
                                    product.id,
                                    parseInt(e.target.value)
                                  )
                                }
                                className="quantity-input"
                              />
                              <button
                                onClick={() => incrementQuantity(product.id)}
                                className="quantity-btn"
                              >
                                +
                              </button>
                            </div>
                            <div className="available-qty">
                              Available:{" "}
                              {products.find((p) => p.id === product.id)
                                ?.total_quantity || 0}
                            </div>
                          </td>
                          <td>{localizedUnit}</td>
                          <td>{product.total.toFixed(2)}</td>
                          <td>
                            <button
                              onClick={() => removeProduct(product.id)}
                              className="remove-btn"
                            >
                              ×
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
            {dummyProducts.length > 0 && (
              <div className="dummy-products-table">
                <h3>Dummy Products</h3>
                <table>
                  <thead>
                    <tr>
                      <th>Product Name</th>
                      <th>Quantity</th>
                      <th>Unit</th>
                      <th>Price</th>
                      <th>Total</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    {dummyProducts.map((product, index) => (
                      <tr key={index}>
                        <td>
                          {language === "ta" && product.productname_ta
                            ? product.productname_ta
                            : product.productname}
                        </td>
                        <td>
                          <input
                            type="number"
                            min="1"
                            value={product.quantity}
                            style={{ color: "black" }}
                            onChange={(e) =>
                              updateDummyProduct(
                                index,
                                "quantity",
                                parseInt(e.target.value) || 1
                              )
                            }
                          />
                        </td>
                        <td>
                          {language === "ta"
                            ? unitOptions[product.unit].ta
                            : unitOptions[product.unit].en}
                        </td>
                        <td>
                          <input
                            type="number"
                            min="0"
                            step="0.01"
                            value={product.price}
                            style={{ color: "black" }}
                            onChange={(e) =>
                              updateDummyProduct(
                                index,
                                "price",
                                parseFloat(e.target.value) || 0
                              )
                            }
                          />
                        </td>
                        <td>{(product.quantity * product.price).toFixed(2)}</td>
                        <td>
                          <button
                            onClick={() => removeDummyProduct(index)}
                            className="remove-btn"
                          >
                            ×
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Bill Summary */}
          <div className="bill-summary">
            <h3>{translations[language].grandTotal}</h3>
            <div className="summary-row">
              <span>{translations[language].subtotal}:</span>
              <span>{(Number(bill.subtotal) || 0).toFixed(2)}</span>
            </div>

            {/* Discount Options */}
            <div className="discount-section">
              <label>{translations[language].discountOptions}</label>
              <select
                value={bill.discount_type}
                onChange={(e) => handleDiscountTypeChange(e.target.value)}
                className="discount-select"
              >
                <option value="none">
                  {translations[language].noDiscount}
                </option>
                <option value="flat">
                  {translations[language].flatDiscount}
                </option>
                <option value="percentage">
                  {translations[language].percentageDiscount}
                </option>
              </select>

              {(bill.discount_type === "flat" ||
                bill.discount_type === "percentage") && (
                <input
                  type="number"
                  min="0"
                  value={bill.discount}
                  onChange={(e) => handleDiscountValueChange(e.target.value)}
                  className="discount-input"
                  placeholder={
                    bill.discount_type === "flat"
                      ? translations[language].flatDiscount
                      : translations[language].percentageDiscount
                  }
                />
              )}
            </div>

            {bill.discount > 0 && (
              <div className="summary-row">
                <span>{translations[language].discount}:</span>
                <span>-{bill.discount.toFixed(2)}</span>
              </div>
            )}

            {bill.tax > 0 && (
              <div className="summary-row">
                <span>{translations[language].tax}:</span>
                <span>{bill.tax.toFixed(2)}</span>
              </div>
            )}

            <div className="summary-row total">
              <span>{translations[language].grandTotal}:</span>
              <span>{bill.total.toFixed(2)}</span>
            </div>

            {/* Payment Method */}
            <div className="payment-section">
              <label>{translations[language].paymentMethod}</label>
              <select
                value={bill.payment_method}
                onChange={(e) =>
                  setBill((prev) => ({
                    ...prev,
                    payment_method: e.target.value,
                  }))
                }
                className="payment-select"
              >
                <option value="cash">{translations[language].cash}</option>
                <option value="upi">{translations[language].upi}</option>
                <option value="card">{translations[language].card}</option>
                <option value="credit">{translations[language].credit}</option>
              </select>
            </div>

            {/* Payment Amount */}
            <div className="payment-amount-section">
              <label>{translations[language].amountPaid}</label>
              <input
                type="number"
                value={bill.payment_amount}
                onChange={(e) => handlePaymentAmountChange(e.target.value)}
                min="0"
                max={bill.total}
                step="0.01"
                className="payment-input"
              />
              <div className="summary-row">
                <span>{translations[language].balance}:</span>
                <span>{bill.balance.toFixed(2)}</span>
              </div>
            </div>

            {/* Notes */}
            <div className="notes-section">
              <label>{translations[language].notes}</label>
              <textarea
                value={bill.notes}
                onChange={(e) =>
                  setBill((prev) => ({ ...prev, notes: e.target.value }))
                }
                className="notes-input"
              />
            </div>

            {/* Action Buttons */}
            <div className="bill-actions">
              <button
                type="button"
                className="cancel-btn"
                onClick={() => navigate(-1)}
              >
                {translations[language].cancel}
              </button>
              <button
                type="button"
                className="create-btn"
                onClick={updateBill}
                disabled={!hasChanges()}
              >
                {translations[language].updateBill}
              </button>
            </div>
          </div>
        </div>
        {/* Payment Modal */}
        {showPaymentModal && (
          <div className="modal-overlay">
            <div className="payment-modal">
              <h3>{translations[language].paymentDetails}</h3>

              <div className="payment-summary">
                <div className="summary-row">
                  <span>{translations[language].grandTotal}:</span>
                  <span>{bill.total.toFixed(2)}</span>
                </div>

                <div className="form-group">
                  <label>{translations[language].amountPaid}:</label>
                  <input
                    type="number"
                    value={tempPayment.amount}
                    style={{ color: "black" }}
                    onChange={(e) =>
                      setTempPayment((prev) => ({
                        ...prev,
                        amount: parseFloat(e.target.value) || 0,
                      }))
                    }
                    min="0"
                    max={bill.total}
                    step="0.01"
                    className="payment-input"
                  />
                </div>

                <div className="form-group">
                  <label>{translations[language].paymentMethod}:</label>
                  <select
                    value={tempPayment.method}
                    onChange={(e) =>
                      setTempPayment((prev) => ({
                        ...prev,
                        method: e.target.value,
                      }))
                    }
                    className="payment-select"
                  >
                    <option value="cash">{translations[language].cash}</option>
                    <option value="upi">{translations[language].upi}</option>
                    <option value="card">{translations[language].card}</option>
                    <option value="credit">
                      {translations[language].credit}
                    </option>
                  </select>
                </div>

                <div className="summary-row">
                  <span>{translations[language].balance}:</span>
                  <span>{(bill.total - tempPayment.amount).toFixed(2)}</span>
                </div>
              </div>

              <div className="modal-actions">
                <button
                  className="cancel-btn"
                  onClick={() => setShowPaymentModal(false)}
                >
                  {translations[language].cancel}
                </button>
                <button
                  className="submit-btn"
                  onClick={submitBillWithPayment}
                  disabled={
                    tempPayment.amount < 0 || tempPayment.amount > bill.total
                  }
                >
                  {translations[language].updateBill}
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default BillEdit;
