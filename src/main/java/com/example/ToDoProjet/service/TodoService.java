
package com.example.ToDoProjet.service;

import com.example.ToDoProjet.dto.TodoDto;
import com.example.ToDoProjet.entity.Todo;
import com.example.ToDoProjet.repository.TodoRepository;
import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class TodoService {

    private final TodoRepository todoRepository;
    private final ModelMapper modelMapper;

    public TodoService(
            TodoRepository todoRepository,
            ModelMapper modelMapper) {
        this.todoRepository = todoRepository;
        this.modelMapper = modelMapper;
    }

    // 1. Create Todo
    public TodoDto create(TodoDto todoDto) {

        Todo todo = modelMapper.map(todoDto, Todo.class);

        // New todo is incomplete by default
        todo.setIsDone(false);

        Todo savedTodo = todoRepository.save(todo);

        return modelMapper.map(savedTodo, TodoDto.class);
    }

    // 2. Get Todo By ID
    public TodoDto findById(Long id) {

        Todo todo = todoRepository.findById(id)
                .orElseThrow(() ->
                        new IllegalArgumentException(
                                "Todo not found with ID: " + id));

        return modelMapper.map(todo, TodoDto.class);
    }

    // 3. Get All Todos
    public List<TodoDto> getAll() {

        return todoRepository.findAll()
                .stream()
                .map(todo -> modelMapper.map(todo, TodoDto.class))
                .toList();
    }

    // 4. Update Todo Details and Status
    @Transactional
    public TodoDto update(Long id, TodoDto todoDto) {

        Todo existingTodo = todoRepository.findById(id)
                .orElseThrow(() ->
                        new IllegalArgumentException(
                                "Todo not found with ID: " + id));

        // Update title only when provided
        if (todoDto.getTitle() != null) {
            existingTodo.setTitle(todoDto.getTitle());
        }

        // Update description only when provided
        if (todoDto.getDescription() != null) {
            existingTodo.setDescription(todoDto.getDescription());
        }

        // Update Done / Undone status
        if (todoDto.getIsDone() != null) {
            existingTodo.setIsDone(todoDto.getIsDone());
        }

        Todo updatedTodo = todoRepository.save(existingTodo);

        return modelMapper.map(updatedTodo, TodoDto.class);
    }

    // 5. Mark Todo as Done
    @Transactional
    public TodoDto markAsDone(Long id) {

        Todo todo = todoRepository.findById(id)
                .orElseThrow(() ->
                        new IllegalArgumentException(
                                "Todo not found with ID: " + id));

        todo.setIsDone(true);

        Todo savedTodo = todoRepository.save(todo);

        return modelMapper.map(savedTodo, TodoDto.class);
    }

    // 6. Mark Todo as Undone
    @Transactional
    public TodoDto markAsUndone(Long id) {

        Todo todo = todoRepository.findById(id)
                .orElseThrow(() ->
                        new IllegalArgumentException(
                                "Todo not found with ID: " + id));

        todo.setIsDone(false);

        Todo savedTodo = todoRepository.save(todo);

        return modelMapper.map(savedTodo, TodoDto.class);
    }

    // 7. Delete Todo
    public void delete(Long id) {

        Todo todo = todoRepository.findById(id)
                .orElseThrow(() ->
                        new IllegalArgumentException(
                                "Todo not found with ID: " + id));

        todoRepository.delete(todo);
    }
}

