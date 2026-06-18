import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import API_BASE from "../config";
import Loading from "../components/Loading";

const STATUS_MAP = { 0: "Chờ duyệt", 1: "Đang giao", 2: "Hoàn thành" };
const STATUS_COLOR = { 0: "warning", 1: "info", 2: "success" };

export default function MyOrders() {
    const customer = JSON.parse(localStorage.getItem("customer") || "null");
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!customer) return;
        fetch(`${API_BASE}/api/Orders/customer/${customer.customerId}`)
            .then((r) => r.json())
            .then(setOrders)
            .catch(() => setOrders([]))
            .finally(() => setLoading(false));
    }, []);

    if (!customer) {
        return (
            <div className="text-center py-5">
                <p className="text-muted">Vui lòng đăng nhập để xem đơn hàng.</p>
                <Link to="/login" className="btn btn-primary">Đăng nhập</Link>
            </div>
        );
    }

    if (loading) return <Loading />;

    if (orders.length === 0) {
        return (
            <div className="text-center py-5">
                <img
                    src="https://picsum.photos/seed/no-orders/320/200"
                    alt="Chưa có đơn hàng"
                    style={{ width: 260, height: 170, objectFit: "cover", borderRadius: 12, marginBottom: 20, opacity: 0.75 }}
                />
                <p className="text-muted">Bạn chưa có đơn hàng nào.</p>
                <Link to="/shop" className="btn btn-dark px-4">Mua sắm ngay</Link>
            </div>
        );
    }

    return (
        <div>
            <h4 className="mb-4">Đơn hàng của tôi</h4>
            {orders.map((order) => (
                <div key={order.id} className="card mb-3">
                    <div className="card-header d-flex justify-content-between align-items-center">
                        <span>Đơn hàng <strong>#{order.id}</strong> — {new Date(order.orderDate).toLocaleDateString("vi-VN")}</span>
                        <span className={`badge bg-${STATUS_COLOR[order.status] || "secondary"}`}>
                            {STATUS_MAP[order.status] || order.statusText}
                        </span>
                    </div>
                    <ul className="list-group list-group-flush">
                        {order.items.map((item, idx) => (
                            <li key={idx} className="list-group-item d-flex align-items-center gap-3 justify-content-between">
                                <div className="d-flex align-items-center gap-3">
                                    <img
                                        src={item.imageUrl || `https://picsum.photos/seed/product${item.productId}/80/80`}
                                        alt={item.productName}
                                        style={{ width: 52, height: 52, objectFit: "cover", borderRadius: 6 }}
                                        onError={e => { e.target.src = `https://picsum.photos/seed/item${item.productId}/80/80`; }}
                                    />
                                    <span>{item.productName} × {item.quantity}</span>
                                </div>
                                <span className="fw-semibold">{Number(item.subTotal).toLocaleString("vi-VN")} ₫</span>
                            </li>
                        ))}
                        <li className="list-group-item d-flex justify-content-between fw-bold">
                            <span>Tổng</span>
                            <span className="text-danger">{Number(order.total).toLocaleString("vi-VN")} ₫</span>
                        </li>
                    </ul>
                    {order.notes && <div className="card-footer text-muted small">Ghi chú: {order.notes}</div>}
                </div>
            ))}
        </div>
    );
}
