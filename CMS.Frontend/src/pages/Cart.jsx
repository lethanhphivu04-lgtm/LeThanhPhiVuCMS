import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";

const PLACEHOLDER = "https://placehold.co/100x120?text=?";

export default function Cart() {
    const navigate = useNavigate();
    const [cart, setCart] = useState([]);

    useEffect(() => {
        const load = () => setCart(JSON.parse(localStorage.getItem("cart") || "[]"));
        load();
        window.addEventListener("cartUpdated", load);
        return () => window.removeEventListener("cartUpdated", load);
    }, []);

    const saveCart = (updated) => {
        localStorage.setItem("cart", JSON.stringify(updated));
        setCart(updated);
        window.dispatchEvent(new Event("cartUpdated"));
    };
    const updateQty = (id, qty) => { if (qty < 1) return; saveCart(cart.map((i) => (i.id === id ? { ...i, quantity: qty } : i))); };
    const remove = (id) => saveCart(cart.filter((i) => i.id !== id));

    const total = cart.reduce((sum, i) => sum + i.price * i.quantity, 0);
    const shipping = total >= 500000 || total === 0 ? 0 : 30000;

    if (cart.length === 0) {
        return (
            <div className="text-center py-5">
                <div style={{ fontSize: 72 }}>🛍️</div>
                <h4 className="mt-3 fw-bold">Giỏ hàng của bạn đang trống</h4>
                <p className="text-muted">Hãy khám phá bộ sưu tập và thêm sản phẩm yêu thích.</p>
                <Link to="/shop" className="btn btn-luxe px-4 mt-2">Tiếp tục mua sắm</Link>
            </div>
        );
    }

    return (
        <div>
            <h1 className="section-title mb-4">Giỏ hàng ({cart.length})</h1>
            <div className="row g-4">
                <div className="col-lg-8">
                    <div className="d-flex flex-column gap-3">
                        {cart.map((item) => (
                            <div key={item.id} className="card border-0 p-3" style={{ boxShadow: "var(--shadow-sm)", borderRadius: 16 }}>
                                <div className="d-flex align-items-center gap-3">
                                    <img src={item.imageUrl || PLACEHOLDER} alt={item.name}
                                         style={{ width: 80, height: 96, objectFit: "cover", borderRadius: 12 }}
                                         onError={(e) => { e.target.src = PLACEHOLDER; }} />
                                    <div className="flex-grow-1">
                                        <Link to={`/shop/${item.id}`} className="text-decoration-none fw-semibold" style={{ color: "var(--ink)" }}>{item.name}</Link>
                                        <div className="text-muted small">{Number(item.price).toLocaleString("vi-VN")} ₫</div>
                                        <div className="d-flex align-items-center gap-3 mt-2">
                                            <div className="d-flex align-items-center border rounded-pill overflow-hidden">
                                                <button className="btn btn-sm border-0 px-3" onClick={() => updateQty(item.id, item.quantity - 1)}>−</button>
                                                <span className="px-2 small fw-semibold">{item.quantity}</span>
                                                <button className="btn btn-sm border-0 px-3" onClick={() => updateQty(item.id, item.quantity + 1)}>+</button>
                                            </div>
                                            <button className="btn btn-sm text-danger p-0" onClick={() => remove(item.id)}>
                                                <i className="bi bi-trash"></i> Xóa
                                            </button>
                                        </div>
                                    </div>
                                    <div className="text-end fw-bold" style={{ minWidth: 110 }}>
                                        {Number(item.price * item.quantity).toLocaleString("vi-VN")} ₫
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                    <Link to="/shop" className="btn btn-ghost mt-3"><i className="bi bi-arrow-left me-1"></i>Tiếp tục mua</Link>
                </div>

                {/* Summary */}
                <div className="col-lg-4">
                    <div className="card border-0 p-4 position-sticky" style={{ boxShadow: "var(--shadow-md)", borderRadius: 18, top: 90 }}>
                        <h5 className="fw-bold mb-3">Tóm tắt đơn hàng</h5>
                        <div className="d-flex justify-content-between mb-2 text-muted"><span>Tạm tính</span><span>{Number(total).toLocaleString("vi-VN")} ₫</span></div>
                        <div className="d-flex justify-content-between mb-2 text-muted">
                            <span>Vận chuyển</span><span>{shipping === 0 ? "Miễn phí" : Number(shipping).toLocaleString("vi-VN") + " ₫"}</span>
                        </div>
                        {total < 500000 && (
                            <div className="small text-muted mb-2">Mua thêm {Number(500000 - total).toLocaleString("vi-VN")} ₫ để được miễn phí ship.</div>
                        )}
                        <hr />
                        <div className="d-flex justify-content-between align-items-center mb-3">
                            <span className="fw-semibold">Tổng cộng</span>
                            <span className="fw-bold" style={{ fontSize: 22 }}>{Number(total + shipping).toLocaleString("vi-VN")} ₫</span>
                        </div>
                        <button className="btn btn-luxe w-100" onClick={() => navigate("/checkout")}>
                            Thanh toán <i className="bi bi-arrow-right ms-1"></i>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
