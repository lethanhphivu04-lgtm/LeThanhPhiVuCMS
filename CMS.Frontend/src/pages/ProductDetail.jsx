import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import API_BASE from "../config";
import Loading from "../components/Loading";

const PLACEHOLDER = "https://placehold.co/600x720?text=No+Image";

function addToCart(product, qty) {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    const existing = cart.find((i) => i.id === product.id);
    if (existing) existing.quantity += qty;
    else cart.push({ ...product, quantity: qty });
    localStorage.setItem("cart", JSON.stringify(cart));
    window.dispatchEvent(new Event("cartUpdated"));
}

export default function ProductDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [product, setProduct] = useState(null);
    const [related, setRelated] = useState([]);
    const [loading, setLoading] = useState(true);
    const [qty, setQty] = useState(1);
    const [added, setAdded] = useState(false);

    useEffect(() => {
        setLoading(true); setQty(1);
        window.scrollTo({ top: 0, behavior: "smooth" });
        fetch(`${API_BASE}/api/products/${id}`)
            .then((r) => r.json())
            .then((p) => {
                setProduct(p);
                if (p?.categoryProductId)
                    fetch(`${API_BASE}/api/products/category/${p.categoryProductId}`)
                        .then(r => r.json())
                        .then(list => setRelated(list.filter(x => x.id !== p.id).slice(0, 4)))
                        .catch(() => {});
            })
            .catch(() => setProduct(null))
            .finally(() => setLoading(false));
    }, [id]);

    if (loading) return <Loading />;
    if (!product) return <p className="text-danger text-center py-5">Không tìm thấy sản phẩm.</p>;

    const img = product.imageUrl || PLACEHOLDER;
    const handleAdd = () => { addToCart(product, qty); setAdded(true); setTimeout(() => setAdded(false), 2000); };

    return (
        <div>
            {/* Breadcrumb */}
            <nav className="small text-muted mb-3">
                <Link to="/" className="text-decoration-none text-muted">Trang chủ</Link> <span className="mx-1">/</span>
                <Link to="/shop" className="text-decoration-none text-muted">Cửa hàng</Link> <span className="mx-1">/</span>
                <span className="text-dark">{product.name}</span>
            </nav>

            <div className="row g-4 g-lg-5">
                <div className="col-md-6">
                    <div className="position-sticky" style={{ top: 90 }}>
                        <div className="img-zoom" style={{ borderRadius: 22, overflow: "hidden", background: "#f3f0ea" }}>
                            <img src={img} alt={product.name}
                                 style={{ width: "100%", aspectRatio: "5/6", objectFit: "cover" }}
                                 onError={(e) => { e.target.src = PLACEHOLDER; }} />
                        </div>
                    </div>
                </div>

                <div className="col-md-6">
                    <span className="eyebrow">{product.categoryName}</span>
                    <h1 style={{ fontWeight: 800, fontSize: "clamp(26px,3.4vw,40px)", marginTop: 6 }}>{product.name}</h1>
                    <div className="d-flex align-items-center gap-2 my-2">
                        <span style={{ color: "#f5b301" }}>★★★★★</span>
                        <span className="text-muted small">4.9 · 128 đánh giá</span>
                    </div>
                    <div className="d-flex align-items-baseline gap-3 my-3">
                        <span className="fw-bold" style={{ fontSize: 30 }}>{Number(product.price).toLocaleString("vi-VN")} ₫</span>
                    </div>
                    <p className="text-muted" style={{ lineHeight: 1.7 }}>{product.description || "Sản phẩm thời trang cao cấp, chất liệu chọn lọc, phù hợp nhiều phong cách."}</p>

                    <p className="mb-3">
                        Tình trạng:{" "}
                        <strong className={product.stockQuantity === 0 ? "text-danger" : "text-success"}>
                            {product.stockQuantity === 0 ? "Hết hàng" : `Còn ${product.stockQuantity} sản phẩm`}
                        </strong>
                    </p>

                    {product.stockQuantity > 0 && (
                        <div className="d-flex align-items-center gap-3 mb-4 flex-wrap">
                            <div className="d-flex align-items-center border rounded-pill overflow-hidden">
                                <button className="btn border-0 px-3" onClick={() => setQty(Math.max(1, qty - 1))}>−</button>
                                <span className="px-2 fw-semibold" style={{ minWidth: 30, textAlign: "center" }}>{qty}</span>
                                <button className="btn border-0 px-3" onClick={() => setQty(Math.min(product.stockQuantity, qty + 1))}>+</button>
                            </div>
                            <button className={`btn ${added ? "btn-success text-white" : "btn-luxe"} px-4`} onClick={handleAdd}>
                                {added ? "✓ Đã thêm vào giỏ" : (<><i className="bi bi-bag-plus me-1"></i>Thêm vào giỏ</>)}
                            </button>
                            <button className="btn btn-accent px-4" onClick={() => { addToCart(product, qty); navigate("/cart"); }}>
                                Mua ngay
                            </button>
                        </div>
                    )}

                    {/* Trust badges */}
                    <div className="row g-2 mt-2">
                        {[["bi-truck", "Giao nhanh 2-4 ngày"], ["bi-arrow-repeat", "Đổi trả 30 ngày"], ["bi-shield-check", "Chính hãng 100%"], ["bi-credit-card", "Thanh toán an toàn"]].map(([ic, t]) => (
                            <div key={t} className="col-6">
                                <div className="d-flex align-items-center gap-2 small text-muted">
                                    <i className={`bi ${ic}`} style={{ fontSize: 18, color: "var(--ink)" }}></i>{t}
                                </div>
                            </div>
                        ))}
                    </div>

                    <button className="btn btn-ghost mt-4" onClick={() => navigate(-1)}><i className="bi bi-arrow-left me-1"></i>Quay lại</button>
                </div>
            </div>

            {/* Related */}
            {related.length > 0 && (
                <div className="mt-5 pt-4">
                    <h2 className="section-title mb-4">Có thể bạn thích</h2>
                    <div className="row g-3 g-md-4">
                        {related.map(p => (
                            <div key={p.id} className="col-6 col-lg-3">
                                <Link to={`/shop/${p.id}`} className="text-decoration-none" style={{ color: "var(--ink)" }}>
                                    <div className="card border-0 h-100 hover-lift" style={{ borderRadius: 16, overflow: "hidden", boxShadow: "var(--shadow-sm)" }}>
                                        <div className="img-zoom" style={{ aspectRatio: "4/5", background: "#f3f0ea" }}>
                                            <img src={p.imageUrl || `https://picsum.photos/seed/r${p.id}/400/500`} alt={p.name}
                                                 style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                                        </div>
                                        <div className="p-3">
                                            <div className="fw-semibold" style={{ fontSize: 14 }}>{p.name}</div>
                                            <div className="fw-bold mt-1">{Number(p.price).toLocaleString("vi-VN")} ₫</div>
                                        </div>
                                    </div>
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
