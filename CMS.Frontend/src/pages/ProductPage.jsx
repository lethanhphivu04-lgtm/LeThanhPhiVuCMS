import { useState, useEffect } from "react";
import axios from "axios";
import API_BASE from "../config";
import Loading from "../components/Loading";

function ProductPage() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [sortBy, setSortBy] = useState("name");
    const [filterCat, setFilter] = useState("");

    useEffect(() => {
        axios.get(`${API_BASE}/api/products`)
            .then(res => {
                setProducts(res.data);
                setLoading(false);
            })
            .catch(() => setLoading(false));
    }, []);

    const categories = [...new Set(products.map(p => p.categoryName))];

    const processed = products
        .filter(p => !filterCat || p.categoryName === filterCat)
        .sort((a, b) => {
            if (sortBy === "price") return a.price - b.price;
            if (sortBy === "price-desc") return b.price - a.price;
            return a.name.localeCompare(b.name);
        });

    const fmt = n => new Intl.NumberFormat("vi-VN", {
        style: "currency", currency: "VND",
    }).format(n);

    if (loading) return <Loading />;

    return (
        <div>
            <div style={{ display: "flex", gap: "12px", alignItems: "center", marginBottom: "20px", flexWrap: "wrap" }}>
                <h2 style={{ margin: 0 }}>🛍️ Sản phẩm ({processed.length})</h2>

                <select value={filterCat} onChange={e => setFilter(e.target.value)} style={selectStyle}>
                    <option value="">Tất cả danh mục</option>
                    {categories.map(c => <option key={c} value={c}>{c}</option>)}
                </select>

                <select value={sortBy} onChange={e => setSortBy(e.target.value)} style={selectStyle}>
                    <option value="name">Sắp xếp: Tên A-Z</option>
                    <option value="price">Giá tăng dần</option>
                    <option value="price-desc">Giá giảm dần</option>
                </select>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px" }}>
                {processed.map(p => (
                    <div
                        key={p.id}
                        style={{
                            background: "#fff", borderRadius: "10px",
                            padding: "16px", boxShadow: "0 1px 4px rgba(0,0,0,.08)",
                            border: "1px solid #f0f0f0",
                        }}
                    >
                        <div style={{
                            background: "#f3f4f6", borderRadius: "8px",
                            height: "120px", display: "flex",
                            alignItems: "center", justifyContent: "center",
                            marginBottom: "12px", fontSize: "40px",
                        }}>
                            {p.categoryName === "Áo" ? "👕"
                                : p.categoryName === "Quần" ? "👖"
                                    : p.categoryName === "Giày dép" ? "👟"
                                        : "🎒"}
                        </div>

                        <span style={{
                            background: "#f3f4f6", fontSize: "11px",
                            padding: "2px 7px", borderRadius: "4px", color: "#666",
                        }}>
                            {p.categoryName}
                        </span>
                        <h4 style={{ margin: "6px 0 4px", fontSize: "14px" }}>{p.name}</h4>
                        <p style={{ color: "#16a34a", fontWeight: "700", margin: "0 0 8px" }}>
                            {fmt(p.price)}
                        </p>

                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                            <small style={{ color: "#888" }}>Kho: {p.stockQuantity}</small>
                            <span style={{
                                fontSize: "12px", fontWeight: "600",
                                color: p.stockQuantity > 20 ? "#16a34a"
                                    : p.stockQuantity > 0 ? "#d97706" : "#dc2626",
                            }}>
                                {p.stockQuantity > 20 ? "Còn hàng"
                                    : p.stockQuantity > 0 ? "Sắp hết" : "Hết hàng"}
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

const selectStyle = {
    padding: "7px 12px", border: "1px solid #ddd",
    borderRadius: "6px", fontSize: "13px",
    background: "#fff", cursor: "pointer",
};

export default ProductPage;
