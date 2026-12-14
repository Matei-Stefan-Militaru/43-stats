# Diseño (borrador)

La estructura se inspira en peer4u.app y acerezo.top (solo se vio su contenido, no su
aspecto visual). Los colores salen de `General_data.py`. No se copian logos, textos ni marcas.

## Tokens
```
--bg: #0d0f14        --surface: #161920     --border: #2a2f3d
--text: #e6e9ef      --muted: #8b98ad
--accent: #00d4ff    --ok: #00ff88          --warn: #ff8c00
--danger: #ff4444    --radius: 8px          espaciado: 4, 8, 12, 16, 24, 32
```
Tipografía: sans del sistema para texto; JetBrains Mono para cifras y títulos.

## Componentes base
| Componente | Uso |
| --- | --- |
| Barra superior | nombre, secciones, menú de cuenta |
| Tarjeta de cifra | número grande y etiqueta corta |
| Insignia de estado | color **y** texto |
| Aviso | carga, vacío, error y fecha de los datos |
| Bloque de JSON | plegable, monoespaciado, scroll propio, botones Copiar y Descargar |

Las páginas y tablas se definen cuando se sepa qué datos se muestran.

## Detalles
- Cifras con `font-variant-numeric: tabular-nums`.
- Zonas de clic de 40 px como mínimo y foco visible.
- En móvil las tarjetas se apilan.
