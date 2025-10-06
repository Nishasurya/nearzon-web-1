import React from "react";
import { Routes, Route } from "react-router-dom";

// Public Pages
import Home from "./pages/Home";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import SellerLogin from "./pages/SellerLogin";

// Admin Pages
import AdminLayout from "./admin/adminLayout";
import AdminDashboard from "./admin/pages/dashboard";
import Products from "./admin/pages/products";

// User Pages
import UserLayout from "./user/userLayout";
import UserDasboard from "./user/dasboard";
import UserProducts from "./user/products";
import ShopSetUp from "./user/shopSetUp";


const App = () => {
  return (
    <Routes>
      {/* Public routes */}
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<SignUp />} />
      <Route path="/sellerlogin" element={<SellerLogin />} />

      {/* Admin routes */}
      <Route path="/admin" element={<AdminLayout />}>
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="products" element={<Products />} />
      </Route>

      {/* User routes */}
      <Route path="/user" element={<UserLayout />}>
        <Route path="dashboard" element={<UserDasboard />} />
        <Route path="products" element={<UserProducts />} />
        <Route path="shop-setup" element={<ShopSetUp />} />
      </Route>
    </Routes>
  );
};

export default App;
