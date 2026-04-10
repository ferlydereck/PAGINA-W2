using System;
using System.Collections.Generic;
using System.Drawing;
using System.IO;
using System.Linq;
using System.Windows.Forms;
using GestionDocumental.Database;
using GestionDocumental.Models;
using GestionDocumental.Reporting;

namespace GestionDocumental.Forms
{
    public partial class MainForm : Form
    {
        private Panel panelMenu;
        private Panel panelContent;
        private Panel panelDashboard;
        private DataGridView dataGridViewDocuments;
        private TextBox txtSearch;
        private ComboBox cmbSearchCriteria;
        private Button btnSearch;
        private Button btnNewDocument;
        private Button btnExport;
        
        // Dashboard labels
        private Label lblTotal;
        private Label lblBorradores;
        private Label lblAprobados;
        private Label lblArchivados;
        
        // Fonts
        private Font cardTitleFont = new Font("Arial", 10, FontStyle.Bold);
        private Font cardNumberFont = new Font("Arial", 18, FontStyle.Bold);

        public MainForm()
        {
            InitializeComponent();
            LoadDocuments();
        }

        private void InitializeComponent()
        {
            this.Text = "Sistema de Gestión Documental";
            this.Size = new Size(1200, 800);
            this.StartPosition = FormStartPosition.CenterScreen;
            this.WindowState = FormWindowState.Maximized;

            // Create main panels
            CreateMenuPanel();
            CreateContentPanel();
            
            // Show dashboard by default
            ShowDashboard();
        }

        private void CreateMenuPanel()
        {
            panelMenu = new Panel
            {
                Width = 200,
                BackColor = Color.FromArgb(45, 45, 48),
                Dock = DockStyle.Left
            };

            // Menu buttons
            var btnDashboard = CreateMenuButton("Dashboard", 10, "dashboard");
            btnDashboard.Click += (s, e) => ShowDashboard();

            var btnNewDoc = CreateMenuButton("Nuevo Documento", 60, "new");
            btnNewDoc.Click += (s, e) => ShowNewDocument();

            var btnSearch = CreateMenuButton("Buscar", 110, "search");
            btnSearch.Click += (s, e) => ShowSearch();

            var btnReports = CreateMenuButton("Reportes", 160, "reports");
            btnReports.Click += (s, e) => ShowReports();

            var btnExport = CreateMenuButton("Exportar Excel", 210, "export");
            btnExport.Click += (s, e) => DescargarExcel();

            var btnDatabase = CreateMenuButton("Base de Datos", 260, "database");
            btnDatabase.Click += (s, e) => DescargarBaseDatos();

            var btnExit = CreateMenuButton("Salir", 310, "exit");
            btnExit.Click += (s, e) => Application.Exit();

            panelMenu.Controls.AddRange(new Control[] { btnDashboard, btnNewDoc, btnSearch, btnReports, btnExport, btnDatabase, btnExit });
            this.Controls.Add(panelMenu);
        }

        private Button CreateMenuButton(string text, int yPos, string icon = "")
        {
            var button = new Button
            {
                Width = 180,
                Height = 45,
                Location = new Point(10, yPos),
                BackColor = Color.FromArgb(45, 45, 48),
                ForeColor = Color.White,
                FlatStyle = FlatStyle.Flat,
                Font = new Font("Segoe UI", 9),
                TextAlign = ContentAlignment.MiddleLeft,
                ImageAlign = ContentAlignment.MiddleLeft,
                TextImageRelation = TextImageRelation.ImageBeforeText,
                Padding = new Padding(10, 0, 0, 0)
            };

            // Agregar iconos usando caracteres Unicode
            switch (icon)
            {
                case "dashboard":
                    button.Text = "   Dashboard";
                    button.Font = new Font("Segoe UI Emoji", 9);
                    button.Text = "   Dashboard";
                    break;
                case "new":
                    button.Text = "   Nuevo Documento";
                    break;
                case "search":
                    button.Text = "   Buscar";
                    break;
                case "reports":
                    button.Text = "   Reportes";
                    break;
                case "export":
                    button.Text = "   Exportar Excel";
                    break;
                case "database":
                    button.Text = "   Base de Datos";
                    break;
                case "exit":
                    button.Text = "   Salir";
                    break;
                default:
                    button.Text = $"   {text}";
                    break;
            }

            // Efecto hover
            button.MouseEnter += (s, e) => button.BackColor = Color.FromArgb(60, 60, 65);
            button.MouseLeave += (s, e) => button.BackColor = Color.FromArgb(45, 45, 48);

            return button;
        }

        private void CreateContentPanel()
        {
            panelContent = new Panel
            {
                Dock = DockStyle.Fill,
                BackColor = Color.White
            };
            this.Controls.Add(panelContent);
        }

        private void ShowDashboard()
        {
            panelContent.Controls.Clear();
            CreateDashboardSection();
        }

        private void CreateDashboardSection()
        {
            panelDashboard = new Panel
            {
                Dock = DockStyle.Fill,
                Padding = new Padding(20),
                AutoScroll = true
            };

            // Header Section
            var headerPanel = new Panel
            {
                Location = new Point(20, 20),
                Size = new Size(900, 100),
                BackColor = Color.FromArgb(248, 249, 250),
                BorderStyle = BorderStyle.None
            };

            var lblTitle = new Label
            {
                Text = "Panel de Control",
                Font = new Font("Segoe UI", 18, FontStyle.Bold),
                Location = new Point(20, 20),
                ForeColor = Color.FromArgb(33, 37, 41),
                AutoSize = true
            };

            var lblSubtitle = new Label
            {
                Text = "Sistema de Gestión Documental",
                Font = new Font("Segoe UI", 10),
                Location = new Point(20, 50),
                ForeColor = Color.FromArgb(108, 117, 125),
                AutoSize = true
            };

            var lblDateTime = new Label
            {
                Text = DateTime.Now.ToString("dd/MM/yyyy HH:mm"),
                Font = new Font("Segoe UI", 9),
                Location = new Point(650, 40),
                ForeColor = Color.FromArgb(108, 117, 125),
                AutoSize = true
            };

            headerPanel.Controls.AddRange(new Control[] { lblTitle, lblSubtitle, lblDateTime });

            // Statistics Cards
            var cardsPanel = new Panel
            {
                Location = new Point(20, 140),
                Size = new Size(900, 120),
                BackColor = Color.Transparent
            };

            var cardWidth = 200;
            var cardHeight = 100;
            var cardSpacing = 20;

            // Total card
            Panel cardTotal = CreateDashboardCard("Total", "0", Color.FromArgb(76, 175, 80), 0, cardWidth, cardHeight);
            cardTotal.Location = new Point(0, 0);
            
            // Borradores card
            Panel cardBorradores = CreateDashboardCard("Borradores", "0", Color.FromArgb(255, 193, 7), 1, cardWidth, cardHeight);
            cardBorradores.Location = new Point(cardWidth + cardSpacing, 0);
            
            // Aprobados card
            Panel cardAprobados = CreateDashboardCard("Aprobados", "0", Color.FromArgb(33, 150, 243), 2, cardWidth, cardHeight);
            cardAprobados.Location = new Point((cardWidth + cardSpacing) * 2, 0);
            
            // Archivados card
            Panel cardArchivados = CreateDashboardCard("Archivados", "0", Color.FromArgb(108, 117, 125), 3, cardWidth, cardHeight);
            cardArchivados.Location = new Point((cardWidth + cardSpacing) * 3, 0);

            cardsPanel.Controls.AddRange(new Control[] { cardTotal, cardBorradores, cardAprobados, cardArchivados });

            // Quick Actions Panel
            var actionsPanel = new Panel
            {
                Location = new Point(20, 280),
                Size = new Size(900, 150),
                BackColor = Color.FromArgb(248, 249, 250),
                BorderStyle = BorderStyle.None
            };

            var lblActionsTitle = new Label
            {
                Text = "Acciones Rápidas",
                Font = new Font("Segoe UI", 14, FontStyle.Bold),
                Location = new Point(20, 20),
                ForeColor = Color.FromArgb(33, 37, 41),
                AutoSize = true
            };

            var btnQuickNew = CreateQuickActionButton("Nuevo Documento", Color.FromArgb(40, 167, 69), 20, 60);
            btnQuickNew.Click += (s, e) => ShowNewDocument();

            var btnQuickSearch = CreateQuickActionButton("Buscar Documentos", Color.FromArgb(23, 162, 184), 220, 60);
            btnQuickSearch.Click += (s, e) => ShowSearch();

            var btnQuickReport = CreateQuickActionButton("Generar Reporte", Color.FromArgb(102, 16, 242), 420, 60);
            btnQuickReport.Click += (s, e) => ShowReports();

            var btnQuickExport = CreateQuickActionButton("Exportar Excel", Color.FromArgb(255, 193, 7), 620, 60);
            btnQuickExport.Click += (s, e) => DescargarExcel();

            actionsPanel.Controls.AddRange(new Control[] { lblActionsTitle, btnQuickNew, btnQuickSearch, btnQuickReport, btnQuickExport });

            // Recent Activity Panel
            var activityPanel = new Panel
            {
                Location = new Point(20, 450),
                Size = new Size(900, 200),
                BackColor = Color.FromArgb(248, 249, 250),
                BorderStyle = BorderStyle.None
            };

            var lblActivityTitle = new Label
            {
                Text = "Actividad Reciente",
                Font = new Font("Segoe UI", 14, FontStyle.Bold),
                Location = new Point(20, 20),
                ForeColor = Color.FromArgb(33, 37, 41),
                AutoSize = true
            };

            var lblActivityInfo = new Label
            {
                Text = "No hay actividad reciente. Comience creando un nuevo documento.",
                Font = new Font("Segoe UI", 10),
                Location = new Point(20, 60),
                Size = new Size(860, 60),
                ForeColor = Color.FromArgb(108, 117, 125)
            };

            activityPanel.Controls.AddRange(new Control[] { lblActivityTitle, lblActivityInfo });

            panelDashboard.Controls.AddRange(new Control[] { headerPanel, cardsPanel, actionsPanel, activityPanel });
            panelContent.Controls.Clear();
            panelContent.Controls.Add(panelDashboard);
            panelDashboard.BringToFront();

            // Update dashboard counts
            UpdateDashboardCounts();
        }

        private Panel CreateDashboardCard(string title, string number, Color backColor, int yPos, int width = 180, int height = 40)
        {
            var card = new Panel
            {
                Width = width,
                Height = height,
                BackColor = backColor,
                BorderStyle = BorderStyle.None
            };

            // Add shadow effect
            card.Paint += (s, e) => {
                ControlPaint.DrawBorder(e.Graphics, card.ClientRectangle,
                    Color.FromArgb(200, 200, 200), 1, ButtonBorderStyle.Solid,
                    Color.FromArgb(200, 200, 200), 1, ButtonBorderStyle.Solid,
                    Color.FromArgb(200, 200, 200), 1, ButtonBorderStyle.Solid,
                    Color.FromArgb(200, 200, 200), 1, ButtonBorderStyle.Solid);
            };

            var lblNumber = new Label
            {
                Text = number,
                Font = new Font("Segoe UI", 24, FontStyle.Bold),
                ForeColor = Color.White,
                AutoSize = true,
                Location = new Point(15, 15)
            };

            var lblTitle = new Label
            {
                Text = title,
                Font = new Font("Segoe UI", 10),
                ForeColor = Color.White,
                AutoSize = true,
                Location = new Point(15, 60)
            };

            card.Controls.AddRange(new Control[] { lblNumber, lblTitle });
            return card;
        }

        private Button CreateQuickActionButton(string text, Color backColor, int x, int y)
        {
            var button = new Button
            {
                Text = text,
                Location = new Point(x, y),
                Size = new Size(180, 40),
                BackColor = backColor,
                ForeColor = Color.White,
                FlatStyle = FlatStyle.Flat,
                Font = new Font("Segoe UI", 9),
                Cursor = Cursors.Hand
            };

            // Efecto hover
            button.MouseEnter += (s, e) => {
                button.BackColor = ControlPaint.Light(button.BackColor, 0.2f);
            };
            button.MouseLeave += (s, e) => {
                button.BackColor = backColor;
            };

            return button;
        }

        private void UpdateDashboardCounts()
        {
            try
            {
                var documents = DocumentoRepositorySQLite.GetTodos();
                
                // Update counts (simplified for now)
                int total = documents.Count;
                int borradores = documents.Count(d => d.Estado == "Borrador");
                int aprobados = documents.Count(d => d.Estado == "Aprobado");
                int archivados = documents.Count(d => d.Estado == "Archivado");

                // Find and update labels
                foreach (Control control in panelDashboard.Controls)
                {
                    if (control is Panel card)
                    {
                        foreach (Control cardControl in card.Controls)
                        {
                            if (cardControl is Label label)
                            {
                                if (label.Text == "0")
                                {
                                    if (card.BackColor == Color.FromArgb(76, 175, 80))
                                        label.Text = total.ToString();
                                    else if (card.BackColor == Color.FromArgb(255, 193, 7))
                                        label.Text = borradores.ToString();
                                    else if (card.BackColor == Color.FromArgb(33, 150, 243))
                                        label.Text = aprobados.ToString();
                                    else if (card.BackColor == Color.FromArgb(108, 117, 125))
                                        label.Text = archivados.ToString();
                                }
                            }
                        }
                    }
                }
            }
            catch (Exception ex)
            {
                MessageBox.Show($"Error al actualizar dashboard: {ex.Message}", "Error", 
                    MessageBoxButtons.OK, MessageBoxIcon.Error);
            }
        }

