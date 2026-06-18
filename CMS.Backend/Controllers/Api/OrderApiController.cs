using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using CMS.Data;
using CMS.Data.Entities;

namespace CMS.Backend.Controllers.Api
{
    [ApiController]
    [Route("api/Orders")]
    public class OrderApiController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public OrderApiController(ApplicationDbContext context)
        {
            _context = context;
        }

        // POST: api/Orders
        // Body: { customerId, notes, items: [{ productId, quantity }] }
        [HttpPost]
        public IActionResult CreateOrder([FromBody] CreateOrderDto dto)
        {
            if (dto.Items == null || dto.Items.Count == 0)
                return BadRequest(new { message = "Đơn hàng phải có ít nhất 1 sản phẩm." });

            var customerExists = _context.Customers.Any(c => c.Id == dto.CustomerId);
            if (!customerExists)
                return BadRequest(new { message = $"Khách hàng ID={dto.CustomerId} không tồn tại." });

            // Kiểm tra tồn kho trước khi tạo đơn
            foreach (var item in dto.Items)
            {
                var product = _context.Products.Find(item.ProductId);
                if (product == null)
                    return BadRequest(new { message = $"Sản phẩm ID={item.ProductId} không tồn tại." });
                if (product.StockQuantity < item.Quantity)
                    return BadRequest(new { message = $"Sản phẩm '{product.Name}' không đủ hàng (tồn: {product.StockQuantity}, yêu cầu: {item.Quantity})." });
            }

            using var transaction = _context.Database.BeginTransaction();
            try
            {
                var order = new Order
                {
                    CustomerId = dto.CustomerId,
                    Notes = dto.Notes,
                    OrderDate = DateTime.Now,
                    Status = 0
                };
                _context.Orders.Add(order);
                _context.SaveChanges();

                decimal total = 0;
                foreach (var item in dto.Items)
                {
                    var product = _context.Products.Find(item.ProductId)!;

                    var detail = new OrderDetail
                    {
                        OrderId = order.Id,
                        ProductId = item.ProductId,
                        Quantity = item.Quantity,
                        UnitPrice = product.Price
                    };
                    _context.OrderDetails.Add(detail);

                    // Trừ tồn kho
                    product.StockQuantity -= item.Quantity;
                    total += product.Price * item.Quantity;
                }

                _context.SaveChanges();
                transaction.Commit();

                return Ok(new
                {
                    message = "Đặt hàng thành công!",
                    orderId = order.Id,
                    total
                });
            }
            catch (Exception ex)
            {
                transaction.Rollback();
                return StatusCode(500, new { message = "Lỗi hệ thống: " + ex.Message });
            }
        }

        // GET: api/Orders/customer/5
        [HttpGet("customer/{customerId}")]
        public IActionResult GetByCustomer(int customerId)
        {
            var orders = _context.Orders
                .Where(o => o.CustomerId == customerId)
                .Include(o => o.OrderDetails)
                    .ThenInclude(od => od.Product)
                .OrderByDescending(o => o.OrderDate)
                .Select(o => new
                {
                    o.Id,
                    o.OrderDate,
                    o.Status,
                    StatusText = o.Status == 0 ? "Chờ duyệt" : o.Status == 1 ? "Đang giao" : "Hoàn thành",
                    o.Notes,
                    Items = o.OrderDetails!.Select(od => new
                    {
                        od.ProductId,
                        ProductName = od.Product != null ? od.Product.Name : "",
                        ProductImage = od.Product != null ? od.Product.ImageUrl : "",
                        od.Quantity,
                        od.UnitPrice,
                        SubTotal = od.Quantity * od.UnitPrice
                    }),
                    Total = o.OrderDetails!.Sum(od => od.Quantity * od.UnitPrice)
                })
                .ToList();

            return Ok(orders);
        }
    }

    public class CreateOrderDto
    {
        public int CustomerId { get; set; }
        public string? Notes { get; set; }
        public List<OrderItemDto> Items { get; set; } = new();
    }

    public class OrderItemDto
    {
        public int ProductId { get; set; }
        public int Quantity { get; set; }
    }
}
