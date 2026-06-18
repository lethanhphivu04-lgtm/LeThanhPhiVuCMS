import { useLocation, Link } from "react-router-dom";

export default function OrderSuccess() {
    const { state } = useLocation();
    const orderId = state?.orderId;
    const total = state?.total;

    return (
        <div className="text-center py-5">
            <img
                src="https://picsum.photos/seed/order-success/400/220"
                alt="Order success"
                style={{ width: "100%", maxWidth: 380, height: 200, objectFit: "cover", borderRadius: 16, marginBottom: 24, boxShadow: "0 8px 24px rgba(0,0,0,.12)" }}
            />
            <div style={{ fontSize: 56, color: "#198754", lineHeight: 1 }}>✓</div>
            <h3 className="mt-3 fw-bold">Đặt hàng thành công!</h3>
            {orderId && <p className="text-muted">Mã đơn hàng: <strong>#{orderId}</strong></p>}
            {total && (
                <p className="text-muted">
                    Tổng tiền: <strong className="text-danger">{Number(total).toLocaleString("vi-VN")} ₫</strong>
                </p>
            )}
            <p className="text-muted mb-4">Cảm ơn bạn đã mua hàng. Chúng tôi sẽ liên hệ sớm nhất!</p>
            <Link to="/shop" className="btn btn-luxe me-2 px-4">Tiếp tục mua sắm</Link>
            <Link to="/my-orders" className="btn btn-ghost px-4">Xem đơn hàng của tôi</Link>
        </div>
    );
}
