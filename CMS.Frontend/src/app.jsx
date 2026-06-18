import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import CategoryPage from "./pages/CategoryPage";
import CategoryForm from "./pages/CategoryForm";
import PostPage from "./pages/PostPage";
import ProductPage from "./pages/ProductPage";
import Shop from "./pages/Shop";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import OrderSuccess from "./pages/OrderSuccess";
import MyOrders from "./pages/MyOrders";
import CustomerLogin from "./pages/CustomerLogin";
import CustomerRegister from "./pages/CustomerRegister";

// Bảo vệ trang quản trị: khách hàng đã đăng nhập không được vào
function AdminRoute({ children }) {
    const customer = JSON.parse(localStorage.getItem("customer") || "null");
    if (customer) {
        return (
            <div className="text-center py-5">
                <div style={{ fontSize: 64 }}>🔒</div>
                <h4 className="mt-3">Khu vực quản trị</h4>
                <p className="text-muted">Bạn đang đăng nhập với tư cách khách hàng.<br />Vui lòng truy cập từ hệ thống admin backend.</p>
                <a href="/shop" className="btn btn-luxe mt-2">Về cửa hàng</a>
            </div>
        );
    }
    return children;
}

function App() {
    return (
        <BrowserRouter>
            <div className="app-shell d-flex flex-column min-vh-100">
                <Navbar />
                <main className="flex-grow-1" style={{ width: "100%", maxWidth: 1200, margin: "0 auto", padding: "24px 16px 8px" }}>
                    <Routes>
                        {/* Trang chủ e-commerce */}
                        <Route path="/" element={<Home />} />

                        {/* Quản trị — chặn khi là khách hàng */}
                        <Route path="/category" element={<AdminRoute><CategoryPage /></AdminRoute>} />
                        <Route path="/category/create" element={<AdminRoute><CategoryForm /></AdminRoute>} />
                        <Route path="/category/edit/:id" element={<AdminRoute><CategoryForm /></AdminRoute>} />
                        <Route path="/post" element={<PostPage />} />
                        <Route path="/product" element={<AdminRoute><ProductPage /></AdminRoute>} />

                        {/* Cửa hàng */}
                        <Route path="/shop" element={<Shop />} />
                        <Route path="/shop/:id" element={<ProductDetail />} />
                        <Route path="/cart" element={<Cart />} />
                        <Route path="/checkout" element={<Checkout />} />
                        <Route path="/order-success" element={<OrderSuccess />} />
                        <Route path="/my-orders" element={<MyOrders />} />

                        {/* Tài khoản */}
                        <Route path="/login" element={<CustomerLogin />} />
                        <Route path="/register" element={<CustomerRegister />} />

                        <Route path="*" element={<Navigate to="/" replace />} />
                    </Routes>
                </main>
                <Footer />
            </div>
        </BrowserRouter>
    );
}

export default App;
