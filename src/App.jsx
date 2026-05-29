import "./App.css";
import { useState, useEffect } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./components/Homepage/Home";
import Admin from "./pages/Admin/Admin";
import SuperAdmin from "./pages/SuperAdmin/SuperAdmin";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import AuthProvider from "./components/AuthProvider";
import { AuthProvider as AdminAuthProvider } from "./context/AuthContext";
import Login from "./components/Login";
import Signup from "./components/Signup";
import Cart from "./layouts/Cart";
import Wishlist from "./components/Wishlist";
import ProductDetail from "./layouts/ProductDetail";
import QuickView from "./components/QuickView";
import Account from "./pages/Account";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Shop from "./pages/Shop";
import Blog from "./pages/Blog";
import ScrollToTop from "./components/ScrollToTop";
import Preloader from "./pages/Preloader";
import Breadcrumbs from "./components/Breadcrumbs";
import AdminLogin from "./pages/admin/AdminLogin";
import AdminSignup from "./pages/admin/AdminSignup";
import DeliveryLogin from "./pages/delivery/DeliveryLogin";
import DeliveryDashboard from "./pages/delivery/DeliveryDashboard";
import DeliveryOrders from "./pages/delivery/DeliveryOrders";
import DeliveryOrderDetail from "./pages/delivery/DeliveryOrderDetail";
import DeliveryProtectedRoute from "./components/delivery/DeliveryProtectedRoute";
import Checkout from "./pages/Checkout";
import OrderSuccess from "./pages/OrderSuccess";
import OrderTracking from "./pages/OrderTracking";
import AdminLayout from "./components/admin/AdminLayout";
import ProtectedRoute from "./components/admin/ProtectedRoute";
import DashboardHome from "./pages/admin/DashboardHome";
import ProductManagement from "./pages/admin/ProductManagement";
import OrderManagement from "./pages/admin/OrderManagement";
import DeliveryPartnerManagement from "./pages/admin/DeliveryPartnerManagement";
import Settings from "./pages/admin/Settings";
import { Toaster } from "react-hot-toast";

const AppRoutes = () => {
  const location = useLocation();
  const hideChrome =
    location.pathname.startsWith("/admin") ||
    location.pathname.startsWith("/super") ||
    location.pathname.startsWith("/delivery");

  return (
    <>
      <ScrollToTop />
      <Toaster position="top-right" />
      {!hideChrome && <Header />}
      {!hideChrome && <Breadcrumbs />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/super" element={<SuperAdmin />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/order-success/:orderId" element={<OrderSuccess />} />
        <Route path="/order/:orderId" element={<OrderTracking />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/account" element={<Account />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/product/:id/quickview" element={<QuickView />} />

        {/* Admin Dashboard Routes */}
        <Route path="/admin/signup" element={<AdminSignup />} />
        <Route path="/admin/login" element={<AdminLogin />} />

        {/* Delivery Partner Routes */}
        <Route path="/delivery/login" element={<DeliveryLogin />} />
        <Route path="/delivery" element={<DeliveryProtectedRoute><DeliveryDashboard /></DeliveryProtectedRoute>} />
        <Route path="/delivery/orders" element={<DeliveryProtectedRoute><DeliveryOrders /></DeliveryProtectedRoute>} />
        <Route path="/delivery/order/:orderId" element={<DeliveryProtectedRoute><DeliveryOrderDetail /></DeliveryProtectedRoute>} />
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<DashboardHome />} />
          <Route path="products" element={<ProductManagement />} />
          <Route path="orders" element={<OrderManagement />} />
          <Route path="delivery-partners" element={<DeliveryPartnerManagement />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
      {!hideChrome && <Footer />}
    </>
  );
};

function App() {
  const [isPreloaderDone, setIsPreloaderDone] = useState(false);

  return (
    <>
      {!isPreloaderDone && <Preloader onComplete={() => setIsPreloaderDone(true)} />}
      <AuthProvider>
        <AdminAuthProvider>
          <BrowserRouter>
            <AppRoutes />
          </BrowserRouter>
        </AdminAuthProvider>
      </AuthProvider>
    </>
  );
}

export default App
