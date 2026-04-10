using System;
using System.Drawing;
using System.Windows.Forms;

namespace GestionDocumental.Forms
{
    public partial class ProgramaForm : Form
    {
        public ProgramaForm()
        {
            InitializeComponent();
        }

        private void InitializeComponent()
        {
            this.Text = "Programación de Documentos";
            this.Size = new System.Drawing.Size(600, 400);
            this.StartPosition = FormStartPosition.CenterParent;

            var lblTitle = new Label
            {
                Text = "Módulo de Programación",
                Font = new System.Drawing.Font("Arial", 16, FontStyle.Bold),
                Location = new System.Drawing.Point(20, 20),
                AutoSize = true
            };

            var lblInfo = new Label
            {
                Text = "Esta función está en desarrollo. Próximamente podrá programar procesos documentales.",
                Location = new System.Drawing.Point(20, 80),
                Size = new System.Drawing.Size(540, 60),
                TextAlign = System.Drawing.ContentAlignment.MiddleCenter
            };

            this.Controls.AddRange(new Control[] { lblTitle, lblInfo });
        }
    }
}
