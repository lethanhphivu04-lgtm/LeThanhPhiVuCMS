using Microsoft.AspNetCore.Mvc;
using CMS.Data.Entities;

namespace CMS.Backend.Controllers
{
    // Thử thách 2 trong tài liệu: Quản lý người dùng (User)
    public class UserController : Controller
    {
        public IActionResult Index()
        {
            var list = new List<User>
            {
                new User { Id = 1, Username = "admin",   FullName = "Nguyễn Văn Admin",  Role = "Admin" },
                new User { Id = 2, Username = "editor1", FullName = "Trần Thị Biên Tập", Role = "Editor" },
            };

            return View(list);
        }
    }
}
