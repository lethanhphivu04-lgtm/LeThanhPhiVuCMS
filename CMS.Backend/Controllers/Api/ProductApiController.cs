using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using CMS.Data;
using CMS.Data.Entities;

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
                                   p.Id, p.Name, p.Description,
                                   p.Price, p.StockQuantity, p.ImageUrl,
                                   p.CategoryProductId,
                                   CategoryName = p.CategoryProduct != null ? p.CategoryProduct.Name : ""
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
                return NotFound(new { message = $"Không tìm thấy sản phẩm ID={id}" });

            return Ok(new
            {
                item.Id, item.Name, item.Description,
                item.Price, item.StockQuantity, item.ImageUrl,
                item.CategoryProductId,
                CategoryName = item.CategoryProduct?.Name
            });
        }

        // GET: api/products/category/3
        [HttpGet("category/{categoryProductId}")]
        public IActionResult GetByCategory(int categoryProductId)
        {
            var data = _context.Products
                               .Include(p => p.CategoryProduct)
                               .Where(p => p.CategoryProductId == categoryProductId)
                               .OrderBy(p => p.Name)
                               .Select(p => new
                               {
                                   p.Id, p.Name, p.Description,
                                   p.Price, p.StockQuantity, p.ImageUrl,
                                   p.CategoryProductId,
                                   CategoryName = p.CategoryProduct != null ? p.CategoryProduct.Name : ""
                               })
                               .ToList();
            return Ok(data);
        }

        // POST: api/products
        [HttpPost]
        public IActionResult Create([FromBody] ProductDto dto)
        {
            if (string.IsNullOrWhiteSpace(dto.Name))
                return BadRequest(new { message = "Tên sản phẩm không được để trống." });

            var product = new Product
            {
                Name = dto.Name,
                Description = dto.Description,
                Price = dto.Price,
                StockQuantity = dto.StockQuantity,
                ImageUrl = dto.ImageUrl,
                CategoryProductId = dto.CategoryProductId
            };

            _context.Products.Add(product);
            _context.SaveChanges();

            return CreatedAtAction(nameof(GetById), new { id = product.Id },
                new { message = "Tạo thành công", data = new { product.Id, product.Name } });
        }

        // PUT: api/products/5
        [HttpPut("{id}")]
        public IActionResult Update(int id, [FromBody] ProductDto dto)
        {
            var product = _context.Products.Find(id);
            if (product == null)
                return NotFound(new { message = $"Không tìm thấy sản phẩm ID={id}" });

            product.Name = dto.Name;
            product.Description = dto.Description;
            product.Price = dto.Price;
            product.StockQuantity = dto.StockQuantity;
            product.ImageUrl = dto.ImageUrl;
            product.CategoryProductId = dto.CategoryProductId;

            _context.SaveChanges();
            return Ok(new { message = "Cập nhật thành công" });
        }

        // DELETE: api/products/5
        [HttpDelete("{id}")]
        public IActionResult Delete(int id)
        {
            var product = _context.Products.Find(id);
            if (product == null)
                return NotFound(new { message = $"Không tìm thấy sản phẩm ID={id}" });

            _context.Products.Remove(product);
            _context.SaveChanges();
            return Ok(new { message = $"Đã xóa '{product.Name}'" });
        }
    }

    public class ProductDto
    {
        public string Name { get; set; } = string.Empty;
        public string? Description { get; set; }
        public decimal Price { get; set; }
        public int StockQuantity { get; set; }
        public string? ImageUrl { get; set; }
        public int CategoryProductId { get; set; }
    }
}
