# HBL Suite

**v0.1.0-alpha.1 · CORE-01** · [Catálogo universitario](https://github.com/KironBz/HBL-University)

HBL Suite reúne aplicaciones independientes y webs de estudio en una interfaz personal. El primer objetivo es recuperar una web desde una conversación, comprobar que funciona y poder encontrarla después por materia, subtema o examen. El presupuesto inicial es de **$0 MXN recurrentes**.

![Inicio aprobado con las cuatro secciones, favoritos y webs recientes](docs/assets/inicio.png)

*Referencia visual aprobada. Los iconos de aplicaciones y la actividad mostrada son ilustrativos.*

## Punto de partida

En Node 24 ejecuta `npm ci` y `npm run dev`. En Codespaces abre el puerto 5173 y añade `/HBL-Suite/` a la URL de vista previa. Mantén el puerto privado.

Esta base permite buscar y abrir las cuatro secciones vacías. La imagen superior es la meta de diseño de CORE-02. Todavía faltan la interfaz completa, almacenamiento, instalación PWA y sincronización. No subas datos personales al directorio del servidor.

## Verificación

- `npm test` comprueba el índice y la búsqueda.
- `npm run build` verifica tipos y genera dist/.
- Con Chromium de Playwright disponible, ejecuta `npm run test:e2e` después de compilar. Para instalarlo usa `npx playwright install chromium`. También se admite la ruta de un navegador compatible en HBL_BROWSER.
- Mantén GitHub Pages desactivado durante esta preparación. Revisa [seguridad](docs/SECURITY.md) antes de publicar.

## Guía de lectura

| Quiero… | Documento |
|---|---|
| Entender qué debe hacer el producto | [Especificación maestra](docs/MASTER_SPEC.md) |
| Trabajar con otra IA | [Instrucciones para agentes](AGENTS.md) |
| Elegir dónde implementar un cambio | [Arquitectura](docs/ARCHITECTURE.md) |
| Reproducir la pantalla aprobada | [Sistema visual](docs/DESIGN_SYSTEM.md) |
| Guardar datos y relacionarlos | [Modelo de datos](docs/DATA_MODEL.md) |
| Importar el plan y recuperar webs | [Universidad](docs/UNIVERSITY.md) |
| Distinguir las demás secciones | [Módulos](docs/MODULES.md) |
| Instalar, descargar o sincronizar | [Sincronización y uso sin conexión](docs/SYNC_AND_OFFLINE.md) |
| Proteger datos y ejecutar HTML externo | [Seguridad](docs/SECURITY.md) |
| Construir por entregas | [Hoja de ruta](docs/ROADMAP.md) |
| Elegir una tarea o resolver una duda | [Pendientes](docs/BACKLOG.md) |
| Consultar cambios | [Historial](CHANGELOG.md) |

## Cómo leer las decisiones

**Acordado** identifica una decisión de producto. **Propuesta** identifica una solución técnica o un valor inicial ajustable. **Abierto** indica que falta evidencia o una decisión. Las versiones de la aplicación, de cada miniweb y del formato de datos se gestionan por separado.
