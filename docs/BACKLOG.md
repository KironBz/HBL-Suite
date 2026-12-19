# Pendientes de construcción

Este archivo da seguimiento al desarrollo del producto. Los pendientes privados que el usuario capture dentro de la aplicación vivirán en su perfil. P0 identifica el primer recorrido funcional, P1 las capacidades siguientes y P2 las ampliaciones.

## P0 · Core y Universidad

CORE-01 verificado localmente. CORE-02 parcial. UNI-01 con extracción inicial en HBL-University. Pendiente la comprobación en Codespaces.

| ID | Depende de | Trabajo y comprobación |
|---|---|---|
| CORE-01 | Documentación | Inicializar Vite y TypeScript, fijar dependencias y scripts. Verificar compilación y navegación bajo /HBL-Suite/ |
| CORE-02 | CORE-01 | Crear las cuatro entradas, modos claro y oscuro, buscador y estados vacíos. Comparar escritorio y celular con el diseño |
| CORE-03 | CORE-01 | Crear almacenamiento, validación JSON y migración. Un archivo inválido no altera datos. Probar favoritos y recientes con ejemplos |
| CORE-04 | CORE-02, CORE-03 | Instalar la PWA y probar arranque desconectado en perfil ya preparado. Registrar capacidades por dispositivo |
| UNI-01 | CORE-03 | Extraer el índice local. Comparar los cuatro conteos de control y comprobar enlaces de padres |
| UNI-02 | UNI-01, CORE-02 | Construir páginas por asignatura y nodo. Abrir un subtema desde buscador y mapa |
| UNI-03 | UNI-02 | Registrar una URL de Drive privada y un recurso de prueba. Confirmar que otra sesión limpia no ve el vínculo |
| REC-01 | UNI-03 | Construir bandeja de entrada con origen, verificación y candidatos duplicados. Dos referencias pueden apuntar a la misma ficha |
| REC-02 | REC-01 | Abrir HTML en visor aislado. Probar denegación de acceso al perfil y validar una práctica sintética |
| REC-03 | REC-02 | Relacionar parciales, finales y ejercicios. Abrir complemento en dos paneles y comprobar su vista móvil |
| REC-04 | REC-02, CORE-04 | Descargar recurso con dependencias y detectar una dependencia faltante. Verificar que retirar la descarga conserva el original |

## P1 · Datos y administración

- [ ] SYNC-01 · Adaptar exportación selectiva y cifrado. Probar con datos sintéticos y clave incorrecta.
- [ ] SYNC-02 · Implementar Gist, descarga inicial, espera de 180 segundos, opción manual y reintentos.
- [ ] SYNC-03 · Resolver cambios concurrentes en dos dispositivos y restaurar una instantánea.
- [ ] VIDA-01 · Migrar el simulador anterior sin inventar notas y con selección múltiple de talleres.
- [ ] VIDA-02 · Importar CSV o tabla escolar, distinguir validación, contrastar totales e importar otra vez sin duplicados.
- [ ] VIDA-03 · Separar periodos personales, semestres curriculares y planeación futura.
- [ ] ADM-01 · Separar consulta, edición rápida y administración. Previsualizar operaciones masivas.
- [ ] ADM-02 · Capturar pendientes y vincular una tarea solo por acción expresa. Verificar idempotencia.
- [ ] ADM-03 · Calcular cobertura por subtema y presentar el denominador utilizado.

## P2 · Expansión

- [ ] PER-01 · Lanzador de Personal y accesos filtrados.
- [ ] RECR-01 · Colecciones recreativas y vistas compactas.
- [ ] LAB-01 · Experimentos, Miscelánea y traslado a otra sección.
- [ ] REL-01 · Ensayar recuperación completa, auditoría de privacidad, pruebas móviles y publicación de la estable.

## Decisiones abiertas

| ID | Cuándo resolver | Decisión inicial segura |
|---|---|---|
| DEC-01 | Antes de publicar | Revisar licencia y material redistribuible. Mantener fuera lo dudoso |
| DEC-02 | Antes de REC-02 | Elegir aislamiento para webs con dependencias externas. Admitir solo fichas hasta validarlo |
| DEC-03 | Antes de SYNC-01 | Elegir formato de cifrado, recuperación de claves y política de sesión. Mantener exportación sin claves como predeterminada |
| DEC-04 | Antes de VIDA-02 | Verificar fórmulas, equivalencias y requisitos con registros oficiales. Separar siempre proyección y dato confirmado |
| DEC-05 | Antes de ADM-02 | Confirmar interfaz real de Tareas. Permitir backlog sin integración |
