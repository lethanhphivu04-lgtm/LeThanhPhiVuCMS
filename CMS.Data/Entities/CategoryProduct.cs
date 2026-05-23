using System.ComponentModel.DataAnnotations;

namespace CMS.Data.Entities
{
    /// <summary>
    /// Thực thể Danh mục Sản phẩm (vd: Áo, Quần, Phụ kiện...)
    /// KHÁC với Category (danh mục tin tức)
    /// Quan hệ 1-N với Product
    /// </summary>
    public class CategoryProduct
    {
        [Key]
        public int Id { get; set; }

        [Required(ErrorMessage = "Tên danh mục không được để trống")]
        [StringLength(100)]
        public string Name { get; set; } = string.Empty;

        public string? Description { get; set; }

        // Navigation Property: Một danh mục sản phẩm có nhiều sản phẩm
        public virtual ICollection<Product>? Products { get; set; }
    }
}
