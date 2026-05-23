using Microsoft.AspNetCore.Mvc;
using CMS.Data.Entities;

namespace CMS.Backend.Controllers
{
    // MVC Controller: kế thừa Controller (không phải ControllerBase)
    // để có thể trả về View (giao diện HTML)
    public class CategoryController : Controller
    {
        public IActionResult Index()
        {
            // ── Buổi 1: Dữ liệu mẫu trực tiếp trong code ──────
            // Buổi 2 sẽ thay bằng: var list = _context.Categories.ToList();
            var list = new List<Category>
            {
                new Category { Id = 1, Name = "Tin Công Nghệ",  Description = "Review Laptop, AI" },
                new Category { Id = 2, Name = "Giáo Dục",       Description = "Thông tin tuyển sinh" },
                new Category { Id = 3, Name = "Thể Thao",       Description = "Bóng đá, Tennis..." },
            };

            // Gửi danh sách này sang View để hiển thị
            return View(list);
        }
    }
}
