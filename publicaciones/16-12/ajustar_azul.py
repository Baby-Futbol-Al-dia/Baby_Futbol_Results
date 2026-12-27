import numpy as np, cv2
from PIL import Image

ENTRADA = "02_felicitaciones_corregida.png"
SALIDA  = "02_felicitaciones_azul_ajustado.png"

# ---- parámetros que podés tocar ----
AZUL_PAGINA = np.array([30, 58, 138], np.float32)  # el azul marino de la página (#1e3a8a)
FUERZA_COLOR = 0.60   # 0 = sin cambio · 1 = el fondo toma el tono exacto del azul de la página
FACTOR_BRILLO = 0.93  # 1 = igual · menor = más oscuro (0.93 = 7% más oscuro)

img = np.array(Image.open(ENTRADA).convert("RGB")).astype(np.float32)
H, W, _ = img.shape
R, G, B = img[..., 0], img[..., 1], img[..., 2]

# 1) Qué píxeles son "fondo azul": los que tienen mucho más azul que rojo
peso_azul = np.clip((B - R - 35) / 50, 0, 1)

# 2) Zonas que NO hay que tocar (escudo central, etiqueta CAMPEÓN, tarjetas, logo del usuario)
yy, xx = np.mgrid[0:H, 0:W]
protegido = (
    ((xx - 540) ** 2 + (yy - 520) ** 2 < 205 ** 2)          # círculo con el escudo
    | ((yy > 660) & (yy < 730) & (xx > 385) & (xx < 695))   # etiqueta CAMPEÓN
    | ((yy > 960) & (yy < 1270))                            # tarjetas 2°, 3° y 4°
    | ((yy > 1268) & (xx > 295) & (xx < 415))               # avatar de @baby_futbol_al_dia
).astype(np.float32)
protegido = cv2.GaussianBlur(protegido, (0, 0), 6)           # borde suave, sin "halos"
peso = peso_azul * (1 - protegido)

# 3) Nuevo color: conserva la luz y las sombras de cada píxel (los rayos),
#    pero acerca el tono al azul marino de la página y lo oscurece un poco
lum = 0.2126 * R + 0.7152 * G + 0.0722 * B
lum_pagina = 0.2126 * AZUL_PAGINA[0] + 0.7152 * AZUL_PAGINA[1] + 0.0722 * AZUL_PAGINA[2]
objetivo = (lum / lum_pagina)[..., None] * AZUL_PAGINA        # azul de la página con la luz del píxel
nuevo = img * (1 - FUERZA_COLOR) + objetivo * FUERZA_COLOR
nuevo *= FACTOR_BRILLO

# 4) Mezcla final solo en el fondo azul
salida = img * (1 - peso[..., None]) + nuevo * peso[..., None]
Image.fromarray(np.clip(salida, 0, 255).astype(np.uint8)).save(SALIDA)
print("listo ->", SALIDA)
