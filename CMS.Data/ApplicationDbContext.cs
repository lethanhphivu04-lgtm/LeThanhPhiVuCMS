// ============================================================
// FILE NÀY SẼ ĐƯỢC HOÀN THIỆN Ở BUỔI 2 (EF Core & Migration)
// ============================================================
// Tạm thời để placeholder để cấu trúc rõ ràng.
// Buổi 2 sẽ:
//   1. Cài NuGet: EF Core, EF Core SqlServer, EF Core Tools
//   2. Uncomment code dưới đây
//   3. Thêm Connection String vào appsettings.json
//   4. Chạy: Add-Migration InitialCreate -> Update-Database

using Microsoft.EntityFrameworkCore;
using CMS.Data.Entities;

namespace CMS.Data
{
    public class ApplicationDbContext : DbContext
    {
        public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
            : base(options) { }

        public DbSet<Category> Categories { get; set; }
        public DbSet<Post> Posts { get; set; }
        public DbSet<User> Users { get; set; }
        public DbSet<CategoryProduct> CategoriesProducts { get; set; }
        public DbSet<Product> Products { get; set; }
        public DbSet<Customer> Customers { get; set; }
        public DbSet<Order> Orders { get; set; }
        public DbSet<OrderDetail> OrderDetails { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            modelBuilder.Entity<Category>().HasData(
                new Category { Id = 1, Name = "Tin tức Công nghệ",  Description = "Cập nhật xu hướng AI, IoT và lập trình." },
                new Category { Id = 2, Name = "Đời sống du lịch",   Description = "Kinh nghiệm phượt và các điểm đến hấp dẫn." },
                new Category { Id = 3, Name = "Sức khỏe Thể thao",  Description = "Các bài tập và chế độ ăn uống lành mạnh." },
                new Category { Id = 4, Name = "Giáo dục Kỹ năng",   Description = "Phương pháp học tập và kỹ năng mềm." },
                new Category { Id = 5, Name = "Góc lập trình viên", Description = "Tài liệu ASP.NET Core và SQL Server." }
            );

            modelBuilder.Entity<User>().HasData(
                new User { Id = 1, Username = "admin",     PasswordHash = "123456",   FullName = "Quản trị viên hệ thống", Role = "Admin" },
                new User { Id = 2, Username = "thai_gv",   PasswordHash = "thai1969", FullName = "Nguyễn Cao Thái",        Role = "Editor" },
                new User { Id = 3, Username = "sv_01",     PasswordHash = "student1", FullName = "Nguyễn Văn A",           Role = "User" },
                new User { Id = 4, Username = "sv_02",     PasswordHash = "student2", FullName = "Trần Thị B",             Role = "User" },
                new User { Id = 5, Username = "moderator", PasswordHash = "mod789",   FullName = "Lê Văn C",               Role = "Moderator" }
            );

            modelBuilder.Entity<Post>().HasData(
                new Post { Id = 1, Title = "Lộ trình học ASP.NET", Content = "Hướng dẫn chi tiết cho người mới bắt đầu...", ImageUrl = "/img/dotnet.jpg", CategoryId = 5, CreatedDate = new DateTime(2026, 4, 1) },
                new Post { Id = 2, Title = "Top 5 bãi biển đẹp",   Content = "Những địa điểm không thể bỏ qua mùa hè này...", ImageUrl = "/img/beach.jpg", CategoryId = 2, CreatedDate = new DateTime(2026, 4, 2) },
                new Post { Id = 3, Title = "Chạy bộ đúng cách",    Content = "Lợi ích tuyệt vời của việc chạy bộ mỗi sáng...", ImageUrl = "/img/run.jpg",  CategoryId = 3, CreatedDate = new DateTime(2026, 4, 3) },
                new Post { Id = 4, Title = "AI và tương lai",       Content = "Trí tuệ nhân tạo đang thay đổi cuộc sống...",   ImageUrl = "/img/ai.jpg",   CategoryId = 1, CreatedDate = new DateTime(2026, 4, 4) },
                new Post { Id = 5, Title = "Kỹ năng Teamwork",      Content = "Cách phối hợp hiệu quả trong nhóm đồ án...",    ImageUrl = "/img/team.jpg", CategoryId = 4, CreatedDate = new DateTime(2026, 4, 5) }
            );

            modelBuilder.Entity<CategoryProduct>().HasData(
                new CategoryProduct { Id = 1, Name = "Áo",       Description = "Áo sơ mi, áo phông, áo khoác các loại." },
                new CategoryProduct { Id = 2, Name = "Quần",     Description = "Quần jeans, quần tây, quần short." },
                new CategoryProduct { Id = 3, Name = "Giày dép", Description = "Giày thể thao, giày tây, dép lê." },
                new CategoryProduct { Id = 4, Name = "Phụ kiện", Description = "Túi xách, thắt lưng, mũ nón." }
            );

            modelBuilder.Entity<Product>().HasData(
                new Product { Id = 1, Name = "Áo phông trắng basic",  Price = 150000,  StockQuantity = 100, CategoryProductId = 1, Description = "Cotton 100%, thoáng mát." },
                new Product { Id = 2, Name = "Quần jeans slim fit",   Price = 450000,  StockQuantity = 50,  CategoryProductId = 2, Description = "Co giãn, ôm nhẹ." },
                new Product { Id = 3, Name = "Giày thể thao Nike",    Price = 1200000, StockQuantity = 30,  CategoryProductId = 3, Description = "Chống trơn trượt." },
                new Product { Id = 4, Name = "Túi tote canvas",       Price = 200000,  StockQuantity = 80,  CategoryProductId = 4, Description = "Thân thiện môi trường." },
                new Product { Id = 5, Name = "Áo khoác dù",          Price = 650000,  StockQuantity = 15,  CategoryProductId = 1, Description = "Chống gió, chống nước nhẹ." }
            );

            modelBuilder.Entity<Customer>().HasData(
                new Customer { Id = 1, FullName = "Nguyễn Thị Mai", Email = "mai@email.com",  Phone = "0901234567", Address = "123 Lê Lợi, TP.HCM",    Password = "pass123" },
                new Customer { Id = 2, FullName = "Trần Văn Hùng",  Email = "hung@email.com", Phone = "0912345678", Address = "456 Trần Hưng Đạo, HN", Password = "pass456" },
                new Customer { Id = 3, FullName = "Lê Thị Thu",     Email = "thu@email.com",  Phone = "0923456789", Address = "789 Nguyễn Huệ, ĐN",     Password = "pass789" }
            );

            modelBuilder.Entity<Order>().HasData(
                new Order { Id = 1, CustomerId = 1, OrderDate = new DateTime(2026, 4, 10), Status = 2, Notes = "Giao giờ hành chính" },
                new Order { Id = 2, CustomerId = 2, OrderDate = new DateTime(2026, 4, 15), Status = 1, Notes = null },
                new Order { Id = 3, CustomerId = 1, OrderDate = new DateTime(2026, 4, 20), Status = 0, Notes = "Gọi trước khi giao" }
            );

            modelBuilder.Entity<OrderDetail>().HasData(
                new OrderDetail { Id = 1, OrderId = 1, ProductId = 1, Quantity = 2, UnitPrice = 150000 },
                new OrderDetail { Id = 2, OrderId = 1, ProductId = 3, Quantity = 1, UnitPrice = 1200000 },
                new OrderDetail { Id = 3, OrderId = 2, ProductId = 2, Quantity = 1, UnitPrice = 450000 },
                new OrderDetail { Id = 4, OrderId = 3, ProductId = 4, Quantity = 3, UnitPrice = 200000 },
                new OrderDetail { Id = 5, OrderId = 3, ProductId = 5, Quantity = 1, UnitPrice = 650000 }
            );
        }
    }
}
