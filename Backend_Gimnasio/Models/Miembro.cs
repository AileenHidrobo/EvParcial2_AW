using System.ComponentModel.DataAnnotations;

namespace Backend_Gimnasio.Models
{
    public class Miembro
    {
        [Key]
        public int miembro_id { get; set; }

        public string nombre { get; set; } = string.Empty;
        public string apellido { get; set; } = string.Empty;
        public DateTime fecha_nacimiento { get; set; }
        public string tipo_membresia { get; set; } = string.Empty;
    }
}