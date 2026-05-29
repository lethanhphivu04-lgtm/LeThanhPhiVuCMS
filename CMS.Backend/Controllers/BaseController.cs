using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Filters;

namespace CMS.Backend.Controllers
{
    // T?t c? Controller c?n ??ng nh?p ??u k? th?a l?p này
    public class BaseController : Controller
    {
        public override void OnActionExecuting(ActionExecutingContext context)
        {
            var adminName = HttpContext.Session.GetString("AdminName");

            if (string.IsNullOrEmpty(adminName))
            {
                // Ch?a ??ng nh?p ? chuy?n v? trang Login
                context.Result = RedirectToAction("Login", "Auth");
                return;
            }

            // Truy?n tên Admin ra Layout ?? hi?n th? trên topbar
            ViewData["AdminName"] = adminName;
            ViewData["AdminRole"] = HttpContext.Session.GetString("AdminRole");

            base.OnActionExecuting(context);
        }
    }
}
