import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API_BASE from "../config";

const SIDE_IMG = "https://picsum.photos/seed/fashion-login/600/800";

export default function CustomerLogin() {
    const navigate = useNavigate();
    const [form, setForm] = useState({ email: "", password: "" });
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);
        try {
            const res = await fetch(`${API_BASE}/api/Auth/CustomerLogin`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form),
            });
            const data = await res.json();
            if (!res.ok) { setError(data.message); return; }
            localStorage.setItem("customer", JSON.stringify(data));
            window.dispatchEvent(new Event("customerUpdated"));
            navigate("/");
        } catch {
            setError("Không thể kết nối server.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="card border-0 shadow-sm overflow-hidden" style={{ maxWidth: 860, margin: "40px auto" }}>
            <div className="row g-0">
                {/* Ảnh bên trái */}
                <div className="col-md-5 d-none d-md-block" style={{ position: "relative" }}>
                    <img
                        src={SIDE_IMG}
                        alt="Fashion"
                        style={{ width: "100%", height: "100%", objectFit: "cover", minHeight: 460 }}
                    />
                    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg,rgba(30,42,58,.7) 0%,rgba(77,163,255,.3) 100%)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "flex-end", padding: "32px 24px" }}>
                        <div style={{ color: "#fff", textAlign: "center" }}>
                            <div style={{ fontSize: 32, marginBottom: 8 }}>🛍️</div>
                            <h5 className="fw-bold mb-1">Fashion Store</h5>
                            <p className="mb-0" style={{ opacity: .85, fontSize: 13 }}>Thời trang chính hãng — Giao hàng nhanh</p>
                        </div>
                    </div>
                </div>

                {/* Form bên phải */}
                <div className="col-md-7">
                    <div className="p-4 p-md-5">
                        <h3 className="fw-bold mb-1">Đăng nhập</h3>
                        <p className="text-muted small mb-4">Chào mừng bạn trở lại!</p>
                        {error && <div className="alert alert-danger py-2">{error}</div>}
                        <form onSubmit={handleSubmit}>
                            <div className="mb-3">
                                <label className="form-label fw-semibold">Email</label>
                                <div className="input-group">
                                    <span className="input-group-text"><i className="bi bi-envelope"></i></span>
                                    <input name="email" type="email" className="form-control"
                                        placeholder="example@email.com"
                                        value={form.email} onChange={handleChange} required />
                                </div>
                            </div>
                            <div className="mb-4">
                                <label className="form-label fw-semibold">Mật khẩu</label>
                                <div className="input-group">
                                    <span className="input-group-text"><i className="bi bi-lock"></i></span>
                                    <input name="password" type="password" className="form-control"
                                        placeholder="••••••••"
                                        value={form.password} onChange={handleChange} required />
                                </div>
                            </div>
                            <button type="submit" className="btn btn-luxe w-100 py-2 fw-semibold" disabled={loading}>
                                {loading
                                    ? <><span className="spinner-border spinner-border-sm me-2"></span>Đang đăng nhập...</>
                                    : <><i className="bi bi-box-arrow-in-right me-2"></i>Đăng nhập</>}
                            </button>
                        </form>
                        <hr className="my-3" />
                        <p className="text-center text-muted small mb-0">
                            Chưa có tài khoản? <Link to="/register" className="fw-semibold">Đăng ký ngay →</Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
