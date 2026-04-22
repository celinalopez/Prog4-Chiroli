# Pokédex App — React + TypeScript + Tailwind CSS

Trabajo Práctico de Consumo de APIs


## Verificar TypeScript

```bash
npx tsc --noEmit
```
OK
---

## Preguntas Conceptuales

### 1. ¿Por qué el estado de la lista de pokémon vive en App.tsx y no en PokemonList o PokemonCard?

El estado vive en App.tsx porque es el componente orquestador de toda la pantalla. Desde ahí se pueden pasar los datos hacia abajo a todos los componentes hijos que los necesiten. Evita duplicación y mantiene una sola fuente de verdad para lista, búsqueda, selección y paginación.

PokemonList solo recibe pokemons, selected y onSelect por props, y se limita a mapear tarjetas. No controla la fuente de datos ni la lógica de negocio de búsqueda/paginación

Si estuviera en PokemonCard, cada card tendría su propia copia y no habría forma sencilla de compartir información entre ellas. Trabaja con un name, pide detalle puntual y renderiza una tarjeta individual.


### 2. ¿Qué diferencia hay entre un componente presentacional y un componente contenedor? ¿A cuál categoría pertenece cada uno de los tres componentes de este TP?

Un componente presentacional se encarga exclusivamente de cómo se ven las cosas: recibe datos por props y los renderiza, sin manejar lógica de negocio ni hacer fetch. 
Un componente contenedor se encarga de cómo funcionan las cosas: maneja estado, hace llamadas a APIs y pasa datos hacia abajo.

- **App.tsx** → Contenedor. Hace el fetch de la lista, maneja los estados de loading, error y selección.
- **PokemonList.tsx** → Presentacional. No tiene estado propio ni hace fetch. Solo recibe props y renderiza las cards.
- **PokemonCard.tsx** → Contenedor. Tiene su propio estado y hace fetch al endpoint de detalle de cada pokémon.

### 3. Si no pusieras [name] como dependencia del useEffect en PokemonCard, ¿qué problema concreto ocurriría?

El efecto dejaría de reaccionar al cambio de Pokémon en esa tarjeta. Como el fetch usa name dentro del efecto, si name cambia y no está en dependencias, el detalle puede quedar obsoleto (mostrar datos viejos para un name nuevo).
Hoy está correctamente declarado para re-ejecutar cuando cambia name:
Al incluir `[name]`, React re-ejecuta el efecto cada vez que la prop cambia, garantizando que siempre se muestren los datos correctos.

### 4. ¿Por qué se usan dos interfaces distintas (PokemonListItem y PokemonDetail) en lugar de modelar todo con una sola?

El endpoint de lista devuelve objetos muy simples (solo nombre y URL). El detalle es un
objeto mucho más complejo con tipos, stats e imágenes. Son dos llamadas HTTP a dos
URLs distintas, y modelamos cada respuesta con su propia interfaz para que TypeScript
nos ayude a no confundirlas.


### 5. ¿Qué ventaja tiene que PokemonList no sepa nada de la API? ¿Cómo facilita eso el testing o la reutilización del componente?

Al ser puramente presentacional, PokemonList es completamente desacoplado de la fuente de datos. Esto tiene varias ventajas: 
Para testing, se puede renderizar pasándole un array estático de datos sin necesidad de mockear fetch ni APIs; 
Para reutilización, el mismo componente podría usarse con datos que vengan de cualquier otra fuente (otra API, un archivo local, un estado global); 
Para mantenimiento, si la API cambia, solo hay que modificar App.tsx y las interfaces, pero PokemonList sigue funcionando igual porque su contrato (las props) no cambia.