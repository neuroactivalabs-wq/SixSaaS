# Apps Neuro · versiones gratis (Cloudflare Pages)

Cada carpeta se publica sola en su proyecto de Cloudflare Pages al subir cambios a esta rama:
neuroresenas, neuropedidos, neurocotizaciones, neurocitador, neurorecompras y neurocrm (.pages.dev).

- Versión gratis: todas las funciones por 7 días de uso; luego pide comprar o activar.
- Activación por teléfono: cada app muestra el ID de ese teléfono (8 caracteres). El cliente lo envía por WhatsApp con su comprobante
  y recibe un código que solo funciona en ese teléfono y en esa app; lo pega en "Activar"
  (también sirve abrir `https://neuro<app>.pages.dev/#activar=<código>`).
- Los códigos se verifican en el dispositivo con la clave pública; los generadores son privados y no están aquí.
- Cada plan abre solo lo suyo (y lo de los planes de abajo). En la prueba gratis se ve todo.
  - Reseñas: Básico, Pro y Premium según la etiqueta de cada tarjeta. Responder reseñas y Modo cliente son Pro.
  - Pedidos: Pro+ agrega costos, margen y ganancia, pedido sugerido, comparación con el mes anterior, 3 estilos de flyer,
    enviar la ruta al repartidor y "solo mi marca".
  - Cotizaciones: Esencial cotiza y da seguimiento; Pro agrega plantillas por industria y Panel; Kit Cierre agrega objeciones.
  - Citador: Solo tiene 1 profesional; Equipo hasta 5.
  - Recompras: Esencial y Pro, con las funciones marcadas en la app (Niveles, puntos, referidos, A/B e informe son Pro).
  - CRM: Pro trae Hoy, Embudo, Clientes, Mensajes y Mi marca; Suite agrega Panel, Informe y Crecer.
  - Para subir de plan, el cliente pega el código del plan nuevo en el mismo "Activar".
  - Marcas en el HTML: `data-pmin`, `data-pcard`, `data-pmin-off`, `data-pmin-tag` y `nxTiene(N)` en el código.
