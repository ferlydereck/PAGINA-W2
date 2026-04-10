using System;
using System.Collections.Generic;
using System.Data;
using Microsoft.Data.SqlClient;
using GestionDocumental.Models;

namespace GestionDocumental.Database
{
    public class DocumentoRepositorySQL
    {
        public static List<Documento> GetTodos()
        {
            var documentos = new List<Documento>();
            
            try
            {
                using (var connection = DatabaseConnection.GetConnection())
                {
                    connection.Open();
                    string query = "SELECT * FROM Documentos ORDER BY FechaCreacion DESC";
                    
                    using (var command = new SqlCommand(query, connection))
                    {
                        using (var reader = command.ExecuteReader())
                        {
                            while (reader.Read())
                            {
                                documentos.Add(MapReaderToDocumento(reader));
                            }
                        }
                    }
                }
            }
            catch (Exception ex)
            {
                throw new Exception($"Error al obtener documentos: {ex.Message}", ex);
            }
            
            return documentos;
        }

        public static Documento GetById(int id)
        {
            try
            {
                using (var connection = DatabaseConnection.GetConnection())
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
                                return MapReaderToDocumento(reader);
                            }
                        }
                    }
                }
            }
            catch (Exception ex)
            {
                throw new Exception($"Error al obtener documento: {ex.Message}", ex);
            }
            
            return null;
        }

        public static int Insertar(Documento documento)
        {
            try
            {
                using (var connection = DatabaseConnection.GetConnection())
                {
                    connection.Open();
                    
                    string query = @"
                        INSERT INTO Documentos (
                            EntidadRemitente, EntidadProductora, UnidadAdministrativa, OficinaProductora,
                            CodigoDependencia, Objeto, RegistroAnio, RegistroMes, RegistroDia,
                            NumeroTransferenciaEntrada, NumeroOrden, CodigoExpediente, NombreSerie,
                            NombreUnidadDocumental, FechaInicial, FechaFinal, SoporteFisico, SoporteElectronico,
                            PapelCaja, PapelCarpeta, PapelTomo, NumeroFolios, OtroTipo, OtroCantidad,
                            OtroNumeroCarpeta, OtroNumeroCaja, ElectronicoUbicacion, ElectronicoCantidad,
                            ElectronicoTamano, Notas, Contratista, ArchivoNumeroTransferencia,
                            Bodega, Estante, Entrepano, NumeroConsecutivo, Estado, UsuarioCreacion
                        ) VALUES (
                            @EntidadRemitente, @EntidadProductora, @UnidadAdministrativa, @OficinaProductora,
                            @CodigoDependencia, @Objeto, @RegistroAnio, @RegistroMes, @RegistroDia,
                            @NumeroTransferenciaEntrada, @NumeroOrden, @CodigoExpediente, @NombreSerie,
                            @NombreUnidadDocumental, @FechaInicial, @FechaFinal, @SoporteFisico, @SoporteElectronico,
                            @PapelCaja, @PapelCarpeta, @PapelTomo, @NumeroFolios, @OtroTipo, @OtroCantidad,
                            @OtroNumeroCarpeta, @OtroNumeroCaja, @ElectronicoUbicacion, @ElectronicoCantidad,
                            @ElectronicoTamano, @Notas, @Contratista, @ArchivoNumeroTransferencia,
                            @Bodega, @Estante, @Entrepano, @NumeroConsecutivo, @Estado, @UsuarioCreacion
                        );
                        
                        SELECT SCOPE_IDENTITY();";
                    
                    using (var command = new SqlCommand(query, connection))
                    {
                        AddParametersToCommand(command, documento);
                        command.Parameters.AddWithValue("@UsuarioCreacion", Environment.UserName);
                        
                        var result = command.ExecuteScalar();
                        return Convert.ToInt32(result);
                    }
                }
            }
            catch (Exception ex)
            {
                throw new Exception($"Error al insertar documento: {ex.Message}", ex);
            }
        }

        public static bool Actualizar(Documento documento)
        {
            try
            {
                using (var connection = DatabaseConnection.GetConnection())
                {
                    connection.Open();
                    
                    string query = @"
                        UPDATE Documentos SET
                            EntidadRemitente = @EntidadRemitente,
                            EntidadProductora = @EntidadProductora,
                            UnidadAdministrativa = @UnidadAdministrativa,
                            OficinaProductora = @OficinaProductora,
                            CodigoDependencia = @CodigoDependencia,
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
                            NumeroFolios = @NumeroFolios,
                            OtroTipo = @OtroTipo,
                            OtroCantidad = @OtroCantidad,
                            OtroNumeroCarpeta = @OtroNumeroCarpeta,
                            OtroNumeroCaja = @OtroNumeroCaja,
                            ElectronicoUbicacion = @ElectronicoUbicacion,
                            ElectronicoCantidad = @ElectronicoCantidad,
                            ElectronicoTamano = @ElectronicoTamano,
                            Notas = @Notas,
                            Contratista = @Contratista,
                            ArchivoNumeroTransferencia = @ArchivoNumeroTransferencia,
                            Bodega = @Bodega,
                            Estante = @Estante,
                            Entrepano = @Entrepano,
                            NumeroConsecutivo = @NumeroConsecutivo,
                            Estado = @Estado,
                            UsuarioActualizacion = @UsuarioActualizacion
                        WHERE Id = @Id";
                    
                    using (var command = new SqlCommand(query, connection))
                    {
                        AddParametersToCommand(command, documento);
                        command.Parameters.AddWithValue("@UsuarioActualizacion", Environment.UserName);
                        command.Parameters.AddWithValue("@Id", documento.Id);
                        
                        int rowsAffected = command.ExecuteNonQuery();
                        return rowsAffected > 0;
                    }
                }
            }
            catch (Exception ex)
            {
                throw new Exception($"Error al actualizar documento: {ex.Message}", ex);
            }
        }

        public static bool Eliminar(int id)
        {
            try
            {
                using (var connection = DatabaseConnection.GetConnection())
                {
                    connection.Open();
                    string query = "DELETE FROM Documentos WHERE Id = @Id";
                    
                    using (var command = new SqlCommand(query, connection))
                    {
                        command.Parameters.AddWithValue("@Id", id);
                        
                        int rowsAffected = command.ExecuteNonQuery();
                        return rowsAffected > 0;
                    }
                }
            }
            catch (Exception ex)
            {
                throw new Exception($"Error al eliminar documento: {ex.Message}", ex);
            }
        }

        public static List<Documento> Buscar(string criterio, string valor)
        {
            var documentos = new List<Documento>();
            
            try
            {
                using (var connection = DatabaseConnection.GetConnection())
                {
                    connection.Open();
                    
                    string query = $"SELECT * FROM Documentos WHERE {criterio} LIKE @Valor ORDER BY FechaCreacion DESC";
                    
                    using (var command = new SqlCommand(query, connection))
                    {
                        command.Parameters.AddWithValue("@Valor", $"%{valor}%");
                        
                        using (var reader = command.ExecuteReader())
                        {
                            while (reader.Read())
                            {
                                documentos.Add(MapReaderToDocumento(reader));
                            }
                        }
                    }
                }
            }
            catch (Exception ex)
            {
                throw new Exception($"Error al buscar documentos: {ex.Message}", ex);
            }
            
            return documentos;
        }

        private static Documento MapReaderToDocumento(SqlDataReader reader)
        {
            return new Documento
            {
                Id = reader.GetInt32("Id"),
                EntidadRemitente = reader["EntidadRemitente"].ToString(),
                EntidadProductora = reader["EntidadProductora"].ToString(),
                UnidadAdministrativa = reader["UnidadAdministrativa"].ToString(),
                OficinaProductora = reader["OficinaProductora"].ToString(),
                CodigoDependencia = reader["CodigoDependencia"].ToString(),
                Objeto = reader["Objeto"].ToString(),
                RegistroAnio = reader["RegistroAnio"].ToString(),
                RegistroMes = reader["RegistroMes"].ToString(),
                RegistroDia = reader["RegistroDia"].ToString(),
                NumeroTransferenciaEntrada = reader["NumeroTransferenciaEntrada"].ToString(),
                NumeroOrden = reader["NumeroOrden"].ToString(),
                CodigoExpediente = reader["CodigoExpediente"].ToString(),
                NombreSerie = reader["NombreSerie"].ToString(),
                NombreUnidadDocumental = reader["NombreUnidadDocumental"].ToString(),
                FechaInicial = reader["FechaInicial"] != DBNull.Value ? reader.GetDateTime("FechaInicial") : (DateTime?)null,
                FechaFinal = reader["FechaFinal"] != DBNull.Value ? reader.GetDateTime("FechaFinal") : (DateTime?)null,
                SoporteFisico = reader.GetBoolean("SoporteFisico"),
                SoporteElectronico = reader.GetBoolean("SoporteElectronico"),
                PapelCaja = reader["PapelCaja"].ToString(),
                PapelCarpeta = reader["PapelCarpeta"].ToString(),
                PapelTomo = reader["PapelTomo"].ToString(),
                NumeroFolios = reader.GetInt32("NumeroFolios"),
                OtroTipo = reader["OtroTipo"].ToString(),
                OtroCantidad = reader["OtroCantidad"] != DBNull.Value ? reader.GetInt32("OtroCantidad") : 0,
                OtroNumeroCarpeta = reader["OtroNumeroCarpeta"].ToString(),
                OtroNumeroCaja = reader["OtroNumeroCaja"].ToString(),
                ElectronicoUbicacion = reader["ElectronicoUbicacion"].ToString(),
                ElectronicoCantidad = reader["ElectronicoCantidad"] != DBNull.Value ? reader.GetInt32("ElectronicoCantidad") : 0,
                ElectronicoTamano = reader["ElectronicoTamano"].ToString(),
                Notas = reader["Notas"].ToString(),
                Contratista = reader["Contratista"].ToString(),
                ArchivoNumeroTransferencia = reader["ArchivoNumeroTransferencia"].ToString(),
                Bodega = reader["Bodega"].ToString(),
                Estante = reader["Estante"].ToString(),
                Entrepano = reader["Entrepano"].ToString(),
                NumeroConsecutivo = reader["NumeroConsecutivo"].ToString(),
                Estado = reader["Estado"].ToString(),
                FechaCreacion = reader.GetDateTime("FechaCreacion"),
                FechaActualizacion = reader.GetDateTime("FechaActualizacion"),
                UsuarioCreacion = reader["UsuarioCreacion"].ToString(),
                UsuarioActualizacion = reader["UsuarioActualizacion"].ToString()
            };
        }

        private static void AddParametersToCommand(SqlCommand command, Documento documento)
        {
            command.Parameters.AddWithValue("@EntidadRemitente", documento.EntidadRemitente);
            command.Parameters.AddWithValue("@EntidadProductora", documento.EntidadProductora);
            command.Parameters.AddWithValue("@UnidadAdministrativa", documento.UnidadAdministrativa);
            command.Parameters.AddWithValue("@OficinaProductora", documento.OficinaProductora);
            command.Parameters.AddWithValue("@CodigoDependencia", documento.CodigoDependencia);
            command.Parameters.AddWithValue("@Objeto", documento.Objeto);
            command.Parameters.AddWithValue("@RegistroAnio", documento.RegistroAnio);
            command.Parameters.AddWithValue("@RegistroMes", documento.RegistroMes);
            command.Parameters.AddWithValue("@RegistroDia", documento.RegistroDia);
            command.Parameters.AddWithValue("@NumeroTransferenciaEntrada", documento.NumeroTransferenciaEntrada);
            command.Parameters.AddWithValue("@NumeroOrden", documento.NumeroOrden);
            command.Parameters.AddWithValue("@CodigoExpediente", documento.CodigoExpediente);
            command.Parameters.AddWithValue("@NombreSerie", documento.NombreSerie);
            command.Parameters.AddWithValue("@NombreUnidadDocumental", documento.NombreUnidadDocumental);
            command.Parameters.AddWithValue("@FechaInicial", documento.FechaInicial ?? (object)DBNull.Value);
            command.Parameters.AddWithValue("@FechaFinal", documento.FechaFinal ?? (object)DBNull.Value);
            command.Parameters.AddWithValue("@SoporteFisico", documento.SoporteFisico);
            command.Parameters.AddWithValue("@SoporteElectronico", documento.SoporteElectronico);
            command.Parameters.AddWithValue("@PapelCaja", documento.PapelCaja);
            command.Parameters.AddWithValue("@PapelCarpeta", documento.PapelCarpeta);
            command.Parameters.AddWithValue("@PapelTomo", documento.PapelTomo);
            command.Parameters.AddWithValue("@NumeroFolios", documento.NumeroFolios);
            command.Parameters.AddWithValue("@OtroTipo", documento.OtroTipo);
            command.Parameters.AddWithValue("@OtroCantidad", documento.OtroCantidad);
            command.Parameters.AddWithValue("@OtroNumeroCarpeta", documento.OtroNumeroCarpeta);
            command.Parameters.AddWithValue("@OtroNumeroCaja", documento.OtroNumeroCaja);
            command.Parameters.AddWithValue("@ElectronicoUbicacion", documento.ElectronicoUbicacion);
            command.Parameters.AddWithValue("@ElectronicoCantidad", documento.ElectronicoCantidad);
            command.Parameters.AddWithValue("@ElectronicoTamano", documento.ElectronicoTamano);
            command.Parameters.AddWithValue("@Notas", documento.Notas);
            command.Parameters.AddWithValue("@Contratista", documento.Contratista);
            command.Parameters.AddWithValue("@ArchivoNumeroTransferencia", documento.ArchivoNumeroTransferencia);
            command.Parameters.AddWithValue("@Bodega", documento.Bodega);
            command.Parameters.AddWithValue("@Estante", documento.Estante);
            command.Parameters.AddWithValue("@Entrepano", documento.Entrepano);
            command.Parameters.AddWithValue("@NumeroConsecutivo", documento.NumeroConsecutivo);
            command.Parameters.AddWithValue("@Estado", documento.Estado);
        }
    }
}
