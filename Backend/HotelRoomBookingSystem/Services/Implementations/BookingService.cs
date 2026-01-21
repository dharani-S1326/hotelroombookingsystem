using HotelRoomBookingSystem.Data;
using HotelRoomBookingSystem.Model;
using HotelRoomBookingSystem.Services.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace HotelRoomBookingSystem.Services.Implementations
{
    public class BookingService : IBookingservice
    {
        private readonly HotelContext _context;

        public BookingService(HotelContext context)
        {
            _context = context;
        }

        public async Task<Booking> CreateBookingAsync(int userId, BookingRequest request)
        {
            if (request.checkIn >= request.CheckOut)
                throw new ArgumentException("Check Out must be after Check In");

            var room = await _context.Room.FirstOrDefaultAsync(r => r.Id == request.RoomId);
            if (room == null) throw new KeyNotFoundException("Room not found");

            var user = await _context.Users.FirstOrDefaultAsync(u => u.Id == userId);
            if (user == null) throw new KeyNotFoundException("User not found");

            var totalDays = (request.CheckOut - request.checkIn).Days;
            var totalCost = totalDays * room.PricePerNight;

            var isAvailable = !await _context.Bookings.AnyAsync(b =>
                b.RoomId == request.RoomId &&
                b.Status != BookingStatus.Cancelled &&
                request.checkIn < b.CheckOutDate &&
                b.CheckInDate < request.CheckOut);

            if (!isAvailable)
                throw new InvalidOperationException("Room is not available for selected dates");

            var booking = new Booking
            {
                UserId = userId,
                RoomId = request.RoomId,
                CheckInDate = request.checkIn,
                CheckOutDate = request.CheckOut,
                TotalCost = totalCost,
                Status = BookingStatus.Confirmed,
                User = user,
                Room = room
            };

            _context.Bookings.Add(booking);
            await _context.SaveChangesAsync();
            return booking;
        }

        public async Task<IEnumerable<Booking>> GetMyBookingsAsync(int userId)
        {
            return await _context.Bookings
                .Include(b => b.Room)
                .Where(b => b.UserId == userId)
                .ToListAsync();
        }

        public async Task<bool> CancelBookingAsync(int userId, int bookingId)
        {
            var booking = await _context.Bookings.FirstOrDefaultAsync(b => b.Id == bookingId && b.UserId == userId);
            if (booking == null) return false;

            if (booking.Status == BookingStatus.CheckedIn || booking.Status == BookingStatus.CheckedOut)
                throw new InvalidOperationException("Can't cancel a initiated Booking");

            booking.Status = BookingStatus.Cancelled;
            await _context.SaveChangesAsync();
            return true;
        }

        public async Task<IEnumerable<Booking>> GetActiveBookingsAsync()
        {
            return await _context.Bookings
                .Include(b => b.User)
                .Include(b => b.Room)
                .Where(b => b.Status == BookingStatus.Confirmed || b.Status == BookingStatus.CheckedIn)
                .ToListAsync();
        }

        public async Task<bool> CheckInAsync(int bookingId)
        {
            var booking = await _context.Bookings.Include(b => b.Room).FirstOrDefaultAsync(b => b.Id == bookingId);
            if (booking == null) return false;

            if (booking.Status != BookingStatus.Confirmed)
                throw new InvalidOperationException("Booking is not ready for checkin");

            booking.Status = BookingStatus.CheckedIn;
            booking.Room.IsAvailable = false;
            await _context.SaveChangesAsync();
            return true;
        }


        public async Task<(bool Success, string Message)> CheckOutAsync(int bookingId)
        {
            var booking = await _context.Bookings.Include(b => b.Room)
                                .FirstOrDefaultAsync(b => b.Id == bookingId);

            if (booking == null)
                return (false, "Booking not found");

            if (booking.Status != BookingStatus.CheckedIn)
                return (false, "Guest is not Checked In");

            booking.Status = BookingStatus.CheckedOut;
            booking.Room.IsAvailable = true;
            await _context.SaveChangesAsync();

            return (true, "Guest Checked Out Successfully");
        }


        public async Task<IEnumerable<Booking>> GetBookingsByUserAsync(int userId)
        {
            return await _context.Bookings
                .Include(b => b.Room)
                .Include(b => b.User)
                .Where(b => b.UserId == userId)
                .ToListAsync();
        }

        public async Task<IEnumerable<Booking>> GetAllBookingsAsync()
        {
            return await _context.Bookings
                .Include(b => b.User)
                .Include(b => b.Room)
                .ToListAsync();
        }
    }
}
