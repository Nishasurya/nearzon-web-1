import React, { useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import SideNav from "./sidNav";
import TopNav from "./topNav";
import "../css/adminLayout.css";

const UserLayout = () => {
  const [isSideNavOpen, setIsSideNavOpen] = useState(true);
  const navigate = useNavigate();

  const toggleSideNav = () => setIsSideNavOpen((prev) => !prev);
  const closeSideNav = () => setIsSideNavOpen(false);

  // Menu Items
  const UserItems = [
    { label: "Dashboard", key: "admin-dashboard", path: "/user/dashboard" },
    { label: "Products", key: "manage-products",
      children:[
         { label: "Product Setup", key: "product-setup", path: "/user/product-setup" },
      ]
    },
    {
      label: "Shop",
      key: "shop",
      children: [
        { label: "Shop Setup", key: "shop-setup", path: "/user/shop-setup" },
        { label: "Shop List", key: "shop-list", path: "/user/shop-list" },
      ],
    },
  ];

  // Handle menu click navigation
  const handleMenuClick = (e) => {
    const findPath = (items, key) => {
      for (let item of items) {
        if (item.key === key && item.path) return item.path;
        if (item.children) {
          const childPath = findPath(item.children, key);
          if (childPath) return childPath;
        }
      }
      return null;
    };

    const path = findPath(UserItems, e.key);
    if (path) navigate(path);
  };

  return (
    <div className={`layout ${!isSideNavOpen ? "no-scroll" : ""}`}>
      <TopNav onToggle={toggleSideNav} />
      <div className="main-content">
        <SideNav
          isOpen={isSideNavOpen}
          onClose={closeSideNav}
          items={UserItems}
          onMenuClick={handleMenuClick}
        />
        <div className="page-content">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default UserLayout;
