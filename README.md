# SixSaaS

Hub gratuito (PWA, sin backend) de **Neuroactiva Labs**: Optimizador de perfil de Google, Academia SixSaaS (4 cursos, 48 lecciones) y catálogo de 6 módulos Neuro.

- App: https://sixsaas-neuroactiva.pages.dev/
- Pago de licencias: PayPal o Yappy, y el comprobante por WhatsApp (pantalla "Cómo pagar", `#/pagar`). Datos en `js/config.js` → `PAGO` y `CONTACTO_WA`.
- Versión actual: 0.5.0. Detalles en `LEEME-app.md`.

Estructura: la raíz es la app estática (`index.html`, `js/`, `css/`, `sw.js`); `tests/` contiene las pruebas.

Las licencias son offline (ECDSA P-256) y van ligadas al ID de cada teléfono (formato NXL1, ver `js/license.js`); aquí solo está la clave pública. El generador de licencias y la clave privada NO están en este repositorio.

© Neuroactiva Labs. Todos los derechos reservados.
