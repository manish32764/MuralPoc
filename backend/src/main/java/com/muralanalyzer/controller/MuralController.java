package com.muralanalyzer.controller;

import com.muralanalyzer.model.MuralItem;
import com.muralanalyzer.model.Widget;
import com.muralanalyzer.service.MuralService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.oauth2.client.OAuth2AuthorizedClient;
import org.springframework.security.oauth2.client.annotation.RegisteredOAuth2AuthorizedClient;
import org.springframework.security.oauth2.core.user.OAuth2User;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
public class MuralController {

    private final MuralService muralService;

    @GetMapping("/me")
    public Map<String, Object> getMe(@AuthenticationPrincipal OAuth2User principal) {
        return Map.of(
            "id", principal.getName(),
            "name", principal.getAttribute("firstName") != null
                ? principal.getAttribute("firstName") + " " + principal.getAttribute("lastName")
                : principal.getName(),
            "email", principal.getAttribute("email") != null
                ? principal.getAttribute("email")
                : ""
        );
    }

    @GetMapping("/murals")
    public List<MuralItem> getMurals(
            @RegisteredOAuth2AuthorizedClient("mural") OAuth2AuthorizedClient authorizedClient) {
        return muralService.getMurals(authorizedClient);
    }

    @GetMapping("/murals/{muralId}/widgets")
    public List<Widget> getWidgets(
            @PathVariable String muralId,
            @RegisteredOAuth2AuthorizedClient("mural") OAuth2AuthorizedClient authorizedClient) {
        return muralService.getWidgets(muralId, authorizedClient);
    }
}
