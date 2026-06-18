import { useState, useEffect } from "react";
import API_BASE from "../config";

export default function CategoryMenu({ selectedId, onSelect }) {
    const [categories, setCategories] = useState([]);

    useEffect(() => {
        fetch(`${API_BASE}/api/CategoriesProducts`)
            .then((r) => r.json())
            .then(setCategories)
            .catch(() => {});
    }, []);

    return (
        <div className="mb-3">
            <h6 className="text-uppercase text-muted mb-2" style={{ fontSize: 12, letterSpacing: 1 }}>
                Danh mục
            </h6>
            <div className="d-flex flex-wrap gap-2">
                <button
                    className={`btn btn-sm ${selectedId === null ? "btn-dark" : "btn-outline-secondary"}`}
                    onClick={() => onSelect(null)}
                >
                    Tất cả
                </button>
                {categories.map((c) => (
                    <button
                        key={c.id}
                        className={`btn btn-sm ${selectedId === c.id ? "btn-dark" : "btn-outline-secondary"}`}
                        onClick={() => onSelect(c.id)}
                    >
                        {c.name}
                    </button>
                ))}
            </div>
        </div>
    );
}
