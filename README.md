# GraficIA

Herramienta web para analizar el uso de IA en el aprendizaje de programación. Se carga el archivo exportado del cuestionario (CSV o Excel) y se generan gráficos y una tabla de estadística descriptiva **directamente en el navegador**. Los datos no se envían a ningún servidor.

🔗 **Sitio:** https://mariart08.github.io/GraficIA/

---

## Estructura

```
GraficIA/
├── index.html           # Estructura de la página y lógica (JavaScript)
├── styles.css           # Estilos
├── datosIAEjemplo.js    # Datos de ejemplo generados (Uso de los datos sobre IA)
└── README.md
```

## Tecnología

- HTML, CSS y JavaScript puro, sin compilación ni servidor.
- [Chart.js 4.4.1](https://www.chartjs.org/): gráficos.
- [SheetJS 0.18.5](https://sheetjs.com/): lectura de CSV y Excel.
- Google Fonts: Bricolage Grotesque e IBM Plex.
- Las librerías se cargan por CDN, por lo que se necesita conexión a internet.
- Hosting en GitHub Pages: archivos estáticos con rutas relativas. Los nombres distinguen mayúsculas y minúsculas (`datosIAEjemplo.js`).

## Uso

1. Abra el sitio y pulse **Cargar archivo** (o arrastre el archivo a la barra superior).
2. El archivo debe tener **encabezados en la primera fila**.
3. La herramienta detecta las columnas automáticamente. Si alguna es incorrecta, se corrige en **Columnas del cuestionario**.
4. Cada gráfico se puede descargar como imagen y la tabla como CSV.
5. **Ver datos de ejemplo** muestra la herramienta con datos ficticios.

---

## Cómo interpretar cada tipo de gráfico

| Gráfico | Qué muestra | Cómo leerlo |
|---|---|---|
| **Barras** | Cantidad de personas por respuesta (opción múltiple). | Barra más alta = respuesta más frecuente. Las barras pueden sumar más que el total de estudiantes, porque cada persona puede marcar varias opciones. |
| **Barras horizontales** | Cantidad de personas por respuesta única (frecuencia o herramienta). | Cada persona cuenta una sola vez, así que el total equivale a las respuestas válidas. Compare longitudes. |
| **Araña (radar)** | Perfil promedio de dos grupos (generan código con IA vs. no) en varias variables, como % de su máximo. | Más alejado del centro = promedio más alto. Compare la **forma** de cada grupo. El valor real aparece al pasar el cursor. |
| **Circular** | Composición de la muestra por grupo. | Cada porción es la parte del total. Los porcentajes suman 100 %. Para comparar porciones parecidas, use los números de la leyenda. |
| **Lineal** | Nota promedio según las horas de programación. | Línea que sube: más horas, mejores notas. Baja: lo contrario. Plana: sin relación clara. Revise el `n` de cada punto. |
| **Tabla resumen** | Promedio, mediana, moda, rango y desviación estándar; frecuencias y porcentajes. | Promedio ≈ mediana indica datos simétricos. Desviación alta indica respuestas muy variadas (se juzga según la escala). |


