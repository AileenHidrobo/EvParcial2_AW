using Backend_Gimnasio.Data;
using Backend_Gimnasio.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Backend_Gimnasio.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class SesionesEntrenamientoController : ControllerBase
    {
        private readonly GymContext _context;

        public SesionesEntrenamientoController(GymContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<SesionEntrenamiento>>> GetSesiones()
        {
            return await _context.SesionesEntrenamiento
                .Include(s => s.Miembro)
                .Include(s => s.Entrenador)
                .ToListAsync();
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<SesionEntrenamiento>> GetSesion(int id)
        {
            var sesion = await _context.SesionesEntrenamiento
                .Include(s => s.Miembro)
                .Include(s => s.Entrenador)
                .FirstOrDefaultAsync(s => s.sesion_id == id);

            if (sesion == null)
                return NotFound();

            return sesion;
        }

        [HttpPost]
        public async Task<ActionResult<SesionEntrenamiento>> PostSesion(SesionEntrenamiento sesion)
        {
            _context.SesionesEntrenamiento.Add(sesion);
            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(GetSesion), new { id = sesion.sesion_id }, sesion);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> PutSesion(int id, SesionEntrenamiento sesion)
        {
            if (id != sesion.sesion_id)
                return BadRequest();

            _context.Entry(sesion).State = EntityState.Modified;
            await _context.SaveChangesAsync();

            return NoContent();
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteSesion(int id)
        {
            var sesion = await _context.SesionesEntrenamiento.FindAsync(id);

            if (sesion == null)
                return NotFound();

            _context.SesionesEntrenamiento.Remove(sesion);
            await _context.SaveChangesAsync();

            return NoContent();
        }
    }
}