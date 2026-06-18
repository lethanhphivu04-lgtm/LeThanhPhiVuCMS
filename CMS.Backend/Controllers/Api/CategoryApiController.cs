using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using CMS.Data;
using CMS.Data.Entities;

namespace CMS.Backend.Controllers.Api
{
    [ApiController]
    [Route("api/categories")]
    public class CategoryApiController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public CategoryApiController(ApplicationDbContext context)
        {
            _context = context;
        }

        // GET: api/categories
        [HttpGet]
        public IActionResult GetAll()
        {
            var data = _context.Categories
                               .OrderBy(c => c.Id)
                               .Select(c => new
                               {
                                   c.Id,
                                   c.Name,
                                   c.Description,
                                   PostCount = c.Posts != null ? c.Posts.Count : 0
                               })
                               .ToList();

            return Ok(data);
        }

        // GET: api/categories/5
        [HttpGet("{id}")]
        public IActionResult GetById(int id)
        {
            var item = _context.Categories
                               .Include(c => c.Posts)
                               .FirstOrDefault(c => c.Id == id);

            if (item == null)
                return NotFound(new { message = $"Không tìm thấy danh mục ID={id}" });

            return Ok(new
            {
                item.Id,
                item.Name,
                item.Description,
                Posts = item.Posts?.Select(p => new
                {
                    p.Id,
                    p.Title,
                    p.CreatedDate
                })
            });
        }

        // POST: api/categories
        [HttpPost]
        public IActionResult Create([FromBody] Category model)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            _context.Categories.Add(model);
            _context.SaveChanges();

            return CreatedAtAction(nameof(GetById),
                new { id = model.Id },
                new { message = "Tạo thành công", data = model });
        }

        // PUT: api/categories/5
        [HttpPut("{id}")]
        public IActionResult Update(int id, [FromBody] Category model)
        {
            if (id != model.Id)
                return BadRequest(new { message = "ID không khớp" });

            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            var exists = _context.Categories.Any(c => c.Id == id);
            if (!exists)
                return NotFound(new { message = $"Không tìm thấy danh mục ID={id}" });

            _context.Categories.Update(model);
            _context.SaveChanges();

            return Ok(new { message = "Cập nhật thành công", data = model });
        }

        // DELETE: api/categories/5
        [HttpDelete("{id}")]
        public IActionResult Delete(int id)
        {
            var item = _context.Categories.Find(id);
            if (item == null)
                return NotFound(new { message = $"Không tìm thấy danh mục ID={id}" });

            _context.Categories.Remove(item);
            _context.SaveChanges();

            return Ok(new { message = $"Đã xóa danh mục '{item.Name}'" });
        }
    }
}
