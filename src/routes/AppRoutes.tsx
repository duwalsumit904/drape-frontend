import { BrowserRouter, Routes, Route, Outlet } from "react-router-dom";

import Navbar         from "../components/ui/navbar";
import EmployeeNavbar from "../components/ui/EmployeeNavbar";

import Login              from "../pages/Login";
import RegisterPage       from "../pages/registercustomer";
import Home               from "../pages/home";
import EmployeeHomePage   from "../pages/EmployeeHomePage";
import CreateEmployeePage from "../pages/CreateEmplopyee";
import CustomerProfile from "../pages/CustomerProfile";
import ListEmployees from "../pages/ListEmployees"
// Add future page imports here ↓
// import Collections from "../pages/Collections";
// import Profile     from "../pages/Profile";
// import Products    from "../pages/Products";
// import Orders      from "../pages/Orders";

/* ── Customer layout (with customer Navbar) ───────────────── */
function MainLayout() {
  return (
    <>
      <Navbar />
      <main style={{ paddingTop: "68px" }}>
        <Outlet />
      </main>
    </>
  );
}

/* ── Employee layout (with employee Navbar) ───────────────── */
function EmployeeLayout() {
  return (
    <>
      <EmployeeNavbar />
      <main style={{ paddingTop: "88px" }}>
        <Outlet />
      </main>
    </>
  );
}

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>

        {/* ── Public — no Navbar ──────────────────────── */}
        <Route path="/"         element={<Login />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* ── Customer pages — customer Navbar ────────── */}
        <Route element={<MainLayout />}>
          <Route path="/home" element={<Home />} />
          <Route path="/profile" element={<CustomerProfile />} /> 
          {/* Add customer pages here ↓ */}
          {/* <Route path="/collections" element={<Collections />} /> */}
        
        </Route>

        {/* ── Employee pages — employee Navbar ─────────── */}
        <Route element={<EmployeeLayout />}>
          <Route path="/employee"        element={<EmployeeHomePage />} />
          <Route path="/employee/create" element={<CreateEmployeePage />} />
          <Route path="/employee/create" element={<CreateEmployeePage />} />
          <Route path="/employees/list"   element={<ListEmployees />} />
          {/* Add employee pages here ↓ */}
          {/* <Route path="/employee/products"  element={<Products />} />  */}
          {/* <Route path="/employee/orders"    element={<Orders />} />    */}
          {/* <Route path="/employee/customers" element={<Customers />} /> */}
        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;