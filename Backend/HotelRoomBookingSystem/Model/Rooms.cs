using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;

namespace HotelRoomBookingSystem.Model
{
    public enum RoomType { Standard=0, Deluxe=1, Suite=2 }

    public class Rooms
    {
        public int Id { get; set; }
        [Required]
        public required string Name { get; set; }
        public required string Description { get; set; }
        [Required] public RoomType Type { get; set; }
        [Required] public decimal PricePerNight { get; set; }
        public bool IsAvailable { get; set; } = true;
        [JsonIgnore]
        public List<Booking> Bookings { get; set; } = new();

    }
}
