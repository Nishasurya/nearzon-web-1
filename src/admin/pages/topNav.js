import React from "react";
import "../../css/topNav.css";

const TopNavSuperAdmin = ({ onToggle }) => {
  return (
    <div
     className="topnav"
     >
      <button 
      onClick={onToggle}
      >☰</button>
      <span>Admin Panel</span>
    </div>
  );
};

export default TopNavSuperAdmin;
