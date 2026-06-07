import { useState, useEffect } from "react";
import axios from "axios";
import API_BASE from "../config";
import Loading from "../components/Loading";

function PostPage() {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [detail, setDetail] = useState(null);

    useEffect(() => {
        axios.get(`${API_BASE}/api/posts`)
            .then(res => {
                setPosts(res.data);
                setLoading(false);
            })
            .catch(() => setLoading(false));
    }, []);

    const filtered = posts.filter(p =>
        p.title.toLowerCase().includes(search.toLowerCase())
    );

    const fmt = d => new Date(d).toLocaleDateString("vi-VN");

    if (loading) return <Loading />;

    if (detail) return (
        <div>
            <button
                onClick={() => setDetail(null)}
                style={{
                    marginBottom: "16px", padding: "8px 16px",
                    background: "#f3f4f6", border: "1px solid #ddd",
                    borderRadius: "6px", cursor: "pointer",
                }}
            >
                ← Quay lại
            </button>
            <div style={{
                background: "#fff", borderRadius: "10px",
                padding: "28px", boxShadow: "0 1px 4px rgba(0,0,0,.1)",
            }}>
                <span style={{
                    background: "#e5e7eb", padding: "3px 10px",
                    borderRadius: "12px", fontSize: "13px",
                }}>
                    {detail.categoryName}
                </span>
                <h1 style={{ marginTop: "12px", marginBottom: "8px" }}>{detail.title}</h1>
                <p style={{ color: "#888", marginBottom: "20px" }}>
                    Ngày đăng: {fmt(detail.createdDate)}
                </p>
                <hr style={{ marginBottom: "20px" }} />
                <p style={{ lineHeight: "1.8" }}>{detail.content}</p>
            </div>
        </div>
    );

    return (
        <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
                <h2>📰 Bài viết ({filtered.length}/{posts.length})</h2>
                <input
                    type="text"
                    placeholder="🔍 Tìm kiếm..."
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    style={{
                        padding: "8px 14px", border: "1px solid #ddd",
                        borderRadius: "6px", width: "240px", fontSize: "14px",
                    }}
                />
            </div>

            {filtered.length === 0
                ? <div style={{ textAlign: "center", padding: "40px", color: "#999" }}>Không tìm thấy bài viết nào.</div>
                : (
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px" }}>
                        {filtered.map(post => (
                            <div
                                key={post.id}
                                onClick={() => setDetail(post)}
                                style={{
                                    background: "#fff", borderRadius: "10px",
                                    padding: "18px", cursor: "pointer",
                                    boxShadow: "0 1px 4px rgba(0,0,0,.08)",
                                    transition: "transform .15s, box-shadow .15s",
                                    border: "1px solid #f0f0f0",
                                }}
                                onMouseEnter={e => {
                                    e.currentTarget.style.transform = "translateY(-3px)";
                                    e.currentTarget.style.boxShadow = "0 6px 20px rgba(0,0,0,.12)";
                                }}
                                onMouseLeave={e => {
                                    e.currentTarget.style.transform = "none";
                                    e.currentTarget.style.boxShadow = "0 1px 4px rgba(0,0,0,.08)";
                                }}
                            >
                                <span style={{
                                    background: "#f3f4f6", padding: "2px 8px",
                                    borderRadius: "4px", fontSize: "12px", color: "#666",
                                }}>
                                    {post.categoryName}
                                </span>
                                <h4 style={{ margin: "8px 0 6px", fontSize: "15px", lineHeight: "1.4" }}>{post.title}</h4>
                                <p style={{ color: "#999", fontSize: "12px", margin: 0 }}>{fmt(post.createdDate)}</p>
                            </div>
                        ))}
                    </div>
                )}
        </div>
    );
}

export default PostPage;
