using System;
using System.Windows.Forms;
using GestionDocumental.Models;
using GestionDocumental.Database;

namespace GestionDocumental.Forms
{
    public partial class ConsultarForm : Form
    {
        private DataGridView dataGridViewDocuments;
        private TextBox txtSearch;
        private ComboBox cmbSearchCriteria;
        private Button btnSearch;
        private Button btnEdit;
        private Button btnDelete;
        private Button btnRefresh;

        public ConsultarForm()
        {
            InitializeComponent();
            LoadDocuments();
        }

        private void InitializeComponent()
        {
            this.Text = "Consultar Documentos";
            this.Size = new System.Drawing.Size(1000, 600);
            this.StartPosition = FormStartPosition.CenterParent;

            // Search panel
            var searchPanel = new Panel
            {
                Location = new System.Drawing.Point(10, 10),
                Size = new System.Drawing.Size(980, 60),
                BorderStyle = BorderStyle.FixedSingle
            };

            var lblSearch = new Label
            {
                Text = "Buscar:",
                Location = new System.Drawing.Point(10, 20),
                AutoSize = true
            };

            cmbSearchCriteria = new ComboBox
            {
                Location = new System.Drawing.Point(70, 18),
                Size = new System.Drawing.Size(150, 23),
                DropDownStyle = ComboBoxStyle.DropDownList
            };
            cmbSearchCriteria.Items.AddRange(new string[] { 
                "Todos", "NumeroRadicado", "NombreRemitente", "Asunto", 
                "EntidadRemitente", "NombreSerie", "NombreUnidadDocumental" 
            });
            cmbSearchCriteria.SelectedIndex = 0;

            txtSearch = new TextBox
            {
                Location = new System.Drawing.Point(230, 18),
                Size = new System.Drawing.Size(300, 23)
            };

            btnSearch = new Button
            {
                Text = "Buscar",
                Location = new System.Drawing.Point(540, 16),
                Size = new System.Drawing.Size(100, 27),
                BackColor = System.Drawing.Color.FromArgb(33, 150, 243),
                ForeColor = System.Drawing.Color.White,
                FlatStyle = FlatStyle.Flat
            };
            btnSearch.Click += BtnSearch_Click;

            btnRefresh = new Button
            {
                Text = "Actualizar",
                Location = new System.Drawing.Point(650, 16),
                Size = new System.Drawing.Size(100, 27),
                BackColor = System.Drawing.Color.FromArgb(76, 175, 80),
                ForeColor = System.Drawing.Color.White,
                FlatStyle = FlatStyle.Flat
            };
            btnRefresh.Click += BtnRefresh_Click;

            searchPanel.Controls.AddRange(new Control[] { 
                lblSearch, cmbSearchCriteria, txtSearch, btnSearch, btnRefresh 
            });

            // Data grid
            dataGridViewDocuments = new DataGridView
            {
                Location = new System.Drawing.Point(10, 80),
                Size = new System.Drawing.Size(980, 450),
                AutoSizeColumnsMode = DataGridViewAutoSizeColumnsMode.Fill,
                SelectionMode = DataGridViewSelectionMode.FullRowSelect,
                MultiSelect = false,
                ReadOnly = true,
                AllowUserToAddRows = false,
                AllowUserToDeleteRows = false,
                RowHeadersVisible = false
            };

            // Button panel
            var buttonPanel = new Panel
            {
                Location = new System.Drawing.Point(10, 540),
                Size = new System.Drawing.Size(980, 40)
            };

            btnEdit = new Button
            {
                Text = "Editar",
                Location = new System.Drawing.Point(10, 5),
                Size = new System.Drawing.Size(100, 30),
                BackColor = System.Drawing.Color.FromArgb(255, 193, 7),
                ForeColor = System.Drawing.Color.Black,
                FlatStyle = FlatStyle.Flat
            };
            btnEdit.Click += BtnEdit_Click;

            btnDelete = new Button
            {
                Text = "Eliminar",
                Location = new System.Drawing.Point(120, 5),
                Size = new System.Drawing.Size(100, 30),
                BackColor = System.Drawing.Color.FromArgb(244, 67, 54),
                ForeColor = System.Drawing.Color.White,
                FlatStyle = FlatStyle.Flat
            };
            btnDelete.Click += BtnDelete_Click;

            buttonPanel.Controls.AddRange(new Control[] { btnEdit, btnDelete });

            this.Controls.AddRange(new Control[] { searchPanel, dataGridViewDocuments, buttonPanel });
        }

        private void LoadDocuments()
        {
            try
            {
                var documents = DocumentoRepositorySQLite.GetTodos();
                dataGridViewDocuments.DataSource = documents;
                
                // Hide specific columns
                if (dataGridViewDocuments.Columns["FechaCreacion"] != null)
                    dataGridViewDocuments.Columns["FechaCreacion"].Visible = false;
                if (dataGridViewDocuments.Columns["FechaModificacion"] != null)
                    dataGridViewDocuments.Columns["FechaModificacion"].Visible = false;
            }
            catch (Exception ex)
            {
                MessageBox.Show($"Error al cargar documentos: {ex.Message}", "Error", 
                    MessageBoxButtons.OK, MessageBoxIcon.Error);
            }
        }

        private void BtnSearch_Click(object? sender, EventArgs e)
        {
            try
            {
                string criteria = cmbSearchCriteria.SelectedItem?.ToString() ?? "Todos";
                string value = txtSearch.Text;

                var documents = DocumentoRepositorySQLite.BuscarPorCriterio(criteria, value);
                dataGridViewDocuments.DataSource = documents;
            }
            catch (Exception ex)
            {
                MessageBox.Show($"Error al buscar documentos: {ex.Message}", "Error", 
                    MessageBoxButtons.OK, MessageBoxIcon.Error);
            }
        }

        private void BtnRefresh_Click(object? sender, EventArgs e)
        {
            txtSearch.Clear();
            cmbSearchCriteria.SelectedIndex = 0;
            LoadDocuments();
        }

        private void BtnEdit_Click(object? sender, EventArgs e)
        {
            if (dataGridViewDocuments.SelectedRows.Count == 0)
            {
                MessageBox.Show("Seleccione un documento para editar", "Información", 
                    MessageBoxButtons.OK, MessageBoxIcon.Information);
                return;
            }

            var selectedDocument = dataGridViewDocuments.SelectedRows[0].DataBoundItem as Documento;
            if (selectedDocument != null)
            {
                // Open edit form (simplified for now)
                MessageBox.Show($"Función de editar documento ID: {selectedDocument.Id}", "Información", 
                    MessageBoxButtons.OK, MessageBoxIcon.Information);
            }
        }

        private void BtnDelete_Click(object? sender, EventArgs e)
        {
            if (dataGridViewDocuments.SelectedRows.Count == 0)
            {
                MessageBox.Show("Seleccione un documento para eliminar", "Información", 
                    MessageBoxButtons.OK, MessageBoxIcon.Information);
                return;
            }

            var selectedDocument = dataGridViewDocuments.SelectedRows[0].DataBoundItem as Documento;
            if (selectedDocument != null)
            {
                var result = MessageBox.Show(
                    $"¿Está seguro que desea eliminar el documento {selectedDocument.NumeroRadicado}?", 
                    "Confirmar Eliminación", 
                    MessageBoxButtons.YesNo, 
                    MessageBoxIcon.Question);

                if (result == DialogResult.Yes)
                {
                    try
                    {
                        if (DocumentoRepositorySQLite.Delete(selectedDocument.Id))
                        {
                            MessageBox.Show("Documento eliminado exitosamente", "Éxito", 
                                MessageBoxButtons.OK, MessageBoxIcon.Information);
                            LoadDocuments();
                        }
                        else
                        {
                            MessageBox.Show("Error al eliminar el documento", "Error", 
                                MessageBoxButtons.OK, MessageBoxIcon.Error);
                        }
                    }
                    catch (Exception ex)
                    {
                        MessageBox.Show($"Error al eliminar: {ex.Message}", "Error", 
                            MessageBoxButtons.OK, MessageBoxIcon.Error);
                    }
                }
            }
        }
    }
}
