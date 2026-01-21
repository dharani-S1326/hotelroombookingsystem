using HotelRoomBookingSystem.Model;

namespace HotelRoomBookingSystem.Services.Interfaces
{
    public interface IAuthService
    {
        Task<string> RegisterAsync(User dto);
        Task<string> LoginAsync(LoginDto dto);
    }
}
