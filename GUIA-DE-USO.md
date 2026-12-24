# Guía de uso y datos de demostración
## Control Educativo Comunitario
**Sistema Integral para Educadores Comunitarios**  
Proyecto independiente.

> Esta guía acompaña la versión de desarrollo. Las funciones disponibles pueden variar conforme se integren y prueben las mejoras.

## 1. Antes de comenzar
- Abre la aplicación desde su dominio publicado o desde la vista previa de la rama.
- La información personal y los registros locales se almacenan en el dispositivo. No borres los datos del navegador ni desinstales la aplicación sin exportar primero un respaldo.
- La biblioteca de Google Drive requiere conexión a internet y los permisos de los archivos correspondientes.
- No uses datos reales de niñas, niños, adolescentes o tutores al probar funciones nuevas.

## 2. Configuración inicial
1. En **Escuelas y niveles**, registra cada servicio por separado.
2. Captura nivel, nombre del plantel, CCT, comunidad, municipio, ubicación y ciclo escolar.
3. Si atiendes multinivel, registra Preescolar, Primaria y Secundaria como servicios independientes.
4. Abre el servicio que deseas trabajar para mantener separados sus registros.

## 3. Población escolar y expedientes
- Registra a cada estudiante en el plantel correcto.
- Verifica grado, grupo y edad antes de guardar.
- Completa el expediente y los documentos pendientes únicamente con autorización y resguardo adecuado.
- Evita enviar expedientes completos por mensajería o enlaces públicos.

## 4. Trabajo docente
- **Asistencia:** selecciona el plantel y el periodo; revisa que la lista corresponda al padrón de ese servicio.
- **Planeaciones:** registra tiempo, actividad, desarrollo y materiales.
- **Agenda:** selecciona la fecha y conserva el documento del día.
- **Observación y tutoría:** registra fecha, estudiante, evidencias y acuerdos concretos.
- **Incidencias:** describe hechos observables con lenguaje respetuoso, evitando juicios o etiquetas.

## 5. Material pedagógico y documentos
- Conserva los archivos originales sin sobrescribirlos.
- Para documentos que deban llenarse, trabaja sobre una copia editable cuando esté disponible.
- Comprueba el nombre y la extensión del archivo antes de compartirlo.
- El estudio de edición de imágenes es distinto de un editor completo de Word/PDF; no debe asumirse que reconstruye texto manuscrito u OCR.

## 6. Respaldo y recuperación
1. Abre **Respaldo y recuperación**.
2. Genera una copia antes de cambiar de teléfono, limpiar el navegador o actualizar datos.
3. Guarda el archivo en un lugar privado y seguro.
4. Para restaurar, usa la función de recuperación disponible y verifica planteles, estudiantes y registros.
5. Un respaldo puede contener datos personales: no lo publiques ni lo compartas mediante enlaces abiertos.

## 7. Prueba con datos ficticios
El archivo `datos-demostracion.json` contiene tres planteles de ejemplo, seis estudiantes ficticios y registros de agenda, observación y tutoría. No contiene CURP, teléfonos, domicilios particulares ni documentos oficiales.
- Importa los datos solo cuando la aplicación muestre una función de importación compatible y una vista previa.
- Comprueba que los registros se identifiquen como demostración.
- No importes el archivo sobre datos reales si la aplicación no permite revisar duplicados y confirmar la operación.
- Elimina los datos de demostración al terminar, sin borrar tus registros reales.

## 8. Seguridad y límites
- No compartas contraseñas, códigos de acceso ni datos personales.
- La aplicación ECA y Control Educativo Comunitario son sistemas separados.
- Una solicitud recibida desde ECA no debe enviar información ni ejecutar una tarea sin una decisión explícita del Educador Comunitario.
- Las funciones que dependen de Firebase, permisos de almacenamiento o reglas de seguridad requieren pruebas con cuentas autorizadas. Una vista previa visual no sustituye esas pruebas.
