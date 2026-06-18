using System.ComponentModel.DataAnnotations;

namespace CMS.Backend.ViewModels
{
    public class LoginViewModel
    {
        [Required(ErrorMessage = "Vui lòng nh?p tên đăng nhập")]
        [Display(Name = "Tên đăng nhập")]
        public string Username { get; set; } = string.Empty;

        [Required(ErrorMessage = "Vui lòng nhập mật khẩu")]
        [Display(Name = "Mật khẩu")]
        [DataType(DataType.Password)]
        public string Password { get; set; } = string.Empty;
    }
}
