using Microsoft.AspNetCore.Identity;

namespace TodoApp.Core.Entities;

public class ApplicationUser : IdentityUser
{
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;

    public virtual ICollection<Todo> Todos { get; set; } = new List<Todo>();
}
