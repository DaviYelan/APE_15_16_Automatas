package com.practica16.controller;

import com.practica16.model.AnalysisResult;
import com.practica16.model.ClassificationResult;
import com.practica16.model.SimpleAnalysisResult;
import com.practica16.service.CoreNLPService;
import com.practica16.service.ClassificationService;
import com.practica16.service.SimpleAnalysisService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")
public class AnalysisController {

    private final CoreNLPService coreNLPService;
    private final ClassificationService classificationService;
    private final SimpleAnalysisService simpleAnalysisService;

    public AnalysisController(CoreNLPService coreNLPService,
                              ClassificationService classificationService,
                              SimpleAnalysisService simpleAnalysisService) {
        this.coreNLPService = coreNLPService;
        this.classificationService = classificationService;
        this.simpleAnalysisService = simpleAnalysisService;
    }

    @PostMapping("/analyze")
    public ResponseEntity<?> analyze(@RequestBody Map<String, String> request) {
        String text = request.get("text");
        if (text == null || text.trim().isEmpty()) {
            return ResponseEntity.badRequest().body(Map.of("error", "El texto no puede estar vacío."));
        }
        if (text.length() > 5000) {
            return ResponseEntity.badRequest().body(Map.of("error", "El texto excede el límite de 5000 caracteres."));
        }
        try {
            AnalysisResult result = coreNLPService.analyze(text.trim());
            return ResponseEntity.ok(result);
        } catch (Exception e) {
            return ResponseEntity.internalServerError().body(Map.of("error", "Error al procesar: " + e.getMessage()));
        }
    }

    @PostMapping("/classify")
    public ResponseEntity<?> classify(@RequestBody Map<String, String> request) {
        String text = request.get("text");
        if (text == null || text.trim().isEmpty()) {
            return ResponseEntity.badRequest().body(Map.of("error", "El texto no puede estar vacío."));
        }
        if (text.length() > 5000) {
            return ResponseEntity.badRequest().body(Map.of("error", "El texto excede el límite de 5000 caracteres."));
        }
        try {
            ClassificationResult result = classificationService.classify(text.trim());
            return ResponseEntity.ok(result);
        } catch (Exception e) {
            return ResponseEntity.internalServerError().body(Map.of("error", "Error al clasificar: " + e.getMessage()));
        }
    }

    @PostMapping("/simple-analysis")
    public ResponseEntity<?> simpleAnalysis(@RequestBody Map<String, String> request) {
        String text = request.get("text");
        if (text == null || text.trim().isEmpty()) {
            return ResponseEntity.badRequest().body(Map.of("error", "El texto no puede estar vacío."));
        }
        if (text.length() > 5000) {
            return ResponseEntity.badRequest().body(Map.of("error", "El texto excede el límite de 5000 caracteres."));
        }
        try {
            SimpleAnalysisResult result = simpleAnalysisService.analyzeSimple(text.trim());
            return ResponseEntity.ok(result);
        } catch (Exception e) {
            return ResponseEntity.internalServerError().body(Map.of("error", "Error en análisis simple: " + e.getMessage()));
        }
    }
}
