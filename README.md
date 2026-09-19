# OmniGestion Edge — App Mobile

Aplicación Ionic/Angular para la consulta de Stock y la carga de Gastos con foto de comprobante. Es complementaria al sistema web OmniGestion Edge.

## Requisitos

- Node.js 22.22.3 o superior
- Ionic CLI (`npm install -g @ionic/cli`)
- Backend en ejecución (ver el repositorio `omnigestion-infra`)

## Desarrollo

```bash
npm install
ionic serve
```

La app queda disponible en `http://localhost:8100`.

## Estructura de pantallas

| Pantalla | Descripción |
| -------- | ----------- |
| Login    | Autenticación contra la API del backend. |
| Stock    | Consulta de stock con indicadores de cantidad por color. |
| Gastos   | Carga de gastos con foto de comprobante. |

La navegación entre Stock y Gastos se resuelve con `ion-tabs`.

## Generación del APK

Pendiente. La generación del APK con Capacitor se documentará en una sección aparte.
