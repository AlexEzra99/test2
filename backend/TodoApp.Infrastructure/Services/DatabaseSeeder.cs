using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using TodoApp.Core.Entities;
using TodoApp.Core.Enums;
using TodoApp.Infrastructure.Data;

namespace TodoApp.Infrastructure.Services;

public class DatabaseSeeder
{
    private readonly UserManager<ApplicationUser> _userManager;
    private readonly ApplicationDbContext _context;

    public DatabaseSeeder(UserManager<ApplicationUser> userManager, ApplicationDbContext context)
    {
        _userManager = userManager;
        _context = context;
    }

    public async Task SeedAsync()
    {
        // Only seed in development environment
        if (Environment.GetEnvironmentVariable("ASPNETCORE_ENVIRONMENT") == "Production")
        {
            return;
        }

        await SeedDefaultUserAsync();
        await SeedSampleTodosAsync();
    }

    private async Task SeedDefaultUserAsync()
    {
        const string defaultEmail = "test-e2e@example.com";
        const string defaultPassword = "FooBar_123";

        // Check if default user already exists
        var existingUser = await _userManager.FindByEmailAsync(defaultEmail);
        if (existingUser != null)
        {
            return; // User already exists, no need to create
        }

        // Create default user
        var defaultUser = new ApplicationUser
        {
            UserName = defaultEmail,
            Email = defaultEmail,
            EmailConfirmed = true, // Confirm email for development
            CreatedAt = DateTime.UtcNow,
            UpdatedAt = DateTime.UtcNow
        };

        var result = await _userManager.CreateAsync(defaultUser, defaultPassword);
        
        if (!result.Succeeded)
        {
            var errors = string.Join(", ", result.Errors.Select(e => e.Description));
            throw new InvalidOperationException($"Failed to create default user: {errors}");
        }

        // Log success (you can replace this with proper logging)
        Console.WriteLine($"Default user created successfully: {defaultEmail}");
    }

    private async Task SeedSampleTodosAsync()
    {
        // Get the default user
        var defaultUser = await _userManager.FindByEmailAsync("test-e2e@example.com");
        if (defaultUser == null)
        {
            return; // No default user, no todos to create
        }

        // Check if todos already exist for this user
        var existingTodos = await _context.Todos.Where(t => t.UserId == defaultUser.Id).CountAsync();
        if (existingTodos > 0)
        {
            return; // Todos already exist, no need to create
        }

        // Create sample todos
        var sampleTodos = new List<Todo>
        {
            new Todo
            {
                Name = "Complete E2E Testing Setup",
                Notes = "Set up Playwright tests for the todo application",
                Status = TodoStatus.New,
                Order = 1,
                UserId = defaultUser.Id,
                CreatedAt = DateTime.UtcNow,
                UpdatedAt = DateTime.UtcNow
            },
            new Todo
            {
                Name = "Write API Documentation",
                Notes = "Document all API endpoints and their usage",
                Status = TodoStatus.New,
                Order = 2,
                UserId = defaultUser.Id,
                CreatedAt = DateTime.UtcNow,
                UpdatedAt = DateTime.UtcNow
            },
            new Todo
            {
                Name = "Implement User Authentication",
                Notes = "Add JWT-based authentication to the application",
                Status = TodoStatus.Done,
                Order = 3,
                UserId = defaultUser.Id,
                CreatedAt = DateTime.UtcNow,
                UpdatedAt = DateTime.UtcNow
            }
        };

        await _context.Todos.AddRangeAsync(sampleTodos);
        await _context.SaveChangesAsync();

        Console.WriteLine($"Sample todos created successfully for user: {defaultUser.Email}");
    }
}
