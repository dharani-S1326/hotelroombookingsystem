using HotelRoomBookingSystem.Data;
using HotelRoomBookingSystem.Model;
using HotelRoomBookingSystem.Services.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace HotelRoomBookingSystem.Controller 
{ 

    [ApiController]
    [Route("api/[controller]")]
    public class RoomsController : ControllerBase
    {
        private readonly IRoomService _roomService;

        public RoomsController(IRoomService roomService)
        {
            _roomService = roomService;
        }

        [HttpGet("search")]
        [AllowAnonymous]
        public async Task<IActionResult> Search(DateTime? checkIn, DateTime? checkOut, RoomType? type = null)
        {
            if (checkIn >= checkOut)
                return BadRequest("Check Out Date should be after Check In Date");

            var rooms = await _roomService.SearchRoomsAsync(checkIn, checkOut, type);
            return Ok(rooms);
        }

        [HttpGet]
        [AllowAnonymous]
        public async Task<IActionResult> GetAll()
        {
            var rooms = await _roomService.GetAllRoomsAsync();
            return Ok(rooms);
        }

        [HttpGet("{id}")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> GetById(int id)
        {
            var room = await _roomService.GetRoomByIdAsync(id);
            if (room == null) return NotFound();
            return Ok(room);
        }

        [HttpPost]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> CreateRooms(Rooms rooms)
        {
            var createdRoom = await _roomService.CreateRoomAsync(rooms);
            return CreatedAtAction(nameof(GetById), new { id = createdRoom.Id }, createdRoom);
        }

        [HttpPut("{id}")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> UpdateRooms(int id, Rooms updatedRoom)
        {
            var success = await _roomService.UpdateRoomAsync(id, updatedRoom);
            if (!success) return NotFound();
            return NoContent();
        }

        [HttpDelete("{id}")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> DeleteById(int id)
        {
            var success = await _roomService.DeleteRoomAsync(id);
            if (!success) return NotFound();
            return NoContent();
        }



    }
}
