using Microsoft.AspNetCore.Mvc;
using System.Collections.Generic;
using System.Linq;

namespace ProductAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class UserController : ControllerBase
    {
        private static List<UserModel> Users = new List<UserModel>
        {
            new UserModel { Name = "Ali Raza", Email = "ali@test.com", Password = "1234" },
            new UserModel { Name = "Sara Khan", Email = "sara@test.com", Password = "abcd" }
        };

        [HttpPost("login")]
        public IActionResult Login([FromBody] LoginModel model)
        {
            var user = Users.FirstOrDefault(u => u.Email == model.Email && u.Password == model.Password);
            if (user == null) return Unauthorized();
            return Ok(user);
        }

        [HttpPost("register")]
        public IActionResult Register([FromBody] UserModel model)
        {
            if (Users.Any(u => u.Email == model.Email))
                return Conflict("User already exists");
            Users.Add(model);
            return Ok(model);
        }
    }

    public class UserModel
    {
        public string Name { get; set; }
        public string Email { get; set; }
        public string Password { get; set; }
    }

    public class LoginModel
    {
        public string Email { get; set; }
        public string Password { get; set; }
    }
}
