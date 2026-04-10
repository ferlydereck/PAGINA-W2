-- Crear base de datos de gestión documental
CREATE DATABASE IF NOT EXISTS GestionDocumental;

USE GestionDocumental;

-- Crear tabla de documentos
CREATE TABLE IF NOT EXISTS Documentos (
    Id INT PRIMARY KEY AUTO_INCREMENT,
    EntidadRemitente VARCHAR(255) NOT NULL,
    EntidadProductora VARCHAR(255) NOT NULL,
    UnidadAdministrativa VARCHAR(255),
    OficinaProductora VARCHAR(255),
    CodigoDependencia VARCHAR(50),
    Objeto TEXT,
    RegistroAnio VARCHAR(4),
    RegistroMes VARCHAR(2),
    RegistroDia VARCHAR(2),
    NumeroTransferenciaEntrada VARCHAR(50),
    NumeroOrden VARCHAR(50),
    CodigoExpediente VARCHAR(50),
    NombreSerie VARCHAR(255),
    NombreUnidadDocumental VARCHAR(255) NOT NULL,
    FechaInicial DATE,
    FechaFinal DATE,
    SoporteFisico BOOLEAN DEFAULT FALSE,
    SoporteElectronico BOOLEAN DEFAULT FALSE,
    PapelCaja VARCHAR(50),
    PapelCarpeta VARCHAR(50),
    PapelTomo VARCHAR(50),
    NumeroFolios INT DEFAULT 1,
    OtroTipo VARCHAR(100),
    OtroCantidad INT,
    OtroNumeroCarpeta VARCHAR(50),
    OtroNumeroCaja VARCHAR(50),
    ElectronicoUbicacion VARCHAR(255),
    ElectronicoCantidad INT,
    ElectronicoTamano VARCHAR(50),
    Notas TEXT,
    Contratista VARCHAR(255),
    ArchivoNumeroTransferencia VARCHAR(50),
    Bodega VARCHAR(50),
    Estante VARCHAR(50),
    Entrepano VARCHAR(50),
    NumeroConsecutivo VARCHAR(50),
    Estado VARCHAR(50) DEFAULT 'Borrador',
    FechaCreacion DATETIME DEFAULT CURRENT_TIMESTAMP,
    FechaActualizacion DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    UsuarioCreacion VARCHAR(100),
    UsuarioActualizacion VARCHAR(100)
);

-- Crear índices para mejor rendimiento
CREATE INDEX IF NOT EXISTS idx_documentos_estado ON Documentos(Estado);
CREATE INDEX IF NOT EXISTS idx_documentos_fecha_creacion ON Documentos(FechaCreacion);
CREATE INDEX IF NOT EXISTS idx_documentos_nombre_unidad ON Documentos(NombreUnidadDocumental);
CREATE INDEX IF NOT EXISTS idx_documentos_numero_orden ON Documentos(NumeroOrden);

-- Insertar datos de ejemplo
INSERT INTO Documentos (
    EntidadRemitente, EntidadProductora, UnidadAdministrativa, OficinaProductora,
    CodigoDependencia, Objeto, RegistroAnio, RegistroMes, RegistroDia,
    NumeroTransferenciaEntrada, NumeroOrden, CodigoExpediente, NombreSerie,
    NombreUnidadDocumental, FechaInicial, FechaFinal, SoporteFisico, SoporteElectronico,
    PapelCaja, PapelCarpeta, PapelTomo, NumeroFolios, Estado, UsuarioCreacion
) VALUES (
    'Alcaldía Municipal de Ovejas', 'Alcaldía Municipal de Ovejas', 'Secretaría General',
    'Oficina de Archivo', 'SG-001', 'Documentos administrativos 2024',
    '2024', '04', '09', 'TR-001', 'ORD-001', 'EXP-001', 'Series Administrativas',
    'Actos Administrativos 2024', '2024-01-01', '2024-12-31', TRUE, FALSE,
    'CAJA-001', 'CARPETA-001', 'TOMO-001', 50, 'Aprobado', 'admin'
);

-- Mostrar la estructura de la tabla
DESCRIBE Documentos;
