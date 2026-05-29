using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using CMS.Data;

namespace CMS.Backend.Controllers.Api
{
    [ApiController]
    [Route("api/products")]
    public class ProductApiController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public ProductApiController(ApplicationDbContext context)
        {
            _context = context;
        }

        // GET: api/products
        [HttpGet]
        public IActionResult GetAll()
        {
            var data = _context.Products
                               .Include(p => p.CategoryProduct)
                               .OrderBy(p => p.Name)
                               .Select(p => new
                               {
                                   p.Id,
                                   p.Name,
                                   p.Description,
                                   p.Price,
                                   p.StockQuantity,
                                   p.ImageUrl,
                                   p.CategoryProductId,
                                   CategoryName = p.CategoryProduct != null
                                       ? p.CategoryProduct.Name : ""
                               })
                               .ToList();

            return Ok(data);
        }

        // GET: api/products/5
        [HttpGet("{id}")]
        public IActionResult GetById(int id)
        {
            var item = _context.Products
                               .Include(p => p.CategoryProduct)
                               .FirstOrDefault(p => p.Id == id);

            if (item == null)
                return NotFound(new { message = $"Không tìm th?y s?n ph?m ID={id}" });

            return Ok(new
            {
                item.Id,
                item.Name,
                item.Description,
                item.Price,
                item.StockQuantity,
                item.ImageUrl,
                item.CategoryProductId,
                CategoryName = item.CategoryProduct?.Name
            });
        }
    }
}
