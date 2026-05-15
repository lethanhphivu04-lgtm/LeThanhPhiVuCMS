using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace CMS.Data.Entities
{
    /// <summary>
    /// Thực thể Chi tiết đơn hàng - lưu từng sản phẩm trong đơn
    /// Bảng trung gian giải quyết quan hệ N-N giữa Order và Product
    /// Lưu thêm UnitPrice (giá tại thời điểm mua) để tránh thay đổi giá ảnh hưởng lịch sử
    /// </summary>
    public class OrderDetail
    {
        [Key]
        public int Id { get; set; }

        public int OrderId { get; set; } // Khóa ngoại tới Order

        public int ProductId { get; set; } // Khóa ngoại tới Product

        [Range(1, int.MaxValue, ErrorMessage = "Số lượng phải >= 1")]
        public int Quantity { get; set; }

        [Column(TypeName = "decimal(18,2)")]
        public decimal UnitPrice { get; set; } // Giá tại thời điểm mua (snapshot)

        [ForeignKey("OrderId")]
        public virtual Order? Order { get; set; }

        [ForeignKey("ProductId")]
        public virtual Product? Product { get; set; }
    }
}
