package com.practica16.util;

/**
 * Utilidades de manejo de texto compartidas por los servicios de análisis.
 */
public final class TextUtils {

    private TextUtils() {
    }

    /**
     * Extrae la primera oración de un texto. Si el texto ya termina en punto,
     * se devuelve completo; en caso contrario se corta en el primer punto.
     * Centraliza la lógica que antes estaba duplicada en varios servicios.
     */
    public static String extractFirstSentence(String text) {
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
