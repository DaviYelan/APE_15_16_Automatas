package com.practica16.rules;

public enum ConnectorType {
    COORDINANTE("Coordinante"),
    SUBORDINANTE("Subordinante");

    private final String label;

    ConnectorType(String label) {
        this.label = label;
    }

    public String getLabel() {
        return label;
    }
}
