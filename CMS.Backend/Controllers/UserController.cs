using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using CMS.Data;
using CMS.Data.Entities;

namespace CMS.Backend.Controllers
{
    // Chỉ Admin mới được quản lý người dùng
    public class UserController : BaseController
    {
        protected override string? RequiredRole => "Admin";

        private readonly ApplicationDbContext _context;

        public UserController(ApplicationDbContext context)
        {
            _context = context;
        }

        // ── READ: Danh sách thành viên ───────────────────────────
        public IActionResult Index()
        {
            var users = _context.Users.OrderBy(u => u.Id).ToList();
            return View(users);
        }

        // ── CREATE: Hiện form (GET) ──────────────────────────────
        public IActionResult Create()
        {
            return View();
        }

        // ── CREATE: Lưu thành viên mới (POST) ────────────────────
        [HttpPost]
        public IActionResult Create(User model)
        {
            // Kiểm tra trùng tên đăng nhập
            var checkExist = _context.Users.Any(u => u.Username == model.Username);
            if (checkExist)
            {
                ModelState.AddModelError("Username", "Tên đăng nhập này đã có người dùng!");
                return View(model);
            }

            if (!ModelState.IsValid)
                return View(model);

            _context.Users.Add(model);
            _context.SaveChanges();
            TempData["Success"] = $"Đã thêm thành viên '{model.Username}' thành công!";
            return RedirectToAction("Index");
        }

        // ── EDIT: Hiện form kèm dữ liệu cũ (GET) ─────────────────
        [HttpGet]
        public IActionResult Edit(int id)
        {
            var user = _context.Users.Find(id);
            if (user == null) return NotFound();
            return View(user);
        }

        // ── EDIT: Lưu thay đổi, giữ mật khẩu cũ nếu để trống (POST)
        [HttpPost]
        public IActionResult Edit(User model, string? NewPassword)
        {
            // 1. Đọc bản gốc (độc lập) để lấy lại mật khẩu cũ nếu cần
            var existingUser = _context.Users.AsNoTracking().FirstOrDefault(u => u.Id == model.Id);
            if (existingUser == null) return NotFound();

            // 2. Username không cho sửa → giữ nguyên giá trị gốc
            model.Username = existingUser.Username;

            // 3. Xử lý mật khẩu: nhập mới thì dùng mới, để trống thì giữ cũ
            if (!string.IsNullOrEmpty(NewPassword))
                model.PasswordHash = NewPassword; // Thực tế nên hash tại đây
            else
                model.PasswordHash = existingUser.PasswordHash;

            // 4. Cập nhật vào Database
            _context.Users.Update(model);
            _context.SaveChanges();
            TempData["Success"] = $"Đã cập nhật thành viên '{model.Username}'!";
            return RedirectToAction("Index");
        }

        // ── DELETE: Xóa thành viên ───────────────────────────────
        public IActionResult Delete(int id)
        {
            // Không cho tự xóa chính tài khoản đang đăng nhập
            var currentId = HttpContext.Session.GetInt32("AdminId");
            if (currentId == id)
            {
                TempData["Error"] = "Không thể xóa tài khoản đang đăng nhập!";
                return RedirectToAction("Index");
            }

            var user = _context.Users.Find(id);
            if (user != null)
            {
                _context.Users.Remove(user);
                _context.SaveChanges();
                TempData["Success"] = $"Đã xóa thành viên '{user.Username}'!";
            }
            return RedirectToAction("Index");
        }
    }
}
