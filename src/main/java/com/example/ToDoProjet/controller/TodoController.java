
package com.example.ToDoProjet.controller;

import com.example.ToDoProjet.dto.TodoDto;
import com.example.ToDoProjet.service.TodoService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin(origins = "http://localhost:5173")
@RequestMapping("/api/todos")
public class TodoController {

    private final TodoService todoService;

    public TodoController(TodoService todoService) {
        this.todoService = todoService;
    }

    // Create Todo
    @PostMapping
    public ResponseEntity<TodoDto> create(
            @Valid @RequestBody TodoDto todoDto) {

        TodoDto savedTodo = todoService.create(todoDto);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(savedTodo);
    }

    // Get All Todos
    @GetMapping
    public ResponseEntity<List<TodoDto>> getAll() {

        return ResponseEntity.ok(todoService.getAll());
    }

    // Get Todo By ID
    @GetMapping("/{id}")
    public ResponseEntity<TodoDto> findById(
            @PathVariable Long id) {

        return ResponseEntity.ok(todoService.findById(id));
    }

    // Update Todo
    @PutMapping("/{id}")
    public ResponseEntity<TodoDto> update(
            @PathVariable Long id,
            @Valid @RequestBody TodoDto todoDto) {

        TodoDto updatedTodo = todoService.update(id, todoDto);

        return ResponseEntity.ok(updatedTodo);
    }

    // Delete Todo
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(
            @PathVariable Long id) {

        todoService.delete(id);

        return ResponseEntity.noContent().build();
    }
}


