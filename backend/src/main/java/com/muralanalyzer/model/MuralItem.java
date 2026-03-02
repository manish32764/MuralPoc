package com.muralanalyzer.model;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import lombok.Data;

@Data
@JsonIgnoreProperties(ignoreUnknown = true)
public class MuralItem {
    private String id;
    private String title;
    private String workspaceId;
    private String roomId;
    private Long createdOn;
    private Long updatedOn;
    private String thumbnailUrl;
}
