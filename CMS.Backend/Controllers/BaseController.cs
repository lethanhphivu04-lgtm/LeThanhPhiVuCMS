using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Filters;

namespace CMS.Backend.Controllers
{
    public class BaseController : Controller
    {
        // Ghi đè trong controller con để yêu cầu role cụ thể (vd: "Admin")
        protected virtual string? RequiredRole => null;

        public override void OnActionExecuting(ActionExecutingContext context)
        {
            var adminName = HttpContext.Session.GetString("AdminName");

            if (string.IsNullOrEmpty(adminName))
            {
                context.Result = RedirectToAction("Login", "Auth");
                return;
            }

            var adminRole = HttpContext.Session.GetString("AdminRole");

            // Nếu controller yêu cầu role cụ thể mà không khớp → 403
            if (RequiredRole != null && adminRole != RequiredRole)
            {
                context.Result = RedirectToAction("AccessDenied", "Auth");
                return;
            }

            ViewData["AdminName"] = adminName;
            ViewData["AdminRole"] = adminRole;

            base.OnActionExecuting(context);
        }
    }
}
