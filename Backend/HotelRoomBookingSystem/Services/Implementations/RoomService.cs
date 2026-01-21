using HotelRoomBookingSystem.Model;
using HotelRoomBookingSystem.Data;
using Microsoft.EntityFrameworkCore;
using HotelRoomBookingSystem.Services.Interfaces;



namespace HotelRoomBookingSystem.Services.Implementations
{
    public class RoomService : IRoomService
    {
        private readonly HotelContext _context;

        public RoomService(HotelContext context)
        {
            _context = context;
        }

        public async Task<IEnumerable<Rooms>> SearchRoomsAsync(DateTime? checkIn, DateTime? checkOut, RoomType? type = null)
        {
            if (checkIn >= checkOut) throw new ArgumentException("Check Out must be after Check In");

            var rooms = _context.Room.Include(r => r.Bookings).AsQueryable();

            if (type.HasValue)
                rooms = rooms.Where(r => r.Type == type.Value);

            var availableRooms = await rooms
                .Where(r => !r.Bookings.Any(b =>
                    b.Status != BookingStatus.Cancelled &&
                    checkIn < b.CheckOutDate &&
                    b.CheckInDate < checkOut))
                .ToListAsync();

            return availableRooms;
        }

        public async Task<IEnumerable<Rooms>> GetAllRoomsAsync()
        {
            return await _context.Room.ToListAsync();
        }

        public async Task<Rooms?> GetRoomByIdAsync(int id)
        {
            return await _context.Room.FindAsync(id);
        }

        public async Task<Rooms> CreateRoomAsync(Rooms room)
        {
            _context.Room.Add(room);
            await _context.SaveChangesAsync();
            return room;
        }

        public async Task<bool> UpdateRoomAsync(int id, Rooms updatedRoom)
        {
            var room = await _context.Room.FindAsync(id);
            if (room == null) return false;

            room.Type = updatedRoom.Type;
            room.PricePerNight = updatedRoom.PricePerNight;
            room.IsAvailable = updatedRoom.IsAvailable;

            await _context.SaveChangesAsync();
            return true;
        }

        public async Task<bool> DeleteRoomAsync(int id)
        {
            var room = await _context.Room.FindAsync(id);
            if (room == null) return false;

            _context.Room.Remove(room);
            await _context.SaveChangesAsync();
            return true;
        }
    }
}
