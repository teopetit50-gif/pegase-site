#!/bin/bash
# Blender en module Python (≈ 350 Mo, une minute) + SciPy. À lancer depuis decor/.
set -e; cd "$(dirname "$0")"; python3.13 -m venv venv; venv/bin/pip install -q bpy==5.3.1 pillow --extra-index-url https://download.blender.org/pypi/; pip install -q scipy pillow numpy
venv/bin/python -c "import bpy; print('blender', bpy.app.version_string)"
