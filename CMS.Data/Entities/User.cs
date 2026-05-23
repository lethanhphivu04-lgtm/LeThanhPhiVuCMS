namespace CMS.Data.Entities
{
    /// <summary>
    /// Thực thể Người dùng quản trị (Admin/Editor)
    /// Dùng cho chức năng đăng nhập hệ thống quản trị nội dung
    /// KHÁC với Customer (khách hàng mua hàng)
    /// </summary>
    public class User
    {
        public int Id { get; set; }

        public string Username { get; set; } = string.Empty;

        public string PasswordHash { get; set; } = string.Empty; // Lưu hash, KHÔNG lưu mật khẩu thô

        public string FullName { get; set; } = string.Empty;

        // Phân quyền: "Admin" hoặc "Editor"
        public string Role { get; set; } = "Editor";
    }
}
