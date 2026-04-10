using System;
using System.Collections.Generic;
using Microsoft.Data.Sqlite;
using System.Linq;
using GestionDocumental.Models;
using GestionDocumental.Logging;

namespace GestionDocumental.Database
{
    public static class DocumentoRepositorySQLite
    {
        public static List<Documento> GetTodos()
        {
            var documentos = new List<Documento>();
            
            try
            {
                using (var connection = DatabaseConnectionSQLite.GetConnection())
                {
                    connection.Open();
                    string query = "SELECT * FROM Documentos ORDER BY FechaRecepcion DESC LIMIT 100";
                    
                    using (var command = new SqliteCommand(query, connection))
                    {
                        using (var reader = command.ExecuteReader())
                        {
                            while (reader.Read())
                            {
                                documentos.Add(MapFromReader(reader));
                            }
                        }
                    }
                }
            }
            catch (Exception ex)
            {
                Logger.LogError("Error al obtener documentos SQLite", ex);
                System.Diagnostics.Debug.WriteLine($"Error al obtener documentos: {ex.Message}");
            }
            
            return documentos;
        }

        public static Documento? GetPorId(int id)
        {
            Documento? documento = null;
            
            try
            {
                using (var connection = DatabaseConnectionSQLite.GetConnection())
                {
                    connection.Open();
                    string query = "SELECT * FROM Documentos WHERE Id = @Id";
                    
                    using (var command = new SqliteCommand(query, connection))
                    {
                        command.Parameters.AddWithValue("@Id", id);
                        
                        using (var reader = command.ExecuteReader())
                        {
                            if (reader.Read())
                            {
                                documento = MapFromReader(reader);
                            }
                        }
                    }
                }
            }
            catch (Exception ex)
            {
                Logger.LogError("Error al obtener documento por ID SQLite", ex);
                System.Diagnostics.Debug.WriteLine($"Error al obtener documento por ID: {ex.Message}");
            }
            
            return documento;
        }

