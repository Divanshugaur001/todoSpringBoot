
package com.example.ToDoProjet.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class TodoDto {

    private Long id;

    @NotBlank(message = "Title is required")
    @Size(min = 3, max = 50,
            message = "Title must be between 3 and 50 characters")
    private String title;

    @NotBlank(message = "Description is required")
    @Size(max = 100,
            message = "Description must not exceed 100 characters")
    private String description;

    private Boolean isDone;
}
