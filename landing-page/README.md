# Landing page ROVI (3 vistas en una sola página)

## Estructura
- `index.html`: layout base con las 3 vistas.
- `styles.css`: estilos con tipografías Montserrat/Fayon Pro (fallbacks) y paleta verde + neutros.
- `main.js`: manejo de estados entre vistas y simulación de llamada a Salesforce/Marketing Cloud.

## Flujo de vistas
1. **Bienvenida + email**: valida email y lanza la consulta.
2. **Detalle de solicitud**: muestra datos simulados y botón de confirmación.
3. **Agradecimiento**: mensaje final personalizado con nombre del delegado.

## Integración de branding
- El logo se referencia como `assets/logo-rovi-official.svg` sin transformaciones visuales.
- Se añadieron fondos/patrones inspirados en elementos geométricos de marca, manteniendo el logo oficial intacto.

## Breakpoints probados (documentación)
> Vista previa documentada por secciones responsive en CSS.

- **Móvil**: `< 768px` (layout apilado, tarjeta compacta).
- **Tablet**: `>= 768px` (más espacio interno y respiración tipográfica).
- **Escritorio**: `>= 1200px` (ancho de contenedor ampliado y tarjeta más espaciosa).

Puedes abrir `index.html` en el navegador y redimensionar la ventana para validar cada breakpoint.
