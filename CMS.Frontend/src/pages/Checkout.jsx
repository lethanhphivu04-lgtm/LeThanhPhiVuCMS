import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import API_BASE from "../config";

export default function Checkout() {
    const navigate = useNavigate();
    const [cart, setCart] = useState([]);
    const [customer, setCustomer] = useState(null);
    const [notes, setNotes] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        setCart(JSON.parse(localStorage.getItem("cart") || "[]"));
        setCustomer(JSON.parse(localStorage.getItem("customer") || "null"));
    }, []);

    const total = cart.reduce((sum, i) => sum + i.price * i.quantity, 0);

    if (!customer) {
        return (
            <div className="text-center py-5">
                <div style={{ fontSize: 64 }}>🔐</div>
                <h4 className="mt-3 fw-bold">Bạn cần đăng nhập để đặt hàng</h4>
                <div className="mt-3">
                    <Link to="/login" className="btn btn-luxe me-2 px-4">Đăng nhập</Link>
                    <Link to="/register" className="btn btn-ghost px-4">Đăng ký</Link>
                </div>
            </div>
        );
    }

    if (cart.length === 0) {
        return (
            <div className="text-center py-5">
                <div style={{ fontSize: 64 }}>🛍️</div>
                <h4 className="mt-3 fw-bold">Giỏ hàng trống</h4>
                <Link to="/shop" className="btn btn-luxe mt-2 px-4">Đi mua sắm</Link>
            </div>
        );
    }

    const handleOrder = async () => {
        setError(""); setLoading(true);
        try {
            const res = await fetch(`${API_BASE}/api/Orders`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    customerId: customer.customerId,
                    notes,
                    items: cart.map((i) => ({ productId: i.id, quantity: i.quantity })),
                }),
            });
            const data = await res.json();
            if (!res.ok) { setError(data.message); return; }
            localStorage.removeItem("cart");
            window.dispatchEvent(new Event("cartUpdated"));
            navigate("/order-success", { state: { orderId: data.orderId, total: data.total } });
        } catch {
            setError("Không thể kết nối server.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <h1 className="section-title mb-4">Thanh toán</h1>
            <div className="row g-4">
                <div className="col-lg-7">
                    <div className="card border-0 p-4 mb-3" style={{ boxShadow: "var(--shadow-sm)", borderRadius: 18 }}>
                        <h6 className="fw-bold mb-3"><i className="bi bi-geo-alt me-2"></i>Thông tin giao hàng</h6>
                        <div className="d-flex align-items-center gap-3 mb-2">
                            <span className="rounded-circle d-grid" style={{ width: 44, height: 44, background: "var(--ink)", color: "#fff", placeItems: "center", fontWeight: 700 }}>
                                {customer.fullName?.charAt(0).toUpperCase()}
                            </span>
                            <div>
                                <div className="fw-semibold">{customer.fullName}</div>
                                <div className="text-muted small">{customer.email}</div>
                            </div>
                        </div>
                        <div className="text-muted small">{customer.phone || "Chưa có SĐT"} — {customer.address || "Chưa có địa chỉ"}</div>
                    </div>

                    <div className="card border-0 p-4" style={{ boxShadow: "var(--shadow-sm)", borderRadius: 18 }}>
                        <h6 className="fw-bold mb-3"><i className="bi bi-chat-left-text me-2"></i>Ghi chú đơn hàng</h6>
                        <textarea className="form-control" rows={3} placeholder="VD: Giao giờ hành chính, gọi trước khi giao..."
                                  value={notes} onChange={(e) => setNotes(e.target.value)} />
                    </div>

                    {error && <div className="alert alert-danger border-0 mt-3" style={{ borderRadius: 12 }}>{error}</div>}
                </div>

                <div className="col-lg-5">
                    <div className="card border-0 p-4 position-sticky" style={{ boxShadow: "var(--shadow-md)", borderRadius: 18, top: 90 }}>
                        <h5 className="fw-bold mb-3">Đơn hàng của bạn</h5>
                        <div className="d-flex flex-column gap-2 mb-3">
                            {cart.map((i) => (
                                <div key={i.id} className="d-flex justify-content-between align-items-center small">
                                    <span className="text-truncate" style={{ maxWidth: 200 }}>{i.name} <span className="text-muted">× {i.quantity}</span></span>
                                    <span className="fw-semibold">{Number(i.price * i.quantity).toLocaleString("vi-VN")} ₫</span>
                                </div>
                            ))}
                        </div>
                        <div className="d-flex justify-content-between text-muted small mb-1"><span>Vận chuyển</span><span>Miễn phí</span></div>
                        <hr />
                        <div className="d-flex justify-content-between align-items-center mb-3">
                            <span className="fw-semibold">Tổng cộng</span>
                            <span className="fw-bold" style={{ fontSize: 22 }}>{Number(total).toLocaleString("vi-VN")} ₫</span>
                        </div>
                        <button className="btn btn-accent w-100" onClick={handleOrder} disabled={loading}>
                            {loading ? "Đang xử lý..." : (<><i className="bi bi-bag-check me-1"></i>Đặt hàng</>)}
                        </button>
                        <Link to="/cart" className="btn btn-ghost w-100 mt-2">← Quay lại giỏ hàng</Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
