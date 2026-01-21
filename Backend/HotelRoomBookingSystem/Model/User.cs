using System.ComponentModel.DataAnnotations;

namespace HotelRoomBookingSystem.Model
{

    public enum UserRole
    {
        Admin = 0,
        Receptionist = 1,
        Customer = 2
    }

    public class User
    {
        public int Id { get; set; }
        [Required] public string Name { get; set; }
        [Required] public string Email { get; set; }
        [Required] public string PasswordHash { get; set; }
        [Required] public UserRole Role { get; set; }
    }
}

