// ============================================================
// PROGRAM.CS - Điểm khởi động của ứng dụng ASP.NET Core MVC
// ============================================================

var builder = WebApplication.CreateBuilder(args);

// ── Đăng ký MVC (Controller + View) ──────────────────────────
builder.Services.AddControllersWithViews();

// ── Swagger (để test API ở Buổi 6) ───────────────────────────
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// ── Buổi 2: Thêm DbContext (EF Core) ─────────────────────────
// (Uncomment sau khi cài NuGet EF Core)
/*
using CMS.Data;
using Microsoft.EntityFrameworkCore;

builder.Services.AddDbContext<ApplicationDbContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection")));
*/

// ── Buổi 6: CORS cho ReactJS ─────────────────────────────────
/*
builder.Services.AddCors(options => {
    options.AddPolicy("AllowAll", policy => {
        policy.AllowAnyOrigin().AllowAnyMethod().AllowAnyHeader();
    });
});
*/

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

// app.UseCors("AllowAll"); // Buổi 6

app.UseAuthorization();

// Route mặc định: Controller=Home, Action=Index
app.MapControllerRoute(
    name: "default",
    pattern: "{controller=Home}/{action=Index}/{id?}");

app.Run();
