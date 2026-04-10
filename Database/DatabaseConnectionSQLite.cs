using System;
using Microsoft.Data.Sqlite;

namespace GestionDocumental.Database
{
    public class DatabaseConnectionSQLite
    {
        private static string _connectionString = "Data Source=GestionDocumental.db";
        private static bool _initialized = false;

        public static string GetConnectionString()
        {
            return _connectionString;
        }

        public static void SetConnectionString(string connectionString)
        {
            _connectionString = connectionString;
        }

        public static bool TestConnection()
        {
            try
            {
                InitializeDatabase();
                using (var connection = new SqliteConnection(_connectionString))
                {
                    connection.Open();
                    return connection.State == System.Data.ConnectionState.Open;
                }
            }
            catch (Exception ex)
            {
                System.Diagnostics.Debug.WriteLine($"Error de conexión SQLite: {ex.Message}");
                return false;
            }
        }

        public static SqliteConnection GetConnection()
        {
            InitializeDatabase();
            return new SqliteConnection(_connectionString);
        }

        private static void InitializeDatabase()
        {
            if (_initialized) return;

            try
            {
                using (var connection = new SqliteConnection(_connectionString))
                {
                    connection.Open();
                    
                    // Crear tabla Documentos
                    var createTableCmd = connection.CreateCommand();
                    createTableCmd.CommandText = @"
                        CREATE TABLE IF NOT EXISTS Documentos (
                            Id INTEGER PRIMARY KEY AUTOINCREMENT,
                            NumeroRadicado TEXT NOT NULL UNIQUE,
                            FechaRecepcion DATETIME NOT NULL,
                            Procedencia TEXT NOT NULL,
                            NombreRemitente TEXT NOT NULL,
                            Asunto TEXT NOT NULL,
                            TieneAnexos INTEGER NOT NULL DEFAULT 0,
                            NumeroFolios INTEGER NOT NULL DEFAULT 1,
                            RutaOrigen TEXT NULL,
                            Estado TEXT NOT NULL DEFAULT 'Recibido',
                            FechaCreacion DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
                            FechaModificacion DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
                            EntidadRemitente TEXT NULL,
                            EntidadProductora TEXT NULL,
                            UnidadAdministrativa TEXT NULL,
                            OficinaProductora TEXT NULL,
                            Objeto TEXT NULL,
                            RegistroAnioInt INTEGER NULL,
                            RegistroMes TEXT NULL,
                            RegistroDia TEXT NULL,
                            NumeroTransferenciaEntrada TEXT NULL,
                            NumeroOrden TEXT NULL,
                            CodigoExpediente TEXT NULL,
                            NombreSerie TEXT NULL,
                            NombreUnidadDocumental TEXT NULL,
                            FechaInicial DATE NULL,
                            FechaFinal DATE NULL,
                            SoporteFisico INTEGER NULL DEFAULT 0,
                            SoporteElectronico INTEGER NULL DEFAULT 0,
                            PapelCaja TEXT NULL,
                            PapelCarpeta TEXT NULL,
                            PapelTomo TEXT NULL,
                            NumeroFoliosExpediente INTEGER NULL DEFAULT 0,
                            OtroTipo TEXT NULL,
                            OtroCantidad TEXT NULL,
                            ElectronicoUbicacion TEXT NULL,
                            ElectronicoCantidad TEXT NULL,
                            ElectronicoTamano TEXT NULL,
                            Notas TEXT NULL
                        )";
                    createTableCmd.ExecuteNonQuery();
                    
                    _initialized = true;
                    System.Diagnostics.Debug.WriteLine("Base de datos SQLite inicializada correctamente");
                }
            }
            catch (Exception ex)
            {
                System.Diagnostics.Debug.WriteLine($"Error al inicializar base de datos SQLite: {ex.Message}");
            }
        }
    }
}
