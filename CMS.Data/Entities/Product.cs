using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace CMS.Data.Entities
{
    /// <summary>
    /// Thực thể Sản phẩm thời trang
    /// Liên kết với CategoryProduct qua khóa ngoại CategoryProductId
    /// </summary>
    public class Product
    {
        [Key]
        public int Id { get; set; }

        [Required(ErrorMessage = "Tên sản phẩm không được để trống")]
        public string Name { get; set; } = string.Empty;

        public string? Description { get; set; }

        [Range(0, double.MaxValue, ErrorMessage = "Giá phải >= 0")]
        [Column(TypeName = "decimal(18,2)")] // Kiểu thập phân trong SQL Server
        public decimal Price { get; set; }

        public int StockQuantity { get; set; } // Số lượng tồn kho

        public string? ImageUrl { get; set; }

        // Khóa ngoại nối tới CategoryProduct
        public int CategoryProductId { get; set; }

        [ForeignKey("CategoryProductId")]
        public virtual CategoryProduct? CategoryProduct { get; set; }
    }
}
