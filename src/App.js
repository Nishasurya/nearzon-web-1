import React from "react";
import { Routes, Route } from "react-router-dom";

// Public Pages
import Shops from "./pages/Shops";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import SellerLogin from "./pages/SellerLogin";
import ShopDetails from "./component/ShopDetails";
// Admin Pages
import AdminLayout from "./admin/adminLayout";
import AdminDashboard from "./admin/pages/dashboard";
import Products from "./admin/pages/products";

// User Pages
import UserLayout from "./user/userLayout";
import UserDasboard from "./user/dasboard";
import ProductSetUp from "./user/productSetUp";
import ShopSetUp from "./user/shopSetUp";


const App = () => {
  return (
    <Routes>
      {/* Public routes */}
      <Route path="/" element={<Shops />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<SignUp />} />
      <Route path="/sellerlogin" element={<SellerLogin />} />
       <Route path="/products/:shopId" element={<ShopDetails />} />
      

      {/* Admin routes */}
      <Route path="/admin" element={<AdminLayout />}>
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="products" element={<Products />} />
      </Route>

      {/* User routes */}
      <Route path="/user" element={<UserLayout />}>
        <Route path="dashboard" element={<UserDasboard />} />
        <Route path="product-setup" element={<ProductSetUp />} />
        <Route path="shop-setup" element={<ShopSetUp />} />
      </Route>
    </Routes>
  );
};

export default App;
