using Microsoft.EntityFrameworkCore;
using TodoApp.Core.Entities;
using TodoApp.Core.Interfaces;
using TodoApp.Infrastructure.Data;

namespace TodoApp.Infrastructure.Repositories;

public class TodoRepository : ITodoRepository
{
    private readonly ApplicationDbContext _context;

    public TodoRepository(ApplicationDbContext context)
    {
        _context = context;
    }

    public async Task<IEnumerable<Todo>> GetTodosByUserIdAsync(string userId)
    {
        return await _context.Todos
            .Where(t => t.UserId == userId)
            .OrderBy(t => t.Order)
            .ToListAsync();
    }

    public async Task<Todo?> GetTodoByIdAsync(Guid id, string userId)
    {
        return await _context.Todos
            .FirstOrDefaultAsync(t => t.Id == id && t.UserId == userId);
    }

    public async Task<Todo> CreateTodoAsync(Todo todo)
    {
        _context.Todos.Add(todo);
        await _context.SaveChangesAsync();
        return todo;
    }

    public async Task<Todo> UpdateTodoAsync(Todo todo)
    {
        todo.UpdatedAt = DateTime.UtcNow;
        _context.Todos.Update(todo);
        await _context.SaveChangesAsync();
        return todo;
    }

    public async Task DeleteTodoAsync(Guid id, string userId)
    {
        var todo = await _context.Todos
            .FirstOrDefaultAsync(t => t.Id == id && t.UserId == userId);

        if (todo != null)
        {
            _context.Todos.Remove(todo);
            await _context.SaveChangesAsync();
        }
    }

    public async Task<bool> TodoExistsAsync(Guid id, string userId)
    {
        return await _context.Todos
            .AnyAsync(t => t.Id == id && t.UserId == userId);
    }
}
