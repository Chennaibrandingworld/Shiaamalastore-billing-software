// import React, { useEffect, useState, useContext, useRef } from "react";
// import { useNavigate } from "react-router-dom";
// import Swal from "sweetalert2";
// import Header from "../../mainpages/Header";
// import Sidenav from "../../mainpages/Sidenav";
// import { LanguageContext } from "../../../LanguageContext";
// import "./Bill.css";
// import ProductCreate from "../Reuseablepages/Productcreate";

// const Billing = () => {
//   // Layout state
//   const [isCollapsed, setIsCollapsed] = useState(false);
//   const [isMobileView, setIsMobileView] = useState(false);
//   const [isMobileSidebarVisible, setIsMobileSidebarVisible] = useState(false);
//   const navigate = useNavigate();
//   const { language } = useContext(LanguageContext);

//   // Billing state
//   const [billType, setBillType] = useState("retail");
//   const [products, setProducts] = useState([]);
//   const [filteredProducts, setFilteredProducts] = useState([]);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [selectedProducts, setSelectedProducts] = useState([]);
//   const [customers, setCustomers] = useState([]);
//   const [filteredCustomers, setFilteredCustomers] = useState([]);
//   const [customerSearchTerm, setCustomerSearchTerm] = useState("");
//   const [selectedCustomer, setSelectedCustomer] = useState(null);
//   const [showCustomerModal, setShowCustomerModal] = useState(false);
//   const [paymentMethod, setPaymentMethod] = useState("cash");
//   const [discountType, setDiscountType] = useState("none");
//   const [discountValue, setDiscountValue] = useState(0);
//   const [notes, setNotes] = useState("");
//   const [showProductDropdown, setShowProductDropdown] = useState(false);
//   const [showCustomerDropdown, setShowCustomerDropdown] = useState(false);
//   const [showPaymentModal, setShowPaymentModal] = useState(false);
//   const [paymentAmount, setPaymentAmount] = useState(0);
//   const [createdBillId, setCreatedBillId] = useState(null);
//   const [isBillTypeLocked, setIsBillTypeLocked] = useState(false);
//   const [holdBills, setHoldBills] = useState([]);
//   const [showHoldBillsModal, setShowHoldBillsModal] = useState(false);
//   const [dummyProducts, setDummyProducts] = useState([]);
//   const [showProductCreate, setShowProductCreate] = useState(false);
//   const [newDummyProduct, setNewDummyProduct] = useState({
//     productname: "",
//     productname_ta: "",
//     quantity: 1,
//     unit: "pcs",
//     unit_ta: "அடுக்கு",
//     price: 0,
//   });
//   const unitOptions = {
//     pcs: { en: "Pieces", ta: "அடுக்கு" },
//     kg: { en: "Kilogram", ta: "கிலோகிராம்" },
//     g: { en: "Gram", ta: "கிராம்" },
//     l: { en: "Liter", ta: "லிட்டர்" },
//     ml: { en: "Milliliter", ta: "மில்லிலிட்டர்" },
//     m: { en: "Meter", ta: "மீட்டர்" },
//   };
//   // New customer form state
//   const [newCustomer, setNewCustomer] = useState({
//     customer_type: "retail",
//     name: "",
//     name_ta: "",
//     email: "",
//     phone: "",
//     address: "",
//     address_ta: "",
//     delivery_name: "",
//     delivery_name_ta: "",
//     delivery_address: "",
//     delivery_address_ta: "",
//     gst: "",
//     same_as_billing: false,
//   });
//   const [isManualEdit, setIsManualEdit] = useState({
//     name_ta: false,
//     address_ta: false,
//     delivery_name_ta: false,
//     delivery_address_ta: false,
//   });
//   const [formData, setFormData] = useState({
//     vendor: "",
//     bill_date: new Date().toISOString().split("T")[0],
//     total_amount: 0,
//     paid_amount: 0,
//     note: "",
//     note_ta: "",
//     items: [
//       {
//         product: "",
//         quantity: 1,
//         rate: 0,
//         total: 0,
//       },
//     ],
//   });
//   // Refs
//   const productSearchRef = useRef(null);
//   const customerSearchRef = useRef(null);
//   const nameTaInputRef = useRef(null);
//   const addressTaInputRef = useRef(null);
//   const deliveryNameTaInputRef = useRef(null);
//   const deliveryAddressTaInputRef = useRef(null);

//   // Translations
//   const translations = {
//     en: {
//       title: "Create New Bill",
//       billTypeLabel: "Bill Type",
//       retail: "Retail",
//       wholesale: "Wholesale",
//       productSearch: "Search Products (Name or HSN)",
//       customerSearch: "Search Customers (Name or Phone)",
//       addCustomer: "Add Customer",
//       customerDetails: "Customer Details",
//       productDetails: "Product Details",
//       productName: "Product Name",
//       price: "Price",
//       quantity: "Quantity",
//       unit: "Unit",
//       total: "Total",
//       subtotal: "Subtotal",
//       discount: "Discount",
//       tax: "Tax",
//       grandTotal: "Grand Total",
//       paymentMethod: "Payment Method",
//       cash: "Cash",
//       upi: "UPI",
//       card: "Card",
//       credit: "Credit",
//       notes: "Notes",
//       createBill: "Create Bill",
//       cancel: "Cancel",
//       noCustomerSelected: "No customer selected",
//       selectCustomer: "Select Customer",
//       newCustomer: "New Customer",
//       saveCustomer: "Save Customer",
//       close: "Close",
//       weight: "Weight (kg)",
//       quantityPcs: "Quantity (pcs)",
//       squareMeter: "Square Meter (sq.m)",
//       meter: "Meter (m)",
//       liter: "Liter (L)",
//       width: "Width",
//       height: "Height",
//       discountOptions: "Discount Options",
//       flatDiscount: "Flat Discount",
//       percentageDiscount: "Percentage Discount",
//       noDiscount: "No Discount",
//       gstIncluded: "GST Included",
//       nonGst: "Non-GST",
//       successTitle: "Success!",
//       successText: "Bill created successfully",
//       errorTitle: "Error",
//       selectProduct: "Please select at least one product",
//       customerTypeLabel: "Customer Type",
//       nameLabel: "Name (English)",
//       nameTamilLabel: "Name (Tamil)",
//       emailLabel: "Email",
//       phoneLabel: "Phone",
//       addressLabel: "Address (English)",
//       addressTamilLabel: "Address (Tamil)",
//       deliveryNameLabel: "Delivery Name (English)",
//       deliveryNameTamilLabel: "Delivery Name (Tamil)",
//       deliveryAddressLabel: "Delivery Address (English)",
//       deliveryAddressTamilLabel: "Delivery Address (Tamil)",
//       gstLabel: "GST Number",
//       sameAsBilling: "Same as billing name & address",
//       manualEditNotice: "Manual edit mode - translation disabled",
//       translationError: "Translation failed. Please enter manually.",
//       billTypeLockedNotice: "Bill type locked to match selected customer",
//       paymentDetails: "Payment Details",
//       amountPaid: "Amount Paid",
//       balance: "Balance",
//       submitPayment: "Submit Payment",
//       cashPayment: "Cash Payment",
//       change: "Change",
//       hold: "Hold Bill",
//       holdList: "Hold Bills",
//       addNewProduct: "+ Add New Product",
//     },
//     ta: {
//       title: "புதிய பில் உருவாக்கவும்",
//       billTypeLabel: "பில் வகை",
//       retail: "சில்லறை",
//       wholesale: "மொத்த விற்பனை",
//       productSearch: "தயாரிப்புகளை தேடு (பெயர் அல்லது HSN)",
//       customerSearch: "வாடிக்கையாளர்களை தேடு (பெயர் அல்லது தொலைபேசி)",
//       addCustomer: "வாடிக்கையாளரை சேர்க்கவும்",
//       customerDetails: "வாடிக்கையாளர் விவரங்கள்",
//       productDetails: "தயாரிப்பு விவரங்கள்",
//       productName: "தயாரிப்பு பெயர்",
//       price: "விலை",
//       quantity: "அளவு",
//       unit: "அலகு",
//       total: "மொத்தம்",
//       subtotal: "உபரி",
//       discount: "தள்ளுபடி",
//       tax: "வரி",
//       grandTotal: "மொத்த தொகை",
//       paymentMethod: "கட்டண முறை",
//       cash: "பணம்",
//       upi: "UPI",
//       card: "அட்டை",
//       credit: "கடன்",
//       notes: "குறிப்புகள்",
//       createBill: "பில் உருவாக்கு",
//       cancel: "ரத்து செய்",
//       noCustomerSelected: "வாடிக்கையாளர் தேர்ந்தெடுக்கப்படவில்லை",
//       selectCustomer: "வாடிக்கையாளரைத் தேர்ந்தெடுக்கவும்",
//       newCustomer: "புதிய வாடிக்கையாளர்",
//       saveCustomer: "வாடிக்கையாளரை சேமிக்கவும்",
//       close: "மூடு",
//       weight: "எடை (கிலோ)",
//       quantityPcs: "அளவு (துண்டுகள்)",
//       squareMeter: "சதுர மீட்டர் (ச.மீ)",
//       meter: "மீட்டர் (மீ)",
//       liter: "லிட்டர் (எல்)",
//       width: "அகலம்",
//       height: "உயரம்",
//       discountOptions: "தள்ளுபடி விருப்பங்கள்",
//       flatDiscount: "நிலையான தள்ளுபடி",
//       percentageDiscount: "சதவீத தள்ளுபடி",
//       noDiscount: "தள்ளுபடி இல்லை",
//       gstIncluded: "GST உள்ளடக்கம்",
//       nonGst: "GST இல்லை",
//       successTitle: "வெற்றி!",
//       successText: "பில் வெற்றிகரமாக உருவாக்கப்பட்டது",
//       errorTitle: "பிழை",
//       selectProduct: "குறைந்தது ஒரு தயாரிப்பைத் தேர்ந்தெடுக்கவும்",
//       customerTypeLabel: "வாடிக்கையாளர் வகை",
//       nameLabel: "பெயர் (ஆங்கிலம்)",
//       nameTamilLabel: "பெயர் (தமிழ்)",
//       emailLabel: "மின்னஞ்சல்",
//       phoneLabel: "தொலைபேசி",
//       addressLabel: "முகவரி (ஆங்கிலம்)",
//       addressTamilLabel: "முகவரி (தமிழ்)",
//       deliveryNameLabel: "டெலிவரி பெயர் (ஆங்கிலம்)",
//       deliveryNameTamilLabel: "டெலிவரி பெயர் (தமிழ்)",
//       deliveryAddressLabel: "டெலிவரி முகவரி (ஆங்கிலம்)",
//       deliveryAddressTamilLabel: "டெலிவரி முகவரி (தமிழ்)",
//       gstLabel: "ஜிஎஸ்டி எண்",
//       sameAsBilling: "பில் செய்யும் பெயர் மற்றும் முகவரியைப் போலவே",
//       manualEditNotice: "கைமுறை திருத்தம் - மொழிபெயர்ப்பு முடக்கப்பட்டது",
//       translationError: "மொழிபெயர்ப்பு தோல்வியுற்றது. கைமுறையாக உள்ளிடவும்.",
//       paymentDetails: "கட்டண விவரங்கள்",
//       amountPaid: "செலுத்திய தொகை",
//       balance: "மீதம்",
//       submitPayment: "கட்டணம் சமர்ப்பிக்கவும்",
//       cashPayment: "பணக் கட்டணம்",
//       change: "மிச்சம்",
//       billTypeLockedNotice_ta:
//         "தேர்ந்தெடுக்கப்பட்ட வாடிக்கையாளருக்கு பில் வகை பூட்டப்பட்டுள்ளது",
//       hold: "பில் வைத்திருங்கள்",
//       holdList: "பில் வைத்திருப்பவை",
//       addNewProduct: "+ புதிய பொருளைச் சேர்க்கவும்",
//     },
//   };
//   const user = JSON.parse(localStorage.getItem("user"));
//   const isAdmin = user?.role === "admin";
//   // Fetch products and customers on component mount
//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const token = localStorage.getItem("access");
//         const branchId = localStorage.getItem("branch_id") || 1;

//         // In your useEffect where you fetch products:
//         const productsResponse = await fetch(
//           `https://bill.shiaamalastore.com/api/api/product-list/branch_id=${branchId}/`,
//           {
//             headers: {
//               Authorization: `Bearer ${token}`,
//             },
//           }
//         );
//         const productsData = await productsResponse.json();

//         // Convert prices to numbers
//         const processedProducts = productsData.map((product) => ({
//           ...product,
//           retail_price: Number(product.retail_price),
//           wholesale_price: Number(product.wholesale_price),
//         }));

//         setProducts(processedProducts);
//         setFilteredProducts(processedProducts);

//         const customersResponse = await fetch(
//           `https://bill.shiaamalastore.com/api/api/customer/list/branch_id=${branchId}/`,
//           {
//             headers: {
//               Authorization: `Bearer ${token}`,
//             },
//           }
//         );
//         const customersData = await customersResponse.json();
//         setCustomers(customersData);
//         setFilteredCustomers(customersData);
//       } catch (error) {
//         console.error("Error fetching data:", error);
//       }
//     };

//     fetchData();
//   }, []);

//   // Filter products based on search term
//   useEffect(() => {
//     if (searchTerm === "") {
//       setFilteredProducts(products);
//     } else {
//       const filtered = products.filter(
//         (product) =>
//           product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
//           product.hsn_code.includes(searchTerm) ||
//           product.id.toString().includes(searchTerm)
//       );
//       setFilteredProducts(filtered);
//     }
//   }, [searchTerm, products]);

//   // Filter customers based on search term
//   useEffect(() => {
//     if (customerSearchTerm === "") {
//       setFilteredCustomers(customers);
//     } else {
//       const filtered = customers.filter(
//         (customer) =>
//           customer.name
//             .toLowerCase()
//             .includes(customerSearchTerm.toLowerCase()) ||
//           customer.phone.includes(customerSearchTerm)
//       );
//       setFilteredCustomers(filtered);
//     }
//   }, [customerSearchTerm, customers]);

//   // Handle window resize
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
//     handleResize(); // Initial check

//     return () => window.removeEventListener("resize", handleResize);
//   }, []);

//   // Close dropdowns when clicking outside
//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (
//         productSearchRef.current &&
//         !productSearchRef.current.contains(event.target)
//       ) {
//         setShowProductDropdown(false);
//       }
//       if (
//         customerSearchRef.current &&
//         !customerSearchRef.current.contains(event.target)
//       ) {
//         setShowCustomerDropdown(false);
//       }
//     };

//     document.addEventListener("mousedown", handleClickOutside);
//     return () => {
//       document.removeEventListener("mousedown", handleClickOutside);
//     };
//   }, []);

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

//   // Add product to bill
//   const addProduct = (product) => {
//     // Convert price to number to ensure it's not a string
//     const price = Number(
//       billType === "retail" ? product.retail_price : product.wholesale_price
//     );

//     const existingProduct = selectedProducts.find((p) => p.id === product.id);

//     if (existingProduct) {
//       setSelectedProducts(
//         selectedProducts.map((p) =>
//           p.id === product.id
//             ? {
//                 ...p,
//                 quantity: p.quantity + 1,
//                 total: (p.quantity + 1) * price,
//               }
//             : p
//         )
//       );
//     } else {
//       setSelectedProducts([
//         ...selectedProducts,
//         {
//           ...product,
//           quantity: 1,
//           total: price,
//           price: price, // Ensure price is a number
//         },
//       ]);
//     }
//     setSearchTerm("");
//     setShowProductDropdown(false);
//   };

//   // Update product quantity
//   // Update your updateQuantity function
//   const updateQuantity = (id, quantity) => {
//     if (quantity < 1) return;

