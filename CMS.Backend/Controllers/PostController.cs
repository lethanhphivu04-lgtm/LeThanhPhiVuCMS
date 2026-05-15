using Microsoft.AspNetCore.Mvc;
using CMS.Data.Entities;

namespace CMS.Backend.Controllers
{
    // Thử thách 1 trong tài liệu: Quản lý bài viết (Post)
    public class PostController : Controller
    {
        public IActionResult Index()
        {
            var list = new List<Post>
            {
                new Post
                {
                    Id = 1,
                    Title = "Lộ trình học ASP.NET Core từ A đến Z",
                    Content = "Hướng dẫn chi tiết từng bước học ASP.NET Core...",
                    ImageUrl = "/images/aspnet.jpg",
                    CreatedDate = DateTime.Now.AddDays(-5),
                    CategoryId = 1
                },
                new Post
                {
                    Id = 2,
                    Title = "Cài đặt ReactJS và tích hợp với .NET",
                    Content = "Hướng dẫn cài Node.js và tạo project React...",
                    ImageUrl = "/images/react.jpg",
                    CreatedDate = DateTime.Now.AddDays(-2),
                    CategoryId = 1
                },
                new Post
                {
                    Id = 3,
                    Title = "Thông tin tuyển sinh Đại học 2025",
                    Content = "Các trường top đầu công bố điểm chuẩn...",
                    ImageUrl = "/images/edu.jpg",
                    CreatedDate = DateTime.Now,
                    CategoryId = 2
                },
            };

            return View(list);
        }
    }
}
