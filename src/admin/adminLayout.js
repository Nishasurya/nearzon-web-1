import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import SideNav from "./pages/sideNav";
import TopNavSuperAdmin from "./pages/topNav";
import "../css/adminLayout.css";


const AdminLayout = () => {
  const [isSideNavOpen, setIsSideNavOpen] = useState(false);

  const toggleSideNav = () => setIsSideNavOpen(!isSideNavOpen);
  const closeSideNav = () => setIsSideNavOpen(true);

  const adminItems = [
    { label: "Dashboard", key: "admin-dashboard", path: "/admin/dashboard" },
    { label: "Products", key: "manage-users", path: "/admin/products" },
  ];

  return (
    <div className={`layout ${isSideNavOpen ? "no-scroll" : ""}`}>
      <TopNavSuperAdmin onToggle={toggleSideNav} />
      <div className="main-content">
        <SideNav isOpen={!isSideNavOpen} onClose={closeSideNav} items={adminItems} />
        <div className="page-content">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default AdminLayout;
