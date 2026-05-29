using System.ComponentModel.DataAnnotations;

namespace CMS.Data.Entities
{
    /// <summary>
    /// Thực thể Danh mục tin tức (vd: Giáo Dục, Thể Thao, Công Nghệ...)
    /// Một danh mục có thể chứa nhiều bài viết (quan hệ 1-N với Post)
    /// </summary>
    public class Category
    {
        public int Id { get; set; }

        [Required(ErrorMessage = "Tên danh mục không được để trống")]
        [StringLength(100, MinimumLength = 2,
            ErrorMessage = "Tên phải từ 2 đến 100 ký tự")]
        [Display(Name = "Tên danh mục")]
        public string Name { get; set; } = string.Empty;

        [StringLength(500, ErrorMessage = "Mô tả không quá 500 ký tự")]
        [Display(Name = "Mô tả")]
        public string? Description { get; set; }

        // Navigation Property: Một danh mục có nhiều bài viết
        public virtual ICollection<Post>? Posts { get; set; }
    }
}
