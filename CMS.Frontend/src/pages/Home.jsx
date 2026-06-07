import { useState, useEffect } from "react";
import axios from "axios";
import API_BASE from "../config";

function StatCard({ value, label, color, href }) {
    return (
        <div
            onClick={() => (window.location.href = href)}
            style={{
                background: "#fff", borderRadius: "10px",
                padding: "20px", textAlign: "center",
                boxShadow: "0 1px 4px rgba(0,0,0,.1)",
                cursor: "pointer", transition: "transform .15s",
            }}
            onMouseEnter={e => (e.currentTarget.style.transform = "translateY(-3px)")}
            onMouseLeave={e => (e.currentTarget.style.transform = "none")}
        >
            <div style={{ fontSize: "2.5rem", fontWeight: "bold", color }}>{value}</div>
            <div style={{ color: "#666", fontSize: "14px", marginTop: "4px" }}>{label}</div>
        </div>
    );
}

function Home() {
    const [stats, setStats] = useState({
        categories: 0, posts: 0, products: 0,
    });

    useEffect(() => {
        Promise.all([
            axios.get(`${API_BASE}/api/categories`),
            axios.get(`${API_BASE}/api/posts`),
            axios.get(`${API_BASE}/api/products`),
        ]).then(([catRes, postRes, prodRes]) => {
            setStats({
                categories: catRes.data.length,
                posts: postRes.data.length,
                products: prodRes.data.length,
            });
        });
    }, []);

    return (
        <div>
            <div style={{ marginBottom: "24px" }}>
                <h2 style={{ marginBottom: "4px" }}>🌐 CMS Frontend</h2>
                <p style={{ color: "#666" }}>ReactJS + ASP.NET Core Web API</p>
            </div>

            <div style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: "16px", marginBottom: "32px",
            }}>
                <StatCard value={stats.categories} label="Danh mục" color="#2563eb" href="/category" />
                <StatCard value={stats.posts} label="Bài viết" color="#dc2626" href="/post" />
                <StatCard value={stats.products} label="Sản phẩm" color="#16a34a" href="/product" />
            </div>

            <div style={{
                background: "#fff", borderRadius: "10px",
                padding: "20px", boxShadow: "0 1px 4px rgba(0,0,0,.1)",
            }}>
                <h3 style={{ marginBottom: "12px" }}>ℹ️ Thông tin kết nối</h3>
                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                    <tbody>
                        {[
                            ["API Backend", `${API_BASE}/api`],
                            ["Swagger UI", `${API_BASE}/swagger`],
                            ["Framework", "ReactJS 18 + Vite"],
                            ["HTTP Client", "Axios"],
                            ["Routing", "React Router DOM v6"],
                        ].map(([k, v]) => (
                            <tr key={k} style={{ borderBottom: "1px solid #f0f0f0" }}>
                                <td style={{ padding: "8px 0", color: "#888", width: "140px" }}>{k}</td>
                                <td style={{ padding: "8px 0", fontWeight: "500" }}>{v}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default Home;
