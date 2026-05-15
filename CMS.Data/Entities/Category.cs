namespace CMS.Data.Entities
{
    /// <summary>
    /// Thực thể Danh mục tin tức (vd: Giáo Dục, Thể Thao, Công Nghệ...)
    /// Một danh mục có thể chứa nhiều bài viết (quan hệ 1-N với Post)
    /// </summary>
    public class Category
    {
        public int Id { get; set; }

        public string Name { get; set; } = string.Empty; // Tên danh mục

        public string? Description { get; set; }

        // Navigation Property: Một danh mục có nhiều bài viết
        public virtual ICollection<Post>? Posts { get; set; }
    }
}
