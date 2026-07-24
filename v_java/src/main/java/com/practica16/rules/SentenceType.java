package com.practica16.rules;

public enum SentenceType {
    SIMPLE("Simple"),
    COMPUESTA_COORDINADA("Compuesta Coordinada"),
    COMPUESTA_SUBORDINADA("Compuesta Subordinada");

    private final String label;

    SentenceType(String label) {
        this.label = label;
    }

    public String getLabel() {
        return label;
    }
}
