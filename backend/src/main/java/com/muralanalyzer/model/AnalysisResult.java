package com.muralanalyzer.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import java.util.List;

@Data
@AllArgsConstructor
public class AnalysisResult {
    private String summary;
    private List<String> themes;
    private List<String> keyInsights;
}
