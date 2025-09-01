using TodoApp.Core.DTOs;
using TodoApp.Core.Entities;
using TodoApp.Core.Enums;
using TodoApp.Core.Interfaces;

namespace TodoApp.Infrastructure.Services;

public class TodoService : ITodoService
{
    private readonly ITodoRepository _todoRepository;

    public TodoService(ITodoRepository todoRepository)
    {
        _todoRepository = todoRepository;
    }

    public async Task<IEnumerable<TodoDto>> GetTodosAsync(string userId)
    {
        var todos = await _todoRepository.GetTodosByUserIdAsync(userId);
        return todos.Select(MapToDto);
    }

    public async Task<TodoDto?> GetTodoByIdAsync(Guid id, string userId)
    {
        var todo = await _todoRepository.GetTodoByIdAsync(id, userId);
        return todo != null ? MapToDto(todo) : null;
    }

    public async Task<TodoDto> CreateTodoAsync(CreateTodoDto createTodoDto, string userId)
    {
        var todo = new Todo
        {
            UserId = userId,
            Name = createTodoDto.Name,
            Notes = createTodoDto.Notes,
            Order = createTodoDto.Order,
            Status = TodoStatus.New
        };

        var createdTodo = await _todoRepository.CreateTodoAsync(todo);
        return MapToDto(createdTodo);
    }

    public async Task<TodoDto> UpdateTodoAsync(Guid id, UpdateTodoDto updateTodoDto, string userId)
    {
        var existingTodo = await _todoRepository.GetTodoByIdAsync(id, userId);
        if (existingTodo == null)
        {
            throw new ArgumentException("Todo not found");
        }

        if (updateTodoDto.Name != null)
            existingTodo.Name = updateTodoDto.Name;

        if (updateTodoDto.Notes != null)
            existingTodo.Notes = updateTodoDto.Notes;

        if (updateTodoDto.Order.HasValue)
            existingTodo.Order = updateTodoDto.Order.Value;

        if (updateTodoDto.Status.HasValue)
            existingTodo.Status = updateTodoDto.Status.Value;

        var updatedTodo = await _todoRepository.UpdateTodoAsync(existingTodo);
        return MapToDto(updatedTodo);
    }

    public async Task DeleteTodoAsync(Guid id, string userId)
    {
        await _todoRepository.DeleteTodoAsync(id, userId);
    }

    private static TodoDto MapToDto(Todo todo)
    {
        return new TodoDto
        {
            Id = todo.Id,
            Name = todo.Name,
            Notes = todo.Notes,
            Order = todo.Order,
            Status = todo.Status,
            CreatedAt = todo.CreatedAt,
            UpdatedAt = todo.UpdatedAt
        };
    }
}
