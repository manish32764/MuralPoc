package com.muralanalyzer.controller;

import com.muralanalyzer.model.AnalysisRequest;
import com.muralanalyzer.model.AnalysisResult;
import com.muralanalyzer.service.OpenAIService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
public class AnalysisController {

    private final OpenAIService openAIService;

    @PostMapping("/analyze")
    public AnalysisResult analyze(@RequestBody AnalysisRequest request) {
        return openAIService.analyzeWidgets(request.getWidgets());
    }
}
