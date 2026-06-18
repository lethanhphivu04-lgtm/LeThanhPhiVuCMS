import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import API_BASE from "../config";
import ProductGrid from "../components/ProductGrid";
import LatestBlog from "../components/LatestBlog";
import Hero3D from "../components/Hero3D";
import { useReveal } from "../hooks/useEffects";

const CATEGORY_IMAGES = {
    "Áo": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=70",
    "Quần": "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600&q=70",
    "Giày dép": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=70",
    "Phụ kiện": "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&q=70",
};

function Reveal({ children, className = "" }) {
    const [ref, shown] = useReveal();
    return <div ref={ref} className={`reveal ${shown ? "in" : ""} ${className}`}>{children}</div>;
}

function Hero() {
    return (
        <section className="position-relative overflow-hidden" style={{ borderRadius: 28, background: "linear-gradient(135deg,#fbfaf7 0%,#f1ece3 100%)", marginTop: 8 }}>
            <div className="blob" style={{ width: 320, height: 320, background: "#ff3d68", top: -90, right: 80 }} />
            <div className="blob" style={{ width: 260, height: 260, background: "#7c3aed", bottom: -90, left: -40, opacity: .35 }} />
            <div className="row align-items-center g-0 position-relative" style={{ zIndex: 2 }}>
                <div className="col-lg-6 p-4 p-lg-5">
                    <div className="eyebrow mb-3">Bộ sưu tập Hè 2026</div>
                    <h1 style={{ fontSize: "clamp(34px,5vw,58px)", fontWeight: 800, lineHeight: 1.05 }}>
                        Phong cách<br />của bạn,<br />
                        <span className="gradient-text">được nâng tầm.</span>
                    </h1>
                    <p className="text-muted my-4" style={{ maxWidth: 440, fontSize: 17 }}>
                        Khám phá những thiết kế thời trang chọn lọc — chất liệu cao cấp, đường nét tinh tế, ưu đãi đến 50%.
                    </p>
                    <div className="d-flex flex-wrap gap-2">
                        <Link to="/shop" className="btn btn-luxe px-4">Mua sắm ngay <i className="bi bi-arrow-right ms-1"></i></Link>
                        <Link to="/post" className="btn btn-ghost px-4">Xem xu hướng</Link>
                    </div>
                    <div className="d-flex gap-4 mt-5">
                        {[["10K+", "Khách hàng"], ["500+", "Sản phẩm"], ["4.9★", "Đánh giá"]].map(([n, l]) => (
                            <div key={l}>
                                <div className="fw-bold" style={{ fontSize: 24, fontFamily: "Sora,sans-serif" }}>{n}</div>
                                <div className="text-muted small">{l}</div>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="col-lg-6">
                    <Hero3D height={480} />
                </div>
            </div>
        </section>
    );
}

function PromoBar() {
    const items = [
        ["bi-truck", "Miễn phí vận chuyển", "Đơn từ 500.000₫"],
        ["bi-arrow-repeat", "Đổi trả 30 ngày", "Không cần lý do"],
        ["bi-shield-check", "Hàng chính hãng", "Bảo đảm 100%"],
        ["bi-headset", "Hỗ trợ 24/7", "Luôn sẵn sàng"],
    ];
    return (
        <div className="row g-3 my-4 my-lg-5">
            {items.map(([ic, t, s]) => (
                <div key={t} className="col-6 col-md-3">
                    <div className="card border-0 h-100 hover-lift" style={{ boxShadow: "var(--shadow-sm)" }}>
                        <div className="card-body d-flex align-items-center gap-3 py-3">
                            <i className={`bi ${ic}`} style={{ fontSize: 26 }}></i>
                            <div>
                                <div className="fw-semibold" style={{ fontSize: 14 }}>{t}</div>
                                <div className="text-muted" style={{ fontSize: 12 }}>{s}</div>
                            </div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}

export default function Home() {
    const navigate = useNavigate();
    const [categories, setCategories] = useState([]);
    const [featured, setFeatured] = useState([]);
    const customer = JSON.parse(localStorage.getItem("customer") || "null");

    useEffect(() => {
        fetch(`${API_BASE}/api/CategoriesProducts`).then(r => r.json()).then(setCategories).catch(() => {});
        fetch(`${API_BASE}/api/products`).then(r => r.json()).then(data => setFeatured(data.slice(0, 8))).catch(() => {});
    }, []);

    return (
        <div>
            {customer && (
                <div className="alert d-flex align-items-center gap-2 mb-3 py-2 border-0"
                     style={{ background: "#eafaf1", borderRadius: 14 }}>
                    <i className="bi bi-person-check-fill" style={{ color: "#10b981" }}></i>
                    <span>Chào mừng trở lại, <strong>{customer.fullName}</strong>!
                        <Link to="/my-orders" className="ms-2 fw-semibold link-underline">Xem đơn hàng →</Link>
                    </span>
                </div>
            )}

            <Hero />
            <PromoBar />

            {/* Danh mục */}
            {categories.length > 0 && (
                <Reveal className="mb-5">
                    <div className="text-center mb-4">
                        <div className="eyebrow">Mua theo phong cách</div>
                        <h2 className="section-title mt-1">Danh mục nổi bật</h2>
                    </div>
                    <div className="row g-3 g-md-4">
                        {categories.map((c, i) => (
                            <div key={c.id} className={i === 0 ? "col-md-6" : "col-6 col-md-3"}>
                                <div className="img-zoom position-relative hover-lift"
                                     style={{ borderRadius: 20, overflow: "hidden", cursor: "pointer", height: i === 0 ? 320 : 320 }}
                                     onClick={() => navigate(`/shop?cat=${c.id}`)}>
                                    <img src={CATEGORY_IMAGES[c.name] || `https://picsum.photos/seed/cat${c.id}/600/600`}
                                         alt={c.name} style={{ width: "100%", height: "100%", objectFit: "cover" }}
                                         onError={(e) => { e.target.src = `https://picsum.photos/seed/cx${c.id}/600/600`; }} />
                                    <div className="position-absolute bottom-0 start-0 w-100 p-4 text-white"
                                         style={{ background: "linear-gradient(to top, rgba(0,0,0,.7), transparent)" }}>
                                        <div className="fw-bold" style={{ fontSize: 22, fontFamily: "Sora,sans-serif" }}>{c.name}</div>
                                        <div className="small opacity-75">{c.productCount} sản phẩm →</div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </Reveal>
            )}

            {/* Sản phẩm nổi bật */}
            {featured.length > 0 && (
                <Reveal className="mb-5">
                    <div className="d-flex justify-content-between align-items-end mb-4">
                        <div>
                            <div className="eyebrow">Được yêu thích nhất</div>
                            <h2 className="section-title mt-1">Sản phẩm nổi bật</h2>
                        </div>
                        <Link to="/shop" className="btn btn-ghost btn-sm d-none d-md-inline-flex">Xem tất cả <i className="bi bi-arrow-right ms-1"></i></Link>
                    </div>
                    <ProductGrid products={featured} />
                </Reveal>
            )}

            {/* Editorial banner */}
            <Reveal>
                <div className="row align-items-center g-0 my-5 overflow-hidden" style={{ borderRadius: 24, background: "var(--ink)", color: "#fff" }}>
                    <div className="col-md-6 p-4 p-lg-5">
                        <div className="eyebrow" style={{ color: "#c9a24b" }}>Câu chuyện thương hiệu</div>
                        <h2 className="mt-2 mb-3" style={{ fontWeight: 800, fontSize: "clamp(24px,3vw,36px)" }}>
                            Thời trang bền vững,<br />thiết kế vượt thời gian.
                        </h2>
                        <p className="opacity-75 mb-4" style={{ maxWidth: 420 }}>
                            Mỗi sản phẩm LUXE được chọn lọc kỹ lưỡng từ chất liệu đến đường may, mang đến vẻ đẹp tinh tế và trường tồn.
                        </p>
                        <Link to="/shop" className="btn btn-light px-4 rounded-pill fw-semibold">Khám phá bộ sưu tập</Link>
                    </div>
                    <div className="col-md-6 img-zoom" style={{ height: 340 }}>
                        <img src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=900&q=70"
                             alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }}
                             onError={(e) => { e.target.src = "https://picsum.photos/seed/editorial/900/600"; }} />
                    </div>
                </div>
            </Reveal>

            {/* Tin tức */}
            <Reveal><LatestBlog /></Reveal>

            {/* Newsletter */}
            <Reveal>
                <div className="text-center my-5 p-4 p-lg-5" style={{ borderRadius: 24, background: "linear-gradient(135deg,#f1ece3,#fbfaf7)" }}>
                    <h2 className="section-title mb-2">Đăng ký nhận ưu đãi</h2>
                    <p className="text-muted mb-4">Nhận ngay voucher 10% cho đơn hàng đầu tiên.</p>
                    <form className="d-flex gap-2 justify-content-center flex-wrap" style={{ maxWidth: 460, margin: "0 auto" }}
                          onSubmit={(e) => { e.preventDefault(); e.currentTarget.reset(); alert("Cảm ơn bạn đã đăng ký!"); }}>
                        <input type="email" required className="form-control" placeholder="Email của bạn" style={{ maxWidth: 280, borderRadius: 999 }} />
                        <button className="btn btn-accent px-4" type="submit">Đăng ký</button>
                    </form>
                </div>
            </Reveal>
        </div>
    );
}
