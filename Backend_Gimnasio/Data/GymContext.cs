using Microsoft.EntityFrameworkCore;
using Backend_Gimnasio.Models;

namespace Backend_Gimnasio.Data
{
    public class GymContext : DbContext
    {
        public GymContext(DbContextOptions<GymContext> options)
            : base(options)
        {
        }

        public DbSet<Miembro> Miembros { get; set; }
        public DbSet<Entrenador> Entrenadores { get; set; }
        public DbSet<SesionEntrenamiento> SesionesEntrenamiento { get; set; }
    }
}