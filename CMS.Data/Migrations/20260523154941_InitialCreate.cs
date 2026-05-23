using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace CMS.Data.Migrations
{
    /// <inheritdoc />
    public partial class InitialCreate : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "Categories",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    Name = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Description = table.Column<string>(type: "nvarchar(max)", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Categories", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "CategoriesProducts",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    Name = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                    Description = table.Column<string>(type: "nvarchar(max)", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_CategoriesProducts", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "Customers",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    FullName = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Email = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Phone = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    Address = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    Password = table.Column<string>(type: "nvarchar(max)", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Customers", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "Users",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    Username = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    PasswordHash = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    FullName = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Role = table.Column<string>(type: "nvarchar(max)", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Users", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "Posts",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    Title = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Content = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    ImageUrl = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    CreatedDate = table.Column<DateTime>(type: "datetime2", nullable: false),
                    CategoryId = table.Column<int>(type: "int", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Posts", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Posts_Categories_CategoryId",
                        column: x => x.CategoryId,
                        principalTable: "Categories",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "Products",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    Name = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Description = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    Price = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    StockQuantity = table.Column<int>(type: "int", nullable: false),
                    ImageUrl = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    CategoryProductId = table.Column<int>(type: "int", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Products", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Products_CategoriesProducts_CategoryProductId",
                        column: x => x.CategoryProductId,
                        principalTable: "CategoriesProducts",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "Orders",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    OrderDate = table.Column<DateTime>(type: "datetime2", nullable: false),
                    CustomerId = table.Column<int>(type: "int", nullable: false),
                    Status = table.Column<int>(type: "int", nullable: false),
                    Notes = table.Column<string>(type: "nvarchar(max)", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Orders", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Orders_Customers_CustomerId",
                        column: x => x.CustomerId,
                        principalTable: "Customers",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "OrderDetails",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    OrderId = table.Column<int>(type: "int", nullable: false),
                    ProductId = table.Column<int>(type: "int", nullable: false),
                    Quantity = table.Column<int>(type: "int", nullable: false),
                    UnitPrice = table.Column<decimal>(type: "decimal(18,2)", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_OrderDetails", x => x.Id);
                    table.ForeignKey(
                        name: "FK_OrderDetails_Orders_OrderId",
                        column: x => x.OrderId,
                        principalTable: "Orders",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_OrderDetails_Products_ProductId",
                        column: x => x.ProductId,
                        principalTable: "Products",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.InsertData(
                table: "Categories",
                columns: new[] { "Id", "Description", "Name" },
                values: new object[,]
                {
                    { 1, "Cập nhật xu hướng AI, IoT và lập trình.", "Tin tức Công nghệ" },
                    { 2, "Kinh nghiệm phượt và các điểm đến hấp dẫn.", "Đời sống du lịch" },
                    { 3, "Các bài tập và chế độ ăn uống lành mạnh.", "Sức khỏe Thể thao" },
                    { 4, "Phương pháp học tập và kỹ năng mềm.", "Giáo dục Kỹ năng" },
                    { 5, "Tài liệu ASP.NET Core và SQL Server.", "Góc lập trình viên" }
                });

            migrationBuilder.InsertData(
                table: "CategoriesProducts",
                columns: new[] { "Id", "Description", "Name" },
                values: new object[,]
                {
                    { 1, "Áo sơ mi, áo phông, áo khoác các loại.", "Áo" },
                    { 2, "Quần jeans, quần tây, quần short.", "Quần" },
                    { 3, "Giày thể thao, giày tây, dép lê.", "Giày dép" },
                    { 4, "Túi xách, thắt lưng, mũ nón.", "Phụ kiện" }
                });

            migrationBuilder.InsertData(
                table: "Customers",
                columns: new[] { "Id", "Address", "Email", "FullName", "Password", "Phone" },
                values: new object[,]
                {
                    { 1, "123 Lê Lợi, TP.HCM", "mai@email.com", "Nguyễn Thị Mai", "pass123", "0901234567" },
                    { 2, "456 Trần Hưng Đạo, HN", "hung@email.com", "Trần Văn Hùng", "pass456", "0912345678" },
                    { 3, "789 Nguyễn Huệ, ĐN", "thu@email.com", "Lê Thị Thu", "pass789", "0923456789" }
                });

            migrationBuilder.InsertData(
                table: "Users",
                columns: new[] { "Id", "FullName", "PasswordHash", "Role", "Username" },
                values: new object[,]
                {
                    { 1, "Quản trị viên hệ thống", "123456", "Admin", "admin" },
                    { 2, "Nguyễn Cao Thái", "thai1969", "Editor", "thai_gv" },
                    { 3, "Nguyễn Văn A", "student1", "User", "sv_01" },
                    { 4, "Trần Thị B", "student2", "User", "sv_02" },
                    { 5, "Lê Văn C", "mod789", "Moderator", "moderator" }
                });

            migrationBuilder.InsertData(
                table: "Orders",
                columns: new[] { "Id", "CustomerId", "Notes", "OrderDate", "Status" },
                values: new object[,]
                {
                    { 1, 1, "Giao giờ hành chính", new DateTime(2026, 4, 10, 0, 0, 0, 0, DateTimeKind.Unspecified), 2 },
                    { 2, 2, null, new DateTime(2026, 4, 15, 0, 0, 0, 0, DateTimeKind.Unspecified), 1 },
                    { 3, 1, "Gọi trước khi giao", new DateTime(2026, 4, 20, 0, 0, 0, 0, DateTimeKind.Unspecified), 0 }
                });

            migrationBuilder.InsertData(
                table: "Posts",
                columns: new[] { "Id", "CategoryId", "Content", "CreatedDate", "ImageUrl", "Title" },
                values: new object[,]
                {
                    { 1, 5, "Hướng dẫn chi tiết cho người mới bắt đầu...", new DateTime(2026, 4, 1, 0, 0, 0, 0, DateTimeKind.Unspecified), "/img/dotnet.jpg", "Lộ trình học ASP.NET" },
                    { 2, 2, "Những địa điểm không thể bỏ qua mùa hè này...", new DateTime(2026, 4, 2, 0, 0, 0, 0, DateTimeKind.Unspecified), "/img/beach.jpg", "Top 5 bãi biển đẹp" },
                    { 3, 3, "Lợi ích tuyệt vời của việc chạy bộ mỗi sáng...", new DateTime(2026, 4, 3, 0, 0, 0, 0, DateTimeKind.Unspecified), "/img/run.jpg", "Chạy bộ đúng cách" },
                    { 4, 1, "Trí tuệ nhân tạo đang thay đổi cuộc sống...", new DateTime(2026, 4, 4, 0, 0, 0, 0, DateTimeKind.Unspecified), "/img/ai.jpg", "AI và tương lai" },
                    { 5, 4, "Cách phối hợp hiệu quả trong nhóm đồ án...", new DateTime(2026, 4, 5, 0, 0, 0, 0, DateTimeKind.Unspecified), "/img/team.jpg", "Kỹ năng Teamwork" }
                });

            migrationBuilder.InsertData(
                table: "Products",
                columns: new[] { "Id", "CategoryProductId", "Description", "ImageUrl", "Name", "Price", "StockQuantity" },
                values: new object[,]
                {
                    { 1, 1, "Cotton 100%, thoáng mát.", null, "Áo phông trắng basic", 150000m, 100 },
                    { 2, 2, "Co giãn, ôm nhẹ.", null, "Quần jeans slim fit", 450000m, 50 },
                    { 3, 3, "Chống trơn trượt.", null, "Giày thể thao Nike", 1200000m, 30 },
                    { 4, 4, "Thân thiện môi trường.", null, "Túi tote canvas", 200000m, 80 },
                    { 5, 1, "Chống gió, chống nước nhẹ.", null, "Áo khoác dù", 650000m, 15 }
                });

            migrationBuilder.InsertData(
                table: "OrderDetails",
                columns: new[] { "Id", "OrderId", "ProductId", "Quantity", "UnitPrice" },
                values: new object[,]
                {
                    { 1, 1, 1, 2, 150000m },
                    { 2, 1, 3, 1, 1200000m },
                    { 3, 2, 2, 1, 450000m },
                    { 4, 3, 4, 3, 200000m },
                    { 5, 3, 5, 1, 650000m }
                });

            migrationBuilder.CreateIndex(
                name: "IX_OrderDetails_OrderId",
                table: "OrderDetails",
                column: "OrderId");

            migrationBuilder.CreateIndex(
                name: "IX_OrderDetails_ProductId",
                table: "OrderDetails",
                column: "ProductId");

            migrationBuilder.CreateIndex(
                name: "IX_Orders_CustomerId",
                table: "Orders",
                column: "CustomerId");

            migrationBuilder.CreateIndex(
                name: "IX_Posts_CategoryId",
                table: "Posts",
                column: "CategoryId");

            migrationBuilder.CreateIndex(
                name: "IX_Products_CategoryProductId",
                table: "Products",
                column: "CategoryProductId");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "OrderDetails");

            migrationBuilder.DropTable(
                name: "Posts");

            migrationBuilder.DropTable(
                name: "Users");

            migrationBuilder.DropTable(
                name: "Orders");

            migrationBuilder.DropTable(
                name: "Products");

            migrationBuilder.DropTable(
                name: "Categories");

            migrationBuilder.DropTable(
                name: "Customers");

            migrationBuilder.DropTable(
                name: "CategoriesProducts");
        }
    }
}
