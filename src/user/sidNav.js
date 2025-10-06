import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Menu } from "antd";
import { AppstoreOutlined, ShopOutlined } from "@ant-design/icons";
import "../css/sideNav.css";

const SideNav = ({ isOpen, items }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [activeKey, setActiveKey] = useState("");

  const buildMenuItems = (items) =>
    items.map((item) => {
      if (item.children) {
        return {
          key: item.key,
          icon: <ShopOutlined />,
          label: item.label,
          children: buildMenuItems(item.children),
        };
      }
      return {
        key: item.key,
        icon: <AppstoreOutlined />,
        label: item.label,
      };
    });

  const menuItems = buildMenuItems(items);

  // Find the key that matches the current path
  const findKeyByPath = (items, path) => {
    for (let item of items) {
      if (item.path === path) return item.key;
      if (item.children) {
        const childKey = findKeyByPath(item.children, path);
        if (childKey) return childKey;
      }
    }
    return null;
  };

  // Update activeKey whenever the route changes
  useEffect(() => {
    const currentKey = findKeyByPath(items, location.pathname);
    if (currentKey) setActiveKey(currentKey);
  }, [location.pathname, items]);

  const handleClick = (e) => {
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

    const path = findPath(items, e.key);
    if (path) {
      setActiveKey(e.key);
      navigate(path);
    }
  };

  return (
    <div
      className={`sidenav ${isOpen ? "open" : ""}`}
      style={{ backgroundColor: "#1e3a8a" }}
    >
      <Menu
        mode="inline"
        theme="light"
        items={menuItems}
        onClick={handleClick}
        selectedKeys={[activeKey]}
        className="custom-sidenav"
        style={{
          height: "100%",
          borderRight: 0,
          backgroundColor: "#1e3a8a",
        }}
      />
    </div>
  );
};

export default SideNav;
