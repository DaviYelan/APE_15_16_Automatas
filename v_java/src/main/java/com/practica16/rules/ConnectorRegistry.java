package com.practica16.rules;

import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

public class ConnectorRegistry {

    private static final Map<String, ConnectorRule> rules = new LinkedHashMap<>();

    static {
        register("y", ConnectorType.COORDINANTE, SemanticRelation.COPULATIVA);
        register("e", ConnectorType.COORDINANTE, SemanticRelation.COPULATIVA);
        register("ni", ConnectorType.COORDINANTE, SemanticRelation.DISYUNTIVA);
        register("o", ConnectorType.COORDINANTE, SemanticRelation.DISYUNTIVA);
        register("u", ConnectorType.COORDINANTE, SemanticRelation.DISYUNTIVA);
        register("pero", ConnectorType.COORDINANTE, SemanticRelation.ADVERSATIVA);
        register("sin embargo", ConnectorType.COORDINANTE, SemanticRelation.ADVERSATIVA);

        register("porque", ConnectorType.SUBORDINANTE, SemanticRelation.CAUSAL);
        register("ya que", ConnectorType.SUBORDINANTE, SemanticRelation.CAUSAL);
        register("puesto que", ConnectorType.SUBORDINANTE, SemanticRelation.CAUSAL);
        register("si", ConnectorType.SUBORDINANTE, SemanticRelation.CONDICIONAL);
        register("aunque", ConnectorType.SUBORDINANTE, SemanticRelation.CONCESIVA);
        register("mientras", ConnectorType.SUBORDINANTE, SemanticRelation.TEMPORAL);
        register("cuando", ConnectorType.SUBORDINANTE, SemanticRelation.TEMPORAL);
        register("para que", ConnectorType.SUBORDINANTE, SemanticRelation.FINAL);
        register("por lo tanto", ConnectorType.SUBORDINANTE, SemanticRelation.CONSECUTIVA);
    }

    private static void register(String word, ConnectorType type, SemanticRelation relation) {
        rules.put(word.toLowerCase(), new ConnectorRule(word, type, relation));
    }

    public static ConnectorRule findConnector(String tokenLower) {
        return rules.get(tokenLower);
    }

    public static List<ConnectorRule> findAllConnectors(List<String> tokensLower) {
        List<ConnectorRule> found = new ArrayList<>();
        int i = 0;
        while (i < tokensLower.size()) {
            boolean matched = false;
            for (int len = 3; len >= 1; len--) {
                if (i + len <= tokensLower.size()) {
                    String candidate = String.join(" ", tokensLower.subList(i, i + len));
                    ConnectorRule rule = rules.get(candidate);
                    if (rule != null) {
                        found.add(rule);
                        i += len;
                        matched = true;
                        break;
                    }
                }
            }
            if (!matched) {
                i++;
            }
        }
        return found;
    }

    public static Map<String, ConnectorRule> getAllRules() {
        return new LinkedHashMap<>(rules);
    }
}
