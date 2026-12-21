
using System.ComponentModel.DataAnnotations;

namespace StokYonetimAPI.Models
{
    public class Urun
    {
        public int Id { get; set; }

        [Required(ErrorMessage = "Ürün adı zorunludur.")]
        [StringLength(100, ErrorMessage = "Ürün adı en fazla 100 karakter olabilir.")]
        public string UrunAdi { get; set; } = string.Empty;

        [StringLength(500, ErrorMessage = "Açıklama en fazla 500 karakter olabilir.")]
        public string? Aciklama { get; set; }

        [Range(0.01, 999999999, ErrorMessage = "Fiyat sıfırdan büyük olmalıdır.")]
        public decimal Fiyat { get; set; }

        [Range(0, 1000000, ErrorMessage = "Stok miktarı negatif olamaz.")]
        public int StokMiktari { get; set; }

        public int? KategoriId { get; set; }

        public Kategori? Kategori { get; set; }
    }
}
