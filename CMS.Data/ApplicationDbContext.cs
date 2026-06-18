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
                new Category { Id = 1, Name = "Xu hướng thời trang", Description = "Cập nhật trend, màu sắc và phong cách mới nhất." },
                new Category { Id = 2, Name = "Phối đồ & Mix-match", Description = "Bí quyết phối trang phục theo từng dịp." },
                new Category { Id = 3, Name = "Chăm sóc & Bảo quản", Description = "Giữ quần áo, giày da luôn bền đẹp như mới." },
                new Category { Id = 4, Name = "Thời trang bền vững", Description = "Tủ đồ tối giản và tiêu dùng thông minh." },
                new Category { Id = 5, Name = "Cẩm nang mua sắm",    Description = "Mẹo chọn size, mua online và săn ưu đãi." }
            );

            modelBuilder.Entity<User>().HasData(
                new User { Id = 1, Username = "admin",     PasswordHash = "123456",   FullName = "Quản trị viên hệ thống", Role = "Admin" },
                new User { Id = 2, Username = "thai_gv",   PasswordHash = "thai1969", FullName = "Nguyễn Cao Thái",        Role = "Editor" },
                new User { Id = 3, Username = "sv_01",     PasswordHash = "student1", FullName = "Nguyễn Văn A",           Role = "User" },
                new User { Id = 4, Username = "sv_02",     PasswordHash = "student2", FullName = "Trần Thị B",             Role = "User" },
                new User { Id = 5, Username = "moderator", PasswordHash = "mod789",   FullName = "Lê Văn C",               Role = "Moderator" }
            );

            modelBuilder.Entity<Post>().HasData(
                new Post
                {
                    Id = 1,
                    Title = "Xu hướng thời trang Hè 2026: Tông màu pastel & chất liệu mát lành lên ngôi",
                    Content = "Mùa hè 2026 đánh dấu sự trở lại mạnh mẽ của bảng màu pastel dịu mắt: xanh bạc hà, vàng bơ, hồng phấn và xanh cobalt. Bên cạnh màu sắc, chất liệu tự nhiên như linen, cotton organic và vải tái chế được ưu tiên nhờ độ thoáng khí và tính bền vững. Phom dáng oversize tiếp tục thống trị streetwear, trong khi set đồ tối giản (minimal) chiếm sóng ở nhóm công sở. Mẹo nhỏ: hãy đầu tư vào 2-3 món tông trung tính làm nền, rồi điểm xuyết bằng một món pastel nổi bật để tổng thể vừa trẻ trung vừa tinh tế.",
                    ImageUrl = "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=900&h=520&fit=crop&q=80",
                    CategoryId = 1,
                    CreatedDate = new DateTime(2026, 6, 2)
                },
                new Post
                {
                    Id = 2,
                    Title = "Nghệ thuật layering: Phối lớp trang phục chuẩn xu hướng",
                    Content = "Layering (phối nhiều lớp) là kỹ thuật giúp outfit có chiều sâu và linh hoạt theo thời tiết. Nguyên tắc vàng là đi từ lớp mỏng nhất bên trong ra lớp dày nhất bên ngoài, đồng thời chơi với độ dài: áo thun dài tay bên trong, sơ mi khoác hờ, ngoài cùng là áo khoác bomber hoặc blazer. Hãy giữ tối đa ba tông màu trong một set để tránh rối mắt, và dùng phụ kiện như thắt lưng, mũ để tạo điểm nhấn. Với khí hậu Việt Nam, ưu tiên các lớp mỏng, dễ cởi bỏ để chủ động trong mọi hoàn cảnh.",
                    ImageUrl = "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=900&h=520&fit=crop&q=80",
                    CategoryId = 2,
                    CreatedDate = new DateTime(2026, 5, 28)
                },
                new Post
                {
                    Id = 3,
                    Title = "Capsule wardrobe: Tối giản tủ đồ, tối đa phong cách",
                    Content = "Capsule wardrobe là bộ sưu tập khoảng 30-40 món đồ cốt lõi có thể mix-match linh hoạt, giúp bạn luôn có set đồ đẹp mà không cần mua sắm liên tục. Hãy bắt đầu bằng những món nền tảng: áo thun trắng, sơ mi xanh nhạt, quần jeans tối màu, một chiếc blazer và đôi sneaker trắng. Ưu tiên chất lượng hơn số lượng, chọn phom dáng cơ bản và màu trung tính dễ phối. Cách tiếp cận này không chỉ tiết kiệm chi phí mà còn thân thiện với môi trường, giảm lãng phí thời trang nhanh (fast fashion).",
                    ImageUrl = "https://loremflickr.com/900/520/minimal,wardrobe?lock=42",
                    CategoryId = 4,
                    CreatedDate = new DateTime(2026, 5, 20)
                },
                new Post
                {
                    Id = 4,
                    Title = "Bí quyết bảo quản quần áo & giày da bền đẹp như mới",
                    Content = "Một món đồ đẹp sẽ mất giá trị nếu bảo quản sai cách. Với áo cotton và linen, hãy giặt ở nhiệt độ thấp, lộn trái khi phơi để giữ màu. Đồ len nên gấp thay vì treo để tránh giãn vai. Giày da cần được đánh xi định kỳ, nhét giấy/cây giữ phom khi không dùng và tránh ánh nắng trực tiếp. Túi da nên cất trong túi vải, tránh nơi ẩm để không bị mốc. Đầu tư một chút thời gian chăm sóc sẽ giúp trang phục của bạn bền gấp nhiều lần.",
                    ImageUrl = "https://loremflickr.com/900/520/laundry,clothes?lock=43",
                    CategoryId = 3,
                    CreatedDate = new DateTime(2026, 5, 12)
                },
                new Post
                {
                    Id = 5,
                    Title = "Cẩm nang chọn size & mua sắm online không lo sai",
                    Content = "Mua sắm trực tuyến tiện lợi nhưng dễ chọn nhầm size. Trước khi đặt hàng, hãy đo các số đo cơ bản: vòng ngực, vòng eo, vòng mông và chiều dài chân, rồi đối chiếu với bảng size của từng thương hiệu (size không đồng nhất giữa các hãng). Đọc kỹ phần mô tả chất liệu để biết đồ có co giãn hay không, và tham khảo đánh giá thực tế của người mua trước. Cuối cùng, hãy ưu tiên những cửa hàng có chính sách đổi trả rõ ràng để yên tâm khi sản phẩm chưa vừa ý.",
                    ImageUrl = "https://loremflickr.com/900/520/shopping,fashion?lock=44",
                    CategoryId = 5,
                    CreatedDate = new DateTime(2026, 5, 6)
                }
            );

            modelBuilder.Entity<CategoryProduct>().HasData(
                new CategoryProduct { Id = 1, Name = "Áo",       Description = "Áo sơ mi, áo phông, áo khoác các loại." },
                new CategoryProduct { Id = 2, Name = "Quần",     Description = "Quần jeans, quần tây, quần short." },
                new CategoryProduct { Id = 3, Name = "Giày dép", Description = "Giày thể thao, giày tây, dép lê." },
                new CategoryProduct { Id = 4, Name = "Phụ kiện", Description = "Túi xách, thắt lưng, mũ nón." }
            );

            modelBuilder.Entity<Product>().HasData(
                // ── ÁO (CategoryProductId = 1) ───────────────────────────────
                new Product { Id = 1,  Name = "Áo thun cotton organic basic",   Price = 199000,  StockQuantity = 120, CategoryProductId = 1, Description = "Cotton hữu cơ 100%, mềm mát, thấm hút tốt. Phom regular dễ mặc.", ImageUrl = "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=750&fit=crop&q=80" },
                new Product { Id = 2,  Name = "Áo thun oversize streetwear",     Price = 259000,  StockQuantity = 90,  CategoryProductId = 1, Description = "Phom rộng cá tính, vải dày dặn, in họa tiết trẻ trung.", ImageUrl = "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600&h=750&fit=crop&q=80" },
                new Product { Id = 3,  Name = "Áo polo piqué cao cấp",           Price = 349000,  StockQuantity = 80,  CategoryProductId = 1, Description = "Vải piqué thoáng khí, cổ bo dệt, lịch sự mà năng động.", ImageUrl = "https://loremflickr.com/600/750/polo,shirt?lock=3" },
                new Product { Id = 4,  Name = "Áo sơ mi linen tay dài",          Price = 459000,  StockQuantity = 60,  CategoryProductId = 1, Description = "Linen pha mát lành, ít nhăn, phù hợp công sở lẫn dạo phố.", ImageUrl = "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&h=750&fit=crop&q=80" },
                new Product { Id = 5,  Name = "Áo khoác bomber chần bông",       Price = 749000,  StockQuantity = 35,  CategoryProductId = 1, Description = "Bomber chần bông nhẹ, chắn gió tốt, phom unisex.", ImageUrl = "https://loremflickr.com/600/750/bomber,jacket?lock=5" },
                new Product { Id = 6,  Name = "Áo hoodie nỉ bông",               Price = 399000,  StockQuantity = 70,  CategoryProductId = 1, Description = "Nỉ bông dày ấm, mũ trùm có dây rút, túi kangaroo.", ImageUrl = "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600&h=750&fit=crop&q=80" },

                // ── QUẦN (CategoryProductId = 2) ─────────────────────────────
                new Product { Id = 7,  Name = "Quần jeans slim-fit co giãn",     Price = 499000,  StockQuantity = 65,  CategoryProductId = 2, Description = "Denim co giãn nhẹ, ôm vừa, tôn dáng, bền màu.", ImageUrl = "https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&h=750&fit=crop&q=80" },
                new Product { Id = 8,  Name = "Quần tây âu Hàn Quốc",            Price = 429000,  StockQuantity = 50,  CategoryProductId = 2, Description = "Phom suông Hàn Quốc, vải đứng dáng, lịch sự nơi công sở.", ImageUrl = "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600&h=750&fit=crop&q=80" },
                new Product { Id = 9,  Name = "Quần short kaki",                  Price = 249000,  StockQuantity = 85,  CategoryProductId = 2, Description = "Kaki co giãn nhẹ, năng động, thoải mái cho ngày hè.", ImageUrl = "https://loremflickr.com/600/750/shorts,fashion?lock=9" },
                new Product { Id = 10, Name = "Quần jogger nỉ",                   Price = 329000,  StockQuantity = 75,  CategoryProductId = 2, Description = "Jogger bo gấu, lưng thun, thoải mái vận động.", ImageUrl = "https://loremflickr.com/600/750/jogger,pants?lock=10" },
                new Product { Id = 11, Name = "Quần culottes ống rộng",          Price = 359000,  StockQuantity = 55,  CategoryProductId = 2, Description = "Ống rộng thanh lịch, chất vải rũ, tôn dáng nữ.", ImageUrl = "https://loremflickr.com/600/750/trousers,women?lock=11" },

                // ── GIÀY DÉP (CategoryProductId = 3) ─────────────────────────
                new Product { Id = 12, Name = "Giày sneaker trắng cổ thấp",      Price = 1190000, StockQuantity = 45,  CategoryProductId = 3, Description = "Da PU cao cấp, đế cao su êm, dễ phối mọi outfit.", ImageUrl = "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=750&fit=crop&q=80" },
                new Product { Id = 13, Name = "Giày chạy bộ thể thao",           Price = 1350000, StockQuantity = 30,  CategoryProductId = 3, Description = "Đế đệm hoàn lực, upper lưới thoáng khí, nhẹ êm.", ImageUrl = "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600&h=750&fit=crop&q=80" },
                new Product { Id = 14, Name = "Giày lười da nam",                Price = 890000,  StockQuantity = 40,  CategoryProductId = 3, Description = "Da thật mềm, kiểu loafer lịch lãm, đi cả ngày êm chân.", ImageUrl = "https://loremflickr.com/600/750/loafers,shoes?lock=14" },
                new Product { Id = 15, Name = "Sandal quai da",                  Price = 299000,  StockQuantity = 100, CategoryProductId = 3, Description = "Quai da bản to, đế chống trượt, thoáng cho ngày hè.", ImageUrl = "https://loremflickr.com/600/750/sandals?lock=15" },

                // ── PHỤ KIỆN (CategoryProductId = 4) ─────────────────────────
                new Product { Id = 16, Name = "Túi tote canvas",                 Price = 259000,  StockQuantity = 110, CategoryProductId = 4, Description = "Canvas dày, dây quai chắc, rộng rãi, thân thiện môi trường.", ImageUrl = "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&h=750&fit=crop&q=80" },
                new Product { Id = 17, Name = "Balo laptop chống nước",          Price = 690000,  StockQuantity = 60,  CategoryProductId = 4, Description = "Ngăn laptop 15.6\", vải chống nước, nhiều ngăn tiện dụng.", ImageUrl = "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&h=750&fit=crop&q=80" },
                new Product { Id = 18, Name = "Thắt lưng da bò thật",            Price = 359000,  StockQuantity = 70,  CategoryProductId = 4, Description = "Da bò thật, khóa kim loại chắc chắn, lịch lãm.", ImageUrl = "https://loremflickr.com/600/750/leather,belt?lock=18" },
                new Product { Id = 19, Name = "Mũ bucket vành tròn",             Price = 189000,  StockQuantity = 95,  CategoryProductId = 4, Description = "Vải kaki mềm, vành tròn che nắng, phong cách trẻ trung.", ImageUrl = "https://loremflickr.com/600/750/bucket,hat?lock=19" },
                new Product { Id = 20, Name = "Ví da nam mini",                  Price = 329000,  StockQuantity = 80,  CategoryProductId = 4, Description = "Da thật nhỏ gọn, nhiều ngăn thẻ, đường may tinh tế.", ImageUrl = "https://loremflickr.com/600/750/leather,wallet?lock=20" }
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
                new OrderDetail { Id = 1, OrderId = 1, ProductId = 1, Quantity = 2, UnitPrice = 199000 },
                new OrderDetail { Id = 2, OrderId = 1, ProductId = 3, Quantity = 1, UnitPrice = 349000 },
                new OrderDetail { Id = 3, OrderId = 2, ProductId = 2, Quantity = 1, UnitPrice = 259000 },
                new OrderDetail { Id = 4, OrderId = 3, ProductId = 4, Quantity = 3, UnitPrice = 459000 },
                new OrderDetail { Id = 5, OrderId = 3, ProductId = 5, Quantity = 1, UnitPrice = 749000 }
            );
        }
    }
}
