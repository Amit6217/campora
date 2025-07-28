import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";

// Context
import { AuthProvider, useAuth } from "./contexts/AuthContext";

// Layouts
import Layout from "./components/Layout";
import AdminLayout from "./components/AdminLayout";
import ScrollToTop from "./components/ScrollToTop";
import ChatbotWithLauncher from "./components/ChatbotWithLauncher";

// User Pages
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";
import Library from "./pages/Library";
import Marketplace from "./pages/Marketplace";
import Clubs from "./pages/Clubs";
import Freelancer from "./pages/Freelancer";
import FreshersGuide from "./pages/FreshersGuide";
import AllOurProduct from "./pages/AllOurProduct";
import AboutUs from "./pages/AboutUs";
import ProductDetail from "./pages/ProductDetail";

// Admin Pages
import AdminLogin from "./pages/Admin/AdminLogin";
import AdminNavbar from "./pages/Admin/AdminNavbar";
import AdminMarketplace from "./pages/Admin/AdminMarketPlace";
import AdminFreelancer from "./pages/Admin/AdminFreelancer";
import AdminMarketplaceListingItem from "./pages/Admin/Controller/AdminMarketplaceListingItem";
import AdminMarketplaceOurProduct from "./pages/Admin/pages/AdminMarketplaceOurProduct";
import AdminMarketplaceBook from "./pages/Admin/pages/AdminMarketplaceBook";
import AdminMarketplaceResell from "./pages/Admin/pages/AdminMarketplaceResell";
import AdminAllUsers from "./pages/Admin/pages/AdminAllUsers";

// Protection
import ProtectedRoute from "./components/ProtectedRoute";
import AllBook from "./pages/AllBook";
import AllResellItem from "./pages/AllResellItem";
import AddUserProductForm from "./pages/AddBookAndResellItem";
import AdminAddNewFreelancerCard from "./pages/Admin/Controller/AdminAddNewFreelancerCard";
import AdminPendingFreelancers from "./pages/Admin/pages/AdminPendingFreelancers";

function AppContent() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div
        className="d-flex justify-content-center align-items-center"
        style={{ minHeight: "100vh" }}
      >
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <Routes>
      {/* ========= Public & User Layout ========= */}
      <Route path="login" element={<Login />} />
      <Route path="register" element={<Register />} />
      <Route path="forgot-password" element={<ForgotPassword />} />

      <Route path="/" element={<Layout currentUser={user} />}>
        <Route index element={<Home />} />
        {/* Protected User Routes */}
        <Route
          path="library"
          element={
            <ProtectedRoute allowedRoles={["user", "admin"]}>
              <Library />
            </ProtectedRoute>
          }
        />
        <Route
          path="marketplace"
          element={
            <ProtectedRoute allowedRoles={["user", "admin"]}>
              <Marketplace />
            </ProtectedRoute>
          }
        />
        <Route
          path="marketplace/our-products"
          element={
            <ProtectedRoute allowedRoles={["user", "admin"]}>
              <AllOurProduct />
            </ProtectedRoute>
          }
        />
        <Route
          path="marketplace/book"
          element={
            <ProtectedRoute allowedRoles={["user", "admin"]}>
              <AllBook />
            </ProtectedRoute>
          }
        />
        <Route
          path="marketplace/resell-item"
          element={
            <ProtectedRoute allowedRoles={["user", "admin"]}>
              <AllResellItem />
            </ProtectedRoute>
          }
        />
        <Route
          path="freelancer"
          element={
            <ProtectedRoute allowedRoles={["user", "admin"]}>
              <Freelancer />
            </ProtectedRoute>
          }
        />
        <Route
          path="clubs"
          element={
            <ProtectedRoute allowedRoles={["user", "admin"]}>
              <Clubs />
            </ProtectedRoute>
          }
        />
        <Route
          path="freshersguide"
          element={
            <ProtectedRoute allowedRoles={["user", "admin"]}>
              <FreshersGuide />
            </ProtectedRoute>
          }
        />
        <Route
          path="marketplace/add"
          element={
            <ProtectedRoute allowedRoles={["user", "admin"]}>
              <AddUserProductForm />
            </ProtectedRoute>
          }
        />
        <Route
          path="aboutus"
          element={
            <ProtectedRoute allowedRoles={["user", "admin"]}>
              <AboutUs />
            </ProtectedRoute>
          }
        />
        <Route path="/marketplace/product/:id" element={<ProductDetail />} />
      </Route>

      {/* ========= Admin Layout ========= */}
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route path="/admin" element={<AdminLayout />}>
        <Route
          path="navbar"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <AdminNavbar />
            </ProtectedRoute>
          }
        />
        <Route
          path="marketplace"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <AdminMarketplace />
            </ProtectedRoute>
          }
        />
        <Route
          path="freelancer"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <AdminFreelancer />
            </ProtectedRoute>
          }
        />
        <Route
          path="marketplace/listingitem"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <AdminMarketplaceListingItem />
            </ProtectedRoute>
          }
        />
        <Route
          path="marketplace/our-products"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <AdminMarketplaceOurProduct />
            </ProtectedRoute>
          }
        />
        <Route
          path="marketplace/book"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <AdminMarketplaceBook />
            </ProtectedRoute>
          }
        />
        <Route
          path="marketplace/resell"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <AdminMarketplaceResell />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/all-users"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <AdminAllUsers />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/pending-freelancers"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <AdminPendingFreelancers />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/addnew"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <AdminAddNewFreelancerCard />
            </ProtectedRoute>
          }
        />
      </Route>
    </Routes>
  );
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <ScrollToTop />
        <ChatbotWithLauncher />
        <AppContent />
      </Router>
    </AuthProvider>
  );
}

export default App;
