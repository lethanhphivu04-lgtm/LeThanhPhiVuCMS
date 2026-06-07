import { useState, useEffect } from "react";
import axios from "axios";
import API_BASE from "../config";

function ProductList() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading]   = useState(true);
    const [sortBy, setSortBy]     = useState("name"); // sắp xếp theo

    useEffect(() => {
        axios.get(`${API_BASE}/api/products`)
            .then(res => {
                setProducts(res.data);
                setLoading(false);
            })
            .catch(() => setLoading(false));
    }, []);

    // Sắp xếp ở Frontend
    const sorted = [...products].sort((a, b) => {
        if (sortBy === "price") return a.price - b.price;
        if (sortBy === "price-desc") return b.price - a.price;
        return a.name.localeCompare(b.name);
    });

    const formatPrice = price =>
        new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" }).format(price);

    if (loading) return <p>⏳ Đang tải...</p>;

    return (
        <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
                <h2>🛍️ Sản phẩm ({products.length})</h2>
                <select
                    value={sortBy}
                    onChange={e => setSortBy(e.target.value)}
                    style={{ padding: "6px 12px", borderRadius: "6px", border: "1px solid #ddd" }}
                >
                    <option value="name">Sắp xếp: Tên A-Z</option>
                    <option value="price">Giá tăng dần</option>
                    <option value="price-desc">Giá giảm dần</option>
                </select>
            </div>

            <table border="1" cellPadding="10" style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead style={{ background: "#f0f0f0" }}>
                    <tr>
                        <th>Tên sản phẩm</th>
                        <th>Danh mục</th>
                        <th>Giá</th>
                        <th>Tồn kho</th>
                        <th>Trạng thái</th>
                    </tr>
                </thead>
                <tbody>
                    {sorted.map(p => (
                        <tr key={p.id}>
                            <td><strong>{p.name}</strong><br /><small style={{ color: "#888" }}>{p.description}</small></td>
                            <td>{p.categoryName}</td>
                            <td style={{ color: "green", fontWeight: "bold" }}>{formatPrice(p.price)}</td>
                            <td>{p.stockQuantity}</td>
                            <td>
                                {p.stockQuantity > 20
                                    ? <span style={{ color: "green" }}>✅ Còn hàng</span>
                                    : p.stockQuantity > 0
                                        ? <span style={{ color: "orange" }}>⚠️ Sắp hết</span>
                                        : <span style={{ color: "red" }}>❌ Hết hàng</span>
                                }
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default ProductList;