# Modelo de datos

**Propuesta de contrato v1.** Separar datos curriculares compartidos de datos de perfil. Los identificadores persisten al renombrar o mover. Usar claves académicas de texto y conservar ceros iniciales. Para altas simultáneas sin red usar UUID local como clave canónica. El código legible HBL-000001 se puede reasignar si colisiona, sin alterar las relaciones.

## Entidades y restricciones

| Entidad | Campos principales | Regla |
|---|---|---|
| Sección y carpeta | id, nombre, parentId, orden | Sin ciclos. Cuatro secciones raíz fijas |
| Recurso | id, código, título, sección, etapa, versión estable, etiquetas, origen, apertura | Una ficha puede aparecer en varias vistas |
| Ubicación | id, recursoId, clase, localizador, revisión, disponibilidad | Clases HTML local, ruta de paquete, URL o referencia pendiente |
| Versión | id, recursoId, etiqueta, estadoPrueba, ubicación, fecha | La estable pertenece al mismo recurso. No se sustituye por un prototipo |
| Relación | origenId, destinoId, clase | Complemento simétrico, relación sugerida o referencia dirigida. Evitar duplicados |
| Nodo curricular | id, tipo, parentId, clave, título, fuente | Conservar ID del índice en los cuatro niveles |
| Periodo personal | id, número, periodoEscolar, estado, driveRef | El número personal puede superar diez |
| Cursamiento | id, asignaturaId, periodoId, grupo, profesor, modalidad, driveRef | Puede tener varias evaluaciones y materiales |
| Intento | id, asignaturaId, periodoId, cursamientoId opcional, modalidad oficial, grupo, folio, resultado, validación | Una materia admite varios intentos en el mismo periodo |
| Optativa cursada | requisitoId, asignaturaId, cursamientoId, aplicación al requisito | Varios talleres por requisito. Separar registro de créditos y cumplimiento |
| Evaluación | id, cursamientoId, nombre, vuelta, cobertura, origen | Cobertura explícita y revisable. Identidad propia por vuelta |
| Ejercicio | id, evaluaciónId, orden, nodos | La cobertura individual puede ser menor que la del examen |
| Asociación | recursoId, destinoTipo, destinoId, función | Tupla única. Destino curricular, evaluación o ejercicio |
| Pendiente | id, tipo, estado, ámbito, destinoId, texto, prioridad, tareaRef | Crear tarea es opcional e idempotente |
| Favorito y reciente | perfilId, recursoId, orden o fecha | Un registro por recurso en cada lista |
| Entrada | id, referenciaOrigen, fecha, localización, verificación, recursoId | Muchas referencias pueden conducir al mismo recurso |
| Perfil de sincronización | módulo, categorías, revisión base, última sincronización, cambios pendientes | Estado local por dispositivo. Credenciales separadas |

## Ejemplo sintético de exportación parcial

Esta muestra describe la ficha de un recurso local. El archivo binario se incorpora solo en un respaldo que incluya adjuntos. El importador debe indicar si falta.

```json
{
  "schemaVersion": 1,
  "module": "university",
  "resources": [
    {
      "id": "b788b533-95e6-4fe0-87c6-814d7f932b24",
      "code": "HBL-000001",
      "title": "Diagrama del círculo de Mohr",
      "section": "university",
      "stage": "usable",
      "stableVersion": "1.0",
      "launch": "immersive",
      "source": {"kind": "local", "assetId": "demo-mohr"},
      "tags": ["Shw", "diagramas"],
      "curriculumIds": ["FI-MEC-2016-1540-8.3", "FI-MEC-2016-1540-8.4"]
    }
  ],
  "attachmentsIncluded": false
}
```

En un intercambio, curriculumIds representa las asociaciones temáticas. El importador las convierte a relaciones únicas. Este formato de ejemplo no sustituye al esquema de validación que se implementará en CORE-03.

## Persistencia y migración

- Separar catálogo público de solo lectura, perfil local, adjuntos y metadatos de sincronización. Las fichas privadas apuntan al catálogo por ID.
- Validar versión, claves, tamaños, tipos y referencias antes de escribir. Rechazar versiones futuras desconocidas. Mostrar conflictos y ubicaciones faltantes en la vista previa.
- Guardar una copia de recuperación, migrar en memoria y confirmar en una transacción. Ante error preservar el perfil anterior. Probar ida y vuelta con JSON exportado.
- Registrar altas, cambios y borrados pendientes por ID con revisión base. Marcar eliminaciones para impedir que un dispositivo desactualizado restaure accidentalmente un registro.
- En un traslado entre módulos, conservar ID y versión estable. Verificar el destino antes de retirar el origen. Si la operación se interrumpe, ofrecer reanudar sin duplicar.
