CONTROL EDUCATIVO COMUNITARIO — VERSIÓN 3.3
Proyecto independiente · Desarrollado por Mario Antonio Cruz Marroquin

CAMBIO PRINCIPAL: DISPONIBILIDAD SIN CONEXIÓN
Esta versión actualiza el service worker para descargar y guardar en Cache Storage:
- La aplicación, su manifiesto, iconos e imágenes de interfaz.
- El catálogo de documentos.
- Las 14 miniaturas de los PDF.
- Los 14 documentos PDF completos (aprox. 83.7 MB en total).

IMPORTANTE PARA LA PRIMERA INSTALACIÓN / ACTUALIZACIÓN
1. Publica el contenido completo de este paquete en la raíz del mismo sitio de Netlify.
2. Abre el sitio en Chrome con una conexión estable y suficiente espacio libre.
3. Mantén abierta la aplicación mientras aparece el indicador "Guardando materiales sin conexión".
4. Espera hasta que el indicador diga "Aplicación y documentos disponibles sin conexión".
5. Después de confirmar ese mensaje, prueba abrir la aplicación con el modo avión.

La descarga completa requiere conexión a internet la primera vez y aproximadamente 84 MB de espacio para los materiales, además de la caché del navegador. Si un archivo no se puede descargar o el dispositivo no tiene espacio suficiente, la nueva versión del service worker no se activa como lista; el indicador mostrará el error. No cierres la app ni apagues la conexión antes de que termine.

DOCUMENTOS
La carpeta documents contiene 14 PDF con sus nombres originales, catalog.json y la carpeta thumbs con miniaturas. Los PDF se conservan sin modificaciones. Los formularios de evaluación integrados siguen siendo formularios complementarios; no sustituyen la estructura oficial de los PDF originales.

DATOS DEL USUARIO
La base de datos IndexedDB conserva el nombre y versión existentes: controlDocenteConafe, object store records, versión 1. No se cambia ni se elimina durante esta actualización. Los registros siguen almacenados localmente en el dispositivo. No desinstales la PWA ni borres los datos del sitio. Haz respaldos periódicos desde Respaldo y recuperación.

PUBLICACIÓN
- index.html debe quedar en la raíz.
- sw.js debe quedar en la raíz.
- manifest.webmanifest e iconos deben conservar sus rutas.
- La carpeta documents y la carpeta assets deben conservarse completas.
- No subas solamente este ZIP; descomprímelo y publica su contenido respetando las carpetas.

ALCANCE Y LIMITACIONES
Esta entrega sigue siendo una PWA, no un APK nativo. El modo sin conexión cubre la interfaz y los materiales estáticos incluidos en el paquete. Funciones que dependan de servicios externos, enlaces externos o contenido nuevo no descargado seguirán necesitando conexión. La disponibilidad final también depende de que Chrome/Android permita almacenar la caché y de que la descarga inicial termine correctamente.
