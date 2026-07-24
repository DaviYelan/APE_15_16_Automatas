package com.practica16.rules;

public enum SemanticRelation {
    COPULATIVA("Copulativa"),
    DISYUNTIVA("Disyuntiva"),
    ADVERSATIVA("Adversativa"),
    CAUSAL("Causal"),
    CONDICIONAL("Condicional"),
    CONCESIVA("Concesiva"),
    TEMPORAL("Temporal"),
    FINAL("Final"),
    CONSECUTIVA("Consecutiva"),
    NO_RELATION("Sin relación detectada");

    private final String label;

    SemanticRelation(String label) {
        this.label = label;
    }

    public String getLabel() {
        return label;
    }
}
