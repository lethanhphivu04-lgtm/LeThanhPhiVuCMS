import { useState, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import API_BASE from "../config";

function Navbar() {
    const navigate = useNavigate();
    const [cartCount, setCartCount] = useState(0);
    const [customer, setCustomer] = useState(null);
    const [menuOpen, setMenuOpen] = useState(false);
    const [categories, setCategories] = useState([]);
    const [scrolled, setScrolled] = useState(false);

    const refreshCart = () => {
        const cart = JSON.parse(localStorage.getItem("cart") || "[]");
        setCartCount(cart.reduce((sum, i) => sum + i.quantity, 0));
    };
    const refreshCustomer = () => setCustomer(JSON.parse(localStorage.getItem("customer") || "null"));

    useEffect(() => {
        refreshCart(); refreshCustomer();
        fetch(`${API_BASE}/api/CategoriesProducts`).then(r => r.json()).then(setCategories).catch(() => {});
        const onScroll = () => setScrolled(window.scrollY > 10);
        onScroll();
        window.addEventListener("scroll", onScroll);
        window.addEventListener("cartUpdated", refreshCart);
        window.addEventListener("customerUpdated", refreshCustomer);
        return () => {
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("cartUpdated", refreshCart);
            window.removeEventListener("customerUpdated", refreshCustomer);
        };
    }, []);

    const handleLogout = () => {
        localStorage.removeItem("customer");
        window.dispatchEvent(new Event("customerUpdated"));
        navigate("/");
    };

    const link = ({ isActive }) =>
        "nav-link px-3 fw-semibold link-underline " + (isActive ? "text-dark" : "text-dark opacity-75");

    return (
        <>
            {/* Announcement marquee */}
            <div className="marquee text-white" style={{ background: "var(--ink)", fontSize: 12.5, padding: "7px 0", letterSpacing: ".05em" }}>
                <div className="marquee__track">
                    {Array.from({ length: 2 }).map((_, k) => (
                        <span key={k} className="d-inline-flex" style={{ gap: "3rem" }}>
                            <span>✦ MIỄN PHÍ VẬN CHUYỂN cho đơn từ 500.000₫</span>
                            <span>✦ SUMMER SALE — giảm đến 50%</span>
                            <span>✦ Đổi trả miễn phí trong 30 ngày</span>
                            <span>✦ Hàng chính hãng 100%</span>
                        </span>
                    ))}
                </div>
            </div>

            <nav className={`navbar navbar-expand-lg sticky-top ${scrolled ? "glass shadow-sm" : ""}`}
                 style={{ transition: "all .3s ease", background: scrolled ? undefined : "var(--paper)", zIndex: 1030 }}>
                <div className="container-fluid px-3 px-lg-4">
                    {/* Brand */}
                    <NavLink to="/" className="navbar-brand fw-bold d-flex align-items-center gap-2" style={{ letterSpacing: ".22em" }}>
                        <span className="d-grid" style={{ width: 34, height: 34, borderRadius: 10, background: "var(--ink)", color: "#fff", placeItems: "center", fontSize: 16, letterSpacing: 0 }}>L</span>
                        <span style={{ fontFamily: "Sora, sans-serif", fontWeight: 800 }}>LUXE</span>
                    </NavLink>

                    <button className="navbar-toggler border-0" onClick={() => setMenuOpen(!menuOpen)}>
                        <i className="bi bi-list fs-3"></i>
                    </button>

                    <div className={`collapse navbar-collapse ${menuOpen ? "show" : ""}`}>
                        <ul className="navbar-nav mx-auto align-items-lg-center">
                            <li className="nav-item"><NavLink to="/" className={link} end>Trang chủ</NavLink></li>
                            <li className="nav-item"><NavLink to="/shop" className={link}>Cửa hàng</NavLink></li>

                            {/* Dropdown danh mục */}
                            {categories.length > 0 && (
                                <li className="nav-item dropdown">
                                    <span className="nav-link px-3 fw-semibold text-dark opacity-75" style={{ cursor: "pointer" }}
                                          data-bs-toggle="dropdown" role="button">
                                        Danh mục <i className="bi bi-chevron-down ms-1" style={{ fontSize: 11 }}></i>
                                    </span>
                                    <ul className="dropdown-menu border-0 shadow" style={{ borderRadius: 14 }}>
                                        <li><NavLink to="/shop" className="dropdown-item py-2">Tất cả sản phẩm</NavLink></li>
                                        <li><hr className="dropdown-divider" /></li>
                                        {categories.map(c => (
                                            <li key={c.id}><NavLink to={`/shop?cat=${c.id}`} className="dropdown-item py-2">{c.name}</NavLink></li>
                                        ))}
                                    </ul>
                                </li>
                            )}

                            <li className="nav-item"><NavLink to="/post" className={link}>Tin tức</NavLink></li>
                            {customer && <li className="nav-item"><NavLink to="/my-orders" className={link}>Đơn hàng</NavLink></li>}
                        </ul>

                        {/* Hành động phải */}
                        <ul className="navbar-nav align-items-lg-center gap-1">
                            <li className="nav-item">
                                <NavLink to="/cart" className="nav-link px-2 position-relative text-dark">
                                    <i className="bi bi-bag fs-5"></i>
                                    {cartCount > 0 && (
                                        <span className="position-absolute translate-middle badge rounded-pill text-white"
                                              style={{ top: 6, left: "75%", background: "var(--accent)", fontSize: 10 }}>
                                            {cartCount}
                                        </span>
                                    )}
                                </NavLink>
                            </li>

                            {customer ? (
                                <li className="nav-item dropdown">
                                    <span className="nav-link px-2 d-flex align-items-center gap-2 text-dark" style={{ cursor: "pointer" }}
                                          data-bs-toggle="dropdown" role="button">
                                        <span className="rounded-circle d-grid" style={{ width: 32, height: 32, background: "var(--ink)", color: "#fff", placeItems: "center", fontWeight: 700, fontSize: 13 }}>
                                            {customer.fullName?.charAt(0).toUpperCase()}
                                        </span>
                                        <span className="d-none d-lg-inline fw-semibold" style={{ fontSize: 14 }}>{customer.fullName?.split(" ").slice(-1)}</span>
                                    </span>
                                    <ul className="dropdown-menu dropdown-menu-end border-0 shadow" style={{ borderRadius: 14 }}>
                                        <li className="px-3 py-2 small text-muted">Xin chào,<br /><strong className="text-dark">{customer.fullName}</strong></li>
                                        <li><hr className="dropdown-divider" /></li>
                                        <li><NavLink to="/my-orders" className="dropdown-item py-2"><i className="bi bi-box-seam me-2"></i>Đơn hàng của tôi</NavLink></li>
                                        <li><button className="dropdown-item py-2 text-danger" onClick={handleLogout}><i className="bi bi-box-arrow-right me-2"></i>Đăng xuất</button></li>
                                    </ul>
                                </li>
                            ) : (
                                <>
                                    <li className="nav-item"><NavLink to="/login" className="nav-link px-3 fw-semibold text-dark">Đăng nhập</NavLink></li>
                                    <li className="nav-item"><NavLink to="/register" className="btn btn-luxe btn-sm ms-1">Đăng ký</NavLink></li>
                                </>
                            )}
                        </ul>
                    </div>
                </div>
            </nav>
        </>
    );
}

export default Navbar;
