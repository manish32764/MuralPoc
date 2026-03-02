package com.muralanalyzer.service;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.muralanalyzer.model.AnalysisResult;
import com.muralanalyzer.model.Widget;
import lombok.Data;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class OpenAIService {

    @Qualifier("openAiWebClient")
    private final WebClient openAiWebClient;

    @Value("${azure.openai.api-key}")
    private String apiKey;

    @Value("${azure.openai.deployment-name}")
    private String deploymentName;

    public AnalysisResult analyzeWidgets(List<Widget> widgets) {
        String content = widgets.stream()
                .filter(w -> w.getText() != null && !w.getText().isBlank())
                .map(w -> "- " + w.getText().trim())
                .collect(Collectors.joining("\n"));

        if (content.isBlank()) {
            return new AnalysisResult(
                "No text content found in the selected widgets.",
                List.of(),
                List.of()
            );
        }

        String systemPrompt = """
                You are an expert analyst. Analyze the following sticky notes from a Mural board
                and provide a structured response in JSON with exactly these fields:
                {
                  "summary": "<2-3 sentence summary of what the board is about>",
                  "themes": ["<theme1>", "<theme2>", ...],
                  "keyInsights": ["<insight1>", "<insight2>", ...]
                }
                Return only valid JSON, no additional text.
                """;

        String userPrompt = "Sticky notes from the Mural board:\n\n" + content;

        Map<String, Object> requestBody = Map.of(
                "messages", List.of(
                        Map.of("role", "system", "content", systemPrompt),
                        Map.of("role", "user", "content", userPrompt)
                ),
                "temperature", 0.3,
                "response_format", Map.of("type", "json_object")
        );

        String uri = "/openai/deployments/" + deploymentName + "/chat/completions?api-version=2024-02-15-preview";

        ChatResponse chatResponse = openAiWebClient.post()
                .uri(uri)
                .header("api-key", apiKey)
                .header("Content-Type", "application/json")
                .bodyValue(requestBody)
                .retrieve()
                .bodyToMono(ChatResponse.class)
                .block();

        if (chatResponse == null || chatResponse.getChoices().isEmpty()) {
            throw new RuntimeException("Empty response from Azure OpenAI");
        }

        String jsonText = chatResponse.getChoices().get(0).getMessage().getContent();
        return parseAnalysisResult(jsonText);
    }

    @SuppressWarnings("unchecked")
    private AnalysisResult parseAnalysisResult(String json) {
        try {
            com.fasterxml.jackson.databind.ObjectMapper mapper = new com.fasterxml.jackson.databind.ObjectMapper();
            Map<String, Object> map = mapper.readValue(json, Map.class);
            String summary = (String) map.getOrDefault("summary", "");
            List<String> themes = (List<String>) map.getOrDefault("themes", List.of());
            List<String> keyInsights = (List<String>) map.getOrDefault("keyInsights", List.of());
            return new AnalysisResult(summary, themes, keyInsights);
        } catch (Exception e) {
            return new AnalysisResult(json, List.of(), List.of());
        }
    }

    @Data
    @JsonIgnoreProperties(ignoreUnknown = true)
    static class ChatResponse {
        private List<Choice> choices;

        @Data
        @JsonIgnoreProperties(ignoreUnknown = true)
        static class Choice {
            private Message message;

            @Data
            @JsonIgnoreProperties(ignoreUnknown = true)
            static class Message {
                private String content;
            }
        }
    }
}
