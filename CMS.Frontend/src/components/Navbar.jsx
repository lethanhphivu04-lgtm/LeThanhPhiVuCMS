import { NavLink } from "react-router-dom";

const navStyle = {
    background: "#1e2a3a",
    padding: "0 24px",
    display: "flex",
    alignItems: "center",
    gap: "4px",
};

function Navbar() {
    const linkStyle = ({ isActive }) => ({
        padding: "14px 16px",
        border: "none",
        background: isActive ? "#2563eb" : "transparent",
        color: isActive ? "#fff" : "#adb5bd",
        textDecoration: "none",
        fontWeight: isActive ? "600" : "normal",
        fontSize: "14px",
        display: "inline-block",
    });

    return (
        <nav style={navStyle}>
            <span style={{
                color: "#4da3ff", fontWeight: "bold",
                fontSize: "18px", marginRight: "24px", padding: "14px 0"
            }}>
                CMS Frontend
            </span>
            <NavLink to="/" style={linkStyle}>🏠 Trang chủ</NavLink>
            <NavLink to="/category" style={linkStyle}>📁 Danh mục</NavLink>
            <NavLink to="/post" style={linkStyle}>📰 Bài viết</NavLink>
            <NavLink to="/product" style={linkStyle}>🛍️ Sản phẩm</NavLink>
        </nav>
    );
}

export default Navbar;
