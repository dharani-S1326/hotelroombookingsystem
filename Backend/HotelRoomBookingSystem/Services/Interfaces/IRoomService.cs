using HotelRoomBookingSystem.Model;

namespace HotelRoomBookingSystem.Services.Interfaces
{
    public interface IRoomService
    {
        Task<IEnumerable<Rooms>> SearchRoomsAsync(DateTime? checkIn, DateTime? checkOut, RoomType? type = null);
        Task<IEnumerable<Rooms>> GetAllRoomsAsync();
        Task<Rooms?> GetRoomByIdAsync(int id);
        Task<Rooms> CreateRoomAsync(Rooms room);
        Task<bool> UpdateRoomAsync(int id, Rooms updatedRoom);
        Task<bool> DeleteRoomAsync(int id);
    }
}
