# Troubleshooting — Bitácora de problemas encontrados durante el desarrollo

Este documento registra problemas reales encontrados durante el desarrollo de la app mobile de OmniGestion Edge, junto con su causa y solución. Sirve como registro del proceso de desarrollo y como referencia para la defensa de la tesis.

---

## 1. Componente raíz pisado por accidente al copiar/pegar código

**Síntoma:** En varias ocasiones el contenido de un archivo terminó reemplazando el de otro. Por ejemplo, el contenido de `home.page.ts` quedó pegado dentro de `app.component.ts`, y la aplicación dejó de arrancar.

**Causa raíz:** Descuido al copiar contenido entre archivos con estructura parecida (componente ↔ componente, o componente ↔ Service, todos con decoradores `@Component`/`@Injectable`). Al tener una forma similar, el error no resulta evidente a simple vista.

**Solución:** Confirmar con `cat` el contenido real de un archivo antes de asumir qué tiene, y restaurar el contenido correcto del archivo afectado.

**Aprendizaje:** Los archivos raíz (`app.component.ts`, `main.ts`) son especialmente sensibles a este error, porque cualquier proyecto Angular/Ionic los necesita intactos para arrancar.

---

## 2. Node.js incompatible con Angular CLI

**Síntoma:** Angular CLI 21 no funcionaba con la versión global de Node instalada (22.12.0).

**Causa raíz:** Angular CLI 21 exige como mínimo Node 22.22.3, y la versión global no cumplía ese requisito.

**Solución:** Se instaló fnm (Fast Node Manager) configurado únicamente en PowerShell (perfil en `$PROFILE` con `fnm env --use-on-cd`). Git Bash conserva la versión original de Node, para no afectar a los demás proyectos del sistema (backend y frontend web).

**Aprendizaje:** En un entorno con varios proyectos con distintos requisitos de Node, un gestor de versiones por shell/sesión es más seguro que actualizar la versión global.

---

## 3. `<ion-router-outlet>` explícito dentro de `<ion-tabs>` rompía la navegación

**Síntoma:** Al agregar manualmente un `<ion-router-outlet>` dentro de `<ion-tabs>` (intentando resolver que la barra de pestañas no aparecía), se rompió el scroll de las páginas y los clics en botones dentro de las tabs. También apareció el error `Failed to construct URL: Invalid base URL`.

**Causa raíz:** `<ion-tabs>` ya gestiona su propio router-outlet internamente. Agregar uno adicional genera un conflicto de enrutado y comportamiento errático.

**Solución:** Quitar el `<ion-router-outlet>` explícito de dentro de `<ion-tabs>`.

**Aprendizaje:** En Ionic no se debe duplicar el manejo de rutas que los componentes de alto nivel (`ion-tabs`, `ion-router-outlet`) ya gestionan automáticamente.

---

## 4. Detección de cambios manual necesaria en Angular Zoneless

**Síntoma:** Los datos llegaban correctamente desde el backend, pero la vista no se actualizaba tras el `subscribe()`.

**Causa raíz:** El proyecto corre en modo zoneless (sin Zone.js): no hay `provideZonelessChangeDetection` explícito ni import de `zone.js` en el proyecto, ya que es el comportamiento por defecto de Angular 21. Sin Zone.js, Angular no detecta automáticamente las asignaciones hechas dentro de callbacks asíncronos.

**Solución:** Llamar manualmente a `ChangeDetectorRef.detectChanges()` después de asignar los datos en cada `subscribe()` que actualiza contenido mostrado en pantalla.

**Aprendizaje:** A diferencia del proyecto web (donde se resolvió activando Zone.js clásico), en mobile se optó por el enfoque manual por cada caso. Queda pendiente evaluar si conviene aplicar acá el mismo fix de Zone.js, o migrar a signals, que es la forma idiomática de trabajar en zoneless.

---

## 5. Mixed Content bloqueado al probar en el emulador Android

**Síntoma:** Al ejecutar la app en el emulador de Android Studio, las peticiones al backend (`http://10.0.2.2:8080`) fallaban con el error: `Mixed Content: The page at 'https://localhost/home' was loaded over HTTPS, but requested an insecure resource`.

**Causa raíz:** Capacitor sirve la app empaquetada sobre HTTPS por defecto, mientras que el backend de desarrollo corre en HTTP plano. El WebView bloquea, por seguridad, las peticiones HTTP realizadas desde una página cargada por HTTPS.

**Solución:** Agregar `server: { cleartext: true }` a `capacitor.config.ts`, permitiendo tráfico HTTP sin cifrar. Es válido para desarrollo; en un despliegue de producción real el backend debería exponerse con HTTPS.

**Aprendizaje:** El emulador de Android usa la dirección especial `10.0.2.2` para referirse a la máquina host (la PC de desarrollo), porque `localhost` dentro del emulador apunta al propio dispositivo virtual.

---

_Última actualización: 2026-09-20_
