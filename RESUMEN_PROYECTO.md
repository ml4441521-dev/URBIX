# URBIX — Resumen del proyecto

## Identidad
URBIX es una historia interactiva web situada en el Distrito 17, un barrio urbano cuya identidad artística está amenazada por NOVACORP.

## Protagonistas
- **Noah:** grafitera y defensora de la memoria del barrio.
- **Tania:** bailarina que une a los jóvenes y comunica a los vecinos.
- **Axel:** rapero que denuncia injusticias y moviliza a la comunidad.
- **Dante:** antiguo amigo que trabaja para NOVACORP y puede ayudar o engañar.

## Historia
El mural principal del Distrito 17 será destruido esa misma noche. Los protagonistas deben descubrir contratos y amenazas de NOVACORP, decidir si confían en Dante, reunir pruebas y lograr el apoyo comunitario antes de enfrentarse al plan de modernización.

## Decisiones implementadas
1. La primera respuesta al peligro del mural.
2. La forma de investigar a NOVACORP.
3. La relación con Dante.
4. La estrategia final para reunir al barrio.

## Variables de juego
- `apoyo`: entero de 0 a 100.
- `pruebas`: entero de 0 a 3.
- `confianza`: -1, 0 o 1.
- `escena`: índice del capítulo activo.

## Estados finales
- **La voz del barrio:** pruebas completas y apoyo comunitario igual o superior a 70.
- **El barrio silenciado:** apoyo menor de 30 o ausencia de pruebas.
- **Una nueva oportunidad:** estado intermedio mediante negociación o diálogo.

## Mecánicas
Las elecciones modifican las variables, muestran resultados inmediatos y alimentan el cálculo final. El proyecto incluye navegación por secciones, perfiles de personajes, barras de progreso y reinicio de partida.

## Tecnologías
HTML5, CSS3 y JavaScript sin frameworks ni dependencias de ejecución. Las fuentes externas son opcionales y requieren conexión; el resto funciona localmente.