using System.ComponentModel.DataAnnotations;

namespace Backend_Gimnasio.Models
{
    public class SesionEntrenamiento
    {
        [Key]
        public int sesion_id { get; set; }

        public int miembro_id { get; set; }
        public int entrenador_id { get; set; }
        public DateTime fecha_sesion { get; set; }
        public string tipo_entrenamiento { get; set; } = string.Empty;
        public string observaciones { get; set; } = string.Empty;

        public Miembro? Miembro { get; set; }
        public Entrenador? Entrenador { get; set; }
    }
}