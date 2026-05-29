
import React from "react";
import Sidebar from "./Sidebar";
import TopHeader from "./TopHeader";
import { Outlet } from "react-router-dom";

const AdminLayout = () => {
  return (
    <div className="min-h-screen bg-[#FDF8F1]">
      <Sidebar />
      <div className="ml-64">
        <TopHeader />
        <main className="p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
