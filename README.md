# Demo de Pruebas End-to-End con Playwright

Este proyecto es una demostración práctica de cómo funcionan las pruebas End-to-End (E2E) utilizando Playwright como herramienta de automatización.

## Objetivo

Enseñar de manera simple y práctica cómo una herramienta de testing puede tomar control del navegador y probar automáticamente la interfaz de usuario de una aplicación web.

## Estructura del Proyecto

```
E2E-QA/
├── index.html              # Página web de demostración
├── styles.css              # Estilos de la interfaz
├── app.js                  # Lógica de la aplicación
├── tests/
│   └── basic.spec.js       # Archivo de pruebas E2E
├── package.json            # Configuración y dependencias
├── playwright.config.js    # Configuración de Playwright
├── README.md               # Este archivo
└── teoria-e2e.md          # Teoría y explicación detallada
```

## Instalación

### Requisitos previos

- Node.js instalado (versión 14 o superior)
- npm (viene incluido con Node.js)

### Pasos de instalación

1. Instalar las dependencias del proyecto:

```bash
npm install
```

2. Instalar los navegadores necesarios para Playwright:

```bash
npx playwright install
```

## Uso

### Ejecutar la aplicación web

En una terminal, inicia el servidor local:

```bash
npm run serve
```

La aplicación estará disponible en: http://localhost:8080

### Ejecutar las pruebas

En otra terminal (manteniendo el servidor activo), ejecuta:

**Modo headless (sin ver el navegador):**
```bash
npm test
```

**Modo headed (viendo el navegador en acción):**
```bash
npm run test:headed
```

**Modo UI (interfaz interactiva de Playwright):**
```bash
npm run test:ui
```

## Qué hace este proyecto

### La aplicación web

- Muestra un botón en la página
- Al hacer clic en el botón, aparece el mensaje "¡Botón clickeado!"
- Es una aplicación simple hecha con HTML, CSS y JavaScript puro

### La prueba E2E

La prueba automatizada realiza las siguientes acciones:

1. Abre el navegador automáticamente
2. Navega a la página web (http://localhost:8080)
3. Verifica que el botón existe y es visible
4. Verifica que el párrafo de resultado está vacío
5. Hace clic en el botón
6. Verifica que aparece el texto esperado

Todo esto sucede de forma automática, simulando exactamente lo que haría un usuario real.

## Comandos disponibles

| Comando | Descripción |
|---------|-------------|
| `npm install` | Instala las dependencias del proyecto |
| `npm run serve` | Inicia el servidor web local |
| `npm test` | Ejecuta las pruebas en modo headless |
| `npm run test:headed` | Ejecuta las pruebas mostrando el navegador |
| `npm run test:ui` | Abre la interfaz visual de Playwright |

## Documentación adicional

Para entender la teoría detrás de las pruebas E2E y cómo se construyó este proyecto paso a paso, consulta el archivo `teoria-e2e.md`.

## Recursos de aprendizaje

- [Documentación oficial de Playwright](https://playwright.dev)
- [Guía de selectores en Playwright](https://playwright.dev/docs/selectors)
- [Mejores prácticas en testing E2E](https://playwright.dev/docs/best-practices)

## Licencia

MIT
