package com.practica16.controller;

import com.practica16.model.ComparisonResult;
import com.practica16.service.ComparisonService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")
public class ComparisonController {

    private final ComparisonService comparisonService;

    public ComparisonController(ComparisonService comparisonService) {
        this.comparisonService = comparisonService;
    }

    @GetMapping("/comparison")
    public ResponseEntity<List<ComparisonResult>> getComparison() {
        return ResponseEntity.ok(comparisonService.getComparison());
    }
}
