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
            .then(res => setCategories(res.data))
            .catch(() => {})
            .finally(() => setLoading(false));
    };

    useEffect(loadData, []);

    const handleDelete = async (id, name) => {
        if (!window.confirm(`Xóa danh mục "${name}"?`)) return;
        setDeleting(id);
        try {
            await axios.delete(`${API_BASE}/api/categories/${id}`);
            loadData();
        } catch {
            alert("Xóa thất bại! Danh mục có thể đang chứa bài viết.");
        } finally {
            setDeleting(null);
        }
    };

    if (loading) return <Loading />;

    return (
        <div>
            <div className="d-flex justify-content-between align-items-center mb-3">
                <h4 className="mb-0 fw-bold">
                    <i className="bi bi-folder2 me-2 text-primary"></i>
                    Danh mục tin tức <span className="badge bg-secondary">{categories.length}</span>
                </h4>
                <button className="btn btn-primary" onClick={() => navigate("/category/create")}>
                    <i className="bi bi-plus-lg me-1"></i> Thêm danh mục
                </button>
            </div>

            <div className="card border-0 shadow-sm">
                <div className="table-responsive">
                    <table className="table table-hover align-middle mb-0">
                        <thead className="table-light">
                            <tr>
                                <th className="ps-4" style={{ width: 60 }}>ID</th>
                                <th>Tên danh mục</th>
                                <th>Mô tả</th>
                                <th>Bài viết</th>
                                <th style={{ width: 160 }}></th>
                            </tr>
                        </thead>
                        <tbody>
                            {categories.length === 0 ? (
                                <tr><td colSpan={5} className="text-center text-muted py-5">Chưa có danh mục nào.</td></tr>
                            ) : categories.map(cat => (
                                <tr key={cat.id}>
                                    <td className="ps-4 text-muted">{cat.id}</td>
                                    <td className="fw-semibold">{cat.name}</td>
                                    <td className="text-muted">{cat.description}</td>
                                    <td>
                                        <span className="badge bg-light text-dark border">{cat.postCount} bài</span>
                                    </td>
                                    <td className="pe-4 text-end">
                                        <button className="btn btn-sm btn-outline-warning me-1"
                                            onClick={() => navigate(`/category/edit/${cat.id}`)}>
                                            <i className="bi bi-pencil"></i> Sửa
                                        </button>
                                        <button className="btn btn-sm btn-outline-danger"
                                            disabled={deleting === cat.id}
                                            onClick={() => handleDelete(cat.id, cat.name)}>
                                            {deleting === cat.id
                                                ? <span className="spinner-border spinner-border-sm"></span>
                                                : <><i className="bi bi-trash"></i> Xóa</>}
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

export default CategoryPage;
