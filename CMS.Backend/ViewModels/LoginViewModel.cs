using System.ComponentModel.DataAnnotations;

namespace CMS.Backend.ViewModels
{
    public class LoginViewModel
    {
        [Required(ErrorMessage = "Vui lòng nh?p tên ??ng nh?p")]
        [Display(Name = "Tên ??ng nh?p")]
        public string Username { get; set; } = string.Empty;

        [Required(ErrorMessage = "Vui lòng nh?p m?t kh?u")]
        [Display(Name = "M?t kh?u")]
        [DataType(DataType.Password)]
        public string Password { get; set; } = string.Empty;
    }
}
