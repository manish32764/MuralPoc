package com.muralanalyzer.service;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.muralanalyzer.model.MuralItem;
import com.muralanalyzer.model.Widget;
import lombok.Data;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.security.oauth2.client.OAuth2AuthorizedClient;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;

import java.util.List;

@Service
@RequiredArgsConstructor
public class MuralService {

    @Qualifier("muralWebClient")
    private final WebClient muralWebClient;

    public List<MuralItem> getMurals(OAuth2AuthorizedClient authorizedClient) {
        String accessToken = authorizedClient.getAccessToken().getTokenValue();
        MuralsResponse response = muralWebClient.get()
                .uri("/murals")
                .header("Authorization", "Bearer " + accessToken)
                .retrieve()
                .bodyToMono(MuralsResponse.class)
                .block();
        return response != null ? response.getValue() : List.of();
    }

    public List<Widget> getWidgets(String muralId, OAuth2AuthorizedClient authorizedClient) {
        String accessToken = authorizedClient.getAccessToken().getTokenValue();
        WidgetsResponse response = muralWebClient.get()
                .uri("/murals/{muralId}/widgets", muralId)
                .header("Authorization", "Bearer " + accessToken)
                .retrieve()
                .bodyToMono(WidgetsResponse.class)
                .block();
        return response != null ? response.getValue() : List.of();
    }

    // Mural API wraps results in a "value" envelope
    @Data
    @JsonIgnoreProperties(ignoreUnknown = true)
    static class MuralsResponse {
        private List<MuralItem> value;
    }

    @Data
    @JsonIgnoreProperties(ignoreUnknown = true)
    static class WidgetsResponse {
        private List<Widget> value;
    }
}
