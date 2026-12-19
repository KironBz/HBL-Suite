# Arquitectura y fronteras de los módulos

**Acordado.** Sitio estático público personalizable, datos de usuario separados, aplicaciones autónomas, funcionamiento local y costo recurrente objetivo de $0 MXN. GitHub y Codespaces serán los primeros medios de trabajo. La publicación queda sujeta al control de contenido y a las cuotas disponibles.

## Decisiones técnicas iniciales

| Capa | Propuesta | Motivo |
|---|---|---|
| Interfaz | HTML semántico, CSS con variables, TypeScript estricto y componentes web | Compartir tarjetas, fichas y navegación sin exigir conversiones a las miniwebs |
| Herramientas | Vite, npm, archivo de bloqueo, GitHub Actions | Generar un artefacto estático reproducible para Pages |
| Iconos | Lucide empaquetado localmente y arte propio | Evitar dependencias de red en el arranque |
| Datos | IndexedDB, preferencias simples en localStorage, JSON versionado | Separar registros, archivos y preferencias |
| Instalación | Manifiesto PWA, Service Worker propio con Workbox y vite-plugin-pwa | Controlar qué se descarga y cuándo se actualiza |
| Integración | Adaptadores de Gist, exportación JSON y Web Crypto mediante formatos revisados | Poder cambiar de proveedor sin cambiar el catálogo |
| Pruebas | Vitest para reglas y Playwright para navegación y persistencia | Cubrir contratos y flujos reales |

Flask queda como opción futura si aparece una necesidad de servidor. Las aplicaciones con C# y Radzen conservan sus repositorios. La aplicación central admite HTML autónomo. Evaluar un framework adicional solo ante problemas concretos de mantenimiento.

## Dos repositorios iniciales

- **HBL-Suite** contiene el núcleo, los módulos de interfaz, los adaptadores y esta documentación. El navegador recibe la compilación pública.
- **HBL-University** contiene la base curricular revisada y los recursos publicables. Propuesta de integración: generar un catálogo JSON versionado e incorporarlo en la compilación de Core desde una revisión fijada. Validar IDs y procedencia. No copiar perfiles ni material privado durante el proceso.

Aplicaciones grandes siguen independientes. Personal, Recreación y Laboratorio empiezan como módulos navegables. Separarlos en repositorios adicionales cuando su volumen o mantenimiento lo justifique. El ID de cada web se conserva al cambiar de sección.

## Estructura prevista de HBL-Suite

| Ruta | Responsabilidad |
|---|---|
| src/core/ | Arranque, rutas, navegación, perfil y bus de eventos |
| src/components/ y src/styles/ | Componentes reutilizables, accesibilidad y estilos |
| src/modules/ | Inicio, Universidad, Personal, Recreación, Laboratorio, pendientes y administración |
| src/types/ | Contratos, validadores y versiones de esquema |
| src/storage/ | Lectura, transacciones, copias y migraciones |
| src/services/ | Búsqueda, registro de recursos y apertura aislada |
| src/sync/ | Adaptadores, comparación de revisiones y conflictos |
| src/offline/ | Service Worker, descargas y actualización |
| public/ | Iconos y archivos públicos explícitos |
| tests/ | Casos sintéticos y pruebas de extremo a extremo |
| docs/ | Especificaciones y referencia gráfica |

En HBL-University, curriculum/ contiene índice y procedencia, resources/ los metadatos públicos y apps/1540/HBL-000001/ un ejemplo de ubicación. Una asociación a varias materias se resuelve mediante relaciones, sin duplicar archivos. Un cambio de carpeta actualiza el localizador.

## Flujo de una operación

1. La vista solicita abrir un ID. El catálogo resuelve la versión vigente y su tipo de origen.
2. El servicio de apertura comprueba permisos, conectividad y copia local. Informa si falta contenido.
3. El visor abre el recurso aislado o externo. Al abrir correctamente, Core actualiza recientes. En enlaces externos solo puede confirmar la apertura solicitada, no la carga final.
4. Una edición guarda registro y marca de cambio en la misma transacción local. El adaptador de sincronización recibe una señal después de confirmar la transacción.

## Publicación y crecimiento

- Probar el despliegue bajo /HBL-Suite/ y parametrizar la base de Vite, el alcance del Service Worker, el inicio del manifiesto y las rutas de recursos. Propuesta inicial de rutas internas mediante fragmentos para permitir recarga directa en Pages.
- Instalar desde el archivo de bloqueo. Comprobar tipos, pruebas, compilación y contenido de dist/. Desplegar solo dist/ tras revisión. Las credenciales de una persona nunca son variables del frontend.
- **Fase A** con archivos estáticos, catálogo público y personalización local. Gist es un adaptador opcional para datos del usuario.
- **Fase B** con administración conectada a repositorios. Separar permisos de publicación y de sincronización. Diseñar antes el control de acceso y la reversión.
- **Futuro** con servidor propio si resulta útil. Mantener las operaciones de lectura, escritura, exportación e importación detrás de interfaces sustituibles.

Referencias técnicas · [Vite y Pages](https://vite.dev/guide/static-deploy.html) · [Service Worker personalizado](https://vite-pwa-org.netlify.app/guide/inject-manifest.html) · [Límites de Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits).
