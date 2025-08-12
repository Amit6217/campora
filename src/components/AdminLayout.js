// src/components/AdminLayout.js
import React from "react";
import { Outlet } from "react-router-dom";
import AdminNavbar from "../pages/Admin/AdminNavbar";

const AdminLayout = () => (
  <>
    <AdminNavbar />
    <Outlet /> {/* This renders the child route */}
  </>
);

export default AdminLayout;
