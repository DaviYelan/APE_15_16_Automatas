# -*- coding: utf-8 -*-
"""
Modulo de Rutas API.
Define los endpoints de la aplicacion Flask para interactuar con el analizador sintactico.
"""

from flask import Blueprint, request, jsonify
from app.analyzer import analyze_sentence

# Inicializa el Blueprint para agrupar las rutas modulares del analizador
bp = Blueprint("spacy_api", __name__)

@bp.route("/", methods=["GET"])
def home():
    """
    Ruta raiz de bienvenida para informar el estado del backend API.
    """
    return jsonify({
        "status": "spaCy Backend API Activo",
        "message": "El servidor backend esta corriendo correctamente. Para usar la interfaz grafica, abre http://localhost:5173 en tu navegador.",
        "api_endpoint": "POST /api/analyze"
    }), 200

@bp.route("/api/analyze", methods=["POST"])
def analyze():

    """
    Ruta POST que recibe una oracion en formato JSON y devuelve el analisis linguistico completo.
    
    Cuerpo de la Peticion (JSON):
        {
            "text": "Texto de la oración a analizar"
        }
        
    Respuestas:
        - 200 OK: Analisis detallado (tokens, clasificacion simple/compuesta, displaCy SVG, etc.)
        - 400 Bad Request: Si no se proporciona texto en la peticion.
        - 500 Internal Server Error: Si ocurre un error no controlado en el servidor.
    """
    # Obtiene los datos enviados en el cuerpo JSON de la solicitud
    data = request.get_json() or {}
    text = data.get("text", "").strip()
    
    # Valida que se haya proveido texto
    if not text:
        return jsonify({
            "error": "Peticion invalida. Debe proveer el campo 'text' en el JSON."
        }), 400
        
    try:
        # Llama a la funcion de analisis y retorna el resultado estructurado como JSON
        result = analyze_sentence(text)
        return jsonify(result), 200
    except Exception as e:
        # Captura errores internos y los retorna de forma limpia
        return jsonify({
            "error": "Error interno del servidor al procesar la oracion.",
            "details": str(e)
        }), 500
