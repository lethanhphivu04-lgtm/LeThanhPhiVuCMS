namespace CMS.Data
{
    /// <summary>
    /// Lightweight factory/placeholder to provide a default connection string or
    /// related settings. The real ApplicationDbContext is implemented later in
    /// the workshop, so this helper avoids introducing EF Core dependencies now.
    /// </summary>
    public static class ApplicationDbContextFactory
    {
        public static string GetDefaultConnectionString()
        {
            return "Server=(localdb)\\mssqllocaldb;Database=CMSDb;Trusted_Connection=True;";
        }
    }
}
