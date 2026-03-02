package com.muralanalyzer.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.reactive.function.client.WebClient;

@Configuration
public class WebClientConfig {

    @Bean("muralWebClient")
    public WebClient muralWebClient(@Value("${mural.api.base-url}") String muralBaseUrl) {
        return WebClient.builder()
                .baseUrl(muralBaseUrl)
                .build();
    }

    @Bean("openAiWebClient")
    public WebClient openAiWebClient(@Value("${azure.openai.endpoint}") String endpoint) {
        return WebClient.builder()
                .baseUrl(endpoint)
                .build();
    }
}
