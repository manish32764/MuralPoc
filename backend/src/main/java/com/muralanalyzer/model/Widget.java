package com.muralanalyzer.model;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import lombok.Data;

@Data
@JsonIgnoreProperties(ignoreUnknown = true)
public class Widget {
    private String id;
    private String type;
    private String text;
    private double x;
    private double y;
    private double width;
    private double height;
    private Style style;

    @Data
    @JsonIgnoreProperties(ignoreUnknown = true)
    public static class Style {
        private String backgroundColor;
        private String textColor;
        private String fontFamily;
        private Integer fontSize;
    }
}
