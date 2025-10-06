import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const SideNav = ({ isOpen, items }) => {
  const navigate = useNavigate();
  const [activeKey, setActiveKey] = useState(items[0].key);

  const handleNavigation = (key, path) => {
    setActiveKey(key);
    navigate(path);
  };

  return (
    <div className={`sidenav ${isOpen ? "open" : ""}`}>
      <nav>
        {items.map((item) => (
          <div
            key={item.key}
            className={`nav-item ${activeKey === item.key ? "active" : ""}`}
            onClick={() => handleNavigation(item.key, item.path)}
          >
            {item.label}
          </div>
        ))}
      </nav>
    </div>
  );
};

export default SideNav;
