using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using StokYonetimAPI.Data;
using StokYonetimAPI.Models;

namespace StokYonetimAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class UrunlerController : ControllerBase
    {
        private readonly StokDbContext _context;

        public UrunlerController(StokDbContext context)
        {
            _context = context;
        }

        // Tüm ürünleri listele
        [HttpGet]
        public async Task<IActionResult> Getir()
        {
            var urunler = await _context.Urunler.ToListAsync();
            return Ok(urunler);
        }

        // Yeni ürün ekle
       [HttpPost]
public async Task<IActionResult> Ekle(Urun urun)
{
    if (!ModelState.IsValid)
        return BadRequest(ModelState);

    if (urun.KategoriId.HasValue)
    {
        var kategoriVarMi = await _context.Kategoriler
            .AnyAsync(k => k.Id == urun.KategoriId.Value);

        if (!kategoriVarMi)
            return BadRequest("Seçilen kategori bulunamadı.");
    }

    _context.Urunler.Add(urun);
    await _context.SaveChangesAsync();

    return Ok(urun);
}

        // Ürün sil
        [HttpDelete("{id}")]
        public async Task<IActionResult> Sil(int id)
        {
            var urun = await _context.Urunler.FindAsync(id);

            if (urun == null)
                return NotFound("Ürün bulunamadı.");

            _context.Urunler.Remove(urun);
            await _context.SaveChangesAsync();

            return Ok("Ürün silindi.");
        }

        // Ürün güncelle
      [HttpPut("{id}")]
public async Task<IActionResult> Guncelle(int id, Urun yeniUrun)
{
    if (!ModelState.IsValid)
        return BadRequest(ModelState);

    var urun = await _context.Urunler.FindAsync(id);

    if (urun == null)
        return NotFound("Ürün bulunamadı.");

    if (yeniUrun.KategoriId.HasValue)
    {
        var kategoriVarMi = await _context.Kategoriler
            .AnyAsync(k => k.Id == yeniUrun.KategoriId.Value);

        if (!kategoriVarMi)
            return BadRequest("Seçilen kategori bulunamadı.");
    }

    urun.UrunAdi = yeniUrun.UrunAdi;
    urun.Aciklama = yeniUrun.Aciklama;
    urun.Fiyat = yeniUrun.Fiyat;
    urun.StokMiktari = yeniUrun.StokMiktari;
    urun.KategoriId = yeniUrun.KategoriId;

    await _context.SaveChangesAsync();

    return Ok(urun);
}
        // Kritik stok kontrolü
        [HttpGet("kritik-stok")]
        public async Task<IActionResult> KritikStok()
        {
            var kritikUrunler = await _context.Urunler
                .Where(u => u.StokMiktari <= 5)
                .ToListAsync();

            return Ok(kritikUrunler);
        }
    }
}
