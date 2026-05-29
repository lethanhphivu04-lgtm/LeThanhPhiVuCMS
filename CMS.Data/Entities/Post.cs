using System.ComponentModel.DataAnnotations;

namespace CMS.Data.Entities
{
    /// <summary>
    /// Thực thể Bài viết - lưu nội dung tin tức/bài báo
    /// Mỗi bài viết thuộc về một danh mục (CategoryId là khóa ngoại)
    /// </summary>
    public class Post
    {
        public int Id { get; set; }

        [Required(ErrorMessage = "Tiêu đề không được để trống")]
        [StringLength(200, MinimumLength = 5,
            ErrorMessage = "Tiêu đề phải từ 5 đến 200 ký tự")]
        [Display(Name = "Tiêu đề")]
        public string Title { get; set; } = string.Empty;

        [Display(Name = "Nội dung")]
        public string? Content { get; set; }

        [Display(Name = "URL hình ảnh")]
        public string? ImageUrl { get; set; }

        public DateTime CreatedDate { get; set; } = DateTime.Now;

        [Required(ErrorMessage = "Vui lòng chọn danh mục")]
        [Display(Name = "Danh mục")]
        public int CategoryId { get; set; }

        public virtual Category? Category { get; set; }
    }
}
