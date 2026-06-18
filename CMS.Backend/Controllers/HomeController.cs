using Microsoft.AspNetCore.Mvc;
using CMS.Data;

namespace CMS.Backend.Controllers
{
    public class HomeController : BaseController
    {
        private readonly ApplicationDbContext _context;

        public HomeController(ApplicationDbContext context)
        {
            _context = context;
        }

        public IActionResult Index()
        {
            ViewBag.CategoryCount  = _context.Categories.Count();
            ViewBag.PostCount      = _context.Posts.Count();
            ViewBag.ProductCount   = _context.Products.Count();
            ViewBag.CustomerCount  = _context.Customers.Count();
            ViewBag.OrderCount     = _context.Orders.Count();
            ViewBag.PendingOrders  = _context.Orders.Count(o => o.Status == 0);
            return View();
        }

        public IActionResult Privacy()
        {
            return View();
        }
    }
}