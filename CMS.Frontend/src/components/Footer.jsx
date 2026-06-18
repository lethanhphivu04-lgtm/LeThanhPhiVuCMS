import { Link } from "react-router-dom";

export default function Footer() {
    return (
        <footer style={{ background: "var(--ink)", color: "#cfc9c0", marginTop: 64 }}>
            <div style={{ maxWidth: 1200, margin: "0 auto", padding: "56px 16px 24px" }}>
                <div className="row g-4">
                    <div className="col-lg-4">
                        <div className="d-flex align-items-center gap-2 mb-3">
                            <span className="d-grid" style={{ width: 36, height: 36, borderRadius: 10, background: "#fff", color: "var(--ink)", placeItems: "center", fontWeight: 800 }}>L</span>
                            <span className="text-white" style={{ fontFamily: "Sora,sans-serif", fontWeight: 800, letterSpacing: ".22em" }}>LUXE</span>
                        </div>
                        <p className="small" style={{ maxWidth: 320, opacity: .8 }}>
                            Cửa hàng thời trang trực tuyến — nơi phong cách gặp gỡ chất lượng. Đồ án CMS Full-stack ASP.NET Core + React.
                        </p>
                        <div className="d-flex gap-2 mt-3">
                            {["facebook", "instagram", "tiktok", "youtube"].map((s) => (
                                <a key={s} href="#" onClick={(e) => e.preventDefault()}
                                   className="d-grid text-white text-decoration-none"
                                   style={{ width: 38, height: 38, borderRadius: 10, background: "rgba(255,255,255,.08)", placeItems: "center" }}>
                                    <i className={`bi bi-${s}`}></i>
                                </a>
                            ))}
                        </div>
                    </div>
                    <div className="col-6 col-lg-2">
                        <h6 className="text-white mb-3">Mua sắm</h6>
                        <ul className="list-unstyled small d-flex flex-column gap-2">
                            <li><Link to="/shop" className="text-decoration-none" style={{ color: "#cfc9c0" }}>Tất cả sản phẩm</Link></li>
                            <li><Link to="/cart" className="text-decoration-none" style={{ color: "#cfc9c0" }}>Giỏ hàng</Link></li>
                            <li><Link to="/my-orders" className="text-decoration-none" style={{ color: "#cfc9c0" }}>Đơn hàng</Link></li>
                            <li><Link to="/post" className="text-decoration-none" style={{ color: "#cfc9c0" }}>Tin tức</Link></li>
                        </ul>
                    </div>
                    <div className="col-6 col-lg-2">
                        <h6 className="text-white mb-3">Hỗ trợ</h6>
                        <ul className="list-unstyled small d-flex flex-column gap-2">
                            <li><span style={{ opacity: .8 }}>Chính sách đổi trả</span></li>
                            <li><span style={{ opacity: .8 }}>Vận chuyển</span></li>
                            <li><span style={{ opacity: .8 }}>Hướng dẫn chọn size</span></li>
                            <li><span style={{ opacity: .8 }}>Liên hệ</span></li>
                        </ul>
                    </div>
                    <div className="col-lg-4">
                        <h6 className="text-white mb-3">Liên hệ</h6>
                        <ul className="list-unstyled small d-flex flex-column gap-2" style={{ opacity: .85 }}>
                            <li><i className="bi bi-geo-alt me-2"></i>123 Lê Lợi, Quận 1, TP.HCM</li>
                            <li><i className="bi bi-telephone me-2"></i>1900 6868</li>
                            <li><i className="bi bi-envelope me-2"></i>hello@luxe.vn</li>
                        </ul>
                    </div>
                </div>
                <hr style={{ borderColor: "rgba(255,255,255,.12)", margin: "32px 0 16px" }} />
                <div className="d-flex justify-content-between flex-wrap gap-2 small" style={{ opacity: .7 }}>
                    <span>© 2026 LUXE Store. Đồ án tốt nghiệp.</span>
                    <span>Thiết kế &amp; phát triển bởi LeThanhPhiVu</span>
                </div>
            </div>
        </footer>
    );
}
