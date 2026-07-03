using System.ComponentModel.DataAnnotations;

namespace Backend_Gimnasio.Models
{
    public class Entrenador
    {
        [Key]
        public int entrenador_id { get; set; }

        public string nombre { get; set; } = string.Empty;
        public string especialidad { get; set; } = string.Empty;
        public string telefono { get; set; } = string.Empty;
        public string email { get; set; } = string.Empty;
    }
}