// src/App.js
import React from "react";
import "./App.css";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { LanguageProvider } from "./LanguageContext";
import Home from "./components/innerpages/Home";
import Login from "./components/Authpages/Login";
import Register from "./components/Authpages/Register";
import Categoryadd from "./components/innerpages/Category/Categoryadd";
import Categorylist from "./components/innerpages/Category/Categorylist";
import AdminBranchList from "./components/innerpages/Admin/AdminBranchList"; // Add this import
import Categoryedit from "./components/innerpages/Category/Categoryedit";
import Productadd from "./components/innerpages/Product/Productadd";
import Productlist from "./components/innerpages/Product/Productlist";
import Productedit from "./components/innerpages/Product/Productedit";
import Inventoryadd from "./components/innerpages/Inventory/Inventoryadd";
import Inventorylist from "./components/innerpages/Inventory/Inventorylist";
import Inventoryedit from "./components/innerpages/Inventory/Inventoryedit";
import Userlist from "./components/innerpages/Admin/Userlist";
import Customeradd from "./components/innerpages/Customer/Customeradd";
import Customerlist from "./components/innerpages/Customer/Customerlist";
import Customeredit from "./components/innerpages/Customer/Customeredit";
import Profile from "./components/Authpages/Profile";
import Billing from "./components/innerpages/Billpages/Billing";
import Billlist from "./components/innerpages/Billpages/Billlist";
import Billview from "./components/innerpages/Billpages/Billview";
import Billedit from "./components/innerpages/Billpages/Billedit";
import Customerreport from "./components/innerpages/Report/Customerreport";
import Customerreportdetail from "./components/innerpages/Report/Customerreportdetail";
import Customercreditupdate from "./components/innerpages/Report/Customercreditupdate";
import Salesreport from "./components/innerpages/Report/Salesreport";
import Vendoradd from "./components/innerpages/Vendor/Vendoradd";
import Vendorlist from "./components/innerpages/Vendor/Vendorlist";
import Vendorbillcreate from "./components/innerpages/Vendorbill/Vendorbillcreate";
import Vendorbilllist from "./components/innerpages/Vendorbill/Vendorbilllist";
import Vendorbilldetail from "./components/innerpages/Vendorbill/Vendorbilldetail";
import Vendorpayment from "./components/innerpages/Vendorbill/Vendorpayment";
import Vendoredit from "./components/innerpages/Vendor/Vendoredit";
import Vendorbilledit from "./components/innerpages/Vendorbill/Vendorbilledit";
import Productdetail from "./components/innerpages/Product/Productdetail";
import Vendorreport from "./components/innerpages/Vendorreport/vendorreportpage";
import Vendorreportdetail from "./components/innerpages/Vendorreport/Vendorreportdetail";
import Vendorbilldata from "./components/innerpages/Vendorreport/Vendorbilldata";
import Vendortransactionedit from "./components/innerpages/Vendorreport/Vendortransactionedit";
import Useredit from "./components/innerpages/Admin/Useredit";

import Customsalesreport from "./components/innerpages/Report/Customesalesreport";

// Enhanced Protected Route with role checking
const ProtectedRoute = ({ children, allowedRoles = [] }) => {
  const accessToken = localStorage.getItem("access");
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  if (!accessToken) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles.length > 0 && !allowedRoles.includes(user.role)) {
    return <Navigate to="/unauthorized" replace />; // Create this page
  }

  return children;
};

// Public Route (only accessible when not logged in)
const PublicRoute = ({ children }) => {
  const accessToken = localStorage.getItem("access");
  return accessToken ? <Navigate to="/" replace /> : children;
};

// Role-based redirect after login
const AuthRedirect = () => {
  // const user = JSON.parse(localStorage.getItem("user") || {};
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  if (user.role === "admin") {
    return <Navigate to="/adminbranchlist" replace />;
  }
  return <Navigate to="/home" replace />;
};

export default function App() {
  return (
    <LanguageProvider>
      <Router>
        <Routes>
          {/* Public routes */}
          <Route
            path="/login"
            element={
              <PublicRoute>
                <Login />
              </PublicRoute>
            }
          />
          {/* <Route
            path="/register"
            element={
              <PublicRoute>
                <Register />
              </PublicRoute>
            }
          /> */}

          {/* Protected routes with role-based access */}
          <Route
            path="/register"
            element={
              <ProtectedRoute allowedRoles={["admin"]}>
                {" "}
                {/* Allow admin access even when logged in */}
                <Register />
              </ProtectedRoute>
            }
          />
          <Route
            path="/home"
            element={
              <ProtectedRoute>
                <Home />
              </ProtectedRoute>
            }
          />

          <Route
            path="/adminbranchlist"
            element={
              <ProtectedRoute allowedRoles={["admin"]}>
                <AdminBranchList />
              </ProtectedRoute>
            }
          />

          <Route
            path="/categoryadd"
            element={
              <ProtectedRoute>
                <Categoryadd />
              </ProtectedRoute>
            }
          />

          <Route
            path="/categorylist"
            element={
              <ProtectedRoute>
                <Categorylist />
              </ProtectedRoute>
            }
          />
          <Route
            path="/categoryedit/:branchId/:categoryId"
            element={
              <ProtectedRoute>
                <Categoryedit />
              </ProtectedRoute>
            }
          />
          <Route
            path="/productadd"
            element={
              <ProtectedRoute>
                <Productadd />
              </ProtectedRoute>
            }
          />

          <Route
            path="/productlist"
            element={
              <ProtectedRoute>
                <Productlist />
              </ProtectedRoute>
            }
          />
          <Route
            path="/productedit/:branchId/:productId"
            element={
              <ProtectedRoute>
                <Productedit />
              </ProtectedRoute>
            }
          />
          <Route
            path="/Productdetail/:branchId/:productId"
            element={
              <ProtectedRoute>
                <Productdetail />
              </ProtectedRoute>
            }
          />
          <Route
            path="/inventoryadd"
            element={
              <ProtectedRoute>
                <Inventoryadd />
              </ProtectedRoute>
            }
          />

          <Route
            path="/inventorylist"
            element={
              <ProtectedRoute>
                <Inventorylist />
              </ProtectedRoute>
            }
          />
          <Route
            path="/inventoryedit/:branchId/:inventoryId"
            element={
              <ProtectedRoute>
                <Inventoryedit />
              </ProtectedRoute>
            }
          />
          <Route
            path="/customeradd"
            element={
              <ProtectedRoute>
                <Customeradd />
              </ProtectedRoute>
            }
          />

          <Route
            path="/customerlist"
            element={
              <ProtectedRoute>
                <Customerlist />
              </ProtectedRoute>
            }
          />
          <Route
            path="/customeredit/:branchId/:CustomerId"
            element={
              <ProtectedRoute>
                <Customeredit />
              </ProtectedRoute>
            }
          />
          <Route
            path="/customerreport"
            element={
              <ProtectedRoute>
                <Customerreport />
              </ProtectedRoute>
            }
          />
          <Route
            path="/customsalesreport"
            element={
              <ProtectedRoute>
                <Customsalesreport />
              </ProtectedRoute>
            }
          />
          <Route
            path="/customerreportdetail/:branchId/:customerId"
            element={
              <ProtectedRoute>
                <Customerreportdetail />
              </ProtectedRoute>
            }
          />
          <Route
            path="/customercreditupdate/:branchId/:customerId"
            element={
              <ProtectedRoute>
                <Customercreditupdate />
              </ProtectedRoute>
            }
          />
          <Route
            path="/salesreport"
            element={
              <ProtectedRoute>
                <Salesreport />
              </ProtectedRoute>
            }
          />
          <Route
            path="/billing"
            element={
              <ProtectedRoute>
                <Billing />
              </ProtectedRoute>
            }
          />

          <Route
            path="/billlist"
            element={
              <ProtectedRoute>
                <Billlist />
              </ProtectedRoute>
            }
          />
          <Route
            path="/billview/:id"
            element={
              <ProtectedRoute>
                <Billview />
              </ProtectedRoute>
            }
          />
          <Route
            path="/billedit/:branchId/:billId"
            element={
              <ProtectedRoute>
                <Billedit />
              </ProtectedRoute>
            }
          />
          <Route
            path="/vendoradd"
            element={
              <ProtectedRoute>
                <Vendoradd />
              </ProtectedRoute>
            }
          />
          <Route
            path="/vendorlist"
            element={
              <ProtectedRoute>
                <Vendorlist />
              </ProtectedRoute>
            }
          />
          <Route
            path="/vendoredit/:branchId/:vendorId"
            element={
              <ProtectedRoute>
                <Vendoredit />
              </ProtectedRoute>
            }
          />
          <Route
            path="/vendorbillcreate"
            element={
              <ProtectedRoute>
                <Vendorbillcreate />
              </ProtectedRoute>
            }
          />
          <Route
            path="/vendorbilldata/:branchId/:billId"
            element={
              <ProtectedRoute>
                <Vendorbilldata />
              </ProtectedRoute>
            }
          />
          <Route
            path="/vendorbilllist"
            element={
              <ProtectedRoute>
                <Vendorbilllist />
              </ProtectedRoute>
            }
          />
          <Route
            path="/Vendorreport"
            element={
              <ProtectedRoute>
                <Vendorreport />
              </ProtectedRoute>
            }
          />
          <Route
            path="/vendorreportdetail/:branchId/:vendorId"
            element={
              <ProtectedRoute>
                <Vendorreportdetail />
              </ProtectedRoute>
            }
          />
          <Route
            path="/vendorbilledit/:branchId/:billId"
            element={
              <ProtectedRoute>
                <Vendorbilledit />
              </ProtectedRoute>
            }
          />
          <Route
            path="/Vendortransactionedit/:branchId/:billId/:transactionId"
            element={
              <ProtectedRoute>
                <Vendortransactionedit />
              </ProtectedRoute>
            }
          />
          <Route
            path="/vendorpayment"
            element={
              <ProtectedRoute>
                <Vendorpayment />
              </ProtectedRoute>
            }
          />
          <Route
            path="/vendorbilldetail/:branchId/:vendorId"
            element={
              <ProtectedRoute>
                <Vendorbilldetail />
              </ProtectedRoute>
            }
          />

          <Route
            path="/userlist"
            element={
              <ProtectedRoute allowedRoles={["admin"]}>
                <Userlist />
              </ProtectedRoute>
            }
          />
          <Route
            path="/useredit/:userId/:branchId"
            element={
              <ProtectedRoute allowedRoles={["admin"]}>
                <Useredit />
              </ProtectedRoute>
            }
          />

          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />

          {/* Default redirect */}
          <Route path="/" element={<AuthRedirect />} />

          {/* Catch-all route */}
          <Route
            path="*"
            element={
              localStorage.getItem("access") ? (
                <Navigate to="/" replace />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />
        </Routes>
      </Router>
    </LanguageProvider>
  );
}
