namespace StokYonetimAPI.Models
{
    public class Kategori
    {
        public int Id { get; set; }

        public string KategoriAdi { get; set; } = string.Empty;

        public List<Urun> Urunler { get; set; } = new List<Urun>();
    }
}