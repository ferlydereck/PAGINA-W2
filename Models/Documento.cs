using System;

namespace GestionDocumental.Models
{
    public class Documento
    {
        // Campos principales
        public int Id { get; set; }
        public string NumeroRadicado { get; set; } = "";
        public DateTime FechaRecepcion { get; set; } = DateTime.Now;
        public string Procedencia { get; set; } = "";
        public string NombreRemitente { get; set; } = "";
        public string Asunto { get; set; } = "";
        public bool TieneAnexos { get; set; } = false;
        public int NumeroFolios { get; set; } = 1;
        public string? RutaOrigen { get; set; }
        public string Estado { get; set; } = "Borrador";
        public DateTime FechaCreacion { get; set; } = DateTime.Now;
        public DateTime FechaModificacion { get; set; } = DateTime.Now;
        
        // Campos completos de la base de datos SQL
        public string EntidadRemitente { get; set; } = "";
        public string EntidadProductora { get; set; } = "";
        public string UnidadAdministrativa { get; set; } = "";
        public string OficinaProductora { get; set; } = "";
        public string CodigoDependencia { get; set; } = "";
        public string Objeto { get; set; } = "";
        public string RegistroAnio { get; set; } = "";
        public string RegistroMes { get; set; } = "";
        public string RegistroDia { get; set; } = "";
        public int RegistroAnioInt { get; set; } = 0;
        public string NumeroTransferenciaEntrada { get; set; } = "";
        public string NumeroOrden { get; set; } = "";
        public string CodigoExpediente { get; set; } = "";
        public string NombreSerie { get; set; } = "";
        public string NombreUnidadDocumental { get; set; } = "";
        public DateTime? FechaInicial { get; set; }
        public DateTime? FechaFinal { get; set; }
        public bool SoporteFisico { get; set; } = false;
        public bool SoporteElectronico { get; set; } = false;
        public string PapelCaja { get; set; } = "";
        public string PapelCarpeta { get; set; } = "";
        public string PapelTomo { get; set; } = "";
        public int NumeroFoliosExpediente { get; set; } = 0;
        public string OtroTipo { get; set; } = "";
        public int OtroCantidad { get; set; } = 0;
        public string OtroNumeroCarpeta { get; set; } = "";
        public string OtroNumeroCaja { get; set; } = "";
        public string ElectronicoUbicacion { get; set; } = "";
        public int ElectronicoCantidad { get; set; } = 0;
        public string ElectronicoTamano { get; set; } = "";
        public string Notas { get; set; } = "";
        public string Contratista { get; set; } = "";
        public string ArchivoNumeroTransferencia { get; set; } = "";
        public string Bodega { get; set; } = "";
        public string Estante { get; set; } = "";
        public string Entrepano { get; set; } = "";
        public string NumeroConsecutivo { get; set; } = "";
        
        // Campos de auditoría
        public DateTime FechaActualizacion { get; set; } = DateTime.Now;
        public string UsuarioCreacion { get; set; } = "";
        public string UsuarioActualizacion { get; set; } = "";
    }
}
