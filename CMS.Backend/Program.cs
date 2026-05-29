// ============================================================
// PROGRAM.CS - Điểm khởi động của ứng dụng ASP.NET Core MVC
// ============================================================

using Microsoft.EntityFrameworkCore;
using CMS.Data;

var builder = WebApplication.CreateBuilder(args);

// ── Đăng ký MVC (Controller + View) ──────────────────────────
builder.Services.AddControllersWithViews();

// ── Swagger (để test API ở Buổi 6) ───────────────────────────
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// ✅ Buổi 2: Kích hoạt DbContext
builder.Services.AddDbContext<ApplicationDbContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection")));

// ✅ Buổi 5: Thêm Session
builder.Services.AddSession(options =>
{
    options.IdleTimeout = TimeSpan.FromMinutes(30);
    options.Cookie.HttpOnly = true;
    options.Cookie.IsEssential = true;
});

// ✅ Buổi 6: CORS cho ReactJS
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAll", policy =>
    {
        policy.AllowAnyOrigin()
              .AllowAnyMethod()
              .AllowAnyHeader();
    });
});

var app = builder.Build();

if (!app.Environment.IsDevelopment())
{
    app.UseExceptionHandler("/Home/Error");
    app.UseHsts();
}

// Swagger chỉ hiện khi Development
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();
app.UseStaticFiles(); // Phục vụ file CSS, JS, ảnh trong wwwroot

app.UseRouting();

// ✅ Buổi 6: Kích hoạt CORS (phải trước UseAuthorization)
app.UseCors("AllowAll");

// ✅ Buổi 5: Kích hoạt Session (phải đặt trước UseAuthorization)
app.UseSession();

app.UseAuthorization();

// Route mặc định: Controller=Home, Action=Index
app.MapControllerRoute(
    name: "default",
    pattern: "{controller=Home}/{action=Index}/{id?}");

app.Run();
