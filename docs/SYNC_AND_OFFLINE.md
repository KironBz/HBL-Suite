# Sincronización y uso sin conexión

**Acordado.** Cada cambio se guarda primero en el dispositivo. La sincronización se elige por módulo y categoría. La sesión local funciona aunque el usuario nunca configure Gist.

## Qué se instala

| Nivel | Contenido | Verificación |
|---|---|---|
| Base | Navegación, estilos, iconos, buscador, datos públicos del índice una vez integrado | Tras preparar el contenido, cerrar el navegador, desconectar la red y volver a abrir |
| Descarga opcional | HTML compatibles, dependencias locales y adjuntos seleccionados | Abrir sin red, ejecutar la interacción principal y comprobar figuras y fuentes |
| Externo | Drive, Colab y aplicaciones autónomas | Mostrar «Requiere conexión» o indicar que tiene instalación propia |

Instalar el icono de la PWA y completar descargas son operaciones diferentes. Mostrar «Preparando», «Disponible sin conexión», «Parcial», «Requiere conexión» y «Actualización disponible». Admitir selección por web, favoritos, subtema, tema, materia o semestre. Informar tamaño antes de confirmar cuando se conozca.

Mantener en Cache Storage los archivos públicos versionados y en IndexedDB los registros y adjuntos privados. Una descarga registra dependencias y versión. Verificar el paquete antes de sustituir la copia anterior. Si dos colecciones comparten un archivo, retirarlo solo tras quitar la última referencia. «Liberar descargas» conserva originales locales únicos y metadatos. Diferenciarlo de «Borrar perfil».

Solicitar almacenamiento persistente cuando esté disponible. Informar si hay poca cuota. Una actualización del Service Worker debe permitir terminar un simulacro o exportar antes de recargar. No interceptar respuestas autenticadas de GitHub para guardarlas en la caché pública.

## Configuración por dispositivo

| Datos | Valor inicial propuesto |
|---|---|
| Catálogo privado, favoritos, carpetas y pendientes | Seleccionables en Core |
| Trayectoria y planificación | Módulo Universidad separado |
| Aplicaciones complejas | Gist propio o adaptador existente |
| Tema, vista, recientes y descargas | Locales, preferencias modificables donde corresponda |
| Tokens, claves de cifrado, sesión, archivos temporales | Excluidos de cualquier sincronización remota |
| Adjuntos pesados y ejecutables | Fuera de Gist por defecto. Conservar referencia y copia recuperable |

El panel ofrece conectar por ID y token, probar conexión, elegir categorías, descargar, subir, ver fecha y estado, cambiar intervalo y desvincular. Diferenciar «Guardado aquí» y «Sincronizado». La sincronización de metadatos no garantiza que otro equipo tenga el HTML.

## Algoritmo de trabajo

1. Al entrar, cargar la última copia local válida. Si hay conexión configurada y se eligió actualizar al inicio, consultar la revisión remota. Un perfil vacío nunca debe sobrescribir automáticamente un remoto existente.
2. Validar módulo, formato y autenticidad del contenido antes de aplicarlo. Preservar ajustes exclusivos del dispositivo. Con cambios locales pendientes, pasar a conciliación.
3. Guardar cada edición de forma transaccional. Incrementar la revisión local, marcar los IDs modificados y reiniciar la espera. Valor inicial **180 segundos sin nuevas ediciones**, con pestaña abierta. Admitir modo manual, 1, 3, 5, 10, 15 minutos y personalizado.
4. Al vencer la espera o pulsar «Subir ahora», obtener una instantánea local y comparar el remoto con la última base común. Evitar envíos simultáneos desde dos pestañas locales.
5. Construir el contenido por lista permitida, cifrar los datos privados y enviar solo si hay cambios. Tras confirmar la respuesta, actualizar la base y limpiar únicamente los cambios incluidos. Si se editó durante la subida, mantener pendiente la revisión nueva.
6. Al perder la red, conservar la cola local. Al recuperar conexión o volver a primer plano, revisar el remoto antes de reintentar. El cierre de pestaña no garantiza una subida. Ofrecer «Guardar y salir» con confirmación de estado.

### Conflictos y recuperación

| Caso | Acción |
|---|---|
| Cambió únicamente el remoto | Descargar si la preferencia lo permite y conservar copia anterior |
| Cambió únicamente el dispositivo | Subir la selección tras comprobar la base |
| Ambos editaron IDs distintos | Proponer unión por ID a partir de la base común |
| Mismo ID editado en ambos o borrado frente a edición | Guardar ambas versiones y pedir elección por registro |
| No existe base común | Mostrar vista previa. Evitar fusión o sobrescritura automática |
| Clave incorrecta, JSON roto o esquema desconocido | No reemplazar datos. Permitir recuperar copia |
| Error de permisos o recurso ausente | Pausar, explicar el fallo y permitir reconexión |
| Límite o error temporal | Respetar espera del servicio, reintentar con límite y ofrecer acción manual |

La lectura previa y la escritura posterior dejan una ventana de concurrencia entre equipos. No prometer exclusión mutua. Conservar una copia previa, verificar el resultado y probar escrituras simultáneas antes de activar la subida automática.

## Compatibilidad con Yess y respaldos

Usar GITHUB_GIST_SYNC_STANDARD.md como referencia de migración. Leer las estructuras heredadas __metadata, __syncStatus y datos de aplicación mediante adaptador. Excluir __credentials del contenido remoto. HBL sustituye el minuto de esa guía por tres minutos predeterminados. Mantener la aplicación de origen autónoma. Probar la importación con una muestra sintética antes de tocar datos reales.

- **Gist** incluye exclusivamente datos seleccionados y protegidos. Consultar [seguridad](SECURITY.md).
- **JSON estándar** excluye claves. **JSON selectivo** permite escoger módulos. Mostrar si se excluyen adjuntos.
- **Respaldo completo** puede incluir claves solo con selección explícita y cifrado local autenticado. Mientras falte ese mecanismo, deshabilitar la opción. Conservar una copia de archivos originales fuera del navegador.
- **Restauración** verifica formato, resume altas, cambios y archivos ausentes, crea un punto de retorno y permite cancelar. Desvincular no borra el remoto.

Referencias · [Instalación](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Making_PWAs_installable) · [Caché](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Caching) · [Almacenamiento](https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria) · [API de Gists](https://docs.github.com/en/rest/gists/gists).
