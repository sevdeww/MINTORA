using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using StokYonetimAPI.Data;

namespace StokYonetimAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class KategorilerController : ControllerBase
    {
        private readonly StokDbContext _context;

        public KategorilerController(StokDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<IActionResult> Getir()
        {
            var kategoriler = await _context.Kategoriler
    .Include(k => k.Urunler)
    .ToListAsync();
            return Ok(kategoriler);
        }
    }
}