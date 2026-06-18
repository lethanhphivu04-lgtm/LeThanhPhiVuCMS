using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using CMS.Data;
using CMS.Data.Entities;

namespace CMS.Backend.Controllers
{
    public class CategoryController : BaseController
    {
        private readonly ApplicationDbContext _context;

        public CategoryController(ApplicationDbContext context)
        {
            _context = context;
        }

        // ── READ: Danh sách ──────────────────────────────────────
        public IActionResult Index()
        {
            // Include posts so PostCount in views works correctly
            var data = _context.Categories
                               .Include(c => c.Posts)
                               .OrderBy(c => c.Id)
                               .ToList();
            return View(data);
        }

        // ── CREATE: Hiện form thêm mới (GET) ─────────────────────
        public IActionResult Create()
        {
            return View();
        }

        // ── CREATE: Xử lý lưu dữ liệu (POST) ────────────────────
        [HttpPost]
        public IActionResult Create(Category model)
        {
            if (ModelState.IsValid)
            {
                _context.Categories.Add(model);   // thêm vào bộ nhớ
                _context.SaveChanges();            // ghi xuống SQL
                TempData["Success"] = $"Đã thêm danh mục '{model.Name}' thành công!";
                return RedirectToAction("Index");
            }
            return View(model);
        }

        // ── EDIT: Hiện form sửa (GET) ─────────────────────────────
        public IActionResult Edit(int id)
        {
            var item = _context.Categories.Find(id);
            if (item == null) return NotFound();
            return View(item);
        }

        // ── EDIT: Xử lý lưu chỉnh sửa (POST) ────────────────────
        [HttpPost]
        public IActionResult Edit(Category model)
        {
            if (ModelState.IsValid)
            {
                _context.Categories.Update(model); // cập nhật bộ nhớ
                _context.SaveChanges();             // ghi xuống SQL
                TempData["Success"] = $"Đã cập nhật danh mục '{model.Name}'!";
                return RedirectToAction("Index");
            }
            return View(model);
        }

        // ── DELETE: Xóa bản ghi (POST) ───────────────────────────
        [HttpPost]
        public IActionResult Delete(int id)
        {
            var item = _context.Categories.Find(id);
            if (item != null)
            {
                _context.Categories.Remove(item); // đánh dấu xóa
                _context.SaveChanges();            // ghi xuống SQL
                TempData["Success"] = $"Đã xóa danh mục '{item.Name}'!";
            }
            return RedirectToAction("Index");
        }
    }
}
