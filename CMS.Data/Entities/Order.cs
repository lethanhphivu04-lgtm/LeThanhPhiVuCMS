using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace CMS.Data.Entities
{
    /// <summary>
    /// Thực thể Đơn hàng - lưu thông tin tổng quát một lần mua
    /// Quan hệ: N-1 với Customer, 1-N với OrderDetail
    /// </summary>
    public class Order
    {
        [Key]
        public int Id { get; set; }

        public DateTime OrderDate { get; set; } = DateTime.Now; // Ngày đặt hàng

        public int CustomerId { get; set; } // Khóa ngoại tới Customer

        /// <summary>
        /// Trạng thái đơn hàng:
        /// 0 = Chờ duyệt | 1 = Đang giao | 2 = Đã xong
        /// </summary>
        public int Status { get; set; } = 0;

        public string? Notes { get; set; } // Ghi chú của khách hàng

        [ForeignKey("CustomerId")]
        public virtual Customer? Customer { get; set; }

        // Navigation Property: Một đơn hàng có nhiều chi tiết sản phẩm
        public virtual ICollection<OrderDetail>? OrderDetails { get; set; }
    }
}
