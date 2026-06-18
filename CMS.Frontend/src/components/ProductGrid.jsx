import { useState } from "react";
import { Link } from "react-router-dom";
import { useTilt } from "../hooks/useEffects";

const getImg = (p) => p.imageUrl || `https://picsum.photos/seed/product${p.id}/500/600`;

function addToCart(product, setAdded) {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    const existing = cart.find((i) => i.id === product.id);
    if (existing) existing.quantity += 1;
    else cart.push({ ...product, quantity: 1 });
    localStorage.setItem("cart", JSON.stringify(cart));
    window.dispatchEvent(new Event("cartUpdated"));
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
}

// Giảm giá "ổn định" theo id (không nhảy mỗi lần render)
const discountOf = (id) => [0, 0, 10, 15, 20, 30][id % 6];

function ProductCard({ p }) {
    const [added, setAdded] = useState(false);
    const tilt = useTilt(10);
    const discount = discountOf(p.id);
    const oldPrice = discount ? Math.round(p.price / (1 - discount / 100)) : 0;
    const out = p.stockQuantity === 0;

    return (
        <div ref={tilt} className="tilt h-100">
            <div className="card h-100 border-0 overflow-hidden position-relative"
                 style={{ borderRadius: 18, boxShadow: "var(--shadow-sm)" }}>

                {/* Badges */}
                <div className="position-absolute d-flex flex-column gap-1" style={{ top: 12, left: 12, zIndex: 3 }}>
                    {discount > 0 && (
                        <span className="text-white fw-bold" style={{ background: "var(--accent-grad)", borderRadius: 8, padding: "3px 9px", fontSize: 12 }}>
                            -{discount}%
                        </span>
                    )}
                    {p.stockQuantity > 0 && p.stockQuantity <= 15 && (
                        <span className="fw-semibold" style={{ background: "#fff5e6", color: "#b45309", borderRadius: 8, padding: "3px 9px", fontSize: 11 }}>
                            Sắp hết
                        </span>
                    )}
                </div>

                {/* Ảnh */}
                <Link to={`/shop/${p.id}`} className="img-zoom d-block position-relative" style={{ aspectRatio: "4/5", background: "#f3f0ea" }}>
                    <img src={getImg(p)} alt={p.name}
                         style={{ width: "100%", height: "100%", objectFit: "cover" }}
                         onError={(e) => { e.target.src = `https://picsum.photos/seed/fb${p.id}/500/600`; }} />
                    {out && (
                        <div className="position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center"
                             style={{ background: "rgba(255,255,255,.6)", backdropFilter: "blur(2px)" }}>
                            <span className="badge bg-dark px-3 py-2">Hết hàng</span>
                        </div>
                    )}
                </Link>

                {/* Nội dung */}
                <div className="card-body d-flex flex-column p-3 tilt-inner">
                    <div className="d-flex align-items-center justify-content-between mb-1">
                        <span className="eyebrow" style={{ letterSpacing: ".18em", fontSize: 10 }}>{p.categoryName}</span>
                        <span style={{ color: "#f5b301", fontSize: 12 }}>★ <span className="text-muted">4.8</span></span>
                    </div>
                    <Link to={`/shop/${p.id}`} className="text-decoration-none" style={{ color: "var(--ink)" }}>
                        <h6 className="fw-semibold mb-2" style={{ fontSize: 15, lineHeight: 1.35, minHeight: 40 }}>{p.name}</h6>
                    </Link>
                    <div className="d-flex align-items-baseline gap-2 mb-3 mt-auto">
                        <span className="fw-bold" style={{ fontSize: 17 }}>{Number(p.price).toLocaleString("vi-VN")} ₫</span>
                        {oldPrice > 0 && (
                            <span className="text-muted text-decoration-line-through" style={{ fontSize: 13 }}>
                                {oldPrice.toLocaleString("vi-VN")} ₫
                            </span>
                        )}
                    </div>
                    <button className={`btn w-100 ${added ? "btn-success text-white" : "btn-luxe"}`}
                            style={{ borderRadius: 12, padding: ".55rem" }}
                            onClick={() => addToCart(p, setAdded)} disabled={out}>
                        {out ? "Hết hàng" : added ? "✓ Đã thêm vào giỏ" : (<><i className="bi bi-bag-plus me-1"></i>Thêm vào giỏ</>)}
                    </button>
                </div>
            </div>
        </div>
    );
}

export default function ProductGrid({ products }) {
    if (!products || products.length === 0)
        return (
            <div className="text-center py-5">
                <div style={{ fontSize: 48, opacity: .4 }}>🛍️</div>
                <p className="text-muted mt-2">Không có sản phẩm nào.</p>
            </div>
        );

    return (
        <div className="row g-3 g-md-4">
            {products.map((p) => (
                <div key={p.id} className="col-6 col-lg-4 col-xl-3">
                    <ProductCard p={p} />
                </div>
            ))}
        </div>
    );
}
