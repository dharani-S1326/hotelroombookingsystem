using HotelRoomBookingSystem.Model;
using HotelRoomBookingSystem.Services.Implementations;
using HotelRoomBookingSystem.Services.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace HotelRoomBookingSystem.Controller
{
    [ApiController]
    [Route("api/[controller]")]
    public class BookingsController : ControllerBase
    {
        private readonly IBookingservice _bookingService;

        public BookingsController(IBookingservice bookingService)
        {
            _bookingService = bookingService;
        }

       
        [HttpPost]
        [Authorize]
        public async Task<IActionResult> CreateBooking([FromBody] BookingRequest request)
        {
            var userId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier));

            var booking = await _bookingService.CreateBookingAsync(userId, request);

            var receipt = new
            {
                booking.Id,
                UserName = booking.User?.Name,
                booking.RoomId,
                RoomName = booking.Room?.Name,
                booking.CheckInDate,
                booking.CheckOutDate,
                booking.TotalCost
            };

            return Ok(receipt);
        }

       
        [HttpGet("my")]
        [Authorize(Roles = "Customer")]
        public async Task<IActionResult> MyBookings()
        {
            var userId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier));
            var bookings = await _bookingService.GetMyBookingsAsync(userId);
            return Ok(bookings);
        }

       
        [HttpPut("cancel/{id}")]
        [Authorize(Roles = "Customer")]
        public async Task<IActionResult> CancelBooking(int id)
        {
            var userId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier));
            var success = await _bookingService.CancelBookingAsync(userId, id);

            if (!success) return NotFound("Booking not found or already initiated");
            return Ok("Booking Cancelled Successfully");
        }

        
        [HttpGet("active")]
        [Authorize(Roles = "Receptionist,Admin")]
        public async Task<IActionResult> ActiveBookings()
        {
            var bookings = await _bookingService.GetActiveBookingsAsync();
            return Ok(bookings);
        }

        
        [HttpPut("checkin/{id}")]
        [Authorize(Roles = "Admin,Receptionist")]
        public async Task<IActionResult> CheckIn(int id)
        {
            var success = await _bookingService.CheckInAsync(id);
            if (!success) return NotFound(new { message = "Booking not found or already initiated" });

            return Ok(new { message = "Booking CheckedIn Successfully" });
        }


        [HttpPut("checkout/{id}")]
        [Authorize(Roles = "Admin,Receptionist")]
        public async Task<IActionResult> CheckOut(int id)
        {
            var result = await _bookingService.CheckOutAsync(id);
            if (!result.Success)
                return BadRequest(new { message = result.Message });

            return Ok(new { message = result.Message });
        }



        [HttpGet("user/{userId}")]
        [Authorize(Roles = "Customer")]
        public async Task<IActionResult> GetBookingsByUser(int userId)
        {
            var bookings = await _bookingService.GetBookingsByUserAsync(userId);
            return Ok(bookings);
        }

       
        [HttpGet]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> GetAll()
        {
            var bookings = await _bookingService.GetAllBookingsAsync();
            return Ok(bookings);
        }
    }
}
