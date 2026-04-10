using System;
using System.Drawing;
using System.Linq;
using System.Windows.Forms;
using GestionDocumental.Models;
using GestionDocumental.Database;
using GestionDocumental.Reporting;

namespace GestionDocumental.Forms
{
    public partial class ReporteForm : Form
    {
        private Button btnGenerateReport;
        private Button btnExportExcel;
        private DataGridView dataGridViewReport;
        private ComboBox cmbReportType;
        private DateTimePicker dtpStartDate;
        private DateTimePicker dtpEndDate;

        public ReporteForm()
        {
            InitializeComponent();
        }

        private void InitializeComponent()
        {
            this.Text = "Reportes";
            this.Size = new System.Drawing.Size(800, 600);
            this.StartPosition = FormStartPosition.CenterParent;

            // Report options panel
            var optionsPanel = new Panel
            {
                Location = new System.Drawing.Point(10, 10),
                Size = new System.Drawing.Size(780, 80),
                BorderStyle = BorderStyle.FixedSingle
            };

            var lblReportType = new Label
            {
                Text = "Tipo de Reporte:",
                Location = new System.Drawing.Point(10, 20),
                AutoSize = true
            };

            cmbReportType = new ComboBox
            {
                Location = new System.Drawing.Point(120, 18),
                Size = new System.Drawing.Size(200, 23),
                DropDownStyle = ComboBoxStyle.DropDownList
            };
            cmbReportType.Items.AddRange(new string[] { 
                "Todos los Documentos", "Por Estado", "Por Fecha", "Por Entidad Remitente" 
            });
            cmbReportType.SelectedIndex = 0;

            var lblStartDate = new Label
            {
                Text = "Fecha Inicio:",
                Location = new System.Drawing.Point(340, 20),
                AutoSize = true
            };

            dtpStartDate = new DateTimePicker
            {
                Location = new System.Drawing.Point(430, 18),
                Size = new System.Drawing.Size(120, 23)
            };

            var lblEndDate = new Label
            {
                Text = "Fecha Fin:",
                Location = new System.Drawing.Point(560, 20),
                AutoSize = true
            };

            dtpEndDate = new DateTimePicker
            {
                Location = new System.Drawing.Point(630, 18),
                Size = new System.Drawing.Size(120, 23)
            };

            btnGenerateReport = new Button
            {
                Text = "Generar Reporte",
                Location = new System.Drawing.Point(10, 45),
                Size = new System.Drawing.Size(120, 30),
                BackColor = System.Drawing.Color.FromArgb(33, 150, 243),
                ForeColor = System.Drawing.Color.White,
                FlatStyle = FlatStyle.Flat
            };
            btnGenerateReport.Click += BtnGenerateReport_Click;

            btnExportExcel = new Button
            {
                Text = "Exportar a Excel",
                Location = new System.Drawing.Point(140, 45),
                Size = new System.Drawing.Size(120, 30),
                BackColor = System.Drawing.Color.FromArgb(76, 175, 80),
                ForeColor = System.Drawing.Color.White,
                FlatStyle = FlatStyle.Flat
            };
            btnExportExcel.Click += BtnExportExcel_Click;

            optionsPanel.Controls.AddRange(new Control[] { 
                lblReportType, cmbReportType, lblStartDate, dtpStartDate,
                lblEndDate, dtpEndDate, btnGenerateReport, btnExportExcel
            });

            // Data grid
            dataGridViewReport = new DataGridView
            {
                Location = new System.Drawing.Point(10, 100),
                Size = new System.Drawing.Size(780, 450),
                AutoSizeColumnsMode = DataGridViewAutoSizeColumnsMode.Fill,
                SelectionMode = DataGridViewSelectionMode.FullRowSelect,
                MultiSelect = false,
                ReadOnly = true,
                AllowUserToAddRows = false,
                AllowUserToDeleteRows = false,
                RowHeadersVisible = false
            };

            this.Controls.AddRange(new Control[] { optionsPanel, dataGridViewReport });
        }

        private void BtnGenerateReport_Click(object? sender, EventArgs e)
        {
            try
            {
                var documents = DocumentoRepositorySQLite.GetTodos();
                
                // Apply filters based on report type
                if (cmbReportType.SelectedIndex == 1) // Por Estado
                {
                    // Filter by state (simplified)
                    documents = documents.Where(d => d.Estado == "Recibido").ToList();
                }
                else if (cmbReportType.SelectedIndex == 2) // Por Fecha
                {
                    documents = documents.Where(d => d.FechaRecepcion >= dtpStartDate.Value.Date && 
                                                    d.FechaRecepcion <= dtpEndDate.Value.Date.AddDays(1)).ToList();
                }

                dataGridViewReport.DataSource = documents;
                
                // Hide specific columns
                HideUnnecessaryColumns();
            }
            catch (Exception ex)
            {
                MessageBox.Show($"Error al generar reporte: {ex.Message}", "Error", 
                    MessageBoxButtons.OK, MessageBoxIcon.Error);
            }
        }

        private void BtnExportExcel_Click(object? sender, EventArgs e)
        {
            try
            {
                if (dataGridViewReport.DataSource == null)
                {
                    MessageBox.Show("Genere un reporte primero", "Información", 
                        MessageBoxButtons.OK, MessageBoxIcon.Information);
                    return;
                }

                var documents = dataGridViewReport.DataSource as System.Collections.Generic.List<Documento>;
                if (documents != null && documents.Count > 0)
                {
                    SaveFileDialog saveFileDialog = new SaveFileDialog
                    {
                        Filter = "Excel files (*.xlsx)|*.xlsx",
                        Title = "Exportar Reporte a Excel",
                        FileName = $"Reporte_{DateTime.Now:yyyyMMdd_HHmmss}.xlsx"
                    };

                    if (saveFileDialog.ShowDialog() == DialogResult.OK)
                    {
                        ReportGenerator.GenerateExcelReport(documents, saveFileDialog.FileName);
                        MessageBox.Show("Reporte exportado exitosamente", "Éxito", 
                            MessageBoxButtons.OK, MessageBoxIcon.Information);
                    }
                }
                else
                {
                    MessageBox.Show("No hay datos para exportar", "Información", 
                        MessageBoxButtons.OK, MessageBoxIcon.Information);
                }
            }
            catch (Exception ex)
            {
                MessageBox.Show($"Error al exportar reporte: {ex.Message}", "Error", 
                    MessageBoxButtons.OK, MessageBoxIcon.Error);
            }
        }

        private void HideUnnecessaryColumns()
        {
            string[] columnsToHide = { "FechaCreacion", "FechaModificacion", "RutaOrigen" };
            
            foreach (string columnName in columnsToHide)
            {
                if (dataGridViewReport.Columns[columnName] != null)
                    dataGridViewReport.Columns[columnName].Visible = false;
            }
        }
    }
}
