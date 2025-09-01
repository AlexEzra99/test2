using TodoApp.Core.Entities;
using TodoApp.Core.DTOs;

namespace TodoApp.Core.Interfaces;

public interface ITodoRepository
{
    Task<IEnumerable<Todo>> GetTodosByUserIdAsync(string userId);
    Task<Todo?> GetTodoByIdAsync(Guid id, string userId);
    Task<Todo> CreateTodoAsync(Todo todo);
    Task<Todo> UpdateTodoAsync(Todo todo);
    Task DeleteTodoAsync(Guid id, string userId);
    Task<bool> TodoExistsAsync(Guid id, string userId);
}
