// src/components/AdminLayout.js
import React from "react";
import { Outlet } from "react-router-dom";
import AdminNavbar from "../pages/Admin/AdminNavbar";

const AdminLayout = () => {
  return (
    <>
      <AdminNavbar />
      <main className="container mt-4">
        <Outlet />
      </main>
    </>
  );
};

export default AdminLayout;