        public static bool Insert(Documento doc)
        {
            try
            {
                using (var connection = DatabaseConnectionSQLite.GetConnection())
                {
                    connection.Open();
                    string query = @"
                        INSERT INTO Documentos (
                            NumeroRadicado, FechaRecepcion, Procedencia, NombreRemitente, 
                            Asunto, TieneAnexos, NumeroFolios, RutaOrigen, Estado,
                            EntidadRemitente, EntidadProductora, UnidadAdministrativa, OficinaProductora, Objeto,
                            RegistroAnioInt, RegistroMes, RegistroDia, NumeroTransferenciaEntrada,
                            NumeroOrden, CodigoExpediente, NombreSerie, NombreUnidadDocumental,
                            FechaInicial, FechaFinal, SoporteFisico, SoporteElectronico,
                            PapelCaja, PapelCarpeta, PapelTomo, NumeroFoliosExpediente,
                            OtroTipo, OtroCantidad, ElectronicoUbicacion, ElectronicoCantidad, ElectronicoTamano, Notas
                        )
                        VALUES (
                            @NumeroRadicado, @FechaRecepcion, @Procedencia, @NombreRemitente, 
                            @Asunto, @TieneAnexos, @NumeroFolios, @RutaOrigen, @Estado,
                            @EntidadRemitente, @EntidadProductora, @UnidadAdministrativa, @OficinaProductora, @Objeto,
                            @RegistroAnioInt, @RegistroMes, @RegistroDia, @NumeroTransferenciaEntrada,
                            @NumeroOrden, @CodigoExpediente, @NombreSerie, @NombreUnidadDocumental,
                            @FechaInicial, @FechaFinal, @SoporteFisico, @SoporteElectronico,
                            @PapelCaja, @PapelCarpeta, @PapelTomo, @NumeroFoliosExpediente,
                            @OtroTipo, @OtroCantidad, @ElectronicoUbicacion, @ElectronicoCantidad, @ElectronicoTamano, @Notas
                        );
                        SELECT last_insert_rowid();";
                    
                    using (var command = new SqliteCommand(query, connection))
                    {
                        // Parámetros básicos
                        command.Parameters.AddWithValue("@NumeroRadicado", doc.NumeroRadicado);
                        command.Parameters.AddWithValue("@FechaRecepcion", doc.FechaRecepcion);
                        command.Parameters.AddWithValue("@Procedencia", doc.Procedencia);
                        command.Parameters.AddWithValue("@NombreRemitente", doc.NombreRemitente);
                        command.Parameters.AddWithValue("@Asunto", doc.Asunto);
                        command.Parameters.AddWithValue("@TieneAnexos", doc.TieneAnexos ? 1 : 0);
                        command.Parameters.AddWithValue("@NumeroFolios", doc.NumeroFolios);
                        command.Parameters.AddWithValue("@RutaOrigen", doc.RutaOrigen ?? (object)DBNull.Value);
                        command.Parameters.AddWithValue("@Estado", doc.Estado);

                        // Parámetros FUID
                        command.Parameters.AddWithValue("@EntidadRemitente", doc.EntidadRemitente ?? (object)DBNull.Value);
                        command.Parameters.AddWithValue("@EntidadProductora", doc.EntidadProductora ?? (object)DBNull.Value);
                        command.Parameters.AddWithValue("@UnidadAdministrativa", doc.UnidadAdministrativa ?? (object)DBNull.Value);
                        command.Parameters.AddWithValue("@OficinaProductora", doc.OficinaProductora ?? (object)DBNull.Value);
                        command.Parameters.AddWithValue("@Objeto", doc.Objeto ?? (object)DBNull.Value);
                        command.Parameters.AddWithValue("@RegistroAnioInt", doc.RegistroAnioInt > 0 ? (object)doc.RegistroAnioInt : DBNull.Value);
                        command.Parameters.AddWithValue("@RegistroMes", doc.RegistroMes ?? (object)DBNull.Value);
                        command.Parameters.AddWithValue("@RegistroDia", doc.RegistroDia ?? (object)DBNull.Value);
                        command.Parameters.AddWithValue("@NumeroTransferenciaEntrada", doc.NumeroTransferenciaEntrada ?? (object)DBNull.Value);
                        command.Parameters.AddWithValue("@NumeroOrden", doc.NumeroOrden ?? (object)DBNull.Value);
                        command.Parameters.AddWithValue("@CodigoExpediente", doc.CodigoExpediente ?? (object)DBNull.Value);
                        command.Parameters.AddWithValue("@NombreSerie", doc.NombreSerie ?? (object)DBNull.Value);
                        command.Parameters.AddWithValue("@NombreUnidadDocumental", doc.NombreUnidadDocumental ?? (object)DBNull.Value);
                        command.Parameters.AddWithValue("@FechaInicial", doc.FechaInicial ?? (object)DBNull.Value);
                        command.Parameters.AddWithValue("@FechaFinal", doc.FechaFinal ?? (object)DBNull.Value);
                        command.Parameters.AddWithValue("@SoporteFisico", doc.SoporteFisico ? 1 : 0);
                        command.Parameters.AddWithValue("@SoporteElectronico", doc.SoporteElectronico ? 1 : 0);
                        command.Parameters.AddWithValue("@PapelCaja", doc.PapelCaja ?? (object)DBNull.Value);
                        command.Parameters.AddWithValue("@PapelCarpeta", doc.PapelCarpeta ?? (object)DBNull.Value);
                        command.Parameters.AddWithValue("@PapelTomo", doc.PapelTomo ?? (object)DBNull.Value);
                        command.Parameters.AddWithValue("@NumeroFoliosExpediente", doc.NumeroFoliosExpediente > 0 ? (object)doc.NumeroFoliosExpediente : DBNull.Value);
                        command.Parameters.AddWithValue("@OtroTipo", doc.OtroTipo ?? (object)DBNull.Value);
                        command.Parameters.AddWithValue("@OtroCantidad", doc.OtroCantidad > 0 ? (object)doc.OtroCantidad : DBNull.Value);
                        command.Parameters.AddWithValue("@ElectronicoUbicacion", doc.ElectronicoUbicacion ?? (object)DBNull.Value);
                        command.Parameters.AddWithValue("@ElectronicoCantidad", doc.ElectronicoCantidad > 0 ? (object)doc.ElectronicoCantidad : DBNull.Value);
                        command.Parameters.AddWithValue("@ElectronicoTamano", doc.ElectronicoTamano ?? (object)DBNull.Value);
                        command.Parameters.AddWithValue("@Notas", doc.Notas ?? (object)DBNull.Value);
                        
                        var result = command.ExecuteScalar();
                        if (result != null)
                        {
                            doc.Id = Convert.ToInt32(result);
                            Logger.LogDatabase("INSERT SQLite", $"Documento guardado con ID: {doc.Id}, Radicado: {doc.NumeroRadicado}");
                            return true;
                        }
                    }
                }
            }
            catch (Exception ex)
            {
                Logger.LogError("Error al insertar documento SQLite", ex);
                System.Diagnostics.Debug.WriteLine($"Error al insertar documento: {ex.Message}");
            }
            
            return false;
        }

