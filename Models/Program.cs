using System;
using System.Windows.Forms;

namespace GestionDocumental
{
    static class Program
    {
        [STAThread]
        static void Main()
        {
            Application.EnableVisualStyles();
            Application.SetCompatibleTextRenderingDefault(false);
            
            // Mostrar formulario de login
            Application.Run(new Forms.LoginForm());
        }
    }
}