        private void ShowNewDocument()
        {
            panelContent.Controls.Clear();
            var recepcionForm = new RecepcionForm();
            recepcionForm.TopLevel = false;
            recepcionForm.Dock = DockStyle.Fill;
            panelContent.Controls.Add(recepcionForm);
            recepcionForm.Show();
        }

        private void ShowSearch()
        {
            panelContent.Controls.Clear();
            var consultarForm = new ConsultarForm();
            consultarForm.TopLevel = false;
            consultarForm.Dock = DockStyle.Fill;
            panelContent.Controls.Add(consultarForm);
            consultarForm.Show();
        }

        private void ShowReports()
        {
            panelContent.Controls.Clear();
            var reporteForm = new ReporteForm();
            reporteForm.TopLevel = false;
            reporteForm.Dock = DockStyle.Fill;
            panelContent.Controls.Add(reporteForm);
            reporteForm.Show();
        }

        private void LoadDocuments()
        {
            try
            {
                var documents = DocumentoRepositorySQLite.GetTodos();
                // Documents will be loaded when needed
            }
            catch (Exception ex)
            {
                MessageBox.Show($"Error al cargar documentos: {ex.Message}", "Error", 
                    MessageBoxButtons.OK, MessageBoxIcon.Error);
            }
        }

        private void DescargarExcel()
        {
            try
            {
                var documents = DocumentoRepositorySQL.GetTodos();
                
                if (documents.Count == 0)
                {
                    MessageBox.Show("No hay documentos para exportar", "Información", 
                        MessageBoxButtons.OK, MessageBoxIcon.Information);
                    return;
                }

                SaveFileDialog saveFileDialog = new SaveFileDialog
                {
                    Filter = "Excel files (*.xlsx)|*.xlsx",
                    Title = "Exportar Documentos a Excel",
                    FileName = $"Documentos_{DateTime.Now:yyyyMMdd_HHmmss}.xlsx"
                };

                if (saveFileDialog.ShowDialog() == DialogResult.OK)
                {
                    ReportGenerator.GenerateExcelReport(documents, saveFileDialog.FileName);
                    MessageBox.Show("Documentos exportados exitosamente", "Éxito", 
                        MessageBoxButtons.OK, MessageBoxIcon.Information);
                }
            }
            catch (Exception ex)
            {
                MessageBox.Show($"Error al exportar documentos: {ex.Message}", "Error", 
                    MessageBoxButtons.OK, MessageBoxIcon.Error);
            }
        }

        private void DescargarBaseDatos()
        {
            try
            {
                var documents = DocumentoRepositorySQL.GetTodos();
                
                if (documents.Count == 0)
                {
                    MessageBox.Show("No hay documentos en la base de datos para exportar", "Información", 
                        MessageBoxButtons.OK, MessageBoxIcon.Information);
                    return;
                }

                SaveFileDialog saveFileDialog = new SaveFileDialog
                {
                    Filter = "Excel files (*.xlsx)|*.xlsx",
                    Title = "Descargar Base de Datos Completa",
                    FileName = $"BaseDeDatos_GestionDocumental_{DateTime.Now:yyyyMMdd_HHmmss}.xlsx"
                };

                if (saveFileDialog.ShowDialog() == DialogResult.OK)
                {
                    ReportGenerator.GenerateDatabaseExcelReport(documents, saveFileDialog.FileName);
                    MessageBox.Show($"Base de datos exportada exitosamente\n\nTotal de registros: {documents.Count}", 
                        "Éxito", MessageBoxButtons.OK, MessageBoxIcon.Information);
                }
            }
            catch (Exception ex)
            {
                MessageBox.Show($"Error al descargar base de datos: {ex.Message}", "Error", 
                    MessageBoxButtons.OK, MessageBoxIcon.Error);
            }
        }
    }
}
