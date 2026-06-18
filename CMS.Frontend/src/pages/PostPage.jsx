import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import axios from "axios";
import API_BASE from "../config";
import Loading from "../components/Loading";

const EMPTY = { title: "", content: "", imageUrl: "", categoryId: "" };
const fmt = d => new Date(d).toLocaleDateString("vi-VN");

function PostPage() {
    const isAdmin = !localStorage.getItem("customer");
    const location = useLocation();
    const [posts, setPosts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [showModal, setShowModal] = useState(false);
    const [showDetail, setShowDetail] = useState(null);
    const [form, setForm] = useState(EMPTY);
    const [editId, setEditId] = useState(null);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    const load = () => {
        setLoading(true);
        Promise.all([
            axios.get(`${API_BASE}/api/posts`),
            axios.get(`${API_BASE}/api/categories`),
        ]).then(([pRes, cRes]) => {
            setPosts(pRes.data);
            setCategories(cRes.data);
        }).finally(() => setLoading(false));
    };

    useEffect(load, []);

    useEffect(() => {
        const postId = location.state?.postId;
        if (postId && posts.length > 0) {
            const post = posts.find(p => p.id === postId);
            if (post) setShowDetail(post);
        }
    }, [posts, location.state?.postId]);

    const openCreate = () => { setForm(EMPTY); setEditId(null); setError(""); setShowModal(true); };
    const openEdit = (p) => {
        setForm({ title: p.title, content: p.content || "", imageUrl: p.imageUrl || "", categoryId: p.categoryId });
        setEditId(p.id); setError(""); setShowDetail(null); setShowModal(true);
    };

    const handleSave = async () => {
        if (!form.title.trim() || !form.categoryId) {
            setError("Tiêu đề và danh mục là bắt buộc."); return;
        }
        setSaving(true); setError("");
        try {
            const payload = { ...form, categoryId: Number(form.categoryId) };
            if (editId) {
                await axios.put(`${API_BASE}/api/posts/${editId}`, { id: editId, ...payload });
            } else {
                await axios.post(`${API_BASE}/api/posts`, payload);
            }
            setShowModal(false);
            load();
        } catch (e) {
            setError(e.response?.data?.message || "Lỗi khi lưu.");
        } finally {
            setSaving(false);
        }
    };

    const handleDelete = async (id, title) => {
        if (!window.confirm(`Xóa bài viết "${title}"?`)) return;
        try {
            await axios.delete(`${API_BASE}/api/posts/${id}`);
            setShowDetail(null);
            load();
        } catch { alert("Xóa thất bại!"); }
    };

    const filtered = posts.filter(p => p.title.toLowerCase().includes(search.toLowerCase()));

    if (loading) return <Loading />;

    // Trang chi tiết bài viết
    if (showDetail) return (
        <div>
            <div className="d-flex justify-content-between align-items-center mb-3">
                <button className="btn btn-outline-secondary btn-sm" onClick={() => setShowDetail(null)}>
                    <i className="bi bi-arrow-left me-1"></i> Quay lại
                </button>
                {isAdmin && (
                    <div className="d-flex gap-2">
                        <button className="btn btn-sm btn-outline-warning" onClick={() => openEdit(showDetail)}>
                            <i className="bi bi-pencil me-1"></i> Sửa
                        </button>
                        <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(showDetail.id, showDetail.title)}>
                            <i className="bi bi-trash me-1"></i> Xóa
                        </button>
                    </div>
                )}
            </div>
            <div className="card border-0 shadow-sm overflow-hidden">
                <img
                    src={showDetail.imageUrl || `https://picsum.photos/seed/blog${showDetail.id}/1200/400`}
                    alt={showDetail.title}
                    style={{ width: "100%", height: 320, objectFit: "cover" }}
                    onError={e => { e.target.src = `https://picsum.photos/seed/post${showDetail.id * 3}/1200/400`; }}
                />
                <div className="p-4">
                    <span className="badge bg-secondary mb-2" style={{ width: "fit-content" }}>{showDetail.categoryName}</span>
                    <h3 className="fw-bold">{showDetail.title}</h3>
                    <p className="text-muted small mb-4">
                        <i className="bi bi-calendar3 me-1"></i>{fmt(showDetail.createdDate)}
                    </p>
                    <hr />
                    <p style={{ lineHeight: 1.8, whiteSpace: "pre-wrap" }}>{showDetail.content || "Không có nội dung."}</p>
                </div>
            </div>

            {/* Modal sửa từ trang chi tiết */}
            {showModal && modalJSX()}
        </div>
    );

    const modalJSX = () => (
        <div className="modal show d-block" style={{ background: "rgba(0,0,0,.45)" }}>
            <div className="modal-dialog modal-lg">
                <div className="modal-content shadow">
                    <div className={`modal-header ${editId ? "bg-warning" : "bg-primary text-white"}`}>
                        <h5 className="modal-title fw-bold">
                            <i className={`bi ${editId ? "bi-pencil" : "bi-plus-circle"} me-2`}></i>
                            {editId ? `Sửa bài viết #${editId}` : "Thêm bài viết mới"}
                        </h5>
                        <button className="btn-close" onClick={() => setShowModal(false)}></button>
                    </div>
                    <div className="modal-body">
                        {error && <div className="alert alert-danger py-2">{error}</div>}
                        <div className="row g-3">
                            <div className="col-12">
                                <label className="form-label fw-semibold">Tiêu đề <span className="text-danger">*</span></label>
                                <input className="form-control" value={form.title}
                                    onChange={e => setForm({ ...form, title: e.target.value })} />
                            </div>
                            <div className="col-md-6">
                                <label className="form-label fw-semibold">Danh mục <span className="text-danger">*</span></label>
                                <select className="form-select" value={form.categoryId}
                                    onChange={e => setForm({ ...form, categoryId: e.target.value })}>
                                    <option value="">-- Chọn danh mục --</option>
                                    {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                                </select>
                            </div>
                            <div className="col-md-6">
                                <label className="form-label fw-semibold">URL hình ảnh</label>
                                <input className="form-control" placeholder="https://..." value={form.imageUrl}
                                    onChange={e => setForm({ ...form, imageUrl: e.target.value })} />
                            </div>
                            <div className="col-12">
                                <label className="form-label fw-semibold">Nội dung</label>
                                <textarea className="form-control" rows={6} value={form.content}
                                    onChange={e => setForm({ ...form, content: e.target.value })} />
                            </div>
                        </div>
                    </div>
                    <div className="modal-footer">
                        <button className="btn btn-secondary" onClick={() => setShowModal(false)}>Hủy</button>
                        <button className={`btn ${editId ? "btn-warning" : "btn-primary"}`}
                            onClick={handleSave} disabled={saving}>
                            {saving && <span className="spinner-border spinner-border-sm me-1"></span>}
                            {saving ? "Đang lưu..." : editId ? "Cập nhật" : "Đăng bài"}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );

    return (
        <div>
            {/* Header */}
            <div className="d-flex justify-content-between align-items-center mb-3">
                <h4 className="mb-0 fw-bold">
                    <i className="bi bi-newspaper me-2 text-primary"></i>
                    Bài viết <span className="badge bg-secondary">{filtered.length}</span>
                </h4>
                {isAdmin && (
                    <button className="btn btn-primary" onClick={openCreate}>
                        <i className="bi bi-plus-lg me-1"></i> Thêm bài viết
                    </button>
                )}
            </div>

            {/* Search */}
            <div className="mb-3">
                <input className="form-control" style={{ maxWidth: 340 }}
                    placeholder="Tìm kiếm bài viết..." value={search}
                    onChange={e => setSearch(e.target.value)} />
            </div>

            {/* Cards */}
            {filtered.length === 0 ? (
                <div className="text-center text-muted py-5">Không tìm thấy bài viết nào.</div>
            ) : (
                <div className="row g-3">
                    {filtered.map(p => (
                        <div key={p.id} className="col-md-4">
                            <div className="card h-100 border-0 shadow-sm"
                                style={{ transition: "transform .15s" }}
                                onMouseEnter={e => e.currentTarget.style.transform = "translateY(-3px)"}
                                onMouseLeave={e => e.currentTarget.style.transform = "none"}>
                                <img
                                    src={p.imageUrl || `https://picsum.photos/seed/blog${p.id}/400/200`}
                                    alt={p.title}
                                    className="card-img-top"
                                    style={{ height: 150, objectFit: "cover", cursor: "pointer" }}
                                    onClick={() => setShowDetail(p)}
                                    onError={e => { e.target.src = `https://picsum.photos/seed/post${p.id * 3}/400/200`; }}
                                />
                                <div className="card-body" style={{ cursor: "pointer" }} onClick={() => setShowDetail(p)}>
                                    <span className="badge bg-light text-dark border mb-2">{p.categoryName}</span>
                                    <h6 className="card-title fw-bold">{p.title}</h6>
                                    <p className="card-text text-muted small">
                                        {p.content ? p.content.slice(0, 90) + (p.content.length > 90 ? "…" : "") : ""}
                                    </p>
                                    <p className="text-muted small mb-0">
                                        <i className="bi bi-calendar3 me-1"></i>{fmt(p.createdDate)}
                                    </p>
                                </div>
                                {isAdmin && (
                                    <div className="card-footer bg-transparent border-0 pt-0 d-flex gap-2 justify-content-end pb-3 pe-3">
                                        <button className="btn btn-sm btn-outline-warning" onClick={() => openEdit(p)}>
                                            <i className="bi bi-pencil"></i>
                                        </button>
                                        <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(p.id, p.title)}>
                                            <i className="bi bi-trash"></i>
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {showModal && modalJSX()}
        </div>
    );
}

export default PostPage;
