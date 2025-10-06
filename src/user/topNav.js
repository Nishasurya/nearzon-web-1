import React from "react";
// import "../../Css/topNav.css";

const TopNavSuperAdmin = ({ onToggle }) => {
  return (
    <div
     className="topnav"
     >
      <button 
      onClick={onToggle}
      >☰</button>
      <span>Seller Panel</span>
    </div>
  );
};

export default TopNavSuperAdmin;
