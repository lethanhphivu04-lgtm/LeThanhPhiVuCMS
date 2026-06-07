import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import API_BASE from "../config";
import Loading from "../components/Loading";

function CategoryPage() {
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [deleting, setDeleting] = useState(null);
    const navigate = useNavigate();

    const loadData = () => {
        setLoading(true);
        axios.get(`${API_BASE}/api/categories`)
            .then(res => {
                setCategories(res.data);
                setLoading(false);
            })
            .catch(() => setLoading(false));
    };

    useEffect(() => {
        loadData();
    }, []);

    const handleDelete = (id, name) => {
        if (!window.confirm(`Xóa danh mục "${name}"?`)) return;
        setDeleting(id);
        axios.delete(`${API_BASE}/api/categories/${id}`)
            .then(() => {
                alert("✅ Đã xóa thành công!");
                loadData();
            })
            .catch(() => alert("❌ Xóa thất bại!"))
            .finally(() => setDeleting(null));
    };

    if (loading) return <Loading />;

    return (
        <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
                <h2>📁 Danh mục tin tức ({categories.length})</h2>
                <button
                    onClick={() => navigate("/category/create")}
                    style={{
                        padding: "8px 18px", background: "#2563eb",
                        color: "#fff", border: "none", borderRadius: "6px",
                        cursor: "pointer", fontWeight: "600",
                    }}
                >
                    + Thêm danh mục
                </button>
            </div>

            <div style={{
                background: "#fff", borderRadius: "10px",
                boxShadow: "0 1px 4px rgba(0,0,0,.1)", overflow: "hidden",
            }}>
                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                    <thead>
                        <tr style={{ background: "#f8f9fa" }}>
                            <th style={th}>ID</th>
                            <th style={th}>Tên danh mục</th>
                            <th style={th}>Mô tả</th>
                            <th style={th}>Số bài viết</th>
                            <th style={th}>Thao tác</th>
                        </tr>
                    </thead>
                    <tbody>
                        {categories.map(cat => (
                            <tr key={cat.id} style={{ borderTop: "1px solid #f0f0f0" }}>
                                <td style={td}><span style={{ color: "#999" }}>{cat.id}</span></td>
                                <td style={td}><strong>{cat.name}</strong></td>
                                <td style={td}><span style={{ color: "#666" }}>{cat.description}</span></td>
                                <td style={td}>
                                    <span style={{
                                        background: "#dbeafe", color: "#1d4ed8",
                                        padding: "2px 10px", borderRadius: "12px",
                                        fontSize: "13px",
                                    }}>
                                        {cat.postCount} bài
                                    </span>
                                </td>
                                <td style={td}>
                                    <button onClick={() => navigate(`/category/edit/${cat.id}`)} style={btnEdit}>✏️ Sửa</button>
                                    <button onClick={() => handleDelete(cat.id, cat.name)} disabled={deleting === cat.id} style={btnDelete}>
                                        {deleting === cat.id ? "..." : "🗑️ Xóa"}
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

const th = { padding: "12px 16px", textAlign: "left", fontWeight: "600", fontSize: "13px" };
const td = { padding: "12px 16px" };
const btnEdit = {
    padding: "5px 12px", marginRight: "6px",
    background: "#fef3c7", color: "#92400e",
    border: "1px solid #fde68a", borderRadius: "5px",
    cursor: "pointer", fontSize: "13px",
};
const btnDelete = {
    padding: "5px 12px",
    background: "#fee2e2", color: "#991b1b",
    border: "1px solid #fecaca", borderRadius: "5px",
    cursor: "pointer", fontSize: "13px",
};

export default CategoryPage;
