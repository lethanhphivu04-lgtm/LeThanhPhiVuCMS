namespace CMS.Data.Entities
{
    /// <summary>
    /// Thực thể Bài viết - lưu nội dung tin tức/bài báo
    /// Mỗi bài viết thuộc về một danh mục (CategoryId là khóa ngoại)
    /// </summary>
    public class Post
    {
        public int Id { get; set; }

        public string Title { get; set; } = string.Empty; // Tiêu đề bài viết

        public string? Content { get; set; } // Nội dung chi tiết (hỗ trợ HTML từ CKEditor)

        public string? ImageUrl { get; set; } // Đường dẫn hình ảnh đại diện

        public DateTime CreatedDate { get; set; } = DateTime.Now; // Ngày tạo, mặc định là hiện tại

        // Khóa ngoại liên kết tới Category
        public int CategoryId { get; set; }

        // Navigation Property: bài viết thuộc về một danh mục
        public virtual Category? Category { get; set; }
    }
}
