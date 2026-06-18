import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import API_BASE from "../config";
import ProductGrid from "../components/ProductGrid";
import Loading from "../components/Loading";

const SORT_OPTIONS = [
    { value: "default", label: "Mặc định" },
    { value: "price-asc", label: "Giá: Thấp → Cao" },
    { value: "price-desc", label: "Giá: Cao → Thấp" },
    { value: "name", label: "Tên A → Z" },
];

export default function Shop() {
    const [searchParams, setSearchParams] = useSearchParams();
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedCat, setSelectedCat] = useState(searchParams.get("cat") ? Number(searchParams.get("cat")) : null);
    const [search, setSearch] = useState("");
    const [sort, setSort] = useState("default");
    const [priceMax, setPriceMax] = useState("");

    useEffect(() => {
        fetch(`${API_BASE}/api/CategoriesProducts`).then(r => r.json()).then(setCategories).catch(() => {});
    }, []);

    useEffect(() => {
        setLoading(true);
        const url = selectedCat
            ? `${API_BASE}/api/products/category/${selectedCat}`
            : `${API_BASE}/api/products`;
        fetch(url).then(r => r.json()).then(setProducts).catch(() => setProducts([])).finally(() => setLoading(false));
    }, [selectedCat]);

    const pickCat = (id) => {
        setSelectedCat(id);
        setSearchParams(id ? { cat: String(id) } : {});
    };

    let filtered = products.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));
    if (priceMax) filtered = filtered.filter(p => p.price <= Number(priceMax));
    filtered = [...filtered].sort((a, b) => {
        if (sort === "price-asc") return a.price - b.price;
        if (sort === "price-desc") return b.price - a.price;
        if (sort === "name") return a.name.localeCompare(b.name);
        return 0;
    });

    const activeName = selectedCat ? categories.find(c => c.id === selectedCat)?.name : "Tất cả sản phẩm";

    return (
        <div>
            {/* Page header */}
            <div className="text-center mb-4">
                <div className="eyebrow">Cửa hàng</div>
                <h1 className="section-title mt-1">{activeName}</h1>
                <p className="text-muted mb-0">{filtered.length} sản phẩm</p>
            </div>

            {/* Pill categories */}
            <div className="d-flex flex-wrap gap-2 justify-content-center mb-4">
                <button className={`pill ${!selectedCat ? "active" : ""}`} onClick={() => pickCat(null)}>Tất cả</button>
                {categories.map(c => (
                    <button key={c.id} className={`pill ${selectedCat === c.id ? "active" : ""}`} onClick={() => pickCat(c.id)}>
                        {c.name}
                    </button>
                ))}
            </div>

            {/* Toolbar */}
            <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
                <div className="position-relative" style={{ maxWidth: 280, flex: "1 1 220px" }}>
                    <i className="bi bi-search position-absolute" style={{ left: 14, top: 11, color: "#9b9389" }}></i>
                    <input className="form-control ps-5" style={{ borderRadius: 999 }} placeholder="Tìm sản phẩm..."
                           value={search} onChange={e => setSearch(e.target.value)} />
                </div>
                <div className="d-flex gap-2 align-items-center">
                    <select className="form-select" style={{ width: 190, borderRadius: 999 }} value={sort} onChange={e => setSort(e.target.value)}>
                        {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
                    </select>
                </div>
            </div>

            {/* Price filter */}
            <div className="d-flex align-items-center gap-3 mb-4 flex-wrap">
                <span className="small text-muted">Giá tối đa:</span>
                <input type="range" className="form-range" style={{ maxWidth: 240 }} min="0" max="2000000" step="100000"
                       value={priceMax || 2000000}
                       onChange={e => setPriceMax(e.target.value === "2000000" ? "" : e.target.value)} />
                <span className="badge-soft">{priceMax ? Number(priceMax).toLocaleString("vi-VN") + " ₫" : "Tất cả mức giá"}</span>
                {priceMax && <button className="btn btn-sm btn-ghost py-1" onClick={() => setPriceMax("")}>Xóa lọc</button>}
            </div>

            {loading ? <Loading /> : <ProductGrid products={filtered} />}
        </div>
    );
}