        public static bool Update(Documento doc)
        {
            try
            {
                using (var connection = DatabaseConnectionSQLite.GetConnection())
                {
                    connection.Open();
                    string query = @"
                        UPDATE Documentos SET
                            NumeroRadicado = @NumeroRadicado, 
                            FechaRecepcion = @FechaRecepcion, 
                            Procedencia = @Procedencia, 
                            NombreRemitente = @NombreRemitente,
                            Asunto = @Asunto, 
                            TieneAnexos = @TieneAnexos, 
                            NumeroFolios = @NumeroFolios, 
                            RutaOrigen = @RutaOrigen, 
                            Estado = @Estado,
                            EntidadRemitente = @EntidadRemitente, 
                            EntidadProductora = @EntidadProductora, 
                            UnidadAdministrativa = @UnidadAdministrativa, 
                            OficinaProductora = @OficinaProductora, 
                            Objeto = @Objeto,
                            RegistroAnioInt = @RegistroAnioInt, 
                            RegistroMes = @RegistroMes, 
                            RegistroDia = @RegistroDia, 
                            NumeroTransferenciaEntrada = @NumeroTransferenciaEntrada,
                            NumeroOrden = @NumeroOrden, 
                            CodigoExpediente = @CodigoExpediente, 
                            NombreSerie = @NombreSerie, 
                            NombreUnidadDocumental = @NombreUnidadDocumental,
                            FechaInicial = @FechaInicial, 
                            FechaFinal = @FechaFinal, 
                            SoporteFisico = @SoporteFisico, 
                            SoporteElectronico = @SoporteElectronico,
                            PapelCaja = @PapelCaja, 
                            PapelCarpeta = @PapelCarpeta, 
                            PapelTomo = @PapelTomo, 
                            NumeroFoliosExpediente = @NumeroFoliosExpediente,
                            OtroTipo = @OtroTipo, 
                            OtroCantidad = @OtroCantidad, 
                            ElectronicoUbicacion = @ElectronicoUbicacion, 
                            ElectronicoCantidad = @ElectronicoCantidad, 
                            ElectronicoTamano = @ElectronicoTamano, 
                            Notas = @Notas,
                            FechaModificacion = CURRENT_TIMESTAMP
                        WHERE Id = @Id";
                    
                    using (var command = new SqliteCommand(query, connection))
                    {
                        command.Parameters.AddWithValue("@Id", doc.Id);
                        command.Parameters.AddWithValue("@NumeroRadicado", doc.NumeroRadicado);
                        command.Parameters.AddWithValue("@FechaRecepcion", doc.FechaRecepcion);
                        command.Parameters.AddWithValue("@Procedencia", doc.Procedencia);
                        command.Parameters.AddWithValue("@NombreRemitente", doc.NombreRemitente);
                        command.Parameters.AddWithValue("@Asunto", doc.Asunto);
                        command.Parameters.AddWithValue("@TieneAnexos", doc.TieneAnexos ? 1 : 0);
                        command.Parameters.AddWithValue("@NumeroFolios", doc.NumeroFolios);
                        command.Parameters.AddWithValue("@RutaOrigen", doc.RutaOrigen ?? (object)DBNull.Value);
                        command.Parameters.AddWithValue("@Estado", doc.Estado);
                        command.Parameters.AddWithValue("@EntidadRemitente", doc.EntidadRemitente ?? (object)DBNull.Value);
                        command.Parameters.AddWithValue("@EntidadProductora", doc.EntidadProductora ?? (object)DBNull.Value);
                        command.Parameters.AddWithValue("@UnidadAdministrativa", doc.UnidadAdministrativa ?? (object)DBNull.Value);
                        command.Parameters.AddWithValue("@OficinaProductora", doc.OficinaProductora ?? (object)DBNull.Value);
                        command.Parameters.AddWithValue("@Objeto", doc.Objeto ?? (object)DBNull.Value);
                        command.Parameters.AddWithValue("@RegistroAnioInt", doc.RegistroAnioInt > 0 ? (object)doc.RegistroAnioInt : DBNull.Value);
                        command.Parameters.AddWithValue("@RegistroMes", doc.RegistroMes ?? (object)DBNull.Value);
                        command.Parameters.AddWithValue("@RegistroDia", doc.RegistroDia ?? (object)DBNull.Value);
                        command.Parameters.AddWithValue("@NumeroTransferenciaEntrada", doc.NumeroTransferenciaEntrada ?? (object)DBNull.Value);
                        command.Parameters.AddWithValue("@NumeroOrden", doc.NumeroOrden ?? (object)DBNull.Value);
                        command.Parameters.AddWithValue("@CodigoExpediente", doc.CodigoExpediente ?? (object)DBNull.Value);
                        command.Parameters.AddWithValue("@NombreSerie", doc.NombreSerie ?? (object)DBNull.Value);
                        command.Parameters.AddWithValue("@NombreUnidadDocumental", doc.NombreUnidadDocumental ?? (object)DBNull.Value);
                        command.Parameters.AddWithValue("@FechaInicial", doc.FechaInicial ?? (object)DBNull.Value);
                        command.Parameters.AddWithValue("@FechaFinal", doc.FechaFinal ?? (object)DBNull.Value);
                        command.Parameters.AddWithValue("@SoporteFisico", doc.SoporteFisico ? 1 : 0);
                        command.Parameters.AddWithValue("@SoporteElectronico", doc.SoporteElectronico ? 1 : 0);
                        command.Parameters.AddWithValue("@PapelCaja", doc.PapelCaja ?? (object)DBNull.Value);
                        command.Parameters.AddWithValue("@PapelCarpeta", doc.PapelCarpeta ?? (object)DBNull.Value);
                        command.Parameters.AddWithValue("@PapelTomo", doc.PapelTomo ?? (object)DBNull.Value);
                        command.Parameters.AddWithValue("@NumeroFoliosExpediente", doc.NumeroFoliosExpediente > 0 ? (object)doc.NumeroFoliosExpediente : DBNull.Value);
                        command.Parameters.AddWithValue("@OtroTipo", doc.OtroTipo ?? (object)DBNull.Value);
                        command.Parameters.AddWithValue("@OtroCantidad", doc.OtroCantidad > 0 ? (object)doc.OtroCantidad : DBNull.Value);
                        command.Parameters.AddWithValue("@ElectronicoUbicacion", doc.ElectronicoUbicacion ?? (object)DBNull.Value);
                        command.Parameters.AddWithValue("@ElectronicoCantidad", doc.ElectronicoCantidad > 0 ? (object)doc.ElectronicoCantidad : DBNull.Value);
                        command.Parameters.AddWithValue("@ElectronicoTamano", doc.ElectronicoTamano ?? (object)DBNull.Value);
                        command.Parameters.AddWithValue("@Notas", doc.Notas ?? (object)DBNull.Value);
                        
                        int rowsAffected = command.ExecuteNonQuery();
                        if (rowsAffected > 0)
                        {
                            Logger.LogDatabase("UPDATE SQLite", $"Documento actualizado con ID: {doc.Id}");
                            return true;
                        }
                    }
                }
            }
            catch (Exception ex)
            {
                Logger.LogError("Error al actualizar documento SQLite", ex);
                System.Diagnostics.Debug.WriteLine($"Error al actualizar documento: {ex.Message}");
            }
            
            return false;
        }

