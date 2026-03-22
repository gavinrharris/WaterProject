using Microsoft.AspNetCore.Mvc;
using WaterProject.Data;

namespace WaterProject.Controllers;

[Route("api/[controller]")]
[ApiController]
public class WaterController : ControllerBase
{
    private readonly WaterDbContext _context;

    public WaterController(WaterDbContext context)
    {
        _context = context;
    }

    [HttpGet("allprojects")]
    public IActionResult GetAllProjects(int pageHowMany = 10, int pageNum = 1)
    {
        var totalCount = _context.Projects.Count();

        var projectData = _context.Projects
            .Skip((pageNum - 1) * pageHowMany)
            .Take(pageHowMany)
            .ToList();

        return Ok(new { projects = projectData, totalNumProjects = totalCount });
    }
}
