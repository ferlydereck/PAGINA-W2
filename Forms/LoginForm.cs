using System;
using System.Windows.Forms;
using GestionDocumental.Database;

namespace GestionDocumental.Forms
{
    public partial class LoginForm : Form
    {
        private TextBox txtUsername;
        private TextBox txtPassword;
        private Button btnLogin;
        private Label lblTitle;
        private Label lblUsername;
        private Label lblPassword;

        public LoginForm()
        {
            InitializeComponent();
        }

        private void InitializeComponent()
        {
            this.Text = "Login - Sistema de Gestión Documental";
            this.Size = new System.Drawing.Size(400, 300);
            this.StartPosition = FormStartPosition.CenterScreen;
            this.FormBorderStyle = FormBorderStyle.FixedDialog;
            this.MaximizeBox = false;
            this.MinimizeBox = false;

            // Title
            lblTitle = new Label
            {
                Text = "Sistema de Gestión Documental",
                Font = new System.Drawing.Font("Arial", 14, System.Drawing.FontStyle.Bold),
                Location = new System.Drawing.Point(50, 20),
                Size = new System.Drawing.Size(300, 30),
                TextAlign = System.Drawing.ContentAlignment.MiddleCenter
            };

            // Username
            lblUsername = new Label
            {
                Text = "Usuario:",
                Location = new System.Drawing.Point(50, 80),
                Size = new System.Drawing.Size(100, 23)
            };

            txtUsername = new TextBox
            {
                Location = new System.Drawing.Point(150, 80),
                Size = new System.Drawing.Size(200, 23)
            };

            // Password
            lblPassword = new Label
            {
                Text = "Contraseña:",
                Location = new System.Drawing.Point(50, 120),
                Size = new System.Drawing.Size(100, 23)
            };

            txtPassword = new TextBox
            {
                Location = new System.Drawing.Point(150, 120),
                Size = new System.Drawing.Size(200, 23),
                PasswordChar = '*'
            };

            // Login Button
            btnLogin = new Button
            {
                Text = "Iniciar Sesión",
                Location = new System.Drawing.Point(150, 180),
                Size = new System.Drawing.Size(200, 30),
                BackColor = System.Drawing.Color.FromArgb(33, 150, 243),
                ForeColor = System.Drawing.Color.White,
                FlatStyle = FlatStyle.Flat
            };
            btnLogin.Click += BtnLogin_Click;

            // Add controls to form
            this.Controls.Add(lblTitle);
            this.Controls.Add(lblUsername);
            this.Controls.Add(txtUsername);
            this.Controls.Add(lblPassword);
            this.Controls.Add(txtPassword);
            this.Controls.Add(btnLogin);

            // Set default button and accept button
            this.AcceptButton = btnLogin;
        }

        private void BtnLogin_Click(object? sender, EventArgs e)
        {
            if (string.IsNullOrWhiteSpace(txtUsername.Text) || 
                string.IsNullOrWhiteSpace(txtPassword.Text))
            {
                MessageBox.Show("Por favor ingrese usuario y contraseña", "Error", 
                    MessageBoxButtons.OK, MessageBoxIcon.Warning);
                return;
            }

            try
            {
                // Test database connection with SQLite first
                if (!DatabaseConnectionSQLite.TestConnection())
                {
                    MessageBox.Show("No se puede conectar a la base de datos local. Verifique la configuración.", 
                        "Error de Conexión", MessageBoxButtons.OK, MessageBoxIcon.Error);
                    return;
                }

                // Simple authentication (in production, this should validate against database)
                string username = txtUsername.Text.Trim().ToLower();
                string password = txtPassword.Text.Trim();
                
                System.Diagnostics.Debug.WriteLine($"Intento de login - Usuario: '{username}', Contraseña: '{password}'");
                
                if (username == "admin" && password == "admin123")
                {
                    MessageBox.Show("Bienvenido al Sistema de Gestión Documental", "Login Exitoso", 
                        MessageBoxButtons.OK, MessageBoxIcon.Information);
                    
                    // Open main form
                    MainForm mainForm = new MainForm();
                    mainForm.Show();
                    this.Hide();
                }
                else
                {
                    MessageBox.Show($"Usuario o contraseña incorrectos\nUsuario: '{username}'\nContraseña: '{password}'", "Error de Autenticación", 
                        MessageBoxButtons.OK, MessageBoxIcon.Error);
                    txtPassword.Clear();
                    txtPassword.Focus();
                }
            }
            catch (Exception ex)
            {
                MessageBox.Show($"Error durante el login: {ex.Message}", "Error", 
                    MessageBoxButtons.OK, MessageBoxIcon.Error);
            }
        }
    }
}
