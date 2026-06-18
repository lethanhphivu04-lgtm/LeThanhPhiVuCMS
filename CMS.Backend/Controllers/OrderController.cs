using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using CMS.Data;

namespace CMS.Backend.Controllers
{
    public class OrderController : BaseController
    {
        private readonly ApplicationDbContext _context;

        public OrderController(ApplicationDbContext context)
        {
            _context = context;
        }

        public IActionResult Index()
        {
            var orders = _context.Orders
                                 .Include(o => o.Customer)
                                 .Include(o => o.OrderDetails)
                                 .OrderByDescending(o => o.OrderDate)
                                 .ToList();
            return View(orders);
        }

        // POST: /Order/UpdateStatus
        [HttpPost]
        public IActionResult UpdateStatus(int id, int status)
        {
            var order = _context.Orders.Find(id);
            if (order == null) return NotFound();

            order.Status = status;
            _context.SaveChanges();

            string[] labels = { "Chờ duyệt", "Đang giao", "Hoàn thành" };
            TempData["Success"] = $"Đơn #{id} đã chuyển sang: {labels[status]}";
            return RedirectToAction("Index");
        }

        // POST: /Order/Delete
        [HttpPost]
        public IActionResult Delete(int id)
        {
            var order = _context.Orders
                                .Include(o => o.OrderDetails)
                                .FirstOrDefault(o => o.Id == id);
            if (order != null)
            {
                _context.OrderDetails.RemoveRange(order.OrderDetails!);
                _context.Orders.Remove(order);
                _context.SaveChanges();
                TempData["Success"] = $"Đã xóa đơn hàng #{id}!";
            }
            return RedirectToAction("Index");
        }
    }
}