//     setSelectedProducts(
//       selectedProducts.map((product) => {
//         if (product.id === id) {
//           const availableQty =
//             products.find((p) => p.id === id)?.total_quantity || 0;

//           if (quantity > availableQty) {
//             Swal.fire({
//               title: translations[language].errorTitle,
//               text: `Only ${availableQty} units available for this product`,
//               icon: "warning",
//             });
//             return product;
//           }

//           return {
//             ...product,
//             quantity: quantity,
//             total: quantity * product.price,
//           };
//         }
//         return product;
//       })
//     );
//   };

//   // Similarly update incrementQuantity
//   const incrementQuantity = (id) => {
//     setSelectedProducts(
//       selectedProducts.map((product) => {
//         if (product.id === id) {
//           const availableQty =
//             products.find((p) => p.id === id)?.total_quantity || 0;
//           const newQuantity = product.quantity + 1;

//           if (newQuantity > availableQty) {
//             Swal.fire({
//               title: translations[language].errorTitle,
//               text: `Only ${availableQty} units available for this product`,
//               icon: "warning",
//             });
//             return product;
//           }

//           return {
//             ...product,
//             quantity: newQuantity,
//             total: newQuantity * product.price,
//           };
//         }
//         return product;
//       })
//     );
//   };

//   // Decrement quantity
//   const decrementQuantity = (id) => {
//     setSelectedProducts(
//       selectedProducts.map((product) => {
//         if (product.id === id && product.quantity > 1) {
//           const newQuantity = product.quantity - 1;
//           return {
//             ...product,
//             quantity: newQuantity,
//             total: newQuantity * product.price,
//           };
//         }
//         return product;
//       })
//     );
//   };

//   // Remove product from bill
//   const removeProduct = (id) => {
//     setSelectedProducts(
//       selectedProducts.filter((product) => product.id !== id)
//     );
//   };

//   // Calculate subtotal
//   // const subtotal = selectedProducts.reduce(
//   //   (sum, product) => sum + product.total,
//   //   0
//   // );
//   const subtotal =
//     selectedProducts.reduce((sum, product) => sum + product.total, 0) +
//     dummyProducts.reduce(
//       (sum, product) => sum + product.quantity * product.price,
//       0
//     );
//   // Calculate discount
//   const calculateDiscount = () => {
//     let discount = 0;
//     if (discountType === "flat") {
//       discount = parseFloat(discountValue) || 0;
//     } else if (discountType === "percentage") {
//       discount = (subtotal * (parseFloat(discountValue) || 0)) / 100;
//     }
//     return parseFloat(discount.toFixed(2));
//   };
//   const discount = calculateDiscount();

//   const calculateTax = () => {
//     const tax = selectedProducts.reduce((sum, product) => {
//       if (
//         product.product_type === "non_agricultural" &&
//         product.cgst &&
//         product.sgst
//       ) {
//         const taxRate =
//           (parseFloat(product.cgst) + parseFloat(product.sgst)) / 100;
//         return sum + product.total * taxRate;
//       }
//       return sum;
//     }, 0);

//     // Round to 2 decimal places
//     return parseFloat(tax.toFixed(2));
//   };

//   const tax = calculateTax();

//   // Calculate grand total
//   const grandTotal = subtotal - discount + tax;

//   // Function to translate English to Tamil
//   const translateToTamil = async (text, field) => {
//     if (!text || isManualEdit[`${field}_ta`]) return;

//     try {
//       const response = await fetch(
//         `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=ta&dt=t&q=${encodeURIComponent(
//           text
//         )}`
//       );

//       if (!response.ok) {
//         throw new Error("Translation API error");
//       }

//       const data = await response.json();
//       const translatedText = data[0]?.map((item) => item[0]).join("");

//       if (translatedText) {
//         setNewCustomer((prev) => ({
//           ...prev,
//           [`${field}_ta`]: translatedText,
//         }));
//       }
//     } catch (error) {
//       console.error("Translation error:", error);
//       Swal.fire({
//         title: translations[language].errorTitle,
//         text: translations[language].translationError,
//         icon: "warning",
//       });
//     }
//   };

//   // Debounce function to limit API calls
//   const debounce = (func, delay) => {
//     let timer;
//     return function (...args) {
//       clearTimeout(timer);
//       timer = setTimeout(() => func.apply(this, args), delay);
//     };
//   };

//   const debouncedTranslate = {
//     name: debounce((text) => translateToTamil(text, "name"), 500),
//     address: debounce((text) => translateToTamil(text, "address"), 500),
//     delivery_name: debounce(
//       (text) => translateToTamil(text, "delivery_name"),
//       500
//     ),
//     delivery_address: debounce(
//       (text) => translateToTamil(text, "delivery_address"),
//       500
//     ),
//   };

//   // Handle new customer form changes
//   const handleCustomerChange = (e) => {
//     const { name, value, type, checked } = e.target;

//     setNewCustomer((prev) => ({
//       ...prev,
//       [name]: type === "checkbox" ? checked : value,
//     }));

//     // Detect manual edit of Tamil fields
//     if (name.endsWith("_ta")) {
//       const field = name.replace("_ta", "");
//       if (document.activeElement === e.target) {
//         setIsManualEdit((prev) => ({ ...prev, [name]: true }));
//       }
//     }

//     // If "Same as billing" is checked and billing fields change, update delivery fields
//     if (
//       newCustomer.same_as_billing &&
//       (name === "name" ||
//         name === "name_ta" ||
//         name === "address" ||
//         name === "address_ta")
//     ) {
//       const field = name.replace("_ta", "");
//       setNewCustomer((prev) => ({
//         ...prev,
//         [`delivery_${field}`]: value,
//         [`delivery_${field}_ta`]: name.endsWith("_ta")
//           ? value
//           : prev[`${field}_ta`],
//       }));
//     }
//   };

//   const addDummyProduct = () => {
//     if (!newDummyProduct.productname || newDummyProduct.price <= 0) {
//       Swal.fire({
//         title: translations[language].errorTitle,
//         text: "Please enter product name and valid price",
//         icon: "warning",
//       });
//       return;
//     }

//     setDummyProducts([...dummyProducts, newDummyProduct]);
//     setNewDummyProduct({
//       productname: "",
//       productname_ta: "",
//       quantity: 1,
//       unit: "pcs",
//       unit_ta: "அடுக்கு",
//       price: 0,
//     });
//   };
//   const translateDummyProductName = async (text) => {
//     if (!text) return;

//     try {
//       const response = await fetch(
//         `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=ta&dt=t&q=${encodeURIComponent(
//           text
//         )}`
//       );

//       if (!response.ok) throw new Error("Translation API error");

//       const data = await response.json();
//       const translatedText = data[0]?.map((item) => item[0]).join("");

//       if (translatedText) {
//         setNewDummyProduct((prev) => ({
//           ...prev,
//           productname_ta: translatedText,
//         }));
//       }
//     } catch (error) {
//       console.error("Translation error:", error);
//     }
//   };

//   // Effect to handle translation when English fields change
//   useEffect(() => {
//     if (newCustomer.name) {
//       setIsManualEdit((prev) => ({ ...prev, name_ta: false }));
//       debouncedTranslate.name(newCustomer.name);
//     }
//   }, [newCustomer.name]);

//   useEffect(() => {
//     if (newCustomer.address) {
//       setIsManualEdit((prev) => ({ ...prev, address_ta: false }));
//       debouncedTranslate.address(newCustomer.address);
//     }
//   }, [newCustomer.address]);

//   useEffect(() => {
//     if (newCustomer.delivery_name) {
//       setIsManualEdit((prev) => ({ ...prev, delivery_name_ta: false }));
//       debouncedTranslate.delivery_name(newCustomer.delivery_name);
//     }
//   }, [newCustomer.delivery_name]);

//   useEffect(() => {
//     if (newCustomer.delivery_address) {
//       setIsManualEdit((prev) => ({ ...prev, delivery_address_ta: false }));
//       debouncedTranslate.delivery_address(newCustomer.delivery_address);
//     }
//   }, [newCustomer.delivery_address]);

//   // Effect to handle "Same as billing" checkbox
//   useEffect(() => {
//     if (newCustomer.same_as_billing) {
//       setNewCustomer((prev) => ({
//         ...prev,
//         delivery_name: prev.name,
//         delivery_name_ta: prev.name_ta,
//         delivery_address: prev.address,
//         delivery_address_ta: prev.address_ta,
//       }));
//       // Disable manual edit for Tamil fields when copying
//       setIsManualEdit((prev) => ({
//         ...prev,
//         delivery_name_ta: false,
//         delivery_address_ta: false,
//       }));
//     }
//   }, [
//     newCustomer.same_as_billing,
//     newCustomer.name,
//     newCustomer.name_ta,
//     newCustomer.address,
//     newCustomer.address_ta,
//   ]);

//   // Create new customer
//   const createCustomer = async () => {
//     try {
//       const token = localStorage.getItem("access");
//       const branchId = localStorage.getItem("branch_id");

//       const response = await fetch(
//         `https://bill.shiaamalastore.com/api/api/customer/create/branch_id=${branchId}/`,
//         {
//           method: "POST",
//           headers: {
//             "Content-Type": "application/json",
//             Authorization: `Bearer ${token}`,
//           },
//           body: JSON.stringify({
//             ...newCustomer,
//             customer_type: billType,
//             branch: branchId,
//           }),
//         }
//       );

//       const data = await response.json();

//       if (response.ok) {
//         setCustomers([...customers, data]);
//         setSelectedCustomer(data);
//         setIsBillTypeLocked(true); // Lock bill type after creating customer
//         setShowCustomerModal(false);
//         setNewCustomer({
//           customer_type: "retail",
//           name: "",
//           name_ta: "",
//           email: "",
//           phone: "",
//           address: "",
//           address_ta: "",
//           delivery_name: "",
//           delivery_name_ta: "",
//           delivery_address: "",
//           delivery_address_ta: "",
//           gst: "",
//           same_as_billing: false,
//         });
//         setIsManualEdit({
//           name_ta: false,
//           address_ta: false,
//           delivery_name_ta: false,
//           delivery_address_ta: false,
//         });
//       } else {
//         throw new Error(data.detail || "Failed to create customer");
//       }
//     } catch (error) {
//       Swal.fire({
//         title: translations[language].errorTitle,
//         text: error.message,
//         icon: "error",
//       });
//     }
//   };

//   // Helper function to get the appropriate field based on language
//   const getLocalizedField = (item, field, language) => {
//     if (language === "ta" && item[`${field}_ta`]) {
//       return item[`${field}_ta`];
//     }
//     return item[field];
//   };

//   // For products list
//   const localizedProducts = products.map((product) => ({
//     ...product,
//     displayName: getLocalizedField(product, "name", language),
//     displayCategory: getLocalizedField(product, "category_name", language),
//     displayUnit: getLocalizedField(product, "unit", language) || product.unit, // Fallback to English if Tamil not available
//   }));

//   // For customers list
//   const localizedCustomers = customers.map((customer) => ({
//     ...customer,
//     displayName: getLocalizedField(customer, "name", language),
//     displayAddress: getLocalizedField(customer, "address", language),
//     displayDeliveryName: getLocalizedField(customer, "delivery_name", language),
//     displayDeliveryAddress: getLocalizedField(
//       customer,
//       "delivery_address",
//       language
//     ),
//   }));

//   // For selected products
//   const localizedSelectedProducts = selectedProducts.map((product) => ({
//     ...product,
//     displayName: getLocalizedField(product, "name", language),
//     displayUnit: getLocalizedField(product, "unit", language) || product.unit,
//   }));

//   // For selected customer
//   const localizedSelectedCustomer = selectedCustomer
//     ? {
//         ...selectedCustomer,
//         displayName: getLocalizedField(selectedCustomer, "name", language),
//         displayAddress: getLocalizedField(
//           selectedCustomer,
//           "address",
//           language
//         ),
//         displayDeliveryName: getLocalizedField(
//           selectedCustomer,
//           "delivery_name",
//           language
//         ),
//         displayDeliveryAddress: getLocalizedField(
//           selectedCustomer,
//           "delivery_address",
//           language
//         ),
//       }
//     : null;

//   // TODO: Implement customer selection clearing functionality
//   const clearCustomerSelection = () => {
//     setSelectedCustomer(null);
//     setIsBillTypeLocked(false);
//     setCustomerSearchTerm("");
//   };
//   const roundedTotal = parseFloat(grandTotal.toFixed(2));
//   const validateTotal = (value) => {
//     const strValue = value.toString().replace(".", "");
//     return strValue.length <= 10;
//   };

//   if (!validateTotal(roundedTotal)) {
//     Swal.fire({
//       title: translations[language].errorTitle,
//       text: "Total amount exceeds maximum digits (10)",
//       icon: "error",
//     });
//     return;
//   }

//   const handleHoldBill = async () => {
//     if (selectedProducts.length === 0 && dummyProducts.length === 0) {
//       Swal.fire({
//         title: translations[language].errorTitle,
//         text: translations[language].selectProduct,
//         icon: "error",
//       });
//       return;
//     }

//     try {
//       // Round all numeric values
//       const roundedSubtotal = parseFloat(subtotal.toFixed(2));
//       const roundedDiscount = parseFloat(discount.toFixed(2));
//       const roundedTax = parseFloat(tax.toFixed(2));
//       const roundedTotal = parseFloat(grandTotal.toFixed(2));

//       // Validate numeric fields
//       const validateNumericField = (value, fieldName) => {
//         const strValue = value.toString().replace(".", "");
//         if (strValue.length > 10) {
//           Swal.fire({
//             title: translations[language].errorTitle,
//             text: `${fieldName} exceeds maximum digits (10)`,
//             icon: "error",
//           });
//           return false;
//         }
//         return true;
//       };

//       if (!validateNumericField(roundedSubtotal, "Subtotal")) return;
//       if (!validateNumericField(roundedDiscount, "Discount")) return;
//       if (!validateNumericField(roundedTax, "Tax")) return;
//       if (!validateNumericField(roundedTotal, "Total")) return;

//       const token = localStorage.getItem("access");
//       const branchId = localStorage.getItem("branch_id") || 1;
//       const user = JSON.parse(localStorage.getItem("user"));
//       const currentDate = new Date();
//       // Format the date with Indian timezone offset (+05:30)
//       const formattedDate = new Date(
//         currentDate.getTime() + 5.5 * 60 * 60 * 1000
//       )
//         .toISOString()
//         .replace("Z", "+05:30");

//       const billData = {
//         customer: selectedCustomer?.id || null,
//         bill_type: billType,
//         products: selectedProducts.map((product) => ({
//           product: product.id,
//           quantity: product.quantity,
//           price: product.price,
//         })),
//         dummyproducts: dummyProducts.map((product) => ({
//           productname: product.productname,
//           productname_ta: product.productname_ta,
//           quantity: product.quantity,
//           unit: product.unit,
//           unit_ta: product.unit_ta,
//           price: product.price,
//         })),
//         subtotal: roundedSubtotal,
//         discount: roundedDiscount,
//         discount_type: discountType,
//         tax: roundedTax,
//         total: roundedTotal,
//         payment_method: paymentMethod,
//         notes: notes,
//         notes_ta: "", // Add Tamil notes if you have them
//         created_by: user.id,
//         payment_amount: 0,
//         balance: roundedTotal,
//         payment_date: formattedDate,
//       };

//       console.log("Sending hold bill data:", billData); // Debug log

//       const response = await fetch(
//         `https://bill.shiaamalastore.com/api/api/bill/hold/create/branch_id=${branchId}/`,
//         {
//           method: "POST",
//           headers: {
//             "Content-Type": "application/json",
//             Authorization: `Bearer ${token}`,
//           },
//           body: JSON.stringify(billData),
//         }
//       );

//       const data = await response.json();

//       if (response.ok) {
//         Swal.fire({
//           title: translations[language].successTitle,
//           text: "Bill held successfully",
//           icon: "success",
//         });
//         // Reset form but keep customer
//         setSelectedProducts([]);
//         setDummyProducts([]);
//         setDiscountType("none");
//         setDiscountValue(0);
//         setPaymentMethod("cash");
//         setNotes("");
//       } else {
//         throw new Error(data.detail || "Failed to hold bill");
//       }
//     } catch (error) {
//       console.error("Error holding bill:", error);
//       Swal.fire({
//         title: translations[language].errorTitle,
//         text: error.message,
//         icon: "error",
//       });
//     }
//   };

//   const validateTax = () => {
//     const taxValue = calculateTax();
//     if (taxValue.toString().replace(".", "").length > 10) {
//       Swal.fire({
//         title: translations[language].errorTitle,
//         text: "Tax value exceeds maximum digits (10)",
//         icon: "error",
//       });
//       return false;
//     }
//     return true;
//   };

//   // Then use it in your createBill function
//   if (!validateTax()) return;
//   const fetchHoldBills = async () => {
//     try {
//       const token = localStorage.getItem("access");
//       const branchId = localStorage.getItem("branch_id") || 1;

//       const response = await fetch(
//         `https://bill.shiaamalastore.com/api/api/bill/hold/list/branch_id=${branchId}/`,
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         }
//       );

//       const data = await response.json();
//       if (response.ok) {
//         setHoldBills(data);
//       } else {
//         throw new Error(data.detail || "Failed to fetch hold bills");
//       }
//     } catch (error) {
//       Swal.fire({
//         title: translations[language].errorTitle,
//         text: error.message,
//         icon: "error",
//       });
//     }
//   };
//   const loadHoldBill = (bill) => {
//     // Check if bill has items or dummyitems data
//     if (
//       (!bill.items || bill.items.length === 0) &&
//       (!bill.dummyitems || bill.dummyitems.length === 0)
//     ) {
//       Swal.fire({
//         title: translations[language].errorTitle,
//         text: "This bill doesn't have any product information",
//         icon: "error",
//       });
//       return;
//     }

//     try {
//       // Load regular products
//       const loadedProducts = bill.items
//         ? bill.items
//             .map((billItem) => {
//               const product = products.find((p) => p.id === billItem.product);
//               if (!product) {
//                 console.error("Product not found:", billItem.product);
//                 return null;
//               }
//               return {
//                 ...product,
//                 quantity: billItem.quantity,
//                 price: parseFloat(billItem.price),
//                 total: parseFloat(billItem.price) * billItem.quantity,
//               };
//             })
//             .filter(Boolean) // Remove any null entries
//         : [];

//       // Load dummy products
//       const loadedDummyProducts = bill.dummyitems
//         ? bill.dummyitems.map((dummyItem) => ({
//             productname: dummyItem.productname,
//             productname_ta: dummyItem.productname_ta,
//             quantity: dummyItem.quantity,
//             unit: dummyItem.unit,
//             unit_ta: dummyItem.unit_ta,
//             price: parseFloat(dummyItem.price),
//           }))
//         : [];

//       setSelectedProducts(loadedProducts);
//       setDummyProducts(loadedDummyProducts);
//       setSelectedCustomer(
//         customers.find((c) => c.id === bill.customer) || null
//       );
//       setBillType(bill.bill_type || "retail");
//       setDiscountType(bill.discount_type || "none");
//       setDiscountValue(parseFloat(bill.discount) || 0);
//       setPaymentMethod(bill.payment_method || "cash");
//       setNotes(bill.notes || "");
//       setShowHoldBillsModal(false);

//       // Set the customer search term to show the selected customer
//       if (bill.customer) {
//         const customer = customers.find((c) => c.id === bill.customer);
//         if (customer) {
//           setCustomerSearchTerm(customer.name);
//         }
//       }
//     } catch (error) {
//       console.error("Error loading hold bill:", error);
//       Swal.fire({
//         title: translations[language].errorTitle,
//         text: error.message,
//         icon: "error",
//       });
//     }
//   };

//   const deleteHoldBill = async (billId) => {
//     try {
//       const token = localStorage.getItem("access");
//       const branchId = localStorage.getItem("branch_id") || 1;

//       const result = await Swal.fire({
//         title: "Are you sure?",
//         text: "You won't be able to revert this!",
//         icon: "warning",
//         showCancelButton: true,
//         confirmButtonColor: "#3085d6",
//         cancelButtonColor: "#d33",
//         confirmButtonText: "Yes, delete it!",
//       });

//       if (result.isConfirmed) {
//         const response = await fetch(
//           `https://bill.shiaamalastore.com/api/api/sale/hold/delete/${branchId}/${billId}/`,

//           {
//             method: "DELETE",
//             headers: {
//               Authorization: `Bearer ${token}`,
//             },
//           }
//         );

//         if (response.ok) {
//           Swal.fire("Deleted!", "The hold bill has been deleted.", "success");
//           // Refresh the hold bills list
//           fetchHoldBills();
//         } else {
//           throw new Error("Failed to delete hold bill");
//         }
//       }
//     } catch (error) {
//       Swal.fire({
//         title: translations[language].errorTitle,
//         text: error.message,
//         icon: "error",
//       });
//     }
//   };
//   const createBill = async () => {
//     if (selectedProducts.length === 0 && dummyProducts.length === 0) {
//       Swal.fire({
//         title: translations[language].errorTitle,
//         text: translations[language].selectProduct,
//         icon: "error",
//       });
//       return;
//     }

//     try {
//       // Round all numeric values
//       const roundedSubtotal = parseFloat(subtotal.toFixed(2));
//       const roundedDiscount = parseFloat(discount.toFixed(2));
//       const roundedTax = parseFloat(tax.toFixed(2));
//       const roundedTotal = parseFloat(grandTotal.toFixed(2));

//       // Validate numeric fields
//       const validateNumericField = (value, fieldName) => {
//         const strValue = value.toString().replace(".", "");
//         if (strValue.length > 10) {
//           Swal.fire({
//             title: translations[language].errorTitle,
//             text: `${fieldName} exceeds maximum digits (10)`,
//             icon: "error",
//           });
//           return false;
//         }
//         return true;
//       };

//       if (!validateNumericField(roundedSubtotal, "Subtotal")) return;
//       if (!validateNumericField(roundedDiscount, "Discount")) return;
//       if (!validateNumericField(roundedTax, "Tax")) return;
//       if (!validateNumericField(roundedTotal, "Total")) return;

//       const token = localStorage.getItem("access");
//       const branchId = localStorage.getItem("branch_id") || 1;
//       const user = JSON.parse(localStorage.getItem("user"));

//       const billData = {
//         branch: branchId,
//         customer: selectedCustomer?.id || null,
//         bill_type: billType,
//         products: selectedProducts.map((product) => ({
//           product: product.id,
//           quantity: product.quantity,
//           price: product.price,
//         })),
//         dummyproducts: dummyProducts,
//         subtotal: roundedSubtotal,
//         discount: roundedDiscount,
//         discount_type: discountType,
//         tax: roundedTax,
//         total: roundedTotal,
//         payment_method: paymentMethod,
//         notes: notes,
//         created_by: user.id,
//         branch_name: user.branch_name,
//         payment_amount: 0,
//         balance: roundedTotal,
//       };

//       setPaymentAmount(roundedTotal);
//       setShowPaymentModal(true);
//       localStorage.setItem("pendingBill", JSON.stringify(billData));
//     } catch (error) {
//       Swal.fire({
//         title: translations[language].errorTitle,
//         text: error.message,
//         icon: "error",
//       });
//     }
//   };

//   const submitPayment = async () => {
//     try {
//       const token = localStorage.getItem("access");
//       const pendingBill = JSON.parse(localStorage.getItem("pendingBill"));
//       const user = JSON.parse(localStorage.getItem("user"));
//       const branchId = localStorage.getItem("branch_id");

//       // Calculate and round all numeric values first
//       const calculatedBalance = grandTotal - paymentAmount;
//       const roundedBalance = parseFloat(calculatedBalance.toFixed(2));
//       const roundedPaymentAmount = parseFloat(paymentAmount.toFixed(2));
//       const roundedGrandTotal = parseFloat(grandTotal.toFixed(2));

//       // Validation function
//       const validateNumericFields = (value, fieldName) => {
//         const strValue = value.toString().replace(".", "");
//         if (strValue.length > 10) {
//           throw new Error(`${fieldName} exceeds maximum digits (10)`);
//         }
//         return true;
//       };

//       // Validate all numeric fields
//       validateNumericFields(roundedBalance, "Balance");
//       validateNumericFields(roundedPaymentAmount, "Payment amount");
//       validateNumericFields(roundedGrandTotal, "Total amount");

//       // First create the bill
//       const billResponse = await fetch(
//         `https://bill.shiaamalastore.com/api/api/bill/create/branch_id=${branchId}/`,
//         {
//           method: "POST",
//           headers: {
//             "Content-Type": "application/json",
//             Authorization: `Bearer ${token}`,
//           },
//           body: JSON.stringify({
//             ...pendingBill,
//             payment_amount: roundedPaymentAmount,
//             balance: roundedBalance,
//             payment_date: new Date().toISOString(),
//           }),
//         }
//       );

//       const billData = await billResponse.json();

//       if (!billResponse.ok) {
//         throw new Error(billData.detail || "Failed to create bill");
//       }

//       // Then create the payment record only if payment > 0
//       if (paymentAmount > 0) {
//         const paymentResponse = await fetch(
//           `https://bill.shiaamalastore.com/api/api/payment/create/branch_id=${branchId}/`,
//           {
//             method: "POST",
//             headers: {
//               "Content-Type": "application/json",
//               Authorization: `Bearer ${token}`,
//             },
//             body: JSON.stringify({
//               bill: billData.bill_id,
//               customer: pendingBill.customer,
//               created_by: user.id,
//               totalamount: pendingBill.total,
//               paidamount: roundedPaymentAmount,
//               pendingamount: roundedBalance,
//               payment_method: pendingBill.payment_method,
//               payment_date: new Date().toISOString(),
//               paid_type:
//                 paymentAmount === pendingBill.total
//                   ? "Full payment"
//                   : "Partial payment",
//             }),
//           }
//         );

//         const paymentData = await paymentResponse.json();

//         if (!paymentResponse.ok) {
//           throw new Error(paymentData.detail || "Failed to record payment");
//         }
//       }

//       // Show success message
//       setCreatedBillId(billData.id);
//       Swal.fire({
//         title: translations[language].successTitle,
//         text: `${translations[language].successText} - Bill ID: ${billData.bill_id}`,
//         icon: "success",
//       }).then(() => {
//         // Reset form
//         setSelectedProducts([]);
//         setSelectedCustomer(null);
//         setDiscountType("none");
//         setDiscountValue(0);
//         setPaymentMethod("cash");
//         setNotes("");
//         setShowPaymentModal(false);
//         localStorage.removeItem("pendingBill");
//         navigate(`/billview/${billData.bill_id}`);
//       });
//     } catch (error) {
//       Swal.fire({
//         title: translations[language].errorTitle,
//         text: error.message,
//         icon: "error",
//       });
//     }
//   };

//   const handleProductCreated = (newProduct) => {
//     // Add the new product to your products list
//     setProducts((prev) => [...prev, newProduct]);
//     setShowProductCreate(false);

//     // Optionally select the new product in the current item
//     const newItems = [...formData.items];
//     const lastItemIndex = newItems.length - 1;
//     if (newItems[lastItemIndex].product === "") {
//       newItems[lastItemIndex].product = newProduct.id;
//       setFormData((prev) => ({ ...prev, items: newItems }));
//     }
//   };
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
//         <div className="billing-container">
//           <h1 className="page-title">{translations[language].title}</h1>

//           {/* Bill Type Selection */}
//           <div className="bill-type-section">
//             <label>{translations[language].billTypeLabel}</label>
//             <div className="radio-group">
//               <label>
//                 <input
//                   type="radio"
//                   name="billType"
//                   value="retail"
//                   checked={billType === "retail"}
//                   onChange={() => !isBillTypeLocked && setBillType("retail")}
//                   disabled={isBillTypeLocked}
//                 />
//                 {translations[language].retail}
//               </label>
//               <label>
//                 <input
//                   type="radio"
//                   name="billType"
//                   value="wholesale"
//                   checked={billType === "wholesale"}
//                   onChange={() => !isBillTypeLocked && setBillType("wholesale")}
//                   disabled={isBillTypeLocked}
//                 />
//                 {translations[language].wholesale}
//               </label>
//             </div>
//             {isBillTypeLocked && (
//               <small className="lock-notice">
//                 {translations[language].billTypeLockedNotice}
//               </small>
//             )}
//           </div>

//           {/* Customer Selection */}
//           <div className="customer-section">
//             <h3>{translations[language].customerDetails}</h3>
//             <div className="search-container" ref={customerSearchRef}>
//               <input
//                 type="text"
//                 placeholder={translations[language].customerSearch}
//                 value={customerSearchTerm}
//                 onChange={(e) => {
//                   setCustomerSearchTerm(e.target.value);
//                   setShowCustomerDropdown(true);
//                 }}
//                 onFocus={() => setShowCustomerDropdown(true)}
//                 className="search-input"
//               />
//               <button
//                 type="button"
//                 className="add-customer-btn"
//                 onClick={() => setShowCustomerModal(true)}
//               >
//                 {translations[language].addCustomer}
//               </button>

//               {showCustomerDropdown && filteredCustomers.length > 0 && (
//                 <div className="dropdown-list">
//                   {filteredCustomers
//                     .filter((customer) => customer.customer_type === billType)
//                     .map((customer) => {
//                       const localizedCustomer =
//                         localizedCustomers.find((c) => c.id === customer.id) ||
//                         customer;
//                       return (
//                         <div
//                           key={customer.id}
//                           className="dropdown-item"
//                           onClick={() => {
//                             // setSelectedCustomer(customer);
//                             // setCustomerSearchTerm("");
//                             // setShowCustomerDropdown(false);
//                             // When selecting a customer
//                             setSelectedCustomer(customer);
//                             setIsBillTypeLocked(true); // Lock bill type
//                             setCustomerSearchTerm("");
//                             setShowCustomerDropdown(false);
//                           }}
//                         >
//                           <div className="customer-name">
//                             {localizedCustomer.displayName} ({customer.phone})
//                           </div>
//                           <div className="customer-type">
//                             {customer.customer_type}
//                           </div>
//                         </div>
//                       );
//                     })}
//                 </div>
//               )}
//             </div>

//             <div className="selected-customer">
//               {localizedSelectedCustomer ? (
//                 <div>
//                   <strong>{localizedSelectedCustomer.displayName}</strong> (
//                   {selectedCustomer.phone})
//                   <br />
//                   {localizedSelectedCustomer.displayAddress}
//                 </div>
//               ) : (
//                 <div>{translations[language].noCustomerSelected}</div>
//               )}
//             </div>
//           </div>

//           {/* Product Selection */}
//           <div className="product-section">
//             <h3>{translations[language].productDetails}</h3>
//             <div className="search-container" ref={productSearchRef}>
//               <input
//                 type="text"
//                 placeholder={`${translations[language].productSearch} or ID`}
//                 value={searchTerm}
//                 onChange={(e) => {
//                   setSearchTerm(e.target.value);
//                   setShowProductDropdown(true);
//                 }}
//                 onFocus={() => setShowProductDropdown(true)}
//                 className="search-input"
//               />
//               <button
//                 type="button"
//                 className="add-product-btn"
//                 onClick={() => setShowProductCreate(true)}
//               >
//                 {translations[language].addNewProduct}
//               </button>

