
using Microsoft.EntityFrameworkCore;
using StokYonetimAPI.Models;

namespace StokYonetimAPI.Data
{
    public class StokDbContext : DbContext
    {
        public StokDbContext(DbContextOptions<StokDbContext> options)
            : base(options)
        {
        }

        public DbSet<Urun> Urunler { get; set; }

        public DbSet<Kategori> Kategoriler { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            modelBuilder.Entity<Urun>()
                .Property(u => u.Fiyat)
                .HasPrecision(18, 2);
        }
    }
}
