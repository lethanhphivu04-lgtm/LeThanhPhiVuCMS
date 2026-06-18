import { useState, useEffect } from "react";
import axios from "axios";
import API_BASE from "../config";
import Loading from "../components/Loading";

const EMPTY = { name: "", description: "", price: "", stockQuantity: "", imageUrl: "", categoryProductId: "" };

function ProductPage() {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filterCat, setFilterCat] = useState("");
    const [search, setSearch] = useState("");
    const [showModal, setShowModal] = useState(false);
    const [form, setForm] = useState(EMPTY);
    const [editId, setEditId] = useState(null);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    const load = () => {
        setLoading(true);
        Promise.all([
            axios.get(`${API_BASE}/api/products`),
            axios.get(`${API_BASE}/api/CategoriesProducts`),
        ]).then(([pRes, cRes]) => {
            setProducts(pRes.data);
            setCategories(cRes.data);
        }).finally(() => setLoading(false));
    };

    useEffect(load, []);

    const openCreate = () => { setForm(EMPTY); setEditId(null); setError(""); setShowModal(true); };
    const openEdit = (p) => {
        setForm({
            name: p.name, description: p.description || "",
            price: p.price, stockQuantity: p.stockQuantity,
            imageUrl: p.imageUrl || "", categoryProductId: p.categoryProductId,
        });
        setEditId(p.id); setError(""); setShowModal(true);
    };

    const handleSave = async () => {
        if (!form.name.trim() || !form.price || !form.categoryProductId) {
            setError("Vui lòng điền đầy đủ các trường bắt buộc (*).");
            return;
        }
        setSaving(true); setError("");
        try {
            const payload = {
                ...form,
                price: Number(form.price),
                stockQuantity: Number(form.stockQuantity),
                categoryProductId: Number(form.categoryProductId),
            };
            if (editId) {
                await axios.put(`${API_BASE}/api/products/${editId}`, payload);
            } else {
                await axios.post(`${API_BASE}/api/products`, payload);
            }
            setShowModal(false);
            load();
        } catch (e) {
            setError(e.response?.data?.message || "Lỗi khi lưu.");
        } finally {
            setSaving(false);
        }
    };

    const handleDelete = async (id, name) => {
        if (!window.confirm(`Xóa sản phẩm "${name}"?`)) return;
        try {
            await axios.delete(`${API_BASE}/api/products/${id}`);
            load();
        } catch { alert("Xóa thất bại!"); }
    };

    const fmt = n => Number(n).toLocaleString("vi-VN") + " ₫";

    const catNames = [...new Set(products.map(p => p.categoryName))];
    const filtered = products
        .filter(p => !filterCat || p.categoryName === filterCat)
        .filter(p => p.name.toLowerCase().includes(search.toLowerCase()));

    if (loading) return <Loading />;

    return (
        <div>
            {/* Header */}
            <div className="d-flex justify-content-between align-items-center mb-3">
                <h4 className="mb-0 fw-bold">
                    <i className="bi bi-bag me-2 text-primary"></i>
                    Sản phẩm <span className="badge bg-secondary">{filtered.length}</span>
                </h4>
                <button className="btn btn-primary" onClick={openCreate}>
                    <i className="bi bi-plus-lg me-1"></i> Thêm sản phẩm
                </button>
            </div>

            {/* Filters */}
            <div className="row g-2 mb-3">
                <div className="col-md-4">
                    <input className="form-control" placeholder="Tìm kiếm sản phẩm..."
                        value={search} onChange={e => setSearch(e.target.value)} />
                </div>
                <div className="col-md-3">
                    <select className="form-select" value={filterCat} onChange={e => setFilterCat(e.target.value)}>
                        <option value="">Tất cả danh mục</option>
                        {catNames.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                </div>
            </div>

            {/* Table */}
            <div className="card border-0 shadow-sm">
                <div className="table-responsive">
                    <table className="table table-hover align-middle mb-0">
                        <thead className="table-light">
                            <tr>
                                <th className="ps-4">Sản phẩm</th>
                                <th>Danh mục</th>
                                <th>Giá</th>
                                <th>Tồn kho</th>
                                <th>Trạng thái</th>
                                <th style={{ width: 100 }}></th>
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.length === 0 ? (
                                <tr><td colSpan={6} className="text-center text-muted py-5">Không có sản phẩm.</td></tr>
                            ) : filtered.map(p => (
                                <tr key={p.id}>
                                    <td className="ps-4">
                                        <div className="fw-semibold">{p.name}</div>
                                        {p.description && (
                                            <small className="text-muted">
                                                {p.description.length > 55 ? p.description.slice(0, 55) + "…" : p.description}
                                            </small>
                                        )}
                                    </td>
                                    <td><span className="badge bg-light text-dark border">{p.categoryName}</span></td>
                                    <td className="fw-bold text-danger">{fmt(p.price)}</td>
                                    <td>{p.stockQuantity}</td>
                                    <td>
                                        {p.stockQuantity === 0
                                            ? <span className="badge bg-danger">Hết hàng</span>
                                            : p.stockQuantity <= 10
                                                ? <span className="badge bg-warning text-dark">Sắp hết</span>
                                                : <span className="badge bg-success">Còn hàng</span>}
                                    </td>
                                    <td className="pe-3 text-end">
                                        <button className="btn btn-sm btn-outline-warning me-1" onClick={() => openEdit(p)}>
                                            <i className="bi bi-pencil"></i>
                                        </button>
                                        <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(p.id, p.name)}>
                                            <i className="bi bi-trash"></i>
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Modal Thêm/Sửa */}
            {showModal && (
                <div className="modal show d-block" style={{ background: "rgba(0,0,0,.45)" }}>
                    <div className="modal-dialog modal-lg">
                        <div className="modal-content shadow">
                            <div className={`modal-header ${editId ? "bg-warning" : "bg-primary text-white"}`}>
                                <h5 className="modal-title fw-bold">
                                    <i className={`bi ${editId ? "bi-pencil" : "bi-plus-circle"} me-2`}></i>
                                    {editId ? `Sửa sản phẩm #${editId}` : "Thêm sản phẩm mới"}
                                </h5>
                                <button className="btn-close" onClick={() => setShowModal(false)}></button>
                            </div>
                            <div className="modal-body">
                                {error && <div className="alert alert-danger py-2">{error}</div>}
                                <div className="row g-3">
                                    <div className="col-12">
                                        <label className="form-label fw-semibold">Tên sản phẩm <span className="text-danger">*</span></label>
                                        <input className="form-control" value={form.name}
                                            onChange={e => setForm({ ...form, name: e.target.value })} />
                                    </div>
                                    <div className="col-12">
                                        <label className="form-label fw-semibold">Mô tả</label>
                                        <textarea className="form-control" rows={2} value={form.description}
                                            onChange={e => setForm({ ...form, description: e.target.value })} />
                                    </div>
                                    <div className="col-md-4">
                                        <label className="form-label fw-semibold">Giá (₫) <span className="text-danger">*</span></label>
                                        <input type="number" min="0" step="1000" className="form-control" value={form.price}
                                            onChange={e => setForm({ ...form, price: e.target.value })} />
                                    </div>
                                    <div className="col-md-4">
                                        <label className="form-label fw-semibold">Tồn kho <span className="text-danger">*</span></label>
                                        <input type="number" min="0" className="form-control" value={form.stockQuantity}
                                            onChange={e => setForm({ ...form, stockQuantity: e.target.value })} />
                                    </div>
                                    <div className="col-md-4">
                                        <label className="form-label fw-semibold">Danh mục <span className="text-danger">*</span></label>
                                        <select className="form-select" value={form.categoryProductId}
                                            onChange={e => setForm({ ...form, categoryProductId: e.target.value })}>
                                            <option value="">-- Chọn --</option>
                                            {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                                        </select>
                                    </div>
                                    <div className="col-12">
                                        <label className="form-label fw-semibold">URL hình ảnh</label>
                                        <input className="form-control" placeholder="https://..." value={form.imageUrl}
                                            onChange={e => setForm({ ...form, imageUrl: e.target.value })} />
                                    </div>
                                </div>
                            </div>
                            <div className="modal-footer">
                                <button className="btn btn-secondary" onClick={() => setShowModal(false)}>Hủy</button>
                                <button className={`btn ${editId ? "btn-warning" : "btn-primary"}`}
                                    onClick={handleSave} disabled={saving}>
                                    {saving ? <span className="spinner-border spinner-border-sm me-1"></span> : null}
                                    {saving ? "Đang lưu..." : editId ? "Cập nhật" : "Thêm mới"}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default ProductPage;