//               {showProductDropdown && filteredProducts.length > 0 && (
//                 <div className="dropdown-list">
//                   {filteredProducts.map((product) => {
//                     const localizedProduct =
//                       localizedProducts.find((p) => p.id === product.id) ||
//                       product;
//                     const isOutOfStock = product.total_quantity <= 0;

//                     return (
//                       <div
//                         key={product.id}
//                         className={`dropdown-item product-item ${
//                           isOutOfStock ? "out-of-stock" : ""
//                         }`}
//                         onClick={() => !isOutOfStock && addProduct(product)}
//                       >
//                         <div className="product-name">
//                           {localizedProduct.displayName}
//                           <span className="product-id">(ID: {product.id})</span>
//                           {product.hsn_code && (
//                             <span className="product-hsn">
//                               , HSN: {product.hsn_code}
//                             </span>
//                           )}
//                           {isOutOfStock && (
//                             <span className="out-of-stock-label">
//                               {" "}
//                               - No stock available
//                             </span>
//                           )}
//                         </div>
//                         {isAdmin && (
//                           <div className="product-price">
//                             Purchase Price: {product.purchase_price}
//                           </div>
//                         )}

//                         <div className="product-price">
//                           {billType === "retail"
//                             ? `Retail Price: ${product.retail_price}`
//                             : `Wholesale Price: ${product.wholesale_price}`}
//                         </div>

//                         {!isOutOfStock && (
//                           <div className="product-stock">
//                             Available: {product.total_quantity}
//                           </div>
//                         )}
//                         <div className="product-type">
//                           {product.product_type === "agricultural"
//                             ? translations[language].nonGst
//                             : translations[language].gstIncluded}
//                         </div>
//                       </div>
//                     );
//                   })}
//                 </div>
//               )}
//             </div>

//             <div className="dummy-product-section">
//               <h3>Add Dummy Product</h3>
//               <div className="dummy-product-form">
//                 <div className="form-group">
//                   <label>Product Name (English)</label>
//                   <input
//                     type="text"
//                     value={newDummyProduct.productname}
//                     style={{ color: "black" }}
//                     onChange={(e) => {
//                       setNewDummyProduct({
//                         ...newDummyProduct,
//                         productname: e.target.value,
//                       });
//                       translateDummyProductName(e.target.value);
//                     }}
//                   />
//                 </div>
//                 <div className="form-group">
//                   <label>Product Name (Tamil)</label>
//                   <input
//                     type="text"
//                     value={newDummyProduct.productname_ta}
//                     style={{ color: "black" }}
//                     onChange={(e) =>
//                       setNewDummyProduct({
//                         ...newDummyProduct,
//                         productname_ta: e.target.value,
//                       })
//                     }
//                   />
//                 </div>
//                 <div className="form-row">
//                   <div className="form-group">
//                     <label>Quantity</label>
//                     <input
//                       type="number"
//                       min="1"
//                       value={newDummyProduct.quantity}
//                       style={{ color: "black" }}
//                       onChange={(e) =>
//                         setNewDummyProduct({
//                           ...newDummyProduct,
//                           quantity: parseInt(e.target.value) || 1,
//                         })
//                       }
//                     />
//                   </div>
//                   <div className="form-group">
//                     <label>Unit</label>
//                     <select
//                       value={newDummyProduct.unit}
//                       onChange={(e) =>
//                         setNewDummyProduct({
//                           ...newDummyProduct,
//                           unit: e.target.value,
//                           unit_ta: unitOptions[e.target.value].ta,
//                         })
//                       }
//                     >
//                       {Object.entries(unitOptions).map(([key, value]) => (
//                         <option key={key} value={key}>
//                           {value.en}
//                         </option>
//                       ))}
//                     </select>
//                   </div>
//                   <div className="form-group">
//                     <label>Price</label>
//                     <input
//                       type="number"
//                       min="0"
//                       step="0.01"
//                       value={newDummyProduct.price}
//                       style={{ color: "black" }}
//                       onChange={(e) =>
//                         setNewDummyProduct({
//                           ...newDummyProduct,
//                           price: parseFloat(e.target.value) || 0,
//                         })
//                       }
//                     />
//                   </div>
//                 </div>
//                 <button
//                   type="button"
//                   className="add-dummy-btn"
//                   onClick={addDummyProduct}
//                 >
//                   Add Dummy Product
//                 </button>
//               </div>
//             </div>
//             {/* Selected Products */}
//             {selectedProducts.length > 0 && (
//               <div className="selected-products">
//                 <table>
//                   <thead>
//                     <tr>
//                       <th>{translations[language].productName}</th>
//                       <th>{translations[language].price}</th>
//                       <th>{translations[language].quantity}</th>
//                       <th>{translations[language].unit}</th>
//                       <th>{translations[language].total}</th>
//                       <th></th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {selectedProducts.map((product) => {
//                       // Look for a localized version of this product (if any)
//                       const localized = localizedSelectedProducts?.find(
//                         (p) => p.id === product.id
//                       );

//                       // Fallback to original values when localization isn’t available
//                       const name = localized?.displayName || product.name;
//                       const unit = localized?.displayUnit || product.unit;
//                       const price = localized?.price ?? product.price; // keep numeric for calculations
//                       const total = localized?.total ?? product.total;

//                       return (
//                         <tr key={product.id}>
//                           <td>
//                             {name}
//                             <br />
//                             <small>{product.hsn_code}</small>
//                           </td>

//                           {/* Unit price */}
//                           <td>{price.toFixed(2)}</td>
//                           <td>
//                             <div className="quantity-controls">
//                               <button
//                                 onClick={() => decrementQuantity(product.id)}
//                                 className="quantity-btn"
//                               >
//                                 -
//                               </button>
//                               <input
//                                 type="number"
//                                 min="1"
//                                 max={
//                                   products.find((p) => p.id === product.id)
//                                     ?.total_quantity
//                                 }
//                                 value={product.quantity}
//                                 onChange={(e) =>
//                                   updateQuantity(
//                                     product.id,
//                                     parseInt(e.target.value)
//                                   )
//                                 }
//                                 className="quantity-input"
//                               />
//                               <button
//                                 onClick={() => incrementQuantity(product.id)}
//                                 className="quantity-btn"
//                               >
//                                 +
//                               </button>
//                             </div>
//                             <div className="available-qty">
//                               Available:{" "}
//                               {products.find((p) => p.id === product.id)
//                                 ?.total_quantity || 0}
//                             </div>
//                           </td>
//                           <td>{unit}</td>

//                           {/* Line total */}
//                           <td>{total.toFixed(2)}</td>

//                           {/* Remove button */}
//                           <td>
//                             <button
//                               onClick={() => removeProduct(product.id)}
//                               className="remove-btn"
//                             >
//                               ×
//                             </button>{" "}
//                           </td>
//                         </tr>
//                       );
//                     })}
//                   </tbody>
//                 </table>
//               </div>
//             )}
//             {dummyProducts.length > 0 && (
//               <div className="dummy-products-table">
//                 <h3>Dummy Products</h3>
//                 <table>
//                   <thead>
//                     <tr>
//                       <th>Product Name</th>
//                       <th>Quantity</th>
//                       <th>Unit</th>
//                       <th>Price</th>
//                       <th>Total</th>
//                       <th></th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {dummyProducts.map((product, index) => (
//                       <tr key={index}>
//                         <td>
//                           {language === "ta" && product.productname_ta
//                             ? product.productname_ta
//                             : product.productname}
//                         </td>
//                         <td>{product.quantity}</td>
//                         <td>
//                           {language === "ta"
//                             ? unitOptions[product.unit].ta
//                             : unitOptions[product.unit].en}
//                         </td>
//                         <td>{product.price.toFixed(2)}</td>
//                         <td>{(product.quantity * product.price).toFixed(2)}</td>
//                         <td>
//                           <button
//                             onClick={() =>
//                               setDummyProducts(
//                                 dummyProducts.filter((_, i) => i !== index)
//                               )
//                             }
//                             className="remove-btn"
//                           >
//                             ×
//                           </button>
//                         </td>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               </div>
//             )}
//           </div>

//           {/* Bill Summary */}
//           <div className="bill-summary">
//             <h3>{translations[language].grandTotal}</h3>
//             <div className="summary-row">
//               <span>{translations[language].subtotal}:</span>
//               <span>{subtotal.toFixed(2)}</span>
//             </div>

//             {/* Discount Options */}
//             <div className="discount-section">
//               <label>{translations[language].discountOptions}</label>
//               <select
//                 value={discountType}
//                 onChange={(e) => setDiscountType(e.target.value)}
//                 className="discount-select"
//               >
//                 <option value="none">
//                   {translations[language].noDiscount}
//                 </option>
//                 <option value="flat">
//                   {translations[language].flatDiscount}
//                 </option>
//                 <option value="percentage">
//                   {translations[language].percentageDiscount}
//                 </option>
//               </select>

//               {(discountType === "flat" || discountType === "percentage") && (
//                 <input
//                   type="number"
//                   min="0"
//                   value={discountValue}
//                   onChange={(e) => setDiscountValue(e.target.value)}
//                   className="discount-input"
//                   placeholder={
//                     discountType === "flat"
//                       ? translations[language].flatDiscount
//                       : translations[language].percentageDiscount
//                   }
//                 />
//               )}
//             </div>

//             {discount > 0 && (
//               <div className="summary-row">
//                 <span>{translations[language].discount}:</span>
//                 <span>-{discount.toFixed(2)}</span>
//               </div>
//             )}

//             {tax > 0 && (
//               <div className="summary-row">
//                 <span>{translations[language].tax}:</span>
//                 <span>{tax.toFixed(2)}</span>
//               </div>
//             )}

//             <div className="summary-row total">
//               <span>{translations[language].grandTotal}:</span>
//               <span>{grandTotal.toFixed(2)}</span>
//             </div>

//             {/* Payment Method */}
//             <div className="payment-section">
//               <label>{translations[language].paymentMethod}</label>
//               <select
//                 value={paymentMethod}
//                 onChange={(e) => setPaymentMethod(e.target.value)}
//                 className="payment-select"
//               >
//                 <option value="cash">{translations[language].cash}</option>
//                 <option value="upi">{translations[language].upi}</option>
//                 <option value="card">{translations[language].card}</option>
//                 <option value="credit">{translations[language].credit}</option>
//               </select>
//             </div>

//             {/* Notes */}
//             <div className="notes-section">
//               <label>{translations[language].notes}</label>
//               <textarea
//                 value={notes}
//                 onChange={(e) => setNotes(e.target.value)}
//                 className="notes-input"
//               />
//             </div>

//             <div className="bill-actions">
//               <button
//                 type="button"
//                 className="cancel-btn"
//                 onClick={() => navigate(-1)}
//               >
//                 {translations[language].cancel}
//               </button>
//               <button
//                 type="button"
//                 className="hold-btn"
//                 onClick={handleHoldBill}
//               >
//                 {translations[language].hold}
//               </button>
//               <button
//                 type="button"
//                 className="hold-list-btn"
//                 onClick={() => {
//                   setShowHoldBillsModal(true);
//                   fetchHoldBills(); // This calls the function
//                 }}
//               >
//                 {translations[language].holdList}
//               </button>
//               <button type="button" className="create-btn" onClick={createBill}>
//                 {translations[language].createBill}
//               </button>
//             </div>
//           </div>
//         </div>

//         {/* Customer Modal */}
//         {showCustomerModal && (
//           <div className="modal-overlay">
//             <div className="customer-modal">
//               <h3>{translations[language].newCustomer}</h3>

//               {/* Customer Type */}
//               <div className="form-group">
//                 <label>{translations[language].customerTypeLabel}</label>
//                 <div className="radio-group">
//                   <label>
//                     <input
//                       type="radio"
//                       name="customer_type"
//                       value="retail"
//                       checked={newCustomer.customer_type === "retail"}
//                       onChange={handleCustomerChange}
//                     />
//                     {translations[language].retail}
//                   </label>
//                   <label>
//                     <input
//                       type="radio"
//                       name="customer_type"
//                       value="wholesale"
//                       checked={newCustomer.customer_type === "wholesale"}
//                       onChange={handleCustomerChange}
//                     />
//                     {translations[language].wholesale}
//                   </label>
//                 </div>
//               </div>

//               {/* Name */}
//               <div className="form-group">
//                 <label>{translations[language].nameLabel}</label>
//                 <input
//                   type="text"
//                   name={language === "ta" ? "name_ta" : "name"}
//                   value={
//                     language === "ta" ? newCustomer.name_ta : newCustomer.name
//                   }
//                   style={{ color: "black" }}
//                   onChange={handleCustomerChange}
//                 />
//               </div>
//               <div className="form-group">
//                 <label>{translations[language].nameTamilLabel}</label>
//                 <input
//                   type="text"
//                   name="name_ta"
//                   ref={nameTaInputRef}
//                   value={newCustomer.name_ta}
//                   onChange={handleCustomerChange}
//                   style={{ color: "black" }}
//                 />
//                 {isManualEdit.name_ta && (
//                   <small className="manual-edit-notice">
//                     {translations[language].manualEditNotice}
//                   </small>
//                 )}
//               </div>

//               {/* Phone */}
//               <div className="form-group">
//                 <label>{translations[language].phoneLabel}</label>
//                 <input
//                   type="text"
//                   name="phone"
//                   value={newCustomer.phone}
//                   onChange={handleCustomerChange}
//                   style={{ color: "black" }}
//                 />
//               </div>

//               {/* Email */}
//               <div className="form-group">
//                 <label>{translations[language].emailLabel}</label>
//                 <input
//                   type="email"
//                   name="email"
//                   value={newCustomer.email}
//                   onChange={handleCustomerChange}
//                   style={{ color: "black" }}
//                 />
//               </div>

//               {/* Address */}
//               <div className="form-group">
//                 <label>{translations[language].addressLabel}</label>
//                 <input
//                   type="text"
//                   name="address"
//                   value={newCustomer.address}
//                   onChange={handleCustomerChange}
//                   style={{ color: "black" }}
//                 />
//               </div>
//               <div className="form-group">
//                 <label>{translations[language].addressTamilLabel}</label>
//                 <input
//                   type="text"
//                   name="address_ta"
//                   ref={addressTaInputRef}
//                   value={newCustomer.address_ta}
//                   onChange={handleCustomerChange}
//                   style={{ color: "black" }}
//                 />
//                 {isManualEdit.address_ta && (
//                   <small className="manual-edit-notice">
//                     {translations[language].manualEditNotice}
//                   </small>
//                 )}
//               </div>

//               {/* Delivery Section */}
//               <div className="delivery-section">
//                 <div className="form-group checkbox-group">
//                   <input
//                     type="checkbox"
//                     id="same_as_billing"
//                     name="same_as_billing"
//                     checked={newCustomer.same_as_billing}
//                     onChange={handleCustomerChange}
//                   />
//                   <label htmlFor="same_as_billing">
//                     {translations[language].sameAsBilling}
//                   </label>
//                 </div>

//                 {/* Delivery Name */}
//                 <div className="form-group">
//                   <label>{translations[language].deliveryNameLabel}</label>
//                   <input
//                     type="text"
//                     name="delivery_name"
//                     value={newCustomer.delivery_name}
//                     onChange={handleCustomerChange}
//                     style={{ color: "black" }}
//                     disabled={newCustomer.same_as_billing}
//                   />
//                 </div>
//                 <div className="form-group">
//                   <label>{translations[language].deliveryNameTamilLabel}</label>
//                   <input
//                     type="text"
//                     name="delivery_name_ta"
//                     ref={deliveryNameTaInputRef}
//                     value={newCustomer.delivery_name_ta}
//                     onChange={handleCustomerChange}
//                     style={{ color: "black" }}
//                     disabled={newCustomer.same_as_billing}
//                   />
//                   {isManualEdit.delivery_name_ta && (
//                     <small className="manual-edit-notice">
//                       {translations[language].manualEditNotice}
//                     </small>
//                   )}
//                 </div>

//                 {/* Delivery Address */}
//                 <div className="form-group">
//                   <label>{translations[language].deliveryAddressLabel}</label>
//                   <input
//                     type="text"
//                     name="delivery_address"
//                     value={newCustomer.delivery_address}
//                     onChange={handleCustomerChange}
//                     style={{ color: "black" }}
//                     disabled={newCustomer.same_as_billing}
//                   />
//                 </div>
//                 <div className="form-group">
//                   <label>
//                     {translations[language].deliveryAddressTamilLabel}
//                   </label>
//                   <input
//                     type="text"
//                     name="delivery_address_ta"
//                     ref={deliveryAddressTaInputRef}
//                     value={newCustomer.delivery_address_ta}
//                     onChange={handleCustomerChange}
//                     style={{ color: "black" }}
//                     disabled={newCustomer.same_as_billing}
//                   />
//                   {isManualEdit.delivery_address_ta && (
//                     <small className="manual-edit-notice">
//                       {translations[language].manualEditNotice}
//                     </small>
//                   )}
//                 </div>
//               </div>

//               {/* GST (only for wholesale) */}
//               {newCustomer.customer_type === "wholesale" && (
//                 <div className="form-group">
//                   <label>{translations[language].gstLabel}</label>
//                   <input
//                     type="text"
//                     name="gst"
//                     value={newCustomer.gst}
//                     onChange={handleCustomerChange}
//                     style={{ color: "black" }}
//                   />
//                 </div>
//               )}

//               <div className="modal-actions">
//                 <button
//                   type="button"
//                   className="cancel-btn"
//                   onClick={() => setShowCustomerModal(false)}
//                 >
//                   {translations[language].close}
//                 </button>
//                 <button
//                   type="button"
//                   className="save-btn"
//                   onClick={createCustomer}
//                 >
//                   {translations[language].saveCustomer}
//                 </button>
//               </div>
//             </div>
//           </div>
//         )}

//         {showPaymentModal && (
//           <div className="modal-overlay">
//             <div className="payment-modal">
//               <h3>{translations[language].paymentDetails}</h3>

//               <div className="payment-summary">
//                 <div className="summary-row">
//                   <span>{translations[language].grandTotal}:</span>
//                   <span>{grandTotal.toFixed(2)}</span>
//                 </div>

//                 <div className="form-group">
//                   <label>{translations[language].amountPaid}:</label>
//                   <input
//                     type="number"
//                     value={paymentAmount}
//                     onChange={(e) =>
//                       setPaymentAmount(parseFloat(e.target.value) || 0)
//                     }
//                     min="0"
//                     max={grandTotal}
//                     step="0.01"
//                     className="payment-input"
//                     style={{ color: "black" }}
//                   />
//                 </div>

//                 <div className="summary-row">
//                   <span>{translations[language].balance}:</span>
//                   <span>{(grandTotal - paymentAmount).toFixed(2)}</span>
//                 </div>
//               </div>

//               <div className="modal-actions">
//                 <button
//                   className="cancel-btn"
//                   onClick={() => setShowPaymentModal(false)}
//                 >
//                   {translations[language].cancel}
//                 </button>
//                 <button
//                   className="submit-btn"
//                   onClick={submitPayment}
//                   disabled={paymentAmount < 0 || paymentAmount > grandTotal}
//                 >
//                   {translations[language].submitPayment}
//                 </button>
//               </div>
//             </div>
//           </div>
//         )}
//         {showHoldBillsModal && (
//           <div className="modal-overlay">
//             <div className="hold-bills-modal">
//               <h3>{translations[language].holdList}</h3>
//               <button
//                 className="close-btn"
//                 onClick={() => setShowHoldBillsModal(false)}
//               >
//                 ×
//               </button>

//               <div className="hold-bills-list">
//                 {holdBills && holdBills.length > 0 ? (
//                   holdBills.map((bill) => (
//                     <div key={bill.id} className="hold-bill-item">
//                       <div
//                         onClick={() => loadHoldBill(bill)}
//                         className="bill-info"
//                       >
//                         <div>Bill ID: {bill.id}</div>
//                         <div>Customer: {bill.customer_name || "Retail"}</div>
//                         <div>Total: ₹{bill.total}</div>
//                         <div>
//                           Date: {new Date(bill.payment_date).toLocaleString()}
//                         </div>
//                       </div>
//                       <button
//                         className="delete-hold-btn"
//                         onClick={(e) => {
//                           e.stopPropagation();
//                           deleteHoldBill(bill.id);
//                         }}
//                       >
//                         Delete
//                       </button>
//                     </div>
//                   ))
//                 ) : (
//                   <div>No bills on hold</div>
//                 )}
//               </div>
//             </div>
//           </div>
//         )}
//         {showProductCreate && (
//           <ProductCreate
//             onClose={() => setShowProductCreate(false)}
//             onProductCreated={handleProductCreated}
//           />
//         )}
//       </main>
//     </div>
//   );
// };

// export default Billing;

import React, { useEffect, useState, useContext, useRef } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import Header from "../../mainpages/Header";
import Sidenav from "../../mainpages/Sidenav";
import { LanguageContext } from "../../../LanguageContext";
import "./Bill.css";
import ProductCreate from "../Reuseablepages/Productcreate";

