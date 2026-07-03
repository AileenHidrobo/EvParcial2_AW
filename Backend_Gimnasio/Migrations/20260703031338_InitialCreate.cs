using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Backend_Gimnasio.Migrations
{
    /// <inheritdoc />
    public partial class InitialCreate : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "Entrenadores",
                columns: table => new
                {
                    entrenador_id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    nombre = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    especialidad = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    telefono = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    email = table.Column<string>(type: "nvarchar(max)", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Entrenadores", x => x.entrenador_id);
                });

            migrationBuilder.CreateTable(
                name: "Miembros",
                columns: table => new
                {
                    miembro_id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    nombre = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    apellido = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    fecha_nacimiento = table.Column<DateTime>(type: "datetime2", nullable: false),
                    tipo_membresia = table.Column<string>(type: "nvarchar(max)", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Miembros", x => x.miembro_id);
                });

            migrationBuilder.CreateTable(
                name: "SesionesEntrenamiento",
                columns: table => new
                {
                    sesion_id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    miembro_id = table.Column<int>(type: "int", nullable: false),
                    entrenador_id = table.Column<int>(type: "int", nullable: false),
                    fecha_sesion = table.Column<DateTime>(type: "datetime2", nullable: false),
                    tipo_entrenamiento = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    observaciones = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    miembro_id1 = table.Column<int>(type: "int", nullable: true),
                    entrenador_id1 = table.Column<int>(type: "int", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_SesionesEntrenamiento", x => x.sesion_id);
                    table.ForeignKey(
                        name: "FK_SesionesEntrenamiento_Entrenadores_entrenador_id1",
                        column: x => x.entrenador_id1,
                        principalTable: "Entrenadores",
                        principalColumn: "entrenador_id");
                    table.ForeignKey(
                        name: "FK_SesionesEntrenamiento_Miembros_miembro_id1",
                        column: x => x.miembro_id1,
                        principalTable: "Miembros",
                        principalColumn: "miembro_id");
                });

            migrationBuilder.CreateIndex(
                name: "IX_SesionesEntrenamiento_entrenador_id1",
                table: "SesionesEntrenamiento",
                column: "entrenador_id1");

            migrationBuilder.CreateIndex(
                name: "IX_SesionesEntrenamiento_miembro_id1",
                table: "SesionesEntrenamiento",
                column: "miembro_id1");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "SesionesEntrenamiento");

            migrationBuilder.DropTable(
                name: "Entrenadores");

            migrationBuilder.DropTable(
                name: "Miembros");
        }
    }
}
