using TraceIQ.Server.Data;
using Microsoft.AspNetCore.Mvc;
using TraceIQ.Server.Models;


namespace TraceIQ.Server.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class TicketController : ControllerBase
    {
        private readonly AppDbContext _context;

        public TicketController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public IActionResult GetTickets()
        {
            return Ok(_context.Tickets.ToList());
        }

        [HttpPost]
        public IActionResult CreateTicket(Ticket ticket)
        {
            ticket.CreatedAt = DateTime.Now;

            _context.Tickets.Add(ticket);

            _context.SaveChanges();

            return Ok(ticket);
        }
    }
}
