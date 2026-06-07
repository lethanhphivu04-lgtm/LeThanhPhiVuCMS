import { useState, useEffect } from "react";
import axios from "axios";
import API_BASE from "../config";

function CategoryList() {
    // State lưu danh sách category từ API
    const [categories, setCategories] = useState([]);

    // State loading — hiện "Đang tải..." khi chờ API
    const [loading, setLoading] = useState(true);

    // State error — hiện lỗi nếu API không phản hồi
    const [error, setError] = useState(null);

    // useEffect: gọi API khi component vừa load
    useEffect(() => {
        axios.get(`${API_BASE}/api/categories`)
            .then(response => {
                setCategories(response.data);   // lưu dữ liệu vào state
                setLoading(false);              // tắt loading
            })
            .catch(err => {
                setError("Không kết nối được API. Hãy đảm bảo ASP.NET đang chạy.");
                setLoading(false);
            });
    }, []); // [] → chỉ gọi 1 lần khi mount

    // Hiện loading
    if (loading) return (
        <div style={{ textAlign: "center", padding: "40px" }}>
            <p>⏳ Đang tải dữ liệu...</p>
        </div>
    );

    // Hiện lỗi
    if (error) return (
        <div style={{ color: "red", padding: "20px" }}>
            ❌ {error}
        </div>
    );

    return (
        <div>
            <h2>📁 Danh mục tin tức ({categories.length})</h2>
            <table border="1" cellPadding="10" style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead style={{ background: "#f0f0f0" }}>
                    <tr>
                        <th>ID</th>
                        <th>Tên danh mục</th>
                        <th>Mô tả</th>
                        <th>Số bài viết</th>
                    </tr>
                </thead>
                <tbody>
                    {categories.map(cat => (
                        // key bắt buộc khi render danh sách
                        <tr key={cat.id}>
                            <td>{cat.id}</td>
                            <td><strong>{cat.name}</strong></td>
                            <td>{cat.description}</td>
                            <td>{cat.postCount}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default CategoryList;