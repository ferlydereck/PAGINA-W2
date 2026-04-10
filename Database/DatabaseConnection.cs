using System;
using Microsoft.Data.SqlClient;

namespace GestionDocumental.Database
{
    public class DatabaseConnection
    {
        private static string _connectionString = "Server=LOCALHOST;Database=GestionDocumental;Trusted_Connection=true;TrustServerCertificate=true;";

        public static string GetConnectionString()
        {
            return _connectionString;
        }

        public static void SetConnectionString(string connectionString)
        {
            _connectionString = connectionString;
        }

        public static bool TestConnection()
        {
            try
            {
                using (var connection = new SqlConnection(_connectionString))
                {
                    connection.Open();
                    return connection.State == System.Data.ConnectionState.Open;
                }
            }
            catch (Exception ex)
            {
                System.Diagnostics.Debug.WriteLine($"Error de conexión: {ex.Message}");
                return false;
            }
        }

        public static SqlConnection GetConnection()
        {
            return new SqlConnection(_connectionString);
        }
    }
}
