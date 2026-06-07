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

