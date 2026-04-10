using System;
using System.Collections.Generic;
using Microsoft.Data.SqlClient;
using System.Linq;
using GestionDocumental.Models;
using GestionDocumental.Logging;

namespace GestionDocumental.Database
{
    public static class DocumentoRepository
    {
        private static string _connectionString = "Server=LOCALHOST;Database=GestionDocumental;Trusted_Connection=true;TrustServerCertificate=true;";

        public static List<Documento> GetTodos()
        {
            var documentos = new List<Documento>();
            
            try
            {
                using (var connection = new SqlConnection(_connectionString))
                {
                    connection.Open();
                    string query = "SELECT TOP 100 Id, NombreUnidadDocumental, NumeroOrden, EntidadProductora, NombreSerie, FechaInicial, SoporteFisico FROM Documentos ORDER BY FechaRecepcion DESC";
                    
                    using (var command = new SqlCommand(query, connection))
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
                Logger.LogError("Error al obtener documentos", ex);
                System.Diagnostics.Debug.WriteLine($"Error al obtener documentos: {ex.Message}");
            }
            
            return documentos;
        }

        public static Documento? GetPorId(int id)
        {
            Documento? documento = null;
            
            try
            {
                using (var connection = new SqlConnection(_connectionString))
                {
                    connection.Open();
                    string query = "SELECT * FROM Documentos WHERE Id = @Id";
                    
                    using (var command = new SqlCommand(query, connection))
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
                Logger.LogError("Error al obtener documento por ID", ex);
                System.Diagnostics.Debug.WriteLine($"Error al obtener documento por ID: {ex.Message}");
            }
            
            return documento;
        }

        public static bool Insert(Documento doc)
        {
            try
            {
                using (var connection = new SqlConnection(_connectionString))
                {
                    connection.Open();
                    string query = @"
                        INSERT INTO Documentos (
                            NumeroRadicado, FechaRecepcion, Procedencia, NombreRemitente, 
                            Asunto, TieneAnexos, NumeroFolios, RutaOrigen, Estado,
                            EntidadRemitente, EntidadProductora, UnidadAdministrativa, OficinaProductora, Objeto,
                            RegistroAnio, RegistroMes, RegistroDia, NumeroTransferenciaEntrada,
                            NumeroOrden, CodigoExpediente, NombreSerie, NombreUnidadDocumental,
                            FechaInicial, FechaFinal, SoporteFisico, SoporteElectronico,
                            PapelCaja, PapelCarpeta, PapelTomo, NumeroFoliosExpediente,
                            OtroTipo, OtroCantidad, ElectronicoUbicacion, ElectronicoCantidad, ElectronicoTamano, Notas
                        )
                        VALUES (
                            @NumeroRadicado, @FechaRecepcion, @Procedencia, @NombreRemitente, 
                            @Asunto, @TieneAnexos, @NumeroFolios, @RutaOrigen, @Estado,
                            @EntidadRemitente, @EntidadProductora, @UnidadAdministrativa, @OficinaProductora, @Objeto,
                            @RegistroAnio, @RegistroMes, @RegistroDia, @NumeroTransferenciaEntrada,
                            @NumeroOrden, @CodigoExpediente, @NombreSerie, @NombreUnidadDocumental,
                            @FechaInicial, @FechaFinal, @SoporteFisico, @SoporteElectronico,
                            @PapelCaja, @PapelCarpeta, @PapelTomo, @NumeroFoliosExpediente,
                            @OtroTipo, @OtroCantidad, @ElectronicoUbicacion, @ElectronicoCantidad, @ElectronicoTamano, @Notas
                        );
                        SELECT SCOPE_IDENTITY();";
                    
                    using (var command = new SqlCommand(query, connection))
                    {
                        // Parámetros básicos
                        command.Parameters.AddWithValue("@NumeroRadicado", doc.NumeroRadicado);
                        command.Parameters.AddWithValue("@FechaRecepcion", doc.FechaRecepcion);
                        command.Parameters.AddWithValue("@Procedencia", doc.Procedencia);
                        command.Parameters.AddWithValue("@NombreRemitente", doc.NombreRemitente);
                        command.Parameters.AddWithValue("@Asunto", doc.Asunto);
                        command.Parameters.AddWithValue("@TieneAnexos", doc.TieneAnexos);
                        command.Parameters.AddWithValue("@NumeroFolios", doc.NumeroFolios);
                        command.Parameters.AddWithValue("@RutaOrigen", (object?)doc.RutaOrigen ?? DBNull.Value);
                        command.Parameters.AddWithValue("@Estado", doc.Estado);

                        // Parámetros FUID - Información de Remitente
                        command.Parameters.AddWithValue("@EntidadRemitente", (object?)doc.EntidadRemitente ?? DBNull.Value);
                        command.Parameters.AddWithValue("@EntidadProductora", (object?)doc.EntidadProductora ?? DBNull.Value);
                        command.Parameters.AddWithValue("@UnidadAdministrativa", (object?)doc.UnidadAdministrativa ?? DBNull.Value);
                        command.Parameters.AddWithValue("@OficinaProductora", (object?)doc.OficinaProductora ?? DBNull.Value);
                        command.Parameters.AddWithValue("@Objeto", (object?)doc.Objeto ?? DBNull.Value);

                        // Parámetros FUID - Registro de Entrada
                        command.Parameters.AddWithValue("@RegistroAnio", doc.RegistroAnioInt > 0 ? (object?)doc.RegistroAnioInt : DBNull.Value);
                        command.Parameters.AddWithValue("@RegistroMes", (object?)doc.RegistroMes ?? DBNull.Value);
                        command.Parameters.AddWithValue("@RegistroDia", (object?)doc.RegistroDia ?? DBNull.Value);
                        command.Parameters.AddWithValue("@NumeroTransferenciaEntrada", (object?)doc.NumeroTransferenciaEntrada ?? DBNull.Value);

                        // Parámetros FUID - Información de Expedientes
                        command.Parameters.AddWithValue("@NumeroOrden", (object?)doc.NumeroOrden ?? DBNull.Value);
                        command.Parameters.AddWithValue("@CodigoExpediente", (object?)doc.CodigoExpediente ?? DBNull.Value);
                        command.Parameters.AddWithValue("@NombreSerie", (object?)doc.NombreSerie ?? DBNull.Value);
                        command.Parameters.AddWithValue("@NombreUnidadDocumental", (object?)doc.NombreUnidadDocumental ?? DBNull.Value);
                        command.Parameters.AddWithValue("@FechaInicial", (object?)doc.FechaInicial ?? DBNull.Value);
                        command.Parameters.AddWithValue("@FechaFinal", (object?)doc.FechaFinal ?? DBNull.Value);
                        command.Parameters.AddWithValue("@SoporteFisico", doc.SoporteFisico);
                        command.Parameters.AddWithValue("@SoporteElectronico", doc.SoporteElectronico);

                        // Parámetros FUID - Organización Física/Electrónica
                        command.Parameters.AddWithValue("@PapelCaja", (object?)doc.PapelCaja ?? DBNull.Value);
                        command.Parameters.AddWithValue("@PapelCarpeta", (object?)doc.PapelCarpeta ?? DBNull.Value);
                        command.Parameters.AddWithValue("@PapelTomo", (object?)doc.PapelTomo ?? DBNull.Value);
                        command.Parameters.AddWithValue("@NumeroFoliosExpediente", doc.NumeroFoliosExpediente > 0 ? (object?)doc.NumeroFoliosExpediente : DBNull.Value);
                        command.Parameters.AddWithValue("@OtroTipo", (object?)doc.OtroTipo ?? DBNull.Value);
                        command.Parameters.AddWithValue("@OtroCantidad", (object?)doc.OtroCantidad ?? DBNull.Value);
                        command.Parameters.AddWithValue("@ElectronicoUbicacion", (object?)doc.ElectronicoUbicacion ?? DBNull.Value);
                        command.Parameters.AddWithValue("@ElectronicoCantidad", (object?)doc.ElectronicoCantidad ?? DBNull.Value);
                        command.Parameters.AddWithValue("@ElectronicoTamano", (object?)doc.ElectronicoTamano ?? DBNull.Value);
                        command.Parameters.AddWithValue("@Notas", (object?)doc.Notas ?? DBNull.Value);
                        
                        var result = command.ExecuteScalar();
                        if (result != null)
                        {
                            doc.Id = Convert.ToInt32(result);
                            Logger.LogDatabase("INSERT", $"Documento guardado con ID: {doc.Id}, Radicado: {doc.NumeroRadicado}");
                            return true;
                        }
                    }
                }
            }
            catch (Exception ex)
            {
                Logger.LogError("Error al insertar documento", ex);
                System.Diagnostics.Debug.WriteLine($"Error al insertar documento: {ex.Message}");
            }
            
            return false;
        }

        public static bool Update(Documento doc)
        {
            try
            {
                using (var connection = new SqlConnection(_connectionString))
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
                            RegistroAnio = @RegistroAnio, 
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
                            Notas = @Notas
                        WHERE Id = @Id";
                    
                    using (var command = new SqlCommand(query, connection))
                    {
                        command.Parameters.AddWithValue("@Id", doc.Id);
                        command.Parameters.AddWithValue("@NumeroRadicado", doc.NumeroRadicado);
                        command.Parameters.AddWithValue("@FechaRecepcion", doc.FechaRecepcion);
                        command.Parameters.AddWithValue("@Procedencia", doc.Procedencia);
                        command.Parameters.AddWithValue("@NombreRemitente", doc.NombreRemitente);
                        command.Parameters.AddWithValue("@Asunto", doc.Asunto);
                        command.Parameters.AddWithValue("@TieneAnexos", doc.TieneAnexos);
                        command.Parameters.AddWithValue("@NumeroFolios", doc.NumeroFolios);
                        command.Parameters.AddWithValue("@RutaOrigen", (object?)doc.RutaOrigen ?? DBNull.Value);
                        command.Parameters.AddWithValue("@Estado", doc.Estado);
                        command.Parameters.AddWithValue("@EntidadRemitente", (object?)doc.EntidadRemitente ?? DBNull.Value);
                        command.Parameters.AddWithValue("@EntidadProductora", (object?)doc.EntidadProductora ?? DBNull.Value);
                        command.Parameters.AddWithValue("@UnidadAdministrativa", (object?)doc.UnidadAdministrativa ?? DBNull.Value);
                        command.Parameters.AddWithValue("@OficinaProductora", (object?)doc.OficinaProductora ?? DBNull.Value);
                        command.Parameters.AddWithValue("@Objeto", (object?)doc.Objeto ?? DBNull.Value);
                        command.Parameters.AddWithValue("@RegistroAnio", doc.RegistroAnioInt > 0 ? (object?)doc.RegistroAnioInt : DBNull.Value);
                        command.Parameters.AddWithValue("@RegistroMes", (object?)doc.RegistroMes ?? DBNull.Value);
                        command.Parameters.AddWithValue("@RegistroDia", (object?)doc.RegistroDia ?? DBNull.Value);
                        command.Parameters.AddWithValue("@NumeroTransferenciaEntrada", (object?)doc.NumeroTransferenciaEntrada ?? DBNull.Value);
                        command.Parameters.AddWithValue("@NumeroOrden", (object?)doc.NumeroOrden ?? DBNull.Value);
                        command.Parameters.AddWithValue("@CodigoExpediente", (object?)doc.CodigoExpediente ?? DBNull.Value);
                        command.Parameters.AddWithValue("@NombreSerie", (object?)doc.NombreSerie ?? DBNull.Value);
                        command.Parameters.AddWithValue("@NombreUnidadDocumental", (object?)doc.NombreUnidadDocumental ?? DBNull.Value);
                        command.Parameters.AddWithValue("@FechaInicial", (object?)doc.FechaInicial ?? DBNull.Value);
                        command.Parameters.AddWithValue("@FechaFinal", (object?)doc.FechaFinal ?? DBNull.Value);
                        command.Parameters.AddWithValue("@SoporteFisico", doc.SoporteFisico);
                        command.Parameters.AddWithValue("@SoporteElectronico", doc.SoporteElectronico);
                        command.Parameters.AddWithValue("@PapelCaja", (object?)doc.PapelCaja ?? DBNull.Value);
                        command.Parameters.AddWithValue("@PapelCarpeta", (object?)doc.PapelCarpeta ?? DBNull.Value);
                        command.Parameters.AddWithValue("@PapelTomo", (object?)doc.PapelTomo ?? DBNull.Value);
                        command.Parameters.AddWithValue("@NumeroFoliosExpediente", doc.NumeroFoliosExpediente > 0 ? (object?)doc.NumeroFoliosExpediente : DBNull.Value);
                        command.Parameters.AddWithValue("@OtroTipo", (object?)doc.OtroTipo ?? DBNull.Value);
                        command.Parameters.AddWithValue("@OtroCantidad", (object?)doc.OtroCantidad ?? DBNull.Value);
                        command.Parameters.AddWithValue("@ElectronicoUbicacion", (object?)doc.ElectronicoUbicacion ?? DBNull.Value);
                        command.Parameters.AddWithValue("@ElectronicoCantidad", (object?)doc.ElectronicoCantidad ?? DBNull.Value);
                        command.Parameters.AddWithValue("@ElectronicoTamano", (object?)doc.ElectronicoTamano ?? DBNull.Value);
                        command.Parameters.AddWithValue("@Notas", (object?)doc.Notas ?? DBNull.Value);
                        
                        int rowsAffected = command.ExecuteNonQuery();
                        if (rowsAffected > 0)
                        {
                            Logger.LogDatabase("UPDATE", $"Documento actualizado con ID: {doc.Id}");
                            return true;
                        }
                    }
                }
            }
            catch (Exception ex)
            {
                Logger.LogError("Error al actualizar documento", ex);
                System.Diagnostics.Debug.WriteLine($"Error al actualizar documento: {ex.Message}");
            }
            
            return false;
        }

        public static bool Delete(int id)
        {
            try
            {
                using (var connection = new SqlConnection(_connectionString))
                {
                    connection.Open();
                    string query = "DELETE FROM Documentos WHERE Id = @Id";
                    
                    using (var command = new SqlCommand(query, connection))
                    {
                        command.Parameters.AddWithValue("@Id", id);
                        
                        int rowsAffected = command.ExecuteNonQuery();
                        if (rowsAffected > 0)
                        {
                            Logger.LogDatabase("DELETE", $"Documento eliminado con ID: {id}");
                            return true;
                        }
                    }
                }
            }
            catch (Exception ex)
            {
                Logger.LogError("Error al eliminar documento", ex);
                System.Diagnostics.Debug.WriteLine($"Error al eliminar documento: {ex.Message}");
            }
            
            return false;
        }

        public static List<Documento> BuscarPorCriterio(string criterio, string valor)
        {
            var documentos = new List<Documento>();
            
            try
            {
                using (var connection = new SqlConnection(_connectionString))
                {
                    connection.Open();
                    string query = @"
                        SELECT TOP 50 * FROM Documentos 
                        WHERE (@Criterio = 'Todos' OR 
                               @Criterio = 'NumeroRadicado' AND NumeroRadicado LIKE '%' + @Valor + '%' OR
                               @Criterio = 'NombreRemitente' AND NombreRemitente LIKE '%' + @Valor + '%' OR
                               @Criterio = 'Asunto' AND Asunto LIKE '%' + @Valor + '%' OR
                               @Criterio = 'EntidadRemitente' AND EntidadRemitente LIKE '%' + @Valor + '%' OR
                               @Criterio = 'NombreSerie' AND NombreSerie LIKE '%' + @Valor + '%' OR
                               @Criterio = 'NombreUnidadDocumental' AND NombreUnidadDocumental LIKE '%' + @Valor + '%')
                        ORDER BY FechaRecepcion DESC";
                    
                    using (var command = new SqlCommand(query, connection))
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
                Logger.LogError("Error al buscar documentos", ex);
                System.Diagnostics.Debug.WriteLine($"Error al buscar documentos: {ex.Message}");
            }
            
            return documentos;
        }

        private static Documento MapFromReader(SqlDataReader reader)
        {
            return new Documento
            {
                Id = reader.GetInt32(0),
                NumeroRadicado = reader.GetString(1),
                FechaRecepcion = reader.GetDateTime(2),
                Procedencia = reader.GetString(3),
                NombreRemitente = reader.GetString(4),
                Asunto = reader.GetString(5),
                TieneAnexos = reader.GetBoolean(6),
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
                SoporteFisico = reader.IsDBNull(27) ? false : reader.GetBoolean(27),
                SoporteElectronico = reader.IsDBNull(28) ? false : reader.GetBoolean(28),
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
