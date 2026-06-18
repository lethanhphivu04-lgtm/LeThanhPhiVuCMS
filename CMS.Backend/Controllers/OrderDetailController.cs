using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using CMS.Data;

namespace CMS.Backend.Controllers
{
    public class OrderDetailController : BaseController
    {
        private readonly ApplicationDbContext _context;

        public OrderDetailController(ApplicationDbContext context)
        {
            _context = context;
        }

        public IActionResult Index()
        {
            var details = _context.OrderDetails
                                  .Include(od => od.Order)
                                      .ThenInclude(o => o!.Customer)
                                  .Include(od => od.Product)
                                  .OrderBy(od => od.OrderId)
                                  .ToList();
            return View(details);
        }
    }
}
