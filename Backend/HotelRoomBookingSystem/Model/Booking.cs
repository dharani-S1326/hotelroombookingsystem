using System.ComponentModel.DataAnnotations;

namespace HotelRoomBookingSystem.Model
{

    public enum BookingStatus { Pending, Confirmed, CheckedIn, CheckedOut, Cancelled }

    public class Booking
    {
        public int Id { get; set; }
        [Required] public int UserId { get; set; }
        public User User { get; set; }
        public int RoomId { get; set; }
        public Rooms Room { get; set; }

        [Required] public DateTime CheckInDate { get; set; }
        [Required] public DateTime CheckOutDate { get; set; }
        public decimal TotalCost { get; set; }
        public BookingStatus Status { get; set; } = BookingStatus.Pending;
    }
}
