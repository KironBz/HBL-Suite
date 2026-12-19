# Hoja de ruta

La prioridad es recuperar material académico y poder volver a usarlo. Los números de versión ordenan entregas y no fijan fechas. Cada salida exige evidencia reproducible. Consultar [pendientes](BACKLOG.md) para los identificadores.

| Versión | Objetivo | Criterio de salida |
|---|---|---|
| 0.0.1 | Fundación documental | 13 documentos enlazados, referencia visual, decisiones y pruebas propuestas |
| 0.1.0 | Core instalable | Abrir las cuatro secciones, recargar sin red tras preparar la base, restaurar JSON y conservar favoritos |
| 0.2.0 | Mapa curricular | Navegar las diez posiciones curriculares, abrir optativas, localizar 1540 y sus subtemas, asociar un enlace privado |
| 0.3.0 | Recuperación académica | Ingresar un lote, probar una web aislada, abrir solución y diagrama, descargar una asignatura compatible y verificar sin conexión |
| 0.4.0 | Sincronización | Dos perfiles de prueba intercambian cambios selectivos. Un conflicto y una credencial vencida no destruyen la copia local |
| 0.5.0 | Vida académica | Importar trayectoria sintética con recursamiento, dos EXT en un periodo, talleres alternativos y validación pendiente. Simular un semestre futuro |
| 0.6.0 | Administración | Edición rápida, operaciones masivas reversibles, backlog global vinculable y cobertura sin dobles conteos |
| 0.7.0 | Personal | Carpetas, accesos autónomos y vistas filtradas de Biblioteca y Tareas |
| 0.8.0 | Recreación | Catálogo recreativo, controles y procedencia opcional |
| 0.9.0 | Laboratorio | Recuperar prototipos y trasladar uno sin perder ID, relaciones ni pendientes |
| 1.0.0 | Primera estable | Superar pruebas de instalación, actualización, recuperación, privacidad, accesibilidad y uso en los dispositivos objetivo |

## Primera sesión de implementación

1. Revisar el destino de trabajo y crear el proyecto Vite con TypeScript, scripts y pruebas base en CORE-01. Conservar esta documentación.
2. Construir primero la pantalla vacía de CORE-02. Usar contenido ficticio en pruebas para comparar con [la referencia](assets/inicio.png).
3. Implementar CORE-03 y CORE-04. Hacer una restauración y una recarga desconectada antes de añadir datos reales.
4. Abrir UNI-01 con el índice local. El primer recorrido demostrable será Universidad → Mecánica de Sólidos → tema 8 → subtema 8.3 → recurso.

## Recuperación paralela sin depender de Gist

Mientras se implementa el catálogo se pueden guardar originales privados y registrar sus fuentes. Para retirar una conversación de consulta, verificar antes que el archivo se recuperó íntegro, abre fuera del chat, conserva dependencias y tiene una segunda copia recuperable. Los enlaces solos pueden dejar de funcionar. La clasificación definitiva puede esperar.

## Fuera de la primera estable

Redes, servidor contratado, migración general de vaults, publicación automática desde el panel y sincronización por pasos de diagramas se evalúan después. Una separación pública de Universidad requiere su propia revisión de privacidad antes de compartir.
