using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using CMS.Data;
using CMS.Data.Entities;

namespace CMS.Backend.Controllers
{
    public class ProductController : BaseController
    {
        private readonly ApplicationDbContext _context;

        public ProductController(ApplicationDbContext context)
        {
            _context = context;
        }

        public IActionResult Index()
        {
            var products = _context.Products
                                   .Include(p => p.CategoryProduct)
                                   .OrderBy(p => p.CategoryProductId)
                                   .ThenBy(p => p.Name)
                                   .ToList();
            return View(products);
        }

        public IActionResult Create()
        {
            ViewBag.Categories = _context.CategoriesProducts.OrderBy(c => c.Name).ToList();
            return View();
        }

        [HttpPost]
        public IActionResult Create(Product model)
        {
            if (ModelState.IsValid)
            {
                _context.Products.Add(model);
                _context.SaveChanges();
                TempData["Success"] = $"Đã thêm sản phẩm '{model.Name}' thành công!";
                return RedirectToAction("Index");
            }
            ViewBag.Categories = _context.CategoriesProducts.OrderBy(c => c.Name).ToList();
            return View(model);
        }

        public IActionResult Edit(int id)
        {
            var item = _context.Products.Find(id);
            if (item == null) return NotFound();
            ViewBag.Categories = _context.CategoriesProducts.OrderBy(c => c.Name).ToList();
            return View(item);
        }

        [HttpPost]
        public IActionResult Edit(Product model)
        {
            if (ModelState.IsValid)
            {
                _context.Products.Update(model);
                _context.SaveChanges();
                TempData["Success"] = $"Đã cập nhật sản phẩm '{model.Name}'!";
                return RedirectToAction("Index");
            }
            ViewBag.Categories = _context.CategoriesProducts.OrderBy(c => c.Name).ToList();
            return View(model);
        }

        [HttpPost]
        public IActionResult Delete(int id)
        {
            var item = _context.Products.Find(id);
            if (item != null)
            {
                _context.Products.Remove(item);
                _context.SaveChanges();
                TempData["Success"] = $"Đã xóa sản phẩm '{item.Name}'!";
            }
            return RedirectToAction("Index");
        }
    }
}
