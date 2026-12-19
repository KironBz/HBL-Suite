# Seguridad y privacidad

**Regla de publicación.** Cualquier visitante puede inspeccionar lo entregado por GitHub Pages. El sitio público contiene el cascarón, los datos académicos expresamente publicables y recursos autorizados. La personalización se incorpora localmente. Ocultar elementos del menú carece de efecto sobre el acceso a los archivos.

## Fronteras de confianza

| Riesgo | Control previsto | Comprobación mínima |
|---|---|---|
| Datos privados incluidos en la compilación | Lista explícita de rutas publicables, revisión de historial y dist/ | Abrir en perfil nuevo y buscar marcadores sintéticos privados en todos los archivos |
| Gist secreto compartido accidentalmente | Cifrar localmente datos personales antes del envío | Inspeccionar el cuerpo enviado. No debe contener texto privado, credenciales o claves |
| HTML generado por terceros | Visor aislado con permisos mínimos y política de red restrictiva | Una muestra de prueba no puede leer el perfil ni abrir ventanas o transmitir datos |
| Aplicaciones bajo el mismo dominio | Separar orígenes de contenido no confiable | Verificar que el acceso directo a un HTML no evada el aislamiento |
| Exportación o restauración incorrecta | Vista previa, validadores y respaldo previo | Una importación inválida conserva intacta la base actual |
| Pérdida de datos por limpieza del navegador | Copias externas y restauración ensayada | Restaurar en un perfil nuevo y comparar registros y adjuntos |

## Reglas para HTML importado

- Recibir el archivo como dato sin ejecutarlo durante la clasificación. Conservar su procedencia. Escapar metadatos, tratar Markdown como contenido no confiable y validar protocolos de URL.
- La vista estática usa iframe con sandbox sin permisos. Para interactividad habilitar solo scripts cuando proceda, conservando origen opaco. Evitar combinar allow-scripts y allow-same-origin para contenido del mismo origen.
- Aplicar una política restrictiva de contenido y red al visor. Bloquear navegación superior, formularios, descargas, ventanas y acceso a dispositivos por defecto. No servir HTML sin revisar como página pública ejecutable bajo el origen de Core.
- Las subrutas de distintos repositorios en un mismo dominio no crean orígenes distintos. Si una app requiere acceso privilegiado, revisar su código y diseñar un origen separado o mantenerla fuera de la integración.
- No pasar tokens ni registros del perfil al visor. Si se incorpora mensajería, limitar acciones y validar emisor, ventana y esquema. Una app que no pueda aislarse se conserva como referencia pendiente de revisión.

## Credenciales y cifrado

Los Gists secretos pueden leerse con su URL. Mantener fuera del repositorio el ID personal, tokens y claves. Aplicar el permiso mínimo de Gists necesario para cada operación. No asumir que ese permiso limita el token a un único Gist. Preferir token en memoria durante la sesión, con caducidad y posibilidad de revocación. La autenticación de dos factores de GitHub protege el inicio de sesión y no cifra los datos.

Usar biblioteca o formato revisado de cifrado autenticado compatible con Web Crypto. Mantener el secreto de desbloqueo fuera de la carga. Verificar integridad antes de migrar. Definir recuperación y probar clave incorrecta, alteración y restauración antes de habilitar datos reales. El perfil local permanece accesible desde una sesión desbloqueada. En equipos ajenos, evitar persistir el perfil y cerrar la sesión al terminar.

## Antes de publicar

- [ ] Revisar archivos rastreados, historial, artefactos, mapas de código, logs y datos de prueba.
- [ ] Excluir expedientes, folios, exámenes privados, notas, enlaces privados, capturas, chats y respaldos.
- [ ] Verificar autorización de distribución de materiales, iconos, fuentes y dependencias.
- [ ] Abrir con perfil limpio y verificar ausencia de favoritos, actividad y contenido personal.
- [ ] Revisar que las descargas y el Service Worker no mantengan información de otra sesión.
- [ ] Si se expuso un token, revocarlo primero, revisar el alcance y retirar copias públicas. Borrar el archivo actual por sí solo deja historial.

Referencias · [Privacidad de Gists](https://docs.github.com/en/get-started/writing-on-github/editing-and-sharing-content-with-gists/creating-gists) · [Aislamiento de iframe](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/iframe) · [Recomendaciones de OWASP](https://cheatsheetseries.owasp.org/cheatsheets/HTML5_Security_Cheat_Sheet.html).
