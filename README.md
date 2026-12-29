# PANIS 3D MENU - Versión Final

## Descripción
Carta digital profesional para la cafetería PANIS, con visualización tridimensional de postres y experiencia de Realidad Aumentada (AR) utilizando Google Model Viewer.

## Estructura del Proyecto
```
/
├── index.html          # Punto de entrada principal
├── style.css           # Estilos visuales con identidad PANIS
├── app.js              # Lógica interactiva y configuración AR
├── models/
│   ├── pie-de-limon.glb
│   ├── tiramisu.glb
│   └── torta-de-nueces.glb
├── references/
│   ├── tarta_de_limon.jpeg
│   ├── tiramisu.jpeg
│   └── torta_de_nueces.jpeg
├── src/
│   ├── index.html
│   ├── style.css
│   ├── app.js
│   └── ar-instructions.html
└── README.md
```

## Funcionalidades
1. **Carta de Postres:** Tres postres con fotografías reales y precios actualizados
2. **Visor 3D:** Google Model Viewer con controles de rotación y zoom
3. **Realidad Aumentada (AR):**
   - Android: Scene Viewer y WebXR
   - iOS: AR Quick Look (USDZ auto-generado)
   - Desktop: Visor 3D tradicional
4. **Diseño Responsivo:** Se adapta a PC y dispositivos móviles
5. **Indicadores de Dispositivo:** Muestra información de compatibilidad AR

## Requisitos del Sistema
- Navegador actual (Chrome, Firefox, Safari, Edge)
- Dispositivo con cámara para AR (Android 8.0+ o iOS 12+)
- Conexión HTTPS (requerida para funciones AR en producción)

## Ejecución Local

### Opción 1: Servidor HTTP simple con Python
```bash
python -m http.server 8000
```
Luego abre: `http://localhost:8000`

### Opción 2: Servidor HTTP simple con Node.js
```bash
cd exports/panis-3d-menu
npx serve
```
Luego abre: `http://localhost:5000`

### Opción 3: Abrir directamente (limitado)
Para pruebas locales simples, se puede abrir `index.html` directamente, **pero las funciones AR requerirán HTTPS** en producción y no funcionarán correctamente con `file://` o `http://`.

## Publicación con HTTPS
Para que las funciones de Realidad Aumentada (WebXR y AR Quick Look) funcionen correctamente, el proyecto debe publicarse bajo HTTPS.

### Pasos recomendados:
1. **Subir archivos** a cualquier servicio de hosting que soporte HTTPS (GitHub Pages, Netlify, Vercel, etc.)
2. **Configurar dominio** personalizado si es necesario
3. **Verificar certificados SSL** (generalmente automáticos en servicios modernos)
3. **Probar funciones AR** después de publicar

### Comandos de despliegue (ejemplo Netlify):
```bash
netlify deploy --prod
```

## Pruebas Realizadas
1. ✅ Carga de tarjetas de postres con fotografías
2. ✅ Visor 3D funcional en escritorio (Chrome, Firefox, Edge)
3. ✅ Detección de dispositivo (Android, iOS, Desktop)
4. ✅ Configuración de atributos AR en Model Viewer
5. ✅ Diseño responsive en diferentes tamaños de pantalla

## Pruebas Pendientes (Requerirán Dispositivos Físicos)
1. 📱 AR Quick Look en dispositivos iOS reales (iPhone/iPad con Safari)
2. 🤖 WebXR y Scene Viewer en dispositivos Android con ARCore
3. 📏 Ajuste de escala de modelos para representación realista sobre mesas
4. 🔒 Verificación completa bajo HTTPS

## Limitaciones Conocidas
1. Las funciones AR requieren HTTPS en producción (no funcionan con `http://localhost` en todos los navegadores)
2. No se han probado experiencias de cámara en tiempo real en dispositivos físicos
3. La escala de los modelos GLB puede necesitar ajuste para aparecer a escala real sobre superficies
4. En iOS 17.5+, puede aparecer un prompt de descarga antes de la vista AR (bug de Apple, fuera de nuestro control)
5. Los modelos tienen escala predeterminada; se recomienda probar en dispositivos reales antes de publicar

## Contacto
Para soporte o dudas sobre el proyecto, consulta la documentación técnica o contacta al equipo de desarrollo.

---
Desarrollado con HTML5, CSS3, JavaScript puro y Google Model Viewer.
Sin frameworks innecesarios. Cumple con la identidad visual de PANIS.