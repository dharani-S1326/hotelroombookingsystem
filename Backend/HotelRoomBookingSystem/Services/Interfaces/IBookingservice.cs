using HotelRoomBookingSystem.Model;

namespace HotelRoomBookingSystem.Services.Interfaces
{
    public interface IBookingservice
    {
        Task<Booking> CreateBookingAsync(int userId, BookingRequest request);
        Task<IEnumerable<Booking>> GetMyBookingsAsync(int userId);
        Task<bool> CancelBookingAsync(int userId, int bookingId);
        Task<IEnumerable<Booking>> GetActiveBookingsAsync();
        Task<bool> CheckInAsync(int bookingId);
        Task<(bool Success, string Message)> CheckOutAsync(int bookingId);
        Task<IEnumerable<Booking>> GetBookingsByUserAsync(int userId);
        Task<IEnumerable<Booking>> GetAllBookingsAsync();
    }
}
