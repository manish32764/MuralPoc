package com.muralanalyzer.model;

import lombok.Data;
import java.util.List;

@Data
public class AnalysisRequest {
    private String muralId;
    private List<Widget> widgets;
}
