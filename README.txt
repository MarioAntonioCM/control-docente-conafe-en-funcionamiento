CONTROL EDUCATIVO COMUNITARIO
Sistema Integral para Educadores Comunitarios.
Proyecto independiente.
Desarrollado por Mario Antonio Cruz Marroquin.
Contacto: antonio2808@live.com.mx

ESTADO DEL PROYECTO
Revisión del código: 23 de diciembre de 2026.
Rama de trabajo: main.
Tipo de aplicación: PWA instalable desde Chrome; no es un APK nativo.
Alojamiento previsto: el sitio Netlify ya asociado al proyecto. No cambies el dominio para actualizar una instalación existente.

FUNCIONES Y MÓDULOS PRESENTES
La aplicación reúne módulos para planteles, población escolar, expedientes, listas de asistencia, incidencias, planeaciones, observación, tutoría, agenda, temas de interés, portadores de texto, editor y biblioteca de documentos. La presencia de un módulo en el código no significa que todas sus funciones estén completamente verificadas; cada módulo debe probarse con los formatos y flujos reales.

MEJORAS INCORPORADAS EN ESTA REVISIÓN
- Enlaces para abrir y descargar documentos de la biblioteca Google Drive y acceso a la carpeta compartida.
- Descarga directa de PDF de la biblioteca local.
- Actualización de caché PWA a control-educativo-comunitario-v3-6.
- Primera implementación de respaldo ZIP con registros, adjuntos Blob, configuración y borradores.
- Restauración ZIP con comprobación de integridad, confirmación previa y actualización por identificador.
- Compatibilidad de importación para respaldos JSON anteriores.
- Panel de estado con conteo de alumnos, expedientes completos/incompletos y documentos faltantes por tipo.

ALMACENAMIENTO Y DATOS
La aplicación utiliza IndexedDB local:
- Base: controlDocenteConafe.
- Almacén: records.
- Versión: 1.

Los datos permanecen en el dispositivo. No existe todavía una sincronización completa EC–ECA ni una recuperación automática en la nube. No borres los datos del sitio, no limpies Chrome ni desinstales la PWA para actualizar.

RESPALDO: ADVERTENCIA IMPORTANTE
La exportación y restauración ZIP ya están incorporadas en el código, pero falta una prueba completa en Android con archivos adjuntos y restauración en otro teléfono. Hasta que se realice esa prueba, conserva copias independientes y no dependas del ZIP como única copia.
El ZIP no está cifrado. Puede contener datos de menores y tutores; protégelo y evita compartirlo.

BIBLIOTECA Y MATERIALES
Los documentos PDF originales se conservan sin modificaciones. Los formularios complementarios no sustituyen el formato original. La descarga sin conexión requiere conexión inicial y espacio suficiente. Los servicios externos y enlaces de Drive siguen necesitando internet.

PENDIENTES DE VALIDACIÓN Y DESARROLLO
- Pruebas de extremo a extremo de respaldo y recuperación en Android.
- Revisión detallada de asistencia y sincronización del padrón de alumnos.
- Verificación de expedientes y asociación de documentos.
- Revisión de planeaciones, tutoría y observación con formatos oficiales.
- Pruebas de navegación, borradores y recuperación de pantalla.
- Integración segura de servicios de sincronización EC–ECA.
- Verificación del despliegue y actualización desde Netlify.

PUBLICACIÓN
Descarga y descomprime el ZIP completo de la rama main. Publica el contenido conservando las rutas y carpetas en la raíz del mismo sitio Netlify. No subas el ZIP como único archivo ni cambies el dominio de la aplicación.
