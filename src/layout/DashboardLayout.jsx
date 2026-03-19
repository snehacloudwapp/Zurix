import { Outlet } from "react-router-dom";

import DashbordSidebar from "../layoutParts/dashboardSidebar/DashboardSidebar";
import DashboardHeader from "../layoutParts/dashboardHeader/DashBoardHeader";
import { useState } from "react";

const DashboardLayout = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [headerData, setHeaderData] = useState({
    titel: "",
    btnlable: "",
    showButton: false,
    showDropdown: false,
  });

  return (
    <div className="dashboard-layout">
      <DashbordSidebar isOpen={isOpen} setIsOpen={setIsOpen} />
      <main className="main-content">
        <DashboardHeader {...headerData} isOpen={isOpen} setIsOpen={setIsOpen} />
        <Outlet context={{ setHeaderData }} />
      </main>


    </div>
  );
};

export default DashboardLayout;
