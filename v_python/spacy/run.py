# -*- coding: utf-8 -*-
"""
Script de Entrada para el Servidor Backend.
Arranca la aplicacion Flask utilizando la fabrica de aplicaciones 'create_app'.
"""

import sys
import os

# Agrega el directorio actual al path del sistema para permitir las importaciones relativas
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from app import create_app

# Crea la aplicacion de Flask llamando a la fabrica de aplicaciones
app = create_app()

if __name__ == "__main__":
    # Arranca el servidor de desarrollo local
    # Escucha en todas las interfaces de red (0.0.0.0) en el puerto 5000
    # El modo de depuracion (debug=True) permite recarga automatica de codigo
    app.run(host="0.0.0.0", port=5000, debug=True)
