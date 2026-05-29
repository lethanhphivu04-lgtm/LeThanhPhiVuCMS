using Microsoft.AspNetCore.Mvc;
using CMS.Data;
using CMS.Backend.ViewModels;

namespace CMS.Backend.Controllers
{
    public class AuthController : Controller
    {
        private readonly ApplicationDbContext _context;

        public AuthController(ApplicationDbContext context)
        {
            _context = context;
        }

        // GET: /Auth/Login
        public IActionResult Login()
        {
            // N?u ?ã ??ng nh?p r?i thì v? trang ch?
            if (HttpContext.Session.GetString("AdminName") != null)
                return RedirectToAction("Index", "Home");

            return View();
        }

        // POST: /Auth/Login
        [HttpPost]
        public IActionResult Login(LoginViewModel model)
        {
            if (!ModelState.IsValid)
                return View(model);

            // Tìm user trong DB kh?p username + password
            var user = _context.Users.FirstOrDefault(u =>
                u.Username == model.Username &&
                u.PasswordHash == model.Password);

            if (user == null)
            {
                ModelState.AddModelError("", "Tên ??ng nh?p ho?c m?t kh?u không ?úng!");
                return View(model);
            }

            // L?u thông tin vào Session
            HttpContext.Session.SetString("AdminName", user.FullName);
            HttpContext.Session.SetString("AdminRole", user.Role);
            HttpContext.Session.SetInt32("AdminId", user.Id);

            TempData["Success"] = $"Chào m?ng {user.FullName}!";
            return RedirectToAction("Index", "Home");
        }

        // GET: /Auth/Logout
        public IActionResult Logout()
        {
            HttpContext.Session.Clear();
            TempData["Success"] = "?ã ??ng xu?t thành công!";
            return RedirectToAction("Login");
        }
    }
}
