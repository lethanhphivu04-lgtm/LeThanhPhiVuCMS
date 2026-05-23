using System.ComponentModel.DataAnnotations;

namespace CMS.Data.Entities
{
    /// <summary>
    /// Thực thể Khách hàng - người mua hàng trên website
    /// KHÁC với User (nhân viên quản trị hệ thống)
    /// Quan hệ 1-N với Order
    /// </summary>
    public class Customer
    {
        [Key]
        public int Id { get; set; }

        [Required(ErrorMessage = "Họ tên không được để trống")]
        public string FullName { get; set; } = string.Empty;

        [Required(ErrorMessage = "Email không được để trống")]
        [EmailAddress(ErrorMessage = "Email không đúng định dạng")]
        public string Email { get; set; } = string.Empty;

        public string? Phone { get; set; }

        public string? Address { get; set; }

        [Required]
        public string Password { get; set; } = string.Empty; // Ghi chú: nên hash trong thực tế

        // Navigation Property: Một khách hàng có nhiều đơn hàng
        public virtual ICollection<Order>? Orders { get; set; }
    }
}
