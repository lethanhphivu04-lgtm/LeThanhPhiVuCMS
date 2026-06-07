import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import API_BASE from "../config";

function CategoryForm() {
    const { id } = useParams();
    const navigate = useNavigate();
    const isEdit = Boolean(id);

    const [form, setForm] = useState({ name: "", description: "" });
    const [loading, setLoading] = useState(isEdit);
    const [saving, setSaving] = useState(false);
    const [errors, setErrors] = useState({});

    useEffect(() => {
        if (!isEdit) return;
        axios.get(`${API_BASE}/api/categories/${id}`)
            .then(res => {
                setForm({ name: res.data.name, description: res.data.description || "" });
                setLoading(false);
            })
            .catch(() => {
                alert("Không tìm thấy danh mục!");
                navigate("/category");
            });
    }, [id, isEdit, navigate]);

    const validate = () => {
        const errs = {};
        if (!form.name.trim()) errs.name = "Tên danh mục không được để trống";
        else if (form.name.trim().length < 2) errs.name = "Tên phải ít nhất 2 ký tự";
        if (form.description.length > 500) errs.description = "Mô tả không quá 500 ký tự";
        return errs;
    };

    const handleSubmit = () => {
        const errs = validate();
        if (Object.keys(errs).length > 0) {
            setErrors(errs);
            return;
        }

        setSaving(true);

        const request = isEdit
            ? axios.put(`${API_BASE}/api/categories/${id}`, { id: Number(id), ...form })
            : axios.post(`${API_BASE}/api/categories`, form);

        request
            .then(() => {
                alert(isEdit ? "✅ Cập nhật thành công!" : "✅ Thêm thành công!");
                navigate("/category");
            })
            .catch(err => {
                alert("❌ Lỗi: " + (err.response?.data?.message || "Không rõ lỗi"));
            })
            .finally(() => setSaving(false));
    };

    if (loading) return <p>⏳ Đang tải...</p>;

    return (
        <div style={{ maxWidth: "540px", margin: "0 auto" }}>
            <h2 style={{ marginBottom: "20px" }}>
                {isEdit ? "✏️ Sửa danh mục" : "➕ Thêm danh mục mới"}
            </h2>

            <div style={{
                background: "#fff", borderRadius: "10px",
                padding: "28px", boxShadow: "0 1px 4px rgba(0,0,0,.1)",
            }}>
                <div style={{ marginBottom: "20px" }}>
                    <label style={labelStyle}>
                        Tên danh mục <span style={{ color: "red" }}>*</span>
                    </label>
                    <input
                        type="text"
                        value={form.name}
                        onChange={e => setForm({ ...form, name: e.target.value })}
                        placeholder="VD: Tin Công Nghệ"
                        style={{
                            ...inputStyle,
                            borderColor: errors.name ? "red" : "#ddd",
                        }}
                    />
                    {errors.name && <p style={errStyle}>{errors.name}</p>}
                </div>

                <div style={{ marginBottom: "24px" }}>
                    <label style={labelStyle}>Mô tả</label>
                    <textarea
                        value={form.description}
                        onChange={e => setForm({ ...form, description: e.target.value })}
                        placeholder="Mô tả ngắn về danh mục..."
                        rows={4}
                        style={{
                            ...inputStyle,
                            resize: "vertical",
                            borderColor: errors.description ? "red" : "#ddd",
                        }}
                    />
                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                        {errors.description ? <p style={errStyle}>{errors.description}</p> : <span />}
                        <small style={{ color: "#999" }}>{form.description.length}/500</small>
                    </div>
                </div>

                <div style={{ display: "flex", gap: "10px" }}>
                    <button
                        onClick={handleSubmit}
                        disabled={saving}
                        style={{
                            padding: "10px 24px", background: "#2563eb",
                            color: "#fff", border: "none", borderRadius: "6px",
                            cursor: saving ? "not-allowed" : "pointer",
                            fontWeight: "600", opacity: saving ? 0.7 : 1,
                        }}
                    >
                        {saving ? "⏳ Đang lưu..." : isEdit ? "💾 Cập nhật" : "💾 Lưu"}
                    </button>
                    <button
                        onClick={() => navigate("/category")}
                        style={{
                            padding: "10px 24px", background: "#f3f4f6",
                            color: "#374151", border: "1px solid #ddd",
                            borderRadius: "6px", cursor: "pointer",
                        }}
                    >
                        Hủy
                    </button>
                </div>
            </div>
        </div>
    );
}

const labelStyle = { display: "block", fontWeight: "600", marginBottom: "6px" };
const inputStyle = {
    width: "100%", padding: "10px 12px",
    border: "1px solid #ddd", borderRadius: "6px",
    fontSize: "14px", outline: "none",
};
const errStyle = { color: "red", fontSize: "12px", marginTop: "4px" };

export default CategoryForm;
