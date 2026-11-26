# URBIX — Registro de avance

## Estado actual
**Versión:** prototipo interactivo web — primera iteración

## Completado
- [x] Historia y personajes identificados.
- [x] Diseño visual inspirado en cultura urbana y cómic editorial.
- [x] Navegación entre Inicio, Historia, Personajes, Mecánicas y Algoritmos.
- [x] Cuatro escenas de decisiones funcionales.
- [x] Tres finales con cálculo por variables.
- [x] Indicadores de apoyo, pruebas y confianza.
- [x] Reinicio de partida y resumen de métricas.
- [x] Documentación técnica básica.

## Pendiente
- [ ] Arte original en SVG o ilustración definitiva.
- [ ] Audio ambiental y efectos por decisión.
- [ ] Animaciones de personajes y transición entre escenas.
- [ ] Persistencia con localStorage.
- [ ] Accesibilidad completa con navegación por teclado y lectores de pantalla.
- [ ] Versión móvil optimizada con pruebas visuales adicionales.
- [ ] Minijuegos: pintura del mural, recopilación de firmas y ritmo urbano.
- [ ] Varios finales ramificados según todas las decisiones, no solo el estado global.
- [ ] Pruebas automatizadas del árbol de decisiones.
- [ ] Contenido narrativo ampliado para cada rama.

## Próximo paso sugerido
Crear los tres minijuegos y conectar su resultado a las variables `apoyo` y `pruebas`, usando niveles cortos con temporizadores y estados de éxito.

## Recomendaciones para otro LLM
- Mantener español como idioma principal.
- Conservar los nombres Noah, Tania, Axel y Dante.
- Mantener la separación entre presentación HTML, estilos CSS y lógica JavaScript.
- Evitar añadir finales que contradigan el canon de tres desenlaces.
- Validar cualquier cambio modificando `script.js` y probándolo en navegador.
- Mantener valores acotados: apoyo [0,100], pruebas [0,3], confianza [-1,1].

## Bitácora
- Se creó una experiencia de una sola página con navegación dinámica.
- Se utilizó una evaluación ponderada simple para el final.
- Se añadió una pestaña técnica para explicar el algoritmo a estudiantes.