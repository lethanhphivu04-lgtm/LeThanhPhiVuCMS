import { useState, useEffect } from "react";
import axios from "axios";
import API_BASE from "../config";

// PostCard — component con, nhận props từ PostList
function PostCard({ post, onSelect }) {
    return (
        <div
            onClick={() => onSelect(post)}
            style={{
                border: "1px solid #ddd",
                borderRadius: "8px",
                padding: "16px",
                cursor: "pointer",
                transition: "box-shadow 0.2s",
                background: "#fff"
            }}
            onMouseEnter={e => e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.1)"}
            onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}
        >
            <span style={{
                background: "#6c757d", color: "#fff",
                padding: "2px 8px", borderRadius: "4px",
                fontSize: "12px"
            }}>
                {post.categoryName}
            </span>
            <h3 style={{ margin: "8px 0 4px", fontSize: "16px" }}>{post.title}</h3>
            <p style={{ color: "#666", fontSize: "13px", margin: 0 }}>
                {new Date(post.createdDate).toLocaleDateString("vi-VN")}
            </p>
        </div>
    );
}

// PostDetail — hiện chi tiết 1 bài viết khi click vào
function PostDetail({ post, onBack }) {
    return (
        <div>
            <button onClick={onBack} style={{ marginBottom: "16px" }}>
                ← Quay lại
            </button>
            <h2>{post.title}</h2>
            <p style={{ color: "#888" }}>
                Danh mục: <strong>{post.categoryName}</strong> |&nbsp;
                Ngày đăng: {new Date(post.createdDate).toLocaleDateString("vi-VN")}
            </p>
            <hr />
            <p>{post.content}</p>
        </div>
    );
}

// PostList — component chính
function PostList() {
    const [posts, setPosts]           = useState([]);
    const [loading, setLoading]       = useState(true);
    const [selectedPost, setSelected] = useState(null); // bài viết đang xem
    const [search, setSearch]         = useState("");   // từ khoá tìm kiếm

    useEffect(() => {
        axios.get(`${API_BASE}/api/posts`)
            .then(res => {
                setPosts(res.data);
                setLoading(false);
            })
            .catch(() => setLoading(false));
    }, []);

    // Lọc bài viết theo từ khoá tìm kiếm (chạy ở Frontend, không cần gọi API lại)
    const filtered = posts.filter(p =>
        p.title.toLowerCase().includes(search.toLowerCase())
    );

    if (loading) return <p>⏳ Đang tải...</p>;

    // Nếu đang xem chi tiết → hiện PostDetail
    if (selectedPost) return (
        <PostDetail post={selectedPost} onBack={() => setSelected(null)} />
    );

    return (
        <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
                <h2>📰 Bài viết ({filtered.length}/{posts.length})</h2>
                <input
                    type="text"
                    placeholder="🔍 Tìm kiếm bài viết..."
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    style={{ padding: "8px 12px", borderRadius: "6px", border: "1px solid #ddd", width: "250px" }}
                />
            </div>

            {filtered.length === 0
                ? <p style={{ color: "#999" }}>Không tìm thấy bài viết nào.</p>
                : (
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px" }}>
                        {filtered.map(post => (
                            <PostCard key={post.id} post={post} onSelect={setSelected} />
                        ))}
                    </div>
                )
            }
        </div>
    );
}

export default PostList;