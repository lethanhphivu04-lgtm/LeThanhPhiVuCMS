using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using CMS.Data;

namespace CMS.Backend.Controllers.Api
{
    [ApiController]
    [Route("api/CategoriesProducts")]
    public class CategoryProductApiController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public CategoryProductApiController(ApplicationDbContext context)
        {
            _context = context;
        }

        // GET: api/CategoriesProducts
        [HttpGet]
        public IActionResult GetAll()
        {
            var data = _context.CategoriesProducts
                               .OrderBy(c => c.Name)
                               .Select(c => new
                               {
                                   c.Id,
                                   c.Name,
                                   c.Description,
                                   ProductCount = c.Products != null ? c.Products.Count : 0
                               })
                               .ToList();

            return Ok(data);
        }

        // GET: api/CategoriesProducts/5
        [HttpGet("{id}")]
        public IActionResult GetById(int id)
        {
            var item = _context.CategoriesProducts
                               .Include(c => c.Products)
                               .FirstOrDefault(c => c.Id == id);

            if (item == null)
                return NotFound(new { message = $"Không tìm thấy danh mục ID={id}" });

            return Ok(new
            {
                item.Id,
                item.Name,
                item.Description,
                Products = item.Products?.Select(p => new
                {
                    p.Id,
                    p.Name,
                    p.Price,
                    p.ImageUrl
                })
            });
        }
    }
}
