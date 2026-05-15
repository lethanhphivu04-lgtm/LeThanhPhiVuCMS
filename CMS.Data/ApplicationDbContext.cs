// ============================================================
// FILE NÀY SẼ ĐƯỢC HOÀN THIỆN Ở BUỔI 2 (EF Core & Migration)
// ============================================================
// Tạm thời để placeholder để cấu trúc rõ ràng.
// Buổi 2 sẽ:
//   1. Cài NuGet: EF Core, EF Core SqlServer, EF Core Tools
//   2. Uncomment code dưới đây
//   3. Thêm Connection String vào appsettings.json
//   4. Chạy: Add-Migration InitialCreate -> Update-Database

/*
using Microsoft.EntityFrameworkCore;
using CMS.Data.Entities;

namespace CMS.Data
{
    public class ApplicationDbContext : DbContext
    {
        public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
            : base(options) { }

        // Mỗi DbSet tương ứng với một bảng trong SQL Server
        public DbSet<Category> Categories { get; set; }
        public DbSet<Post> Posts { get; set; }
        public DbSet<User> Users { get; set; }
        public DbSet<CategoryProduct> CategoriesProducts { get; set; }
        public DbSet<Product> Products { get; set; }
        public DbSet<Customer> Customers { get; set; }
        public DbSet<Order> Orders { get; set; }
        public DbSet<OrderDetail> OrderDetails { get; set; }
    }
}
*/
