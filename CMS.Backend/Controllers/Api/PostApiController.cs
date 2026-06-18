using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using CMS.Data;
using CMS.Data.Entities;

namespace CMS.Backend.Controllers.Api
{
    [ApiController]
    [Route("api/posts")]
    public class PostApiController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public PostApiController(ApplicationDbContext context)
        {
            _context = context;
        }

        // GET: api/posts
        [HttpGet]
        public IActionResult GetAll()
        {
            var data = _context.Posts
                               .Include(p => p.Category)
                               .OrderByDescending(p => p.CreatedDate)
                               .Select(p => new
                               {
                                   p.Id,
                                   p.Title,
                                   p.Content,
                                   p.ImageUrl,
                                   p.CreatedDate,
                                   p.CategoryId,
                                   CategoryName = p.Category != null ? p.Category.Name : ""
                               })
                               .ToList();

            return Ok(data);
        }

        // GET: api/posts/5
        [HttpGet("{id}")]
        public IActionResult GetById(int id)
        {
            var post = _context.Posts
                               .Include(p => p.Category)
                               .FirstOrDefault(p => p.Id == id);

            if (post == null)
                return NotFound(new { message = $"Không tìm thấy bài viết ID={id}" });

            return Ok(new
            {
                post.Id,
                post.Title,
                post.Content,
                post.ImageUrl,
                post.CreatedDate,
                post.CategoryId,
                CategoryName = post.Category?.Name
            });
        }

        // GET: api/posts/by-category/5
        [HttpGet("by-category/{categoryId}")]
        public IActionResult GetByCategory(int categoryId)
        {
            var posts = _context.Posts
                                .Include(p => p.Category)
                                .Where(p => p.CategoryId == categoryId)
                                .OrderByDescending(p => p.CreatedDate)
                                .Select(p => new
                                {
                                    p.Id,
                                    p.Title,
                                    p.ImageUrl,
                                    p.CreatedDate,
                                    CategoryName = p.Category != null ? p.Category.Name : ""
                                })
                                .ToList();

            return Ok(posts);
        }

        // POST: api/posts
        [HttpPost]
        public IActionResult Create([FromBody] Post model)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            model.CreatedDate = DateTime.Now;
            _context.Posts.Add(model);
            _context.SaveChanges();

            return CreatedAtAction(nameof(GetById),
                new { id = model.Id },
                new { message = "Tạo bài viết thành công", data = model });
        }

        // PUT: api/posts/5
        [HttpPut("{id}")]
        public IActionResult Update(int id, [FromBody] Post model)
        {
            if (id != model.Id)
                return BadRequest(new { message = "ID không khớp" });

            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            var exists = _context.Posts.Any(p => p.Id == id);
            if (!exists)
                return NotFound(new { message = $"Không tìm thấy bài viết ID={id}" });

            _context.Posts.Update(model);
            _context.SaveChanges();

            return Ok(new { message = "Cập nhật thành công", data = model });
        }

        // DELETE: api/posts/5
        [HttpDelete("{id}")]
        public IActionResult Delete(int id)
        {
            var post = _context.Posts.Find(id);
            if (post == null)
                return NotFound(new { message = $"Không tìm thấy bài viết ID={id}" });

            _context.Posts.Remove(post);
            _context.SaveChanges();

            return Ok(new { message = $"Đã xóa bài viết '{post.Title}'" });
        }
    }
}
