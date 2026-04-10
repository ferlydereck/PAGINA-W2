using System;
using System.Drawing;
using System.Windows.Forms;

namespace GestionDocumental.Forms
{
    public partial class TransferirForm : Form
    {
        public TransferirForm()
        {
            InitializeComponent();
        }

        private void InitializeComponent()
        {
            this.Text = "Transferencia de Documentos";
            this.Size = new System.Drawing.Size(600, 400);
            this.StartPosition = FormStartPosition.CenterParent;

            var lblTitle = new Label
            {
                Text = "Módulo de Transferencia",
                Font = new System.Drawing.Font("Arial", 16, FontStyle.Bold),
                Location = new System.Drawing.Point(20, 20),
                AutoSize = true
            };

            var lblInfo = new Label
            {
                Text = "Esta función está en desarrollo. Próximamente podrá gestionar transferencias de documentos.",
                Location = new System.Drawing.Point(20, 80),
                Size = new System.Drawing.Size(540, 60),
                TextAlign = System.Drawing.ContentAlignment.MiddleCenter
            };

            this.Controls.AddRange(new Control[] { lblTitle, lblInfo });
        }
    }
}
