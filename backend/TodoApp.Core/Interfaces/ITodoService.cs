using TodoApp.Core.DTOs;

namespace TodoApp.Core.Interfaces;

public interface ITodoService
{
    Task<IEnumerable<TodoDto>> GetTodosAsync(string userId);
    Task<TodoDto?> GetTodoByIdAsync(Guid id, string userId);
    Task<TodoDto> CreateTodoAsync(CreateTodoDto createTodoDto, string userId);
    Task<TodoDto> UpdateTodoAsync(Guid id, UpdateTodoDto updateTodoDto, string userId);
    Task DeleteTodoAsync(Guid id, string userId);
}
