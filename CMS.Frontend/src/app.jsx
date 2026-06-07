import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import CategoryPage from "./pages/CategoryPage";
import CategoryForm from "./pages/CategoryForm";
import PostPage from "./pages/PostPage";
import ProductPage from "./pages/ProductPage";

function App() {
    return (
        <BrowserRouter>
            <Navbar />
            <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "24px" }}>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/category" element={<CategoryPage />} />
                    <Route path="/category/create" element={<CategoryForm />} />
                    <Route path="/category/edit/:id" element={<CategoryForm />} />
                    <Route path="/post" element={<PostPage />} />
                    <Route path="/product" element={<ProductPage />} />
                </Routes>
            </div>
        </BrowserRouter>
    );
}

export default App;