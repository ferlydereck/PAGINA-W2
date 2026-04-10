using System;
using System.Drawing;
using System.Windows.Forms;
using GestionDocumental.Models;
using GestionDocumental.Database;

namespace GestionDocumental.Forms
{
    public partial class RecepcionForm : Form
    {
        private TextBox txtNumeroRadicado;
        private TextBox txtProcedencia;
        private TextBox txtNombreRemitente;
        private TextBox txtAsunto;
        private CheckBox chkTieneAnexos;
        private NumericUpDown numNumeroFolios;
        private TextBox txtEntidadRemitente;
        private TextBox txtEntidadProductora;
        private TextBox txtUnidadAdministrativa;
        private TextBox txtOficinaProductora;
        private TextBox txtObjeto;
        private TextBox txtNumeroOrden;
        private TextBox txtCodigoExpediente;
        private TextBox txtNombreSerie;
        private TextBox txtNombreUnidadDocumental;
        private DateTimePicker dtpFechaInicial;
        private DateTimePicker dtpFechaFinal;
        private CheckBox chkSoporteFisico;
        private CheckBox chkSoporteElectronico;
        private TextBox txtPapelCaja;
        private TextBox txtPapelCarpeta;
        private TextBox txtPapelTomo;
        private NumericUpDown numNumeroFoliosExpediente;
        private TextBox txtNotas;
        private Button btnGuardar;
        private Button btnCancelar;
        private Button btnLimpiar;

        public RecepcionForm()
        {
            InitializeComponent();
            GenerateRadicado();
        }

        private void InitializeComponent()
        {
            this.Text = "Recepción de Documentos";
            this.Size = new System.Drawing.Size(800, 600);
            this.StartPosition = FormStartPosition.CenterParent;

            // Create scrollable panel
            var scrollPanel = new Panel
            {
                Dock = DockStyle.Fill,
                AutoScroll = true
            };

            // Basic Information Section
            var basicSection = CreateBasicInfoSection();
            
            // FUID Sections
            var remitenteSection = CreateRemitenteSection();
            var expedienteSection = CreateExpedienteSection();
            var soporteSection = CreateSoporteSection();
            var notasSection = CreateNotasSection();

            // Buttons
            var buttonPanel = CreateButtonPanel();

            scrollPanel.Controls.AddRange(new Control[] { 
                basicSection, remitenteSection, expedienteSection, 
                soporteSection, notasSection, buttonPanel 
            });

            this.Controls.Add(scrollPanel);
        }

        private Panel CreateBasicInfoSection()
        {
            var panel = new Panel
            {
                Location = new System.Drawing.Point(10, 10),
                Size = new System.Drawing.Size(760, 150),
                BorderStyle = BorderStyle.FixedSingle
            };

            var lblTitle = new Label
            {
                Text = "Información Básica",
                Font = new System.Drawing.Font("Arial", 12, FontStyle.Bold),
                Location = new System.Drawing.Point(10, 10),
                AutoSize = true
            };

            txtNumeroRadicado = CreateTextBox(10, 40, 200, "Número Radicado", true);
            txtProcedencia = CreateTextBox(220, 40, 200, "Procedencia", false);
            txtNombreRemitente = CreateTextBox(430, 40, 200, "Nombre Remitente", false);
            
            txtAsunto = CreateTextBox(10, 80, 620, "Asunto", false);
            
            chkTieneAnexos = new CheckBox
            {
                Text = "Tiene Anexos",
                Location = new System.Drawing.Point(10, 120),
                AutoSize = true
            };

            numNumeroFolios = new NumericUpDown
            {
                Minimum = 1,
                Maximum = 1000,
                Value = 1,
                Location = new System.Drawing.Point(150, 120),
                Size = new System.Drawing.Size(100, 23)
            };

            var lblFolios = new Label
            {
                Text = "Número de Folios:",
                Location = new System.Drawing.Point(260, 123),
                AutoSize = true
            };

            panel.Controls.AddRange(new Control[] { 
                lblTitle, txtNumeroRadicado, txtProcedencia, txtNombreRemitente,
                txtAsunto, chkTieneAnexos, numNumeroFolios, lblFolios
            });

            return panel;
        }

        private Panel CreateRemitenteSection()
        {
            var panel = new Panel
            {
                Location = new System.Drawing.Point(10, 170),
                Size = new System.Drawing.Size(760, 120),
                BorderStyle = BorderStyle.FixedSingle
            };

            var lblTitle = new Label
            {
                Text = "Información de Remitente",
                Font = new System.Drawing.Font("Arial", 12, FontStyle.Bold),
                Location = new System.Drawing.Point(10, 10),
                AutoSize = true
            };

            txtEntidadRemitente = CreateTextBox(10, 40, 240, "Entidad Remitente", false);
            txtEntidadProductora = CreateTextBox(260, 40, 240, "Entidad Productora", false);
            txtUnidadAdministrativa = CreateTextBox(10, 80, 240, "Unidad Administrativa", false);
            txtOficinaProductora = CreateTextBox(260, 80, 240, "Oficina Productora", false);

            panel.Controls.AddRange(new Control[] { 
                lblTitle, txtEntidadRemitente, txtEntidadProductora,
                txtUnidadAdministrativa, txtOficinaProductora
            });

            return panel;
        }

        private Panel CreateExpedienteSection()
        {
            var panel = new Panel
            {
                Location = new System.Drawing.Point(10, 300),
                Size = new System.Drawing.Size(760, 150),
                BorderStyle = BorderStyle.FixedSingle
            };

            var lblTitle = new Label
            {
                Text = "Información de Expediente",
                Font = new System.Drawing.Font("Arial", 12, FontStyle.Bold),
                Location = new System.Drawing.Point(10, 10),
                AutoSize = true
            };

            txtObjeto = CreateTextBox(10, 40, 350, "Objeto", false);
            txtNumeroOrden = CreateTextBox(370, 40, 150, "Número Orden", false);
            txtCodigoExpediente = CreateTextBox(10, 80, 150, "Código Expediente", false);
            txtNombreSerie = CreateTextBox(170, 80, 200, "Nombre Serie", false);
            txtNombreUnidadDocumental = CreateTextBox(380, 80, 200, "Nombre Unidad Documental", false);

            var lblFechaInicial = new Label
            {
                Text = "Fecha Inicial:",
                Location = new System.Drawing.Point(10, 120),
                AutoSize = true
            };

            dtpFechaInicial = new DateTimePicker
            {
                Location = new System.Drawing.Point(120, 120),
                Size = new System.Drawing.Size(120, 23)
            };

            var lblFechaFinal = new Label
            {
                Text = "Fecha Final:",
                Location = new System.Drawing.Point(250, 120),
                AutoSize = true
            };

            dtpFechaFinal = new DateTimePicker
            {
                Location = new System.Drawing.Point(350, 120),
                Size = new System.Drawing.Size(120, 23)
            };

            panel.Controls.AddRange(new Control[] { 
                lblTitle, txtObjeto, txtNumeroOrden, txtCodigoExpediente,
                txtNombreSerie, txtNombreUnidadDocumental, lblFechaInicial,
                dtpFechaInicial, lblFechaFinal, dtpFechaFinal
            });

            return panel;
        }

        private Panel CreateSoporteSection()
        {
            var panel = new Panel
            {
                Location = new System.Drawing.Point(10, 460),
                Size = new System.Drawing.Size(760, 120),
                BorderStyle = BorderStyle.FixedSingle
            };

            var lblTitle = new Label
            {
                Text = "Soporte",
                Font = new System.Drawing.Font("Arial", 12, FontStyle.Bold),
                Location = new System.Drawing.Point(10, 10),
                AutoSize = true
            };

            chkSoporteFisico = new CheckBox
            {
                Text = "Soporte Físico",
                Location = new System.Drawing.Point(10, 40),
                AutoSize = true
            };

            chkSoporteElectronico = new CheckBox
            {
                Text = "Soporte Electrónico",
                Location = new System.Drawing.Point(150, 40),
                AutoSize = true
            };

            txtPapelCaja = CreateTextBox(10, 70, 100, "Caja", false);
            txtPapelCarpeta = CreateTextBox(120, 70, 100, "Carpeta", false);
            txtPapelTomo = CreateTextBox(230, 70, 100, "Tomo", false);

            var lblFoliosExp = new Label
            {
                Text = "Folios Expediente:",
                Location = new System.Drawing.Point(340, 73),
                AutoSize = true
            };

            numNumeroFoliosExpediente = new NumericUpDown
            {
                Minimum = 0,
                Maximum = 1000,
                Value = 0,
                Location = new System.Drawing.Point(460, 70),
                Size = new System.Drawing.Size(100, 23)
            };

            panel.Controls.AddRange(new Control[] { 
                lblTitle, chkSoporteFisico, chkSoporteElectronico,
                txtPapelCaja, txtPapelCarpeta, txtPapelTomo, lblFoliosExp,
                numNumeroFoliosExpediente
            });

            return panel;
        }

        private Panel CreateNotasSection()
        {
            var panel = new Panel
            {
                Location = new System.Drawing.Point(10, 590),
                Size = new System.Drawing.Size(760, 80),
                BorderStyle = BorderStyle.FixedSingle
            };

            var lblTitle = new Label
            {
                Text = "Notas",
                Font = new System.Drawing.Font("Arial", 12, FontStyle.Bold),
                Location = new System.Drawing.Point(10, 10),
                AutoSize = true
            };

            txtNotas = new TextBox
            {
                Location = new System.Drawing.Point(10, 40),
                Size = new System.Drawing.Size(740, 30),
                Multiline = true,
                ScrollBars = ScrollBars.Vertical
            };

            panel.Controls.AddRange(new Control[] { lblTitle, txtNotas });
            return panel;
        }

        private Panel CreateButtonPanel()
        {
            var panel = new Panel
            {
                Location = new System.Drawing.Point(10, 680),
                Size = new System.Drawing.Size(760, 50),
                BorderStyle = BorderStyle.None
            };

            btnGuardar = new Button
            {
                Text = "Guardar",
                Location = new System.Drawing.Point(10, 10),
                Size = new System.Drawing.Size(100, 30),
                BackColor = System.Drawing.Color.FromArgb(76, 175, 80),
                ForeColor = System.Drawing.Color.White,
                FlatStyle = FlatStyle.Flat
            };
            btnGuardar.Click += BtnGuardar_Click;

            btnCancelar = new Button
            {
                Text = "Cancelar",
                Location = new System.Drawing.Point(120, 10),
                Size = new System.Drawing.Size(100, 30),
                BackColor = System.Drawing.Color.FromArgb(244, 67, 54),
                ForeColor = System.Drawing.Color.White,
                FlatStyle = FlatStyle.Flat
            };
            btnCancelar.Click += BtnCancelar_Click;

            btnLimpiar = new Button
            {
                Text = "Limpiar",
                Location = new System.Drawing.Point(230, 10),
                Size = new System.Drawing.Size(100, 30),
                BackColor = System.Drawing.Color.FromArgb(255, 193, 7),
                ForeColor = System.Drawing.Color.Black,
                FlatStyle = FlatStyle.Flat
            };
            btnLimpiar.Click += BtnLimpiar_Click;

            panel.Controls.AddRange(new Control[] { btnGuardar, btnCancelar, btnLimpiar });
            return panel;
        }

        private TextBox CreateTextBox(int x, int y, int width, string labelText, bool readOnly)
        {
            var label = new Label
            {
                Text = labelText + ":",
                Location = new System.Drawing.Point(x, y - 20),
                AutoSize = true
            };

            var textBox = new TextBox
            {
                Location = new System.Drawing.Point(x, y),
                Size = new System.Drawing.Size(width, 23),
                ReadOnly = readOnly
            };

            // Add label to parent panel (this will be handled by caller)
            return textBox;
        }

        private void GenerateRadicado()
        {
            txtNumeroRadicado.Text = $"RAD-{DateTime.Now:yyyy}-{DateTime.Now:HHmmss}";
        }

        private void BtnGuardar_Click(object? sender, EventArgs e)
        {
            try
            {
                var documento = new Documento
                {
                    NumeroRadicado = txtNumeroRadicado.Text,
                    Procedencia = txtProcedencia.Text,
                    NombreRemitente = txtNombreRemitente.Text,
                    Asunto = txtAsunto.Text,
                    TieneAnexos = chkTieneAnexos.Checked,
                    NumeroFolios = (int)numNumeroFolios.Value,
                    Estado = "Recibido",
                    EntidadRemitente = txtEntidadRemitente.Text,
                    EntidadProductora = txtEntidadProductora.Text,
                    UnidadAdministrativa = txtUnidadAdministrativa.Text,
                    OficinaProductora = txtOficinaProductora.Text,
                    Objeto = txtObjeto.Text,
                    NumeroOrden = txtNumeroOrden.Text,
                    CodigoExpediente = txtCodigoExpediente.Text,
                    NombreSerie = txtNombreSerie.Text,
                    NombreUnidadDocumental = txtNombreUnidadDocumental.Text,
                    FechaInicial = dtpFechaInicial.Value,
                    FechaFinal = dtpFechaFinal.Value,
                    SoporteFisico = chkSoporteFisico.Checked,
                    SoporteElectronico = chkSoporteElectronico.Checked,
                    PapelCaja = txtPapelCaja.Text,
                    PapelCarpeta = txtPapelCarpeta.Text,
                    PapelTomo = txtPapelTomo.Text,
                    NumeroFoliosExpediente = (int)numNumeroFoliosExpediente.Value,
                    Notas = txtNotas.Text
                };

                if (DocumentoRepositorySQLite.Insert(documento))
                {
                    MessageBox.Show("Documento guardado exitosamente", "Éxito", 
                        MessageBoxButtons.OK, MessageBoxIcon.Information);
                    this.Close();
                }
                else
                {
                    MessageBox.Show("Error al guardar el documento", "Error", 
                        MessageBoxButtons.OK, MessageBoxIcon.Error);
                }
            }
            catch (Exception ex)
            {
                MessageBox.Show($"Error al guardar: {ex.Message}", "Error", 
                    MessageBoxButtons.OK, MessageBoxIcon.Error);
            }
        }

        private void BtnCancelar_Click(object? sender, EventArgs e)
        {
            this.Close();
        }

        private void BtnLimpiar_Click(object? sender, EventArgs e)
        {
            GenerateRadicado();
            txtProcedencia.Clear();
            txtNombreRemitente.Clear();
            txtAsunto.Clear();
            chkTieneAnexos.Checked = false;
            numNumeroFolios.Value = 1;
            txtEntidadRemitente.Clear();
            txtEntidadProductora.Clear();
            txtUnidadAdministrativa.Clear();
            txtOficinaProductora.Clear();
            txtObjeto.Clear();
            txtNumeroOrden.Clear();
            txtCodigoExpediente.Clear();
            txtNombreSerie.Clear();
            txtNombreUnidadDocumental.Clear();
            dtpFechaInicial.Value = DateTime.Now;
            dtpFechaFinal.Value = DateTime.Now;
            chkSoporteFisico.Checked = false;
            chkSoporteElectronico.Checked = false;
            txtPapelCaja.Clear();
            txtPapelCarpeta.Clear();
            txtPapelTomo.Clear();
            numNumeroFoliosExpediente.Value = 0;
            txtNotas.Clear();
        }
    }
}
