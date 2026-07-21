package com.practica16.service;

import com.practica16.model.ClassificationResult;
import com.practica16.rules.ConnectorRule;
import com.practica16.rules.ConnectorRegistry;
import com.practica16.rules.ConnectorType;
import com.practica16.rules.SentenceType;
import edu.stanford.nlp.ling.CoreAnnotations;
import edu.stanford.nlp.ling.CoreLabel;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class ClassificationService {

    private final CoreNLPService coreNLPService;

    public ClassificationService(CoreNLPService coreNLPService) {
        this.coreNLPService = coreNLPService;
    }

    public ClassificationResult classify(String text) {
        String sentence = extractFirstSentence(text);
        List<CoreLabel> tokens = coreNLPService.getTokensForSentence(sentence);

        List<String> tokenWords = tokens.stream()
                .map(t -> t.get(CoreAnnotations.TextAnnotation.class).toLowerCase())
                .collect(Collectors.toList());

        List<ConnectorRule> foundConnectors = ConnectorRegistry.findAllConnectors(tokenWords);

        if (foundConnectors.isEmpty()) {
            return new ClassificationResult(
                    sentence,
                    SentenceType.SIMPLE.getLabel(),
                    "N/A",
                    "Ninguno detectado"
            );
        }

        ConnectorRule primaryConnector = foundConnectors.get(0);
        SentenceType type = primaryConnector.getType() == ConnectorType.COORDINANTE
                ? SentenceType.COMPUESTA_COORDINADA
                : SentenceType.COMPUESTA_SUBORDINADA;

        String connectorNames = foundConnectors.stream()
                .map(ConnectorRule::getWord)
                .collect(Collectors.joining(", "));

        String relationName = foundConnectors.stream()
                .map(r -> r.getRelation().getLabel())
                .distinct()
                .collect(Collectors.joining(", "));

        return new ClassificationResult(sentence, type.getLabel(), relationName, connectorNames);
    }

    private String extractFirstSentence(String text) {
        String trimmed = text.trim();
        if (trimmed.endsWith(".")) {
            return trimmed;
        }
        int periodIndex = trimmed.indexOf('.');
        if (periodIndex > 0) {
            return trimmed.substring(0, periodIndex + 1);
        }
        return trimmed;
    }
}