const Billing = () => {
  // Layout state
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileView, setIsMobileView] = useState(false);
  const [isMobileSidebarVisible, setIsMobileSidebarVisible] = useState(false);
  const navigate = useNavigate();
  const { language } = useContext(LanguageContext);

  // Billing state
  const [billType, setBillType] = useState("retail");
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedProducts, setSelectedProducts] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [filteredCustomers, setFilteredCustomers] = useState([]);
  const [customerSearchTerm, setCustomerSearchTerm] = useState("");
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [showCustomerModal, setShowCustomerModal] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("cash");
  const [discountType, setDiscountType] = useState("none");
  const [discountValue, setDiscountValue] = useState(0);
  const [notes, setNotes] = useState("");
  const [showProductDropdown, setShowProductDropdown] = useState(false);
  const [showCustomerDropdown, setShowCustomerDropdown] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [paymentAmount, setPaymentAmount] = useState(0);
  const [createdBillId, setCreatedBillId] = useState(null);
  const [isBillTypeLocked, setIsBillTypeLocked] = useState(false);
  const [holdBills, setHoldBills] = useState([]);
  const [showHoldBillsModal, setShowHoldBillsModal] = useState(false);
  const [dummyProducts, setDummyProducts] = useState([]);
  const [showProductCreate, setShowProductCreate] = useState(false);
  const [billDate, setBillDate] = useState(
    new Date().toISOString().split("T")[0]
  );
  const [billTime, setBillTime] = useState(
    new Date().toTimeString().slice(0, 5)
  );
  const [isDateModified, setIsDateModified] = useState(false);
  const [isTimeModified, setIsTimeModified] = useState(false);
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
  // New customer form state
  const [newCustomer, setNewCustomer] = useState({
    customer_type: "retail",
    name: "",
    name_ta: "",
    email: "",
    phone: "",
    address: "",
    address_ta: "",
    delivery_name: "",
    delivery_name_ta: "",
    delivery_address: "",
    delivery_address_ta: "",
    gst: "",
    same_as_billing: false,
  });
  const [isManualEdit, setIsManualEdit] = useState({
    name_ta: false,
    address_ta: false,
    delivery_name_ta: false,
    delivery_address_ta: false,
  });
  const [formData, setFormData] = useState({
    vendor: "",
    bill_date: new Date().toISOString().split("T")[0],
    total_amount: 0,
    paid_amount: 0,
    note: "",
    note_ta: "",
    items: [
      {
        product: "",
        quantity: 1,
        rate: 0,
        total: 0,
      },
    ],
  });
  // Refs
  const productSearchRef = useRef(null);
  const customerSearchRef = useRef(null);
  const nameTaInputRef = useRef(null);
  const addressTaInputRef = useRef(null);
  const deliveryNameTaInputRef = useRef(null);
  const deliveryAddressTaInputRef = useRef(null);

  // Translations
  const translations = {
    en: {
      title: "Create New Bill",
      billTypeLabel: "Bill Type",
      retail: "Retail",
      wholesale: "Wholesale",
      productSearch: "Search Products (Name or HSN)",
      customerSearch: "Search Customers (Name or Phone)",
      addCustomer: "Add Customer",
      customerDetails: "Customer Details",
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
      createBill: "Create Bill",
      cancel: "Cancel",
      noCustomerSelected: "No customer selected",
      selectCustomer: "Select Customer",
      newCustomer: "New Customer",
      saveCustomer: "Save Customer",
      close: "Close",
      weight: "Weight (kg)",
      quantityPcs: "Quantity (pcs)",
      squareMeter: "Square Meter (sq.m)",
      meter: "Meter (m)",
      liter: "Liter (L)",
      width: "Width",
      height: "Height",
      discountOptions: "Discount Options",
      flatDiscount: "Flat Discount",
      percentageDiscount: "Percentage Discount",
      noDiscount: "No Discount",
      gstIncluded: "GST Included",
      nonGst: "Non-GST",
      successTitle: "Success!",
      successText: "Bill created successfully",
      errorTitle: "Error",
      selectProduct: "Please select at least one product",
      customerTypeLabel: "Customer Type",
      nameLabel: "Name (English)",
      nameTamilLabel: "Name (Tamil)",
      emailLabel: "Email",
      phoneLabel: "Phone",
      addressLabel: "Address (English)",
      addressTamilLabel: "Address (Tamil)",
      deliveryNameLabel: "Delivery Name (English)",
      deliveryNameTamilLabel: "Delivery Name (Tamil)",
      deliveryAddressLabel: "Delivery Address (English)",
      deliveryAddressTamilLabel: "Delivery Address (Tamil)",
      gstLabel: "GST Number",
      sameAsBilling: "Same as billing name & address",
      manualEditNotice: "Manual edit mode - translation disabled",
      translationError: "Translation failed. Please enter manually.",
      billTypeLockedNotice: "Bill type locked to match selected customer",
      paymentDetails: "Payment Details",
      amountPaid: "Amount Paid",
      balance: "Balance",
      submitPayment: "Submit Payment",
      cashPayment: "Cash Payment",
      change: "Change",
      hold: "Hold Bill",
      holdList: "Hold Bills",
      addNewProduct: "+ Add New Product",
    },
    ta: {
      title: "புதிய பில் உருவாக்கவும்",
      billTypeLabel: "பில் வகை",
      retail: "சில்லறை",
      wholesale: "மொத்த விற்பனை",
      productSearch: "தயாரிப்புகளை தேடு (பெயர் அல்லது HSN)",
      customerSearch: "வாடிக்கையாளர்களை தேடு (பெயர் அல்லது தொலைபேசி)",
      addCustomer: "வாடிக்கையாளரை சேர்க்கவும்",
      customerDetails: "வாடிக்கையாளர் விவரங்கள்",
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
      createBill: "பில் உருவாக்கு",
      cancel: "ரத்து செய்",
      noCustomerSelected: "வாடிக்கையாளர் தேர்ந்தெடுக்கப்படவில்லை",
      selectCustomer: "வாடிக்கையாளரைத் தேர்ந்தெடுக்கவும்",
      newCustomer: "புதிய வாடிக்கையாளர்",
      saveCustomer: "வாடிக்கையாளரை சேமிக்கவும்",
      close: "மூடு",
      weight: "எடை (கிலோ)",
      quantityPcs: "அளவு (துண்டுகள்)",
      squareMeter: "சதுர மீட்டர் (ச.மீ)",
      meter: "மீட்டர் (மீ)",
      liter: "லிட்டர் (எல்)",
      width: "அகலம்",
      height: "உயரம்",
      discountOptions: "தள்ளுபடி விருப்பங்கள்",
      flatDiscount: "நிலையான தள்ளுபடி",
      percentageDiscount: "சதவீத தள்ளுபடி",
      noDiscount: "தள்ளுபடி இல்லை",
      gstIncluded: "GST உள்ளடக்கம்",
      nonGst: "GST இல்லை",
      successTitle: "வெற்றி!",
      successText: "பில் வெற்றிகரமாக உருவாக்கப்பட்டது",
      errorTitle: "பிழை",
      selectProduct: "குறைந்தது ஒரு தயாரிப்பைத் தேர்ந்தெடுக்கவும்",
      customerTypeLabel: "வாடிக்கையாளர் வகை",
      nameLabel: "பெயர் (ஆங்கிலம்)",
      nameTamilLabel: "பெயர் (தமிழ்)",
      emailLabel: "மின்னஞ்சல்",
      phoneLabel: "தொலைபேசி",
      addressLabel: "முகவரி (ஆங்கிலம்)",
      addressTamilLabel: "முகவரி (தமிழ்)",
      deliveryNameLabel: "டெலிவரி பெயர் (ஆங்கிலம்)",
      deliveryNameTamilLabel: "டெலிவரி பெயர் (தமிழ்)",
      deliveryAddressLabel: "டெலிவரி முகவரி (ஆங்கிலம்)",
      deliveryAddressTamilLabel: "டெலிவரி முகவரி (தமிழ்)",
      gstLabel: "ஜிஎஸ்டி எண்",
      sameAsBilling: "பில் செய்யும் பெயர் மற்றும் முகவரியைப் போலவே",
      manualEditNotice: "கைமுறை திருத்தம் - மொழிபெயர்ப்பு முடக்கப்பட்டது",
      translationError: "மொழிபெயர்ப்பு தோல்வியுற்றது. கைமுறையாக உள்ளிடவும்.",
      paymentDetails: "கட்டண விவரங்கள்",
      amountPaid: "செலுத்திய தொகை",
      balance: "மீதம்",
      submitPayment: "கட்டணம் சமர்ப்பிக்கவும்",
      cashPayment: "பணக் கட்டணம்",
      change: "மிச்சம்",
      billTypeLockedNotice_ta:
        "தேர்ந்தெடுக்கப்பட்ட வாடிக்கையாளருக்கு பில் வகை பூட்டப்பட்டுள்ளது",
      hold: "பில் வைத்திருங்கள்",
      holdList: "பில் வைத்திருப்பவை",
      addNewProduct: "+ புதிய பொருளைச் சேர்க்கவும்",
    },
  };
  const user = JSON.parse(localStorage.getItem("user"));
  const isAdmin = user?.role === "admin";
  // Fetch products and customers on component mount
  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("access");
        const branchId = localStorage.getItem("branch_id") || 1;

        // In your useEffect where you fetch products:
        const productsResponse = await fetch(
          `https://bill.shiaamalastore.com/api/api/product-list/branch_id=${branchId}/`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        const productsData = await productsResponse.json();

        // Convert prices to numbers
        const processedProducts = productsData.map((product) => ({
          ...product,
          retail_price: Number(product.retail_price),
          wholesale_price: Number(product.wholesale_price),
        }));

        setProducts(processedProducts);
        setFilteredProducts(processedProducts);

        const customersResponse = await fetch(
          `https://bill.shiaamalastore.com/api/api/customer/list/branch_id=${branchId}/`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        const customersData = await customersResponse.json();
        setCustomers(customersData);
        setFilteredCustomers(customersData);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, []);

  // Filter products based on search term
  useEffect(() => {
    if (searchTerm === "") {
      setFilteredProducts(products);
    } else {
      const filtered = products.filter(
        (product) =>
          product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          product.hsn_code.includes(searchTerm) ||
          product.id.toString().includes(searchTerm)
      );
      setFilteredProducts(filtered);
    }
  }, [searchTerm, products]);

  // Filter customers based on search term
  useEffect(() => {
    if (customerSearchTerm === "") {
      setFilteredCustomers(customers);
    } else {
      const filtered = customers.filter(
        (customer) =>
          customer.name
            .toLowerCase()
            .includes(customerSearchTerm.toLowerCase()) ||
          customer.phone.includes(customerSearchTerm)
      );
      setFilteredCustomers(filtered);
    }
  }, [customerSearchTerm, customers]);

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
      if (
        customerSearchRef.current &&
        !customerSearchRef.current.contains(event.target)
      ) {
        setShowCustomerDropdown(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);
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
    // Convert price to number to ensure it's not a string
    const price = Number(
      billType === "retail" ? product.retail_price : product.wholesale_price
    );

    const existingProduct = selectedProducts.find((p) => p.id === product.id);

    if (existingProduct) {
      setSelectedProducts(
        selectedProducts.map((p) =>
          p.id === product.id
            ? {
                ...p,
                quantity: p.quantity + 1,
                total: (p.quantity + 1) * price,
              }
            : p
        )
      );
    } else {
      setSelectedProducts([
        ...selectedProducts,
        {
          ...product,
          quantity: 1,
          total: price,
          price: price, // Ensure price is a number
        },
      ]);
    }
    setSearchTerm("");
    setShowProductDropdown(false);
  };

  // Update product quantity
  // Update your updateQuantity function
  const updateQuantity = (id, quantity) => {
    if (quantity < 1) return;

    setSelectedProducts(
      selectedProducts.map((product) => {
        if (product.id === id) {
          const availableQty =
            products.find((p) => p.id === id)?.total_quantity || 0;

          if (quantity > availableQty) {
            Swal.fire({
              title: translations[language].errorTitle,
              text: `Only ${availableQty} units available for this product`,
              icon: "warning",
            });
            return product;
          }

          return {
            ...product,
            quantity: quantity,
            total: quantity * product.price,
          };
        }
        return product;
      })
    );
  };

  // Similarly update incrementQuantity
  const incrementQuantity = (id) => {
    setSelectedProducts(
      selectedProducts.map((product) => {
        if (product.id === id) {
          const availableQty =
            products.find((p) => p.id === id)?.total_quantity || 0;
          const newQuantity = product.quantity + 1;

          if (newQuantity > availableQty) {
            Swal.fire({
              title: translations[language].errorTitle,
              text: `Only ${availableQty} units available for this product`,
              icon: "warning",
            });
            return product;
          }

          return {
            ...product,
            quantity: newQuantity,
            total: newQuantity * product.price,
          };
        }
        return product;
      })
    );
  };

  // Decrement quantity
  const decrementQuantity = (id) => {
    setSelectedProducts(
      selectedProducts.map((product) => {
        if (product.id === id && product.quantity > 1) {
          const newQuantity = product.quantity - 1;
          return {
            ...product,
            quantity: newQuantity,
            total: newQuantity * product.price,
          };
        }
        return product;
      })
    );
  };

  // Remove product from bill
  const removeProduct = (id) => {
    setSelectedProducts(
      selectedProducts.filter((product) => product.id !== id)
    );
  };

  // Calculate subtotal
  // const subtotal = selectedProducts.reduce(
  //   (sum, product) => sum + product.total,
  //   0
  // );
  const subtotal =
    selectedProducts.reduce((sum, product) => sum + product.total, 0) +
    dummyProducts.reduce(
      (sum, product) => sum + product.quantity * product.price,
      0
    );
  // Calculate discount
  const calculateDiscount = () => {
    let discount = 0;
    if (discountType === "flat") {
      discount = parseFloat(discountValue) || 0;
    } else if (discountType === "percentage") {
      discount = (subtotal * (parseFloat(discountValue) || 0)) / 100;
    }
    return parseFloat(discount.toFixed(2));
  };
  const discount = calculateDiscount();

  const calculateTax = () => {
    const tax = selectedProducts.reduce((sum, product) => {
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

    // Round to 2 decimal places
    return parseFloat(tax.toFixed(2));
  };

  const tax = calculateTax();

  // Calculate grand total
  const grandTotal = subtotal - discount + tax;

  // Function to translate English to Tamil
  const translateToTamil = async (text, field) => {
    if (!text || isManualEdit[`${field}_ta`]) return;

    try {
      const response = await fetch(
        `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=ta&dt=t&q=${encodeURIComponent(
          text
        )}`
      );

      if (!response.ok) {
        throw new Error("Translation API error");
      }

      const data = await response.json();
      const translatedText = data[0]?.map((item) => item[0]).join("");

      if (translatedText) {
        setNewCustomer((prev) => ({
          ...prev,
          [`${field}_ta`]: translatedText,
        }));
      }
    } catch (error) {
      console.error("Translation error:", error);
      Swal.fire({
        title: translations[language].errorTitle,
        text: translations[language].translationError,
        icon: "warning",
      });
    }
  };

  // Debounce function to limit API calls
  const debounce = (func, delay) => {
    let timer;
    return function (...args) {
      clearTimeout(timer);
      timer = setTimeout(() => func.apply(this, args), delay);
    };
  };

  const debouncedTranslate = {
    name: debounce((text) => translateToTamil(text, "name"), 500),
    address: debounce((text) => translateToTamil(text, "address"), 500),
    delivery_name: debounce(
      (text) => translateToTamil(text, "delivery_name"),
      500
    ),
    delivery_address: debounce(
      (text) => translateToTamil(text, "delivery_address"),
      500
    ),
  };

  // Handle new customer form changes
  const handleCustomerChange = (e) => {
    const { name, value, type, checked } = e.target;

    setNewCustomer((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    // Detect manual edit of Tamil fields
    if (name.endsWith("_ta")) {
      const field = name.replace("_ta", "");
      if (document.activeElement === e.target) {
        setIsManualEdit((prev) => ({ ...prev, [name]: true }));
      }
    }

    // If "Same as billing" is checked and billing fields change, update delivery fields
    if (
      newCustomer.same_as_billing &&
      (name === "name" ||
        name === "name_ta" ||
        name === "address" ||
        name === "address_ta")
    ) {
      const field = name.replace("_ta", "");
      setNewCustomer((prev) => ({
        ...prev,
        [`delivery_${field}`]: value,
        [`delivery_${field}_ta`]: name.endsWith("_ta")
          ? value
          : prev[`${field}_ta`],
      }));
    }
  };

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

  // Effect to handle translation when English fields change
  useEffect(() => {
    if (newCustomer.name) {
      setIsManualEdit((prev) => ({ ...prev, name_ta: false }));
      debouncedTranslate.name(newCustomer.name);
    }
  }, [newCustomer.name]);

  useEffect(() => {
    if (newCustomer.address) {
      setIsManualEdit((prev) => ({ ...prev, address_ta: false }));
      debouncedTranslate.address(newCustomer.address);
    }
  }, [newCustomer.address]);

  useEffect(() => {
    if (newCustomer.delivery_name) {
      setIsManualEdit((prev) => ({ ...prev, delivery_name_ta: false }));
      debouncedTranslate.delivery_name(newCustomer.delivery_name);
    }
  }, [newCustomer.delivery_name]);

  useEffect(() => {
    if (newCustomer.delivery_address) {
      setIsManualEdit((prev) => ({ ...prev, delivery_address_ta: false }));
      debouncedTranslate.delivery_address(newCustomer.delivery_address);
    }
  }, [newCustomer.delivery_address]);

  // Effect to handle "Same as billing" checkbox
  useEffect(() => {
    if (newCustomer.same_as_billing) {
      setNewCustomer((prev) => ({
        ...prev,
        delivery_name: prev.name,
        delivery_name_ta: prev.name_ta,
        delivery_address: prev.address,
        delivery_address_ta: prev.address_ta,
      }));
      // Disable manual edit for Tamil fields when copying
      setIsManualEdit((prev) => ({
        ...prev,
        delivery_name_ta: false,
        delivery_address_ta: false,
      }));
    }
  }, [
    newCustomer.same_as_billing,
    newCustomer.name,
    newCustomer.name_ta,
    newCustomer.address,
    newCustomer.address_ta,
  ]);

  // Create new customer
  const createCustomer = async () => {
    try {
      const token = localStorage.getItem("access");
      const branchId = localStorage.getItem("branch_id");

      const response = await fetch(
        `https://bill.shiaamalastore.com/api/api/customer/create/branch_id=${branchId}/`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            ...newCustomer,
            customer_type: billType,
            branch: branchId,
          }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        setCustomers([...customers, data]);
        setSelectedCustomer(data);
        setIsBillTypeLocked(true); // Lock bill type after creating customer
        setShowCustomerModal(false);
        setNewCustomer({
          customer_type: "retail",
          name: "",
          name_ta: "",
          email: "",
          phone: "",
          address: "",
          address_ta: "",
          delivery_name: "",
          delivery_name_ta: "",
          delivery_address: "",
          delivery_address_ta: "",
          gst: "",
          same_as_billing: false,
        });
        setIsManualEdit({
          name_ta: false,
          address_ta: false,
          delivery_name_ta: false,
          delivery_address_ta: false,
        });
      } else {
        throw new Error(data.detail || "Failed to create customer");
      }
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

  // For products list
  const localizedProducts = products.map((product) => ({
    ...product,
    displayName: getLocalizedField(product, "name", language),
    displayCategory: getLocalizedField(product, "category_name", language),
    displayUnit: getLocalizedField(product, "unit", language) || product.unit, // Fallback to English if Tamil not available
  }));

  // For customers list
  const localizedCustomers = customers.map((customer) => ({
    ...customer,
    displayName: getLocalizedField(customer, "name", language),
    displayAddress: getLocalizedField(customer, "address", language),
    displayDeliveryName: getLocalizedField(customer, "delivery_name", language),
    displayDeliveryAddress: getLocalizedField(
      customer,
      "delivery_address",
      language
    ),
  }));

  // For selected products
  const localizedSelectedProducts = selectedProducts.map((product) => ({
    ...product,
    displayName: getLocalizedField(product, "name", language),
    displayUnit: getLocalizedField(product, "unit", language) || product.unit,
  }));

  // For selected customer
  const localizedSelectedCustomer = selectedCustomer
    ? {
        ...selectedCustomer,
        displayName: getLocalizedField(selectedCustomer, "name", language),
        displayAddress: getLocalizedField(
          selectedCustomer,
          "address",
          language
        ),
        displayDeliveryName: getLocalizedField(
          selectedCustomer,
          "delivery_name",
          language
        ),
        displayDeliveryAddress: getLocalizedField(
          selectedCustomer,
          "delivery_address",
          language
        ),
      }
    : null;

  // TODO: Implement customer selection clearing functionality
  const clearCustomerSelection = () => {
    setSelectedCustomer(null);
    setIsBillTypeLocked(false);
    setCustomerSearchTerm("");
  };
  const roundedTotal = parseFloat(grandTotal.toFixed(2));
  const validateTotal = (value) => {
    const strValue = value.toString().replace(".", "");
    return strValue.length <= 10;
  };

  if (!validateTotal(roundedTotal)) {
    Swal.fire({
      title: translations[language].errorTitle,
      text: "Total amount exceeds maximum digits (10)",
      icon: "error",
    });
    return;
  }

  // const handleHoldBill = async () => {
  //   if (selectedProducts.length === 0 && dummyProducts.length === 0) {
  //     Swal.fire({
  //       title: translations[language].errorTitle,
  //       text: translations[language].selectProduct,
  //       icon: "error",
  //     });
  //     return;
  //   }

  //   try {
  //     // Round all numeric values
  //     const roundedSubtotal = parseFloat(subtotal.toFixed(2));
  //     const roundedDiscount = parseFloat(discount.toFixed(2));
  //     const roundedTax = parseFloat(tax.toFixed(2));
  //     const roundedTotal = parseFloat(grandTotal.toFixed(2));

  //     // Validate numeric fields
  //     const validateNumericField = (value, fieldName) => {
  //       const strValue = value.toString().replace(".", "");
  //       if (strValue.length > 10) {
  //         Swal.fire({
  //           title: translations[language].errorTitle,
  //           text: `${fieldName} exceeds maximum digits (10)`,
  //           icon: "error",
  //         });
  //         return false;
  //       }
  //       return true;
  //     };

  //     if (!validateNumericField(roundedSubtotal, "Subtotal")) return;
  //     if (!validateNumericField(roundedDiscount, "Discount")) return;
  //     if (!validateNumericField(roundedTax, "Tax")) return;
  //     if (!validateNumericField(roundedTotal, "Total")) return;

  //     const token = localStorage.getItem("access");
  //     const branchId = localStorage.getItem("branch_id") || 1;
  //     const user = JSON.parse(localStorage.getItem("user"));
  //     const currentDate = new Date();
  //     // Format the date with Indian timezone offset (+05:30)
  //     const formattedDate = new Date(
  //       currentDate.getTime() + 5.5 * 60 * 60 * 1000
  //     )
  //       .toISOString()
  //       .replace("Z", "+05:30");

  //     const billData = {
  //       customer: selectedCustomer?.id || null,
  //       bill_type: billType,
  //       products: selectedProducts.map((product) => ({
  //         product: product.id,
  //         quantity: product.quantity,
  //         price: product.price,
  //       })),
  //       dummyproducts: dummyProducts.map((product) => ({
  //         productname: product.productname,
  //         productname_ta: product.productname_ta,
  //         quantity: product.quantity,
  //         unit: product.unit,
  //         unit_ta: product.unit_ta,
  //         price: product.price,
  //       })),
  //       subtotal: roundedSubtotal,
  //       discount: roundedDiscount,
  //       discount_type: discountType,
  //       tax: roundedTax,
  //       total: roundedTotal,
  //       payment_method: paymentMethod,
  //       notes: notes,
  //       notes_ta: "", // Add Tamil notes if you have them
  //       created_by: user.id,
  //       payment_amount: 0,
  //       balance: roundedTotal,
  //       payment_date: formattedDate,
  //     };

  //     console.log("Sending hold bill data:", billData); // Debug log

  //     const response = await fetch(
  //       `https://bill.shiaamalastore.com/api/api/bill/hold/create/branch_id=${branchId}/`,
  //       {
  //         method: "POST",
  //         headers: {
  //           "Content-Type": "application/json",
  //           Authorization: `Bearer ${token}`,
  //         },
  //         body: JSON.stringify(billData),
  //       }
  //     );

  //     const data = await response.json();

  //     if (response.ok) {
  //       Swal.fire({
  //         title: translations[language].successTitle,
  //         text: "Bill held successfully",
  //         icon: "success",
  //       });
  //       // Reset form but keep customer
  //       setSelectedProducts([]);
  //       setDummyProducts([]);
  //       setDiscountType("none");
  //       setDiscountValue(0);
  //       setPaymentMethod("cash");
  //       setNotes("");
  //     } else {
  //       throw new Error(data.detail || "Failed to hold bill");
  //     }
  //   } catch (error) {
  //     console.error("Error holding bill:", error);
  //     Swal.fire({
  //       title: translations[language].errorTitle,
  //       text: error.message,
  //       icon: "error",
  //     });
  //   }
  // };
  const handleHoldBill = async () => {
    if (selectedProducts.length === 0 && dummyProducts.length === 0) {
      Swal.fire({
        title: translations[language].errorTitle,
        text: translations[language].selectProduct,
        icon: "error",
      });
      return;
    }

    try {
      // Round all numeric values
      const roundedSubtotal = parseFloat(subtotal.toFixed(2));
      const roundedDiscount = parseFloat(discount.toFixed(2));
      const roundedTax = parseFloat(tax.toFixed(2));
      const roundedTotal = parseFloat(grandTotal.toFixed(2));

      // Validate numeric fields
      const validateNumericField = (value, fieldName) => {
        const strValue = value.toString().replace(".", "");
        if (strValue.length > 10) {
          Swal.fire({
            title: translations[language].errorTitle,
            text: `${fieldName} exceeds maximum digits (10)`,
            icon: "error",
          });
          return false;
        }
        return true;
      };

      if (!validateNumericField(roundedSubtotal, "Subtotal")) return;
      if (!validateNumericField(roundedDiscount, "Discount")) return;
      if (!validateNumericField(roundedTax, "Tax")) return;
      if (!validateNumericField(roundedTotal, "Total")) return;

      const token = localStorage.getItem("access");
      const branchId = localStorage.getItem("branch_id") || 1;
      const user = JSON.parse(localStorage.getItem("user"));

      // Combine date and time into ISO format with timezone
      const billDateTime = new Date(`${billDate}T${billTime}`);
      const formattedDateTime = billDateTime
        .toISOString()
        .replace("Z", "+05:30");

      const billData = {
        customer: selectedCustomer?.id || null,
        bill_type: billType,
        bill_date: billDate, // Add date
        bill_time: billTime, // Add time
        products: selectedProducts.map((product) => ({
          product: product.id,
          quantity: product.quantity,
          price: product.price,
        })),
        dummyproducts: dummyProducts.map((product) => ({
          productname: product.productname,
          productname_ta: product.productname_ta,
          quantity: product.quantity,
          unit: product.unit,
          unit_ta: product.unit_ta,
          price: product.price,
        })),
        subtotal: roundedSubtotal,
        discount: roundedDiscount,
        discount_type: discountType,
        tax: roundedTax,
        total: roundedTotal,
        payment_method: paymentMethod,
        notes: notes,
        notes_ta: "", // Add Tamil notes if you have them
        created_by: user.id,
        payment_amount: 0,
        balance: roundedTotal,
        payment_date: formattedDateTime, // Use the combined date-time
      };

      console.log("Sending hold bill data:", billData); // Debug log

      const response = await fetch(
        `https://bill.shiaamalastore.com/api/api/bill/hold/create/branch_id=${branchId}/`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(billData),
        }
      );

      const data = await response.json();

      if (response.ok) {
        Swal.fire({
          title: translations[language].successTitle,
          text: "Bill held successfully",
          icon: "success",
        });
        // Reset form but keep customer
        setSelectedProducts([]);
        setDummyProducts([]);
        setDiscountType("none");
        setDiscountValue(0);
        setPaymentMethod("cash");
        setNotes("");
        // Reset date/time to current
        setBillDate(new Date().toISOString().split("T")[0]);
        setBillTime(new Date().toTimeString().slice(0, 5));
        setIsDateModified(false);
        setIsTimeModified(false);
      } else {
        throw new Error(data.detail || "Failed to hold bill");
      }
    } catch (error) {
      console.error("Error holding bill:", error);
      Swal.fire({
        title: translations[language].errorTitle,
        text: error.message,
        icon: "error",
      });
    }
  };
  const validateTax = () => {
    const taxValue = calculateTax();
    if (taxValue.toString().replace(".", "").length > 10) {
      Swal.fire({
        title: translations[language].errorTitle,
        text: "Tax value exceeds maximum digits (10)",
        icon: "error",
      });
      return false;
    }
    return true;
  };

  // Then use it in your createBill function
  if (!validateTax()) return;
  const fetchHoldBills = async () => {
    try {
      const token = localStorage.getItem("access");
      const branchId = localStorage.getItem("branch_id") || 1;

      const response = await fetch(
        `https://bill.shiaamalastore.com/api/api/bill/hold/list/branch_id=${branchId}/`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();
      if (response.ok) {
        setHoldBills(data);
      } else {
        throw new Error(data.detail || "Failed to fetch hold bills");
      }
    } catch (error) {
      Swal.fire({
        title: translations[language].errorTitle,
        text: error.message,
        icon: "error",
      });
    }
  };
  const loadHoldBill = (bill) => {
    // Check if bill has items or dummyitems data
    if (
      (!bill.items || bill.items.length === 0) &&
      (!bill.dummyitems || bill.dummyitems.length === 0)
    ) {
      Swal.fire({
        title: translations[language].errorTitle,
        text: "This bill doesn't have any product information",
        icon: "error",
      });
      return;
    }

    try {
      // Load regular products
      const loadedProducts = bill.items
        ? bill.items
            .map((billItem) => {
              const product = products.find((p) => p.id === billItem.product);
              if (!product) {
                console.error("Product not found:", billItem.product);
                return null;
              }
              return {
                ...product,
                quantity: billItem.quantity,
                price: parseFloat(billItem.price),
                total: parseFloat(billItem.price) * billItem.quantity,
              };
            })
            .filter(Boolean) // Remove any null entries
        : [];

      // Load dummy products
      const loadedDummyProducts = bill.dummyitems
        ? bill.dummyitems.map((dummyItem) => ({
            productname: dummyItem.productname,
            productname_ta: dummyItem.productname_ta,
            quantity: dummyItem.quantity,
            unit: dummyItem.unit,
            unit_ta: dummyItem.unit_ta,
            price: parseFloat(dummyItem.price),
          }))
        : [];

      setSelectedProducts(loadedProducts);
      setDummyProducts(loadedDummyProducts);
      setSelectedCustomer(
        customers.find((c) => c.id === bill.customer) || null
      );
      setBillType(bill.bill_type || "retail");
      setDiscountType(bill.discount_type || "none");
      setDiscountValue(parseFloat(bill.discount) || 0);
      setPaymentMethod(bill.payment_method || "cash");
      setNotes(bill.notes || "");
      setShowHoldBillsModal(false);

      // Set the customer search term to show the selected customer
      if (bill.customer) {
        const customer = customers.find((c) => c.id === bill.customer);
        if (customer) {
          setCustomerSearchTerm(customer.name);
        }
      }
    } catch (error) {
      console.error("Error loading hold bill:", error);
      Swal.fire({
        title: translations[language].errorTitle,
        text: error.message,
        icon: "error",
      });
    }
  };

  const deleteHoldBill = async (billId) => {
    try {
      const token = localStorage.getItem("access");
      const branchId = localStorage.getItem("branch_id") || 1;

      const result = await Swal.fire({
        title: "Are you sure?",
        text: "You won't be able to revert this!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, delete it!",
      });

      if (result.isConfirmed) {
        const response = await fetch(
          `https://bill.shiaamalastore.com/api/api/sale/hold/delete/${branchId}/${billId}/`,

          {
            method: "DELETE",
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (response.ok) {
          Swal.fire("Deleted!", "The hold bill has been deleted.", "success");
          // Refresh the hold bills list
          fetchHoldBills();
        } else {
          throw new Error("Failed to delete hold bill");
        }
      }
    } catch (error) {
      Swal.fire({
        title: translations[language].errorTitle,
        text: error.message,
        icon: "error",
      });
    }
  };
  // const createBill = async () => {
  //   if (selectedProducts.length === 0 && dummyProducts.length === 0) {
  //     Swal.fire({
  //       title: translations[language].errorTitle,
  //       text: translations[language].selectProduct,
  //       icon: "error",
  //     });
  //     return;
  //   }

  //   try {
  //     // Round all numeric values
  //     const roundedSubtotal = parseFloat(subtotal.toFixed(2));
  //     const roundedDiscount = parseFloat(discount.toFixed(2));
  //     const roundedTax = parseFloat(tax.toFixed(2));
  //     const roundedTotal = parseFloat(grandTotal.toFixed(2));

  //     // Validate numeric fields
  //     const validateNumericField = (value, fieldName) => {
  //       const strValue = value.toString().replace(".", "");
  //       if (strValue.length > 10) {
  //         Swal.fire({
  //           title: translations[language].errorTitle,
  //           text: `${fieldName} exceeds maximum digits (10)`,
  //           icon: "error",
  //         });
  //         return false;
  //       }
  //       return true;
  //     };

  //     if (!validateNumericField(roundedSubtotal, "Subtotal")) return;
  //     if (!validateNumericField(roundedDiscount, "Discount")) return;
  //     if (!validateNumericField(roundedTax, "Tax")) return;
  //     if (!validateNumericField(roundedTotal, "Total")) return;

  //     const token = localStorage.getItem("access");
  //     const branchId = localStorage.getItem("branch_id") || 1;
  //     const user = JSON.parse(localStorage.getItem("user"));

  //     const billData = {
  //       branch: branchId,
  //       customer: selectedCustomer?.id || null,
  //       bill_type: billType,
  //       products: selectedProducts.map((product) => ({
  //         product: product.id,
  //         quantity: product.quantity,
  //         price: product.price,
  //       })),
  //       dummyproducts: dummyProducts,
  //       subtotal: roundedSubtotal,
  //       discount: roundedDiscount,
  //       discount_type: discountType,
  //       tax: roundedTax,
  //       total: roundedTotal,
  //       payment_method: paymentMethod,
  //       notes: notes,
  //       created_by: user.id,
  //       branch_name: user.branch_name,
  //       payment_amount: 0,
  //       balance: roundedTotal,
  //     };

  //     setPaymentAmount(roundedTotal);
  //     setShowPaymentModal(true);
  //     localStorage.setItem("pendingBill", JSON.stringify(billData));
  //   } catch (error) {
  //     Swal.fire({
  //       title: translations[language].errorTitle,
  //       text: error.message,
  //       icon: "error",
  //     });
  //   }
  // };
  const createBill = async () => {
    if (selectedProducts.length === 0 && dummyProducts.length === 0) {
      Swal.fire({
        title: translations[language].errorTitle,
        text: translations[language].selectProduct,
        icon: "error",
      });
      return;
    }

    try {
      // Round all numeric values
      const roundedSubtotal = parseFloat(subtotal.toFixed(2));
      const roundedDiscount = parseFloat(discount.toFixed(2));
      const roundedTax = parseFloat(tax.toFixed(2));
      const roundedTotal = parseFloat(grandTotal.toFixed(2));

      // Validate numeric fields
      const validateNumericField = (value, fieldName) => {
        const strValue = value.toString().replace(".", "");
        if (strValue.length > 10) {
          Swal.fire({
            title: translations[language].errorTitle,
            text: `${fieldName} exceeds maximum digits (10)`,
            icon: "error",
          });
          return false;
        }
        return true;
      };

      if (!validateNumericField(roundedSubtotal, "Subtotal")) return;
      if (!validateNumericField(roundedDiscount, "Discount")) return;
      if (!validateNumericField(roundedTax, "Tax")) return;
      if (!validateNumericField(roundedTotal, "Total")) return;

      const token = localStorage.getItem("access");
      const branchId = localStorage.getItem("branch_id") || 1;
      const user = JSON.parse(localStorage.getItem("user"));

      // Combine date and time into ISO format with timezone
      const billDateTime = new Date(`${billDate}T${billTime}`);
      const formattedDateTime = billDateTime
        .toISOString()
        .replace("Z", "+05:30");

      const billData = {
        branch: branchId,
        customer: selectedCustomer?.id || null,
        bill_type: billType,
        bill_date: billDate, // Add date
        bill_time: billTime, // Add time
        products: selectedProducts.map((product) => ({
          product: product.id,
          quantity: product.quantity,
          price: product.price,
        })),
        dummyproducts: dummyProducts,
        subtotal: roundedSubtotal,
        discount: roundedDiscount,
        discount_type: discountType,
        tax: roundedTax,
        total: roundedTotal,
        payment_method: paymentMethod,
        notes: notes,
        created_by: user.id,
        branch_name: user.branch_name,
        payment_amount: 0,
        balance: roundedTotal,
        payment_date: formattedDateTime, // Use the combined date-time
      };

      setPaymentAmount(roundedTotal);
      setShowPaymentModal(true);
      localStorage.setItem("pendingBill", JSON.stringify(billData));
    } catch (error) {
      Swal.fire({
        title: translations[language].errorTitle,
        text: error.message,
        icon: "error",
      });
    }
  };
  const submitPayment = async () => {
    try {
      const token = localStorage.getItem("access");
      const pendingBill = JSON.parse(localStorage.getItem("pendingBill"));
      const user = JSON.parse(localStorage.getItem("user"));
      const branchId = localStorage.getItem("branch_id");

      // Calculate and round all numeric values first
      const calculatedBalance = grandTotal - paymentAmount;
      const roundedBalance = parseFloat(calculatedBalance.toFixed(2));
      const roundedPaymentAmount = parseFloat(paymentAmount.toFixed(2));
      const roundedGrandTotal = parseFloat(grandTotal.toFixed(2));

      // Validation function
      const validateNumericFields = (value, fieldName) => {
        const strValue = value.toString().replace(".", "");
        if (strValue.length > 10) {
          throw new Error(`${fieldName} exceeds maximum digits (10)`);
        }
        return true;
      };

      // Validate all numeric fields
      validateNumericFields(roundedBalance, "Balance");
      validateNumericFields(roundedPaymentAmount, "Payment amount");
      validateNumericFields(roundedGrandTotal, "Total amount");

      // First create the bill
      const billResponse = await fetch(
        `https://bill.shiaamalastore.com/api/api/bill/create/branch_id=${branchId}/`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            ...pendingBill,
            payment_amount: roundedPaymentAmount,
            balance: roundedBalance,
            payment_date: new Date().toISOString(),
          }),
        }
      );

      const billData = await billResponse.json();

      if (!billResponse.ok) {
        throw new Error(billData.detail || "Failed to create bill");
      }

      // Then create the payment record only if payment > 0
      if (paymentAmount > 0) {
        const paymentResponse = await fetch(
          `https://bill.shiaamalastore.com/api/api/payment/create/branch_id=${branchId}/`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({
              bill: billData.bill_id,
              customer: pendingBill.customer,
              created_by: user.id,
              totalamount: pendingBill.total,
              paidamount: roundedPaymentAmount,
              pendingamount: roundedBalance,
              payment_method: pendingBill.payment_method,
              payment_date: new Date().toISOString(),
              paid_type:
                paymentAmount === pendingBill.total
                  ? "Full payment"
                  : "Partial payment",
            }),
          }
        );

        const paymentData = await paymentResponse.json();

        if (!paymentResponse.ok) {
          throw new Error(paymentData.detail || "Failed to record payment");
        }
      }

      // Show success message
      setCreatedBillId(billData.id);
      Swal.fire({
        title: translations[language].successTitle,
        text: `${translations[language].successText} - Bill ID: ${billData.bill_id}`,
        icon: "success",
      }).then(() => {
        // Reset form
        setSelectedProducts([]);
        setSelectedCustomer(null);
        setDiscountType("none");
        setDiscountValue(0);
        setPaymentMethod("cash");
        setNotes("");
        setShowPaymentModal(false);
        localStorage.removeItem("pendingBill");
        navigate(`/billview/${billData.bill_id}`);
      });
    } catch (error) {
      Swal.fire({
        title: translations[language].errorTitle,
        text: error.message,
        icon: "error",
      });
    }
  };

  const handleProductCreated = (newProduct) => {
    // Add the new product to your products list
    setProducts((prev) => [...prev, newProduct]);
    setShowProductCreate(false);

    // Optionally select the new product in the current item
    const newItems = [...formData.items];
    const lastItemIndex = newItems.length - 1;
    if (newItems[lastItemIndex].product === "") {
      newItems[lastItemIndex].product = newProduct.id;
      setFormData((prev) => ({ ...prev, items: newItems }));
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
        <div className="billing-container">
          <h1 className="page-title">{translations[language].title}</h1>

          {/* Bill Type Selection */}
          <div className="bill-type-section">
            <label>{translations[language].billTypeLabel}</label>
            <div className="radio-group">
              <label>
                <input
                  type="radio"
                  name="billType"
                  value="retail"
                  checked={billType === "retail"}
                  onChange={() => !isBillTypeLocked && setBillType("retail")}
                  disabled={isBillTypeLocked}
                />
                {translations[language].retail}
              </label>
              <label>
                <input
                  type="radio"
                  name="billType"
                  value="wholesale"
                  checked={billType === "wholesale"}
                  onChange={() => !isBillTypeLocked && setBillType("wholesale")}
                  disabled={isBillTypeLocked}
                />
                {translations[language].wholesale}
              </label>
            </div>
            {isBillTypeLocked && (
              <small className="lock-notice">
                {translations[language].billTypeLockedNotice}
              </small>
            )}
          </div>
          {/* Add this in your bill summary section, before the discount section */}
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
          {/* Customer Selection */}
          <div className="customer-section">
            <h3>{translations[language].customerDetails}</h3>
            <div className="search-container" ref={customerSearchRef}>
              <input
                type="text"
                placeholder={translations[language].customerSearch}
                value={customerSearchTerm}
                onChange={(e) => {
                  setCustomerSearchTerm(e.target.value);
                  setShowCustomerDropdown(true);
                }}
                onFocus={() => setShowCustomerDropdown(true)}
                className="search-input"
              />
              <button
                type="button"
                className="add-customer-btn"
                onClick={() => setShowCustomerModal(true)}
              >
                {translations[language].addCustomer}
              </button>

              {showCustomerDropdown && filteredCustomers.length > 0 && (
                <div className="dropdown-list">
                  {filteredCustomers
                    .filter((customer) => customer.customer_type === billType)
                    .map((customer) => {
                      const localizedCustomer =
                        localizedCustomers.find((c) => c.id === customer.id) ||
                        customer;
                      return (
                        <div
                          key={customer.id}
                          className="dropdown-item"
                          onClick={() => {
                            // setSelectedCustomer(customer);
                            // setCustomerSearchTerm("");
                            // setShowCustomerDropdown(false);
                            // When selecting a customer
                            setSelectedCustomer(customer);
                            setIsBillTypeLocked(true); // Lock bill type
                            setCustomerSearchTerm("");
                            setShowCustomerDropdown(false);
                          }}
                        >
                          <div className="customer-name">
                            {localizedCustomer.displayName} ({customer.phone})
                          </div>
                          <div className="customer-type">
                            {customer.customer_type}
                          </div>
                        </div>
                      );
                    })}
                </div>
              )}
            </div>

            <div className="selected-customer">
              {localizedSelectedCustomer ? (
                <div>
                  <strong>{localizedSelectedCustomer.displayName}</strong> (
                  {selectedCustomer.phone})
                  <br />
                  {localizedSelectedCustomer.displayAddress}
                </div>
              ) : (
                <div>{translations[language].noCustomerSelected}</div>
              )}
            </div>
          </div>

          {/* Product Selection */}
          <div className="product-section">
            <h3>{translations[language].productDetails}</h3>
            <div className="search-container" ref={productSearchRef}>
              <input
                type="text"
                placeholder={`${translations[language].productSearch} or ID`}
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setShowProductDropdown(true);
                }}
                onFocus={() => setShowProductDropdown(true)}
                className="search-input"
              />
              <button
                type="button"
                className="add-product-btn"
                onClick={() => setShowProductCreate(true)}
              >
                {translations[language].addNewProduct}
              </button>

              {showProductDropdown && filteredProducts.length > 0 && (
                <div className="dropdown-list">
                  {filteredProducts.map((product) => {
                    const localizedProduct =
                      localizedProducts.find((p) => p.id === product.id) ||
                      product;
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
                          {localizedProduct.displayName}
                          <span className="product-id">(ID: {product.id})</span>
                          {product.hsn_code && (
                            <span className="product-hsn">
                              , HSN: {product.hsn_code}
                            </span>
                          )}
                          {isOutOfStock && (
                            <span className="out-of-stock-label">
                              {" "}
                              - No stock available
                            </span>
                          )}
                        </div>
                        {isAdmin && (
                          <div className="product-price">
                            Purchase Price: {product.purchase_price}
                          </div>
                        )}

                        <div className="product-price">
                          {billType === "retail"
                            ? `Retail Price: ${product.retail_price}`
                            : `Wholesale Price: ${product.wholesale_price}`}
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
            {selectedProducts.length > 0 && (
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
                    {selectedProducts.map((product) => {
                      // Look for a localized version of this product (if any)
                      const localized = localizedSelectedProducts?.find(
                        (p) => p.id === product.id
                      );

                      // Fallback to original values when localization isn’t available
                      const name = localized?.displayName || product.name;
                      const unit = localized?.displayUnit || product.unit;
                      const price = localized?.price ?? product.price; // keep numeric for calculations
                      const total = localized?.total ?? product.total;

                      return (
                        <tr key={product.id}>
                          <td>
                            {name}
                            <br />
                            <small>{product.hsn_code}</small>
                          </td>

                          {/* Unit price */}
                          <td>{price.toFixed(2)}</td>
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
                          <td>{unit}</td>

                          {/* Line total */}
                          <td>{total.toFixed(2)}</td>

                          {/* Remove button */}
                          <td>
                            <button
                              onClick={() => removeProduct(product.id)}
                              className="remove-btn"
                            >
                              ×
                            </button>{" "}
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
                        <td>{product.quantity}</td>
                        <td>
                          {language === "ta"
                            ? unitOptions[product.unit].ta
                            : unitOptions[product.unit].en}
                        </td>
                        <td>{product.price.toFixed(2)}</td>
                        <td>{(product.quantity * product.price).toFixed(2)}</td>
                        <td>
                          <button
                            onClick={() =>
                              setDummyProducts(
                                dummyProducts.filter((_, i) => i !== index)
                              )
                            }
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
              <span>{subtotal.toFixed(2)}</span>
            </div>

            {/* Discount Options */}
            <div className="discount-section">
              <label>{translations[language].discountOptions}</label>
              <select
                value={discountType}
                onChange={(e) => setDiscountType(e.target.value)}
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

              {(discountType === "flat" || discountType === "percentage") && (
                <input
                  type="number"
                  min="0"
                  value={discountValue}
                  onChange={(e) => setDiscountValue(e.target.value)}
                  className="discount-input"
                  placeholder={
                    discountType === "flat"
                      ? translations[language].flatDiscount
                      : translations[language].percentageDiscount
                  }
                />
              )}
            </div>

            {discount > 0 && (
              <div className="summary-row">
                <span>{translations[language].discount}:</span>
                <span>-{discount.toFixed(2)}</span>
              </div>
            )}

            {tax > 0 && (
              <div className="summary-row">
                <span>{translations[language].tax}:</span>
                <span>{tax.toFixed(2)}</span>
              </div>
            )}

            <div className="summary-row total">
              <span>{translations[language].grandTotal}:</span>
              <span>{grandTotal.toFixed(2)}</span>
            </div>

            {/* Payment Method */}
            <div className="payment-section">
              <label>{translations[language].paymentMethod}</label>
              <select
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
                className="payment-select"
              >
                <option value="cash">{translations[language].cash}</option>
                <option value="upi">{translations[language].upi}</option>
                <option value="card">{translations[language].card}</option>
                <option value="credit">{translations[language].credit}</option>
              </select>
            </div>

            {/* Notes */}
            <div className="notes-section">
              <label>{translations[language].notes}</label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="notes-input"
              />
            </div>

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
                className="hold-btn"
                onClick={handleHoldBill}
              >
                {translations[language].hold}
              </button>
              <button
                type="button"
                className="hold-list-btn"
                onClick={() => {
                  setShowHoldBillsModal(true);
                  fetchHoldBills(); // This calls the function
                }}
              >
                {translations[language].holdList}
              </button>
              <button type="button" className="create-btn" onClick={createBill}>
                {translations[language].createBill}
              </button>
            </div>
          </div>
        </div>

        {/* Customer Modal */}
        {showCustomerModal && (
          <div className="modal-overlay">
            <div className="customer-modal">
              <h3>{translations[language].newCustomer}</h3>

              {/* Customer Type */}
              <div className="form-group">
                <label>{translations[language].customerTypeLabel}</label>
                <div className="radio-group">
                  <label>
                    <input
                      type="radio"
                      name="customer_type"
                      value="retail"
                      checked={newCustomer.customer_type === "retail"}
                      onChange={handleCustomerChange}
                    />
                    {translations[language].retail}
                  </label>
                  <label>
                    <input
                      type="radio"
                      name="customer_type"
                      value="wholesale"
                      checked={newCustomer.customer_type === "wholesale"}
                      onChange={handleCustomerChange}
                    />
                    {translations[language].wholesale}
                  </label>
                </div>
              </div>

              {/* Name */}
              <div className="form-group">
                <label>{translations[language].nameLabel}</label>
                <input
                  type="text"
                  name={language === "ta" ? "name_ta" : "name"}
                  value={
                    language === "ta" ? newCustomer.name_ta : newCustomer.name
                  }
                  style={{ color: "black" }}
                  onChange={handleCustomerChange}
                />
              </div>
              <div className="form-group">
                <label>{translations[language].nameTamilLabel}</label>
                <input
                  type="text"
                  name="name_ta"
                  ref={nameTaInputRef}
                  value={newCustomer.name_ta}
                  onChange={handleCustomerChange}
                  style={{ color: "black" }}
                />
                {isManualEdit.name_ta && (
                  <small className="manual-edit-notice">
                    {translations[language].manualEditNotice}
                  </small>
                )}
              </div>

              {/* Phone */}
              <div className="form-group">
                <label>{translations[language].phoneLabel}</label>
                <input
                  type="text"
                  name="phone"
                  value={newCustomer.phone}
                  onChange={handleCustomerChange}
                  style={{ color: "black" }}
                />
              </div>

              {/* Email */}
              <div className="form-group">
                <label>{translations[language].emailLabel}</label>
                <input
                  type="email"
                  name="email"
                  value={newCustomer.email}
                  onChange={handleCustomerChange}
                  style={{ color: "black" }}
                />
              </div>

              {/* Address */}
              <div className="form-group">
                <label>{translations[language].addressLabel}</label>
                <input
                  type="text"
                  name="address"
                  value={newCustomer.address}
                  onChange={handleCustomerChange}
                  style={{ color: "black" }}
                />
              </div>
              <div className="form-group">
                <label>{translations[language].addressTamilLabel}</label>
                <input
                  type="text"
                  name="address_ta"
                  ref={addressTaInputRef}
                  value={newCustomer.address_ta}
                  onChange={handleCustomerChange}
                  style={{ color: "black" }}
                />
                {isManualEdit.address_ta && (
                  <small className="manual-edit-notice">
                    {translations[language].manualEditNotice}
                  </small>
                )}
              </div>

              {/* Delivery Section */}
              <div className="delivery-section">
                <div className="form-group checkbox-group">
                  <input
                    type="checkbox"
                    id="same_as_billing"
                    name="same_as_billing"
                    checked={newCustomer.same_as_billing}
                    onChange={handleCustomerChange}
                  />
                  <label htmlFor="same_as_billing">
                    {translations[language].sameAsBilling}
                  </label>
                </div>

                {/* Delivery Name */}
                <div className="form-group">
                  <label>{translations[language].deliveryNameLabel}</label>
                  <input
                    type="text"
                    name="delivery_name"
                    value={newCustomer.delivery_name}
                    onChange={handleCustomerChange}
                    style={{ color: "black" }}
                    disabled={newCustomer.same_as_billing}
                  />
                </div>
                <div className="form-group">
                  <label>{translations[language].deliveryNameTamilLabel}</label>
                  <input
                    type="text"
                    name="delivery_name_ta"
                    ref={deliveryNameTaInputRef}
                    value={newCustomer.delivery_name_ta}
                    onChange={handleCustomerChange}
                    style={{ color: "black" }}
                    disabled={newCustomer.same_as_billing}
                  />
                  {isManualEdit.delivery_name_ta && (
                    <small className="manual-edit-notice">
                      {translations[language].manualEditNotice}
                    </small>
                  )}
                </div>

                {/* Delivery Address */}
                <div className="form-group">
                  <label>{translations[language].deliveryAddressLabel}</label>
                  <input
                    type="text"
                    name="delivery_address"
                    value={newCustomer.delivery_address}
                    onChange={handleCustomerChange}
                    style={{ color: "black" }}
                    disabled={newCustomer.same_as_billing}
                  />
                </div>
                <div className="form-group">
                  <label>
                    {translations[language].deliveryAddressTamilLabel}
                  </label>
                  <input
                    type="text"
                    name="delivery_address_ta"
                    ref={deliveryAddressTaInputRef}
                    value={newCustomer.delivery_address_ta}
                    onChange={handleCustomerChange}
                    style={{ color: "black" }}
                    disabled={newCustomer.same_as_billing}
                  />
                  {isManualEdit.delivery_address_ta && (
                    <small className="manual-edit-notice">
                      {translations[language].manualEditNotice}
                    </small>
                  )}
                </div>
              </div>

              {/* GST (only for wholesale) */}
              {newCustomer.customer_type === "wholesale" && (
                <div className="form-group">
                  <label>{translations[language].gstLabel}</label>
                  <input
                    type="text"
                    name="gst"
                    value={newCustomer.gst}
                    onChange={handleCustomerChange}
                    style={{ color: "black" }}
                  />
                </div>
              )}

              <div className="modal-actions">
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={() => setShowCustomerModal(false)}
                >
                  {translations[language].close}
                </button>
                <button
                  type="button"
                  className="save-btn"
                  onClick={createCustomer}
                >
                  {translations[language].saveCustomer}
                </button>
              </div>
            </div>
          </div>
        )}

        {showPaymentModal && (
          <div className="modal-overlay">
            <div className="payment-modal">
              <h3>{translations[language].paymentDetails}</h3>

              <div className="payment-summary">
                <div className="summary-row">
                  <span>{translations[language].grandTotal}:</span>
                  <span>{grandTotal.toFixed(2)}</span>
                </div>

                <div className="form-group">
                  <label>{translations[language].amountPaid}:</label>
                  <input
                    type="number"
                    value={paymentAmount}
                    onChange={(e) =>
                      setPaymentAmount(parseFloat(e.target.value) || 0)
                    }
                    min="0"
                    max={grandTotal}
                    step="0.01"
                    className="payment-input"
                    style={{ color: "black" }}
                  />
                </div>

                <div className="summary-row">
                  <span>{translations[language].balance}:</span>
                  <span>{(grandTotal - paymentAmount).toFixed(2)}</span>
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
                  onClick={submitPayment}
                  disabled={paymentAmount < 0 || paymentAmount > grandTotal}
                >
                  {translations[language].submitPayment}
                </button>
              </div>
            </div>
          </div>
        )}
        {showHoldBillsModal && (
          <div className="modal-overlay">
            <div className="hold-bills-modal">
              <h3>{translations[language].holdList}</h3>
              <button
                className="close-btn"
                onClick={() => setShowHoldBillsModal(false)}
              >
                ×
              </button>

              <div className="hold-bills-list">
                {holdBills && holdBills.length > 0 ? (
                  holdBills.map((bill) => (
                    <div key={bill.id} className="hold-bill-item">
                      <div
                        onClick={() => loadHoldBill(bill)}
                        className="bill-info"
                      >
                        <div>Bill ID: {bill.id}</div>
                        <div>Customer: {bill.customer_name || "Retail"}</div>
                        <div>Total: ₹{bill.total}</div>
                        <div>
                          Date: {new Date(bill.payment_date).toLocaleString()}
                        </div>
                      </div>
                      <button
                        className="delete-hold-btn"
                        onClick={(e) => {
                          e.stopPropagation();
                          deleteHoldBill(bill.id);
                        }}
                      >
                        Delete
                      </button>
                    </div>
                  ))
                ) : (
                  <div>No bills on hold</div>
                )}
              </div>
            </div>
          </div>
        )}
        {showProductCreate && (
          <ProductCreate
            onClose={() => setShowProductCreate(false)}
            onProductCreated={handleProductCreated}
          />
        )}
      </main>
    </div>
  );
};

export default Billing;
