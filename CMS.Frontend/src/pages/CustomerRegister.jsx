import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API_BASE from "../config";

const SIDE_IMG = "https://picsum.photos/seed/fashion-register/600/800";

export default function CustomerRegister() {
    const navigate = useNavigate();
    const [form, setForm] = useState({ fullName: "", email: "", password: "", phone: "", address: "" });
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);
        try {
            const res = await fetch(`${API_BASE}/api/Auth/CustomerRegister`, {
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
        <div className="card border-0 shadow-sm overflow-hidden" style={{ maxWidth: 900, margin: "32px auto" }}>
            <div className="row g-0">
                {/* Ảnh bên trái */}
                <div className="col-md-4 d-none d-md-block" style={{ position: "relative" }}>
                    <img
                        src={SIDE_IMG}
                        alt="Fashion"
                        style={{ width: "100%", height: "100%", objectFit: "cover", minHeight: 520 }}
                    />
                    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg,rgba(17,153,142,.75) 0%,rgba(56,239,125,.3) 100%)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "flex-end", padding: "32px 20px" }}>
                        <div style={{ color: "#fff", textAlign: "center" }}>
                            <div style={{ fontSize: 32, marginBottom: 8 }}>✨</div>
                            <h5 className="fw-bold mb-1">Tham gia ngay</h5>
                            <p className="mb-0" style={{ opacity: .85, fontSize: 12 }}>Ưu đãi thành viên — Tích điểm đổi quà</p>
                        </div>
                    </div>
                </div>

                {/* Form bên phải */}
                <div className="col-md-8">
                    <div className="p-4 p-md-5">
                        <h3 className="fw-bold mb-1">Tạo tài khoản</h3>
                        <p className="text-muted small mb-4">Đăng ký miễn phí, nhận ưu đãi ngay hôm nay!</p>
                        {error && <div className="alert alert-danger py-2">{error}</div>}
                        <form onSubmit={handleSubmit}>
                            <div className="row g-3">
                                <div className="col-12">
                                    <label className="form-label fw-semibold">Họ tên <span className="text-danger">*</span></label>
                                    <div className="input-group">
                                        <span className="input-group-text"><i className="bi bi-person"></i></span>
                                        <input name="fullName" className="form-control" placeholder="Nguyễn Văn A"
                                            value={form.fullName} onChange={handleChange} required />
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <label className="form-label fw-semibold">Email <span className="text-danger">*</span></label>
                                    <div className="input-group">
                                        <span className="input-group-text"><i className="bi bi-envelope"></i></span>
                                        <input name="email" type="email" className="form-control" placeholder="example@email.com"
                                            value={form.email} onChange={handleChange} required />
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <label className="form-label fw-semibold">Mật khẩu <span className="text-danger">*</span></label>
                                    <div className="input-group">
                                        <span className="input-group-text"><i className="bi bi-lock"></i></span>
                                        <input name="password" type="password" className="form-control" placeholder="••••••••"
                                            value={form.password} onChange={handleChange} required />
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <label className="form-label fw-semibold">Số điện thoại</label>
                                    <div className="input-group">
                                        <span className="input-group-text"><i className="bi bi-telephone"></i></span>
                                        <input name="phone" className="form-control" placeholder="0912 345 678"
                                            value={form.phone} onChange={handleChange} />
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <label className="form-label fw-semibold">Địa chỉ</label>
                                    <div className="input-group">
                                        <span className="input-group-text"><i className="bi bi-geo-alt"></i></span>
                                        <input name="address" className="form-control" placeholder="Số nhà, đường, quận..."
                                            value={form.address} onChange={handleChange} />
                                    </div>
                                </div>
                                <div className="col-12">
                                    <button type="submit" className="btn btn-accent w-100 py-2 fw-semibold" disabled={loading}>
                                        {loading
                                            ? <><span className="spinner-border spinner-border-sm me-2"></span>Đang đăng ký...</>
                                            : <><i className="bi bi-person-plus me-2"></i>Đăng ký</>}
                                    </button>
                                </div>
                            </div>
                        </form>
                        <hr className="my-3" />
                        <p className="text-center text-muted small mb-0">
                            Đã có tài khoản? <Link to="/login" className="fw-semibold">Đăng nhập →</Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
