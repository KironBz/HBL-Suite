# Sistema visual y navegación

![Inicio de HBL Suite con navegación lateral y las cuatro secciones](assets/inicio.png)

**Acordado.** Conservar la dirección de la imagen. Marca HBL de puntos, palabra Suite, fondo grafito, líneas finas, tipografía legible, tarjetas modulares e ilustraciones tridimensionales trazadas con líneas. El rojo identifica la acción global. Los iconos de las aplicaciones son provisionales.

## Jerarquía del inicio

1. Barra lateral plegable. Inicio activo, Buscar, Favoritos, Recientes y Pendientes. Administración y Ajustes al pie.
2. Título y buscador global con acceso por teclado. Un botón visible ofrece la misma acción.
3. Cuatro accesos fijos con ilustración, nombre y flecha. El orden es Universidad, Personal, Recreación y Laboratorio.
4. Favoritos de ancho intermedio. La estrella permite retirar un elemento. Reordenar también mediante teclado.
5. Abiertos recientemente con un máximo inicial de ocho filas y «Ver todo». Cada fila contiene abrir, título, sección, tiempo e información.
6. Botón flotante de captura rápida. Reservar espacio inferior para que deje visibles los controles de la última fila.

## Valores iniciales propuestos

| Variable | Oscuro | Claro | Uso |
|---|---|---|---|
| fondo | #101113 | #F5F6F8 | Superficie general |
| panel | #191B1F | #FFFFFF | Tarjetas y fichas |
| texto | #F5F6F7 | #15171A | Contenido principal |
| secundario | #B8BEC7 | #505866 | Metadatos |
| acción | #FF5445 | #B92A21 | Captura y selección |
| universidad | #76B5FF | #165CA7 | Edificio universitario |
| personal | #6FE1AB | #136946 | Capas flotantes |
| recreación | #C39AFF | #6E39AD | Control de videojuegos |
| laboratorio | #FFAA60 | #9A480D | Matraz |

Los valores son aproximaciones ajustables. Validar contraste en cada combinación real. El tema oscuro inicia por defecto. Usar tipografía del sistema para texto, reservando la matriz de puntos a la marca. Propuesta de cuerpo de 16 px, espaciado en múltiplos de 4 px y radios de 12 a 16 px.

## Reglas de interacción

| Superficie | Abrir | Consultar ficha |
|---|---|---|
| Tarjeta de una web | Botón central de reproducción | Botón de información arriba a la derecha |
| Lista de webs | Botón de reproducción izquierdo | Columna derecha de información |
| Idea sin archivo | Acción de ejecución deshabilitada, con motivo | Información disponible |
| Sección principal | Toda la tarjeta navega a la sección | Sin ficha de aplicación |

El fondo de una tarjeta de web permanece inactivo. La ficha se abre en un panel derecho y se vuelve página completa en celular. Escape y «Cerrar» restauran foco y posición. Recordar lista o cuadrícula por dispositivo. La pantalla dividida permite mover el separador mediante teclado, intercambiar paneles y maximizar.

## Adaptación y control de calidad

- Escritorio de referencia de 1536 × 1024. Cuatro secciones en una fila, favoritos debajo y recientes visibles. Verificar también a 1366 × 768.
- Tablet de 768 px. Dos columnas dobles y navegación plegada. Celular de 360 px. Cuadrícula 2 × 2 para padres, lista compacta para recursos y paneles complementarios alternables.
- Evitar desplazamiento horizontal del documento. Ofrecer objetivos táctiles de al menos 44 px, etiquetas accesibles para iconos y foco visible. Respetar reducción de movimiento. Usar texto junto al color.
- Primer arranque con «Fija una web para verla aquí» y «Aquí aparecerán las webs que abras». Sin red, mostrar disponibilidad del contenido y la hora del último guardado local.