        public static bool Delete(int id)
        {
            try
            {
                using (var connection = DatabaseConnectionSQLite.GetConnection())
                {
                    connection.Open();
                    string query = "DELETE FROM Documentos WHERE Id = @Id";
                    
                    using (var command = new SqliteCommand(query, connection))
                    {
                        command.Parameters.AddWithValue("@Id", id);
                        
                        int rowsAffected = command.ExecuteNonQuery();
                        if (rowsAffected > 0)
                        {
                            Logger.LogDatabase("DELETE SQLite", $"Documento eliminado con ID: {id}");
                            return true;
                        }
                    }
                }
            }
            catch (Exception ex)
            {
                Logger.LogError("Error al eliminar documento SQLite", ex);
                System.Diagnostics.Debug.WriteLine($"Error al eliminar documento: {ex.Message}");
            }
            
            return false;
        }

        public static List<Documento> BuscarPorCriterio(string criterio, string valor)
        {
            var documentos = new List<Documento>();
            
            try
            {
                using (var connection = DatabaseConnectionSQLite.GetConnection())
                {
                    connection.Open();
                    string query = @"
                        SELECT * FROM Documentos 
                        WHERE (@Criterio = 'Todos' OR 
                               @Criterio = 'NumeroRadicado' AND NumeroRadicado LIKE '%' || @Valor || '%' OR
                               @Criterio = 'NombreRemitente' AND NombreRemitente LIKE '%' || @Valor || '%' OR
                               @Criterio = 'Asunto' AND Asunto LIKE '%' || @Valor || '%' OR
                               @Criterio = 'EntidadRemitente' AND EntidadRemitente LIKE '%' || @Valor || '%' OR
                               @Criterio = 'NombreSerie' AND NombreSerie LIKE '%' || @Valor || '%' OR
                               @Criterio = 'NombreUnidadDocumental' AND NombreUnidadDocumental LIKE '%' || @Valor || '%')
                        ORDER BY FechaRecepcion DESC
                        LIMIT 50";
                    
                    using (var command = new SqliteCommand(query, connection))
                    {
                        command.Parameters.AddWithValue("@Criterio", criterio);
                        command.Parameters.AddWithValue("@Valor", valor);
                        
                        using (var reader = command.ExecuteReader())
                        {
                            while (reader.Read())
                            {
                                documentos.Add(MapFromReader(reader));
                            }
                        }
                    }
                }
            }
            catch (Exception ex)
            {
                Logger.LogError("Error al buscar documentos SQLite", ex);
                System.Diagnostics.Debug.WriteLine($"Error al buscar documentos: {ex.Message}");
            }
            
            return documentos;
        }

