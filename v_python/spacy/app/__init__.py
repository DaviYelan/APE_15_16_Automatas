# -*- coding: utf-8 -*-
"""
Modulo de inicializacion de la aplicacion Flask.
Configura e integra CORS y registra las rutas modulares de la aplicacion.
"""

from flask import Flask
from flask_cors import CORS

def create_app():
    """
    Fabrica de aplicacion (Application Factory) para Flask.
    Configura y retorna la instancia de la aplicacion Flask con soporte CORS y blueprints.
    """
    # Inicializa la instancia de Flask
    app = Flask(__name__)
    
    # Habilita el control de acceso CORS para permitir peticiones desde el frontend en React
    CORS(app)
    
    # Importa y registra el blueprint de las rutas de analisis de spacy
    from app.routes import bp as spacy_bp
    app.register_blueprint(spacy_bp)
    
    return app
