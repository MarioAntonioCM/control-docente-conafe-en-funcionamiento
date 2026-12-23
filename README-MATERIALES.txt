CONTROL EDUCATIVO COMUNITARIO
MATERIALES, ESTRUCTURA Y ESTADO DE LA ENTREGA
Revisión: 23 de diciembre de 2026
Rama principal: main

ESTRUCTURA DEL PROYECTO
- index.html: aplicación principal.
- sw.js: service worker y caché para funcionamiento sin conexión.
- manifest.webmanifest: identidad e instalación PWA.
- assets/ e icons/: imágenes, recursos e iconos.
- documents/catalog.json: catálogo de documentos locales.
- documents/: PDF originales y miniaturas.

BIBLIOTECA DE DOCUMENTOS
La biblioteca local presenta los archivos catalogados, sus miniaturas y enlaces para abrir o descargar los PDF. Se conservan los nombres originales de los documentos. Los PDF originales no se sustituyen por formularios; cuando existe un formulario complementario, se mantiene separado.
La biblioteca de Google Drive conserva sus enlaces individuales para abrir/descargar y el acceso a la carpeta compartida.

DATOS LOCALES
La aplicación utiliza IndexedDB:
- Base: controlDocenteConafe
- Almacén: records
- Versión: 1

No borres esta base durante una actualización. Los registros permanecen en el dispositivo y no se sincronizan automáticamente con otro teléfono.

RESPALDO Y RECUPERACIÓN
El código actual incorpora:
- Exportación de registros y objetos Blob adjuntos a un archivo ZIP.
- Manifiesto con conteos y versión del formato.
- Comprobación CRC de los archivos ZIP al restaurar.
- Restauración que combina registros por identificador.
- Importación de respaldos JSON antiguos.
- Inclusión de configuración y borradores locales seleccionados.

ESTADO DE VALIDACIÓN: la función ya está incorporada en main, pero todavía necesita pruebas de extremo a extremo en Chrome Android con registros reales, fotografías/documentos adjuntos y restauración en otro dispositivo. No se debe presentar como respaldo plenamente validado hasta completar esas pruebas. El ZIP no está cifrado; debe guardarse de forma privada.

ESTADO DE LOS MATERIALES SIN CONEXIÓN
El service worker utiliza la caché control-educativo-comunitario-v3-6. La primera descarga de documentos requiere internet y almacenamiento disponible. Comprueba el indicador de la aplicación para confirmar que los materiales terminaron de guardarse. Los enlaces externos, por ejemplo Google Drive, siguen requiriendo conexión.

ALCANCE ACTUAL
Esta aplicación es una PWA y no un APK nativo. Las funciones que dependen de servicios externos no estarán disponibles sin conexión. La publicación se realiza en el sitio Netlify ya asociado al proyecto; conserva el mismo dominio para mantener la instalación y los datos locales.

SEGURIDAD
Los respaldos pueden contener información personal de alumnos y tutores. No compartas los archivos ZIP ni los guardes en carpetas públicas. La versión actual no cifra el ZIP.
