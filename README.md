# ASP LTPV - CMS Full-Stack (ASP.NET Core + ReactJS)

## 🏗 Cấu trúc Solution 3 lớp

```
ASP_LTPV/
├── ASP_LTPV.sln                    ← File Solution chứa toàn bộ projects
│
├── CMS.Data/                       ← Project 1: Lớp Dữ liệu (Class Library)
│   ├── CMS.Data.csproj
│   ├── ApplicationDbContext.cs     ← (Sẽ kích hoạt ở Buổi 2)
│   └── Entities/
│       ├── Category.cs             ← Danh mục tin tức
│       ├── Post.cs                 ← Bài viết
│       ├── User.cs                 ← Người dùng quản trị
│       ├── CategoryProduct.cs      ← Danh mục sản phẩm
│       ├── Product.cs              ← Sản phẩm thời trang
│       ├── Customer.cs             ← Khách hàng
│       ├── Order.cs                ← Đơn hàng
│       └── OrderDetail.cs          ← Chi tiết đơn hàng
│
├── CMS.Backend/                    ← Project 2: Lớp API (ASP.NET Core Web API)
│   ├── CMS.Backend.csproj          ← Tham chiếu tới CMS.Data
│   ├── Program.cs                  ← Điểm khởi động ứng dụng
│   ├── appsettings.json            ← Cấu hình (Connection String)
│   ├── Properties/
│   │   └── launchSettings.json     ← Cấu hình cổng (Port 7000/5000)
│   └── Controllers/
│       ├── CategoryController.cs   ← API quản lý danh mục
│       └── PostsController.cs      ← API quản lý bài viết
│
└── CMS.Frontend/                   ← Project 3: ReactJS (Buổi 7)
```

---

## ✅ Kế hoạch từng buổi

| Buổi | Nội dung | Trạng thái |
|------|----------|------------|
| **Buổi 1** | Cấu trúc Solution + 8 Entity | ✅ Hoàn thành |
| **Buổi 2** | EF Core + Migration + CSDL | 🔲 Chưa làm |
| **Buổi 3** | LINQ + Thao tác dữ liệu | 🔲 Chưa làm |
| **Buổi 4** | MVC + Razor View cho Admin | 🔲 Chưa làm |
| **Buổi 5** | Validation + Identity (Auth) | 🔲 Chưa làm |
| **Buổi 6** | Web API RESTful + CORS | 🔲 Chưa làm |
| **Buổi 7** | ReactJS + Component | 🔲 Chưa làm |
| **Buổi 8** | Axios + useEffect + Gọi API | 🔲 Chưa làm |
| **Buổi 9** | React Router + Trang chi tiết | 🔲 Chưa làm |
| **Buổi 10** | gRPC Service | 🔲 Chưa làm |

---

## 🚀 Cách mở project trong Visual Studio 2022

1. Mở **Visual Studio 2022**
2. Chọn **Open a project or solution**
3. Trỏ tới file `ASP_LTPV.sln`
4. Chuột phải vào **CMS.Backend** → **Set as Startup Project**
5. Nhấn **F5** → Trình duyệt tự mở trang Swagger

---

## 📋 Buổi 2 - Việc cần làm tiếp theo

### 1. Cài NuGet Packages (cho CẢ 2 projects)
Vào **Tools → NuGet Package Manager → Package Manager Console**:
```
Install-Package Microsoft.EntityFrameworkCore -Version 8.0.0
Install-Package Microsoft.EntityFrameworkCore.SqlServer -Version 8.0.0
Install-Package Microsoft.EntityFrameworkCore.Tools -Version 8.0.0
```

### 2. Kích hoạt ApplicationDbContext
Mở file `CMS.Data/ApplicationDbContext.cs` và bỏ comment toàn bộ code bên trong.

### 3. Sửa Connection String
Mở `CMS.Backend/appsettings.json`, sửa đúng tên SQL Server:
```json
"DefaultConnection": "Server=.\\SQLEXPRESS;Database=CMS_DB;Trusted_Connection=True;TrustServerCertificate=True;"
```

### 4. Kích hoạt DbContext trong Program.cs
Bỏ comment phần "Buổi 2" trong `CMS.Backend/Program.cs`

### 5. Chạy Migration
```
PM> Add-Migration InitialCreate
PM> Update-Database
```

---

## 🗄 Sơ đồ quan hệ CSDL (Database Design)

```
Categories (1) ──────── (N) Posts
CategoryProduct (1) ─── (N) Products
Customers (1) ────────── (N) Orders
Orders (1) ──────────── (N) OrderDetails
Products (1) ────────── (N) OrderDetails
```

**8 bảng sẽ được tạo:** Categories, Posts, Users, CategoriesProducts, Products, Customers, Orders, OrderDetails

---

## ⚠️ Lưu ý bảo mật (Quan trọng!)

- **User.PasswordHash**: Tài liệu dùng plain text, thực tế phải hash bằng BCrypt
- **CORS AllowAll**: Chỉ dùng khi học, production phải chỉ định domain cụ thể
- **Connection String**: Không commit file appsettings.json lên GitHub (dùng User Secrets)
