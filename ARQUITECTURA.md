# URBIX — Arquitectura y algoritmo

## Archivos
- `index.html`: estructura, contenido y vistas.
- `styles.css`: sistema visual, diseño responsivo e ilustraciones CSS.
- `script.js`: escenas, decisiones, estado y cálculo de final.
- `RESUMEN_PROYECTO.md`: contexto narrativo y técnicos compactos.
- `AVANCE.md`: estado, pendientes y decisiones para continuar.

## Flujo
`Inicio -> Escena 1 -> Escena 2 -> Escena 3 -> Escena 4 -> Cálculo final`

## Estado
```js
const state = {
  apoyo: 0,
  pruebas: 0,
  confianza: 0,
  escena: 0
};
```

## Estructura de escena
```js
{
  chapter: 'Título del capítulo',
  title: 'Pregunta o conflicto',
  text: 'Contexto narrativo',
  choices: [
    { title: 'Acción', note: 'Consecuencia', effect: { apoyo: 20, pruebas: 1, confianza: 0 } }
  ]
}
```

## Complejidad
- Mostrar una escena: $O(n)$ al crear sus opciones visibles.
- Aplicar una decisión: $O(1)$ para modificar el estado.
- Calcular el final: $O(1)$ mediante reglas condicionales.

## Pseudocódigo
```text
estado = estado_inicial()

para cada escena:
  mostrar escena
  leer elección
  aplicar efectos a estado

si pruebas >= 3 y apoyo >= 70:
  mostrar "La voz del barrio"
si apoyo < 30 o pruebas == 0:
  mostrar "El barrio silenciado"
si no:
  mostrar "Una nueva oportunidad"
```

## Extensión propuesta
Migrar `scenes` a un archivo JSON o estructura por identificadores permitirá añadir ramas sin cambiar el motor principal. Incorporar un historial de decisiones permitirá explicar por qué se obtuvo cada final.