import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import API_BASE from "../config";

export default function LatestBlog() {
    const [posts, setPosts] = useState([]);

    useEffect(() => {
        fetch(`${API_BASE}/api/posts`)
            .then((r) => r.json())
            .then((data) => setPosts(data.slice(0, 3)))
            .catch(() => {});
    }, []);

    if (posts.length === 0) return null;

    return (
        <div className="my-5">
            <div className="d-flex justify-content-between align-items-end mb-4">
                <div>
                    <div className="eyebrow">Tạp chí LUXE</div>
                    <h2 className="section-title mt-1">Tin tức &amp; Xu hướng</h2>
                </div>
                <Link to="/post" className="btn btn-ghost btn-sm d-none d-md-inline-flex">Xem tất cả <i className="bi bi-arrow-right ms-1"></i></Link>
            </div>
            <div className="row g-4">
                {posts.map((post) => (
                    <div key={post.id} className="col-md-4">
                        <Link to="/post" state={{ postId: post.id }} className="text-decoration-none" style={{ color: "var(--ink)" }}>
                            <div className="card border-0 h-100 hover-lift" style={{ borderRadius: 18, overflow: "hidden", boxShadow: "var(--shadow-sm)" }}>
                                <div className="img-zoom" style={{ height: 200, background: "#f3f0ea" }}>
                                    <img src={post.imageUrl || `https://picsum.photos/seed/blog${post.id}/600/360`} alt={post.title}
                                         style={{ width: "100%", height: "100%", objectFit: "cover" }}
                                         onError={(e) => { e.target.src = `https://picsum.photos/seed/news${post.id * 7}/600/360`; }} />
                                </div>
                                <div className="card-body p-4">
                                    <span className="badge-soft mb-2 d-inline-block">{post.categoryName || "Tin tức"}</span>
                                    <h6 className="fw-bold mb-2" style={{ lineHeight: 1.4 }}>{post.title}</h6>
                                    <p className="text-muted small mb-3">
                                        {post.content ? post.content.substring(0, 90) + "..." : "Xem bài viết để biết thêm chi tiết."}
                                    </p>
                                    <div className="d-flex justify-content-between align-items-center small text-muted">
                                        <span><i className="bi bi-calendar3 me-1"></i>{post.createdDate ? new Date(post.createdDate).toLocaleDateString("vi-VN") : ""}</span>
                                        <span className="fw-semibold" style={{ color: "var(--ink)" }}>Đọc tiếp →</span>
                                    </div>
                                </div>
                            </div>
                        </Link>
                    </div>
                ))}
            </div>
        </div>
    );
}
