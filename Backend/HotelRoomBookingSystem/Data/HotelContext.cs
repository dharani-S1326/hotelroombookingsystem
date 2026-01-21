using HotelRoomBookingSystem.Model;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Migrations;


namespace HotelRoomBookingSystem.Data
{
    public class HotelContext : DbContext
    {
        public HotelContext(DbContextOptions<HotelContext> options) : base(options) { }

        public DbSet<User> Users { get; set; }
        public DbSet<Rooms> Room { get; set; }
        public DbSet<Booking> Bookings { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            modelBuilder.Entity<Booking>()
                .HasOne(b => b.Room)                
                .WithMany(r => r.Bookings)           
                .HasForeignKey(b => b.RoomId)        
                .OnDelete(DeleteBehavior.Restrict);
            modelBuilder.Entity<User>().HasData(
    new User
    {
        Id = 21,
        Name = "Admin",
        Email="admin12@stardust.com",
        PasswordHash = "admin123",
        Role = UserRole.Admin
    }
);




        }





    }



}

