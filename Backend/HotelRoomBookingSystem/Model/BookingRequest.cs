using System.ComponentModel.DataAnnotations;

namespace HotelRoomBookingSystem.Model
{
    public class BookingRequest
    {
        public int RoomId { get; set; }

        public DateTime checkIn { get; set; }
        public DateTime CheckOut { get; set; }
    }
}
