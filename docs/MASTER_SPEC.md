# Especificación maestra

**Acordado · propósito.** HBL Suite reúne webs que hoy viven en conversaciones, archivos, repositorios y plataformas de IA. Una persona administra su colección y decide qué descargar. Las aplicaciones grandes mantienen su propia ejecución y almacenamiento. La primera entrega útil debe permitir recuperar trabajos académicos antes de que se pierda su contexto.

## Inicio y navegación

| ID | Comportamiento exigido | Prueba de aceptación |
|---|---|---|
| IN-01 | Universidad, Personal, Recreación y Laboratorio permanecen visibles y en ese orden. Redes queda reservada. | Un perfil nuevo muestra cuatro accesos y ningún dato personal de ejemplo. |
| IN-02 | Favoritos admite accesos de cualquier sección, fijar, quitar y reordenar. | Quitar un favorito conserva la ficha y el archivo. |
| IN-03 | Recientes muestra únicamente webs abiertas. | Dos aperturas del mismo ID actualizan una fila. Consultar la ficha o navegar por carpetas deja el orden intacto. |
| IN-04 | Buscar por título, alias, clave, área, tema, tipo, periodo y estado. | Buscar «circulo» también encuentra «Círculo». Una consulta vacía permite explorar con filtros. |
| IN-05 | Captura rápida desde cualquier vista. | Desde una web, crear una mejora con el recurso ya seleccionado. Comprobarla tras recargar. |

La navegación global incluye Inicio, Buscar, Favoritos, Recientes, Pendientes, Administración y Ajustes. Al volver desde un recurso se conservan consulta, vista, desplazamiento y foco. Un enlace roto ofrece corregir la ubicación sin perder el registro.

## Ciclo de una web

1. **Idea** conserva título, intención y origen opcional. Puede existir sin archivo.
2. **Prototipo** conserva una primera generación pendiente de validar. Se puede probar bajo aislamiento.
3. **Usable** identifica una versión funcional. La primera generación puede pasar directamente a este punto.
4. **Evolución** reúne cambios posteriores. Mantiene una versión estable disponible mientras se prueba otra.

La etapa, la versión funcional y los pendientes son independientes. Una mejora pendiente no retira la versión vigente. Se puede archivar una ficha sin borrar sus vínculos. Guardar los intentos fallidos de una comparación de IA en Drive y registrar aquí el resultado seleccionado.

## Ficha y ejecución

La ficha lateral reúne General, Relaciones, Desarrollo y Pendientes. El alta rápida pide título y, si se conoce, ubicación. Los demás datos se completan después. Las vías principales son HTML individual y URL. Se acepta una ruta interna para desarrollos ya añadidos desde Codespaces. Carpetas complejas se preparan en el repositorio.

| Modalidad | Uso inicial | Salida prevista |
|---|---|---|
| Integrada | Apuntes, ejemplos, formularios | Volver al índice |
| Inmersiva | Diagramas y simuladores | Mostrar barra mínima y volver |
| Pantalla completa | Simulacros y juegos | Salir sin perder el intento cuando la web lo soporte |
| Externa | Drive, Colab, repositorios y sitios incompatibles | Pestaña independiente |

Cada web puede cambiar su modalidad. Si un sitio impide integrarse, ofrecer apertura externa. Si falla la pantalla completa, usar vista inmersiva. La ejecución de HTML importado se rige por [seguridad](SECURITY.md).

## Trabajo diario

- **Consulta** es el modo inicial. La ficha y el botón de ejecución son acciones separadas.
- **Edición rápida** modifica texto, etiquetas, estado, enlaces y notas. En la fase estática, estos cambios quedan en el perfil local.
- **Administración** prepara importaciones, cambios masivos, versiones, restauraciones y reorganización. Mostrar resumen de cambios y permitir cancelar antes de aplicarlos. Escribir directamente en repositorios pertenece a una fase posterior.
- **Celular y tablet** priorizan consulta, captura y seguimiento. La administración masiva se diseña primero para escritorio.

## Límites e indicadores de éxito

La agenda universitaria permanece en Capacities. Drive conserva documentos originales, instrucciones, scripts y prompts. Los sistemas de notas se mantienen en sus aplicaciones. Los repositorios conservan el historial de código.

Una prueba completa consiste en recuperar un HTML, vincularlo a dos subtemas y un examen, abrirlo desde los tres lugares, marcarlo para uso offline y registrar una corrección desde el celular. Al repetir la importación debe conservarse una sola ficha. Ver [pruebas por versión](ROADMAP.md).