        private static Documento MapFromReader(SqliteDataReader reader)
        {
            return new Documento
            {
                Id = reader.GetInt32(0),
                NumeroRadicado = reader.GetString(1),
                FechaRecepcion = reader.GetDateTime(2),
                Procedencia = reader.GetString(3),
                NombreRemitente = reader.GetString(4),
                Asunto = reader.GetString(5),
                TieneAnexos = reader.GetInt32(6) == 1,
                NumeroFolios = reader.GetInt32(7),
                RutaOrigen = reader.IsDBNull(8) ? null : reader.GetString(8),
                Estado = reader.GetString(9),
                FechaCreacion = reader.GetDateTime(10),
                FechaModificacion = reader.GetDateTime(11),
                EntidadRemitente = reader.IsDBNull(12) ? null : reader.GetString(12),
                EntidadProductora = reader.IsDBNull(13) ? null : reader.GetString(13),
                UnidadAdministrativa = reader.IsDBNull(14) ? null : reader.GetString(14),
                OficinaProductora = reader.IsDBNull(15) ? null : reader.GetString(15),
                Objeto = reader.IsDBNull(16) ? null : reader.GetString(16),
                RegistroAnioInt = reader.IsDBNull(17) ? 0 : reader.GetInt32(17),
                RegistroMes = reader.IsDBNull(18) ? null : reader.GetString(18),
                RegistroDia = reader.IsDBNull(19) ? null : reader.GetString(19),
                NumeroTransferenciaEntrada = reader.IsDBNull(20) ? null : reader.GetString(20),
                NumeroOrden = reader.IsDBNull(21) ? null : reader.GetString(21),
                CodigoExpediente = reader.IsDBNull(22) ? null : reader.GetString(22),
                NombreSerie = reader.IsDBNull(23) ? null : reader.GetString(23),
                NombreUnidadDocumental = reader.IsDBNull(24) ? null : reader.GetString(24),
                FechaInicial = reader.IsDBNull(25) ? null : reader.GetDateTime(25),
                FechaFinal = reader.IsDBNull(26) ? null : reader.GetDateTime(26),
                SoporteFisico = reader.IsDBNull(27) ? false : reader.GetInt32(27) == 1,
                SoporteElectronico = reader.IsDBNull(28) ? false : reader.GetInt32(28) == 1,
                PapelCaja = reader.IsDBNull(29) ? null : reader.GetString(29),
                PapelCarpeta = reader.IsDBNull(30) ? null : reader.GetString(30),
                PapelTomo = reader.IsDBNull(31) ? null : reader.GetString(31),
                NumeroFoliosExpediente = reader.IsDBNull(32) ? 0 : reader.GetInt32(32),
                OtroTipo = reader.IsDBNull(33) ? null : reader.GetString(33),
                OtroCantidad = reader.IsDBNull(34) ? 0 : reader.GetInt32(34),
                ElectronicoUbicacion = reader.IsDBNull(35) ? null : reader.GetString(35),
                ElectronicoCantidad = reader.IsDBNull(36) ? 0 : reader.GetInt32(36),
                ElectronicoTamano = reader.IsDBNull(37) ? null : reader.GetString(37),
                Notas = reader.IsDBNull(38) ? null : reader.GetString(38)
            };
        }
    }
}
