using TodoApp.Core.Enums;

namespace TodoApp.Core.DTOs;

public class TodoDto
{
    public Guid Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string? Notes { get; set; }
    public int Order { get; set; }
    public TodoStatus Status { get; set; }
    public DateTime CreatedAt { get; set; }
    public DateTime UpdatedAt { get; set; }
}

public class CreateTodoDto
{
    public string Name { get; set; } = string.Empty;
    public string? Notes { get; set; }
    public int Order { get; set; }
}

public class UpdateTodoDto
{
    public string? Name { get; set; }
    public string? Notes { get; set; }
    public int? Order { get; set; }
    public TodoStatus? Status { get; set; }
}
