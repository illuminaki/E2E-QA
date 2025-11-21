# Teoría de Pruebas End-to-End (E2E)

## Tabla de Contenidos

1. [¿Qué son las pruebas End-to-End?](#qué-son-las-pruebas-end-to-end)
2. [¿Por qué son importantes?](#por-qué-son-importantes)
3. [Tipos de pruebas en desarrollo de software](#tipos-de-pruebas-en-desarrollo-de-software)
4. [¿Qué es Playwright?](#qué-es-playwright)
5. [Construcción paso a paso del proyecto](#construcción-paso-a-paso-del-proyecto)
6. [Análisis detallado de cada archivo](#análisis-detallado-de-cada-archivo)
7. [Conceptos clave](#conceptos-clave)

---

## ¿Qué son las pruebas End-to-End?

Las pruebas End-to-End (E2E) son un tipo de prueba de software que verifica el flujo completo de una aplicación desde el inicio hasta el final, tal como lo haría un usuario real.

### Características principales:

- **Simulan comportamiento real**: Imitan las acciones que un usuario haría en la aplicación
- **Prueban el sistema completo**: No solo una parte, sino toda la aplicación funcionando en conjunto
- **Incluyen todos los componentes**: Frontend, backend, base de datos, APIs, etc.
- **Detectan problemas de integración**: Encuentran errores que solo aparecen cuando todas las partes trabajan juntas

### Ejemplo del mundo real:

Imagina que tienes una tienda online. Una prueba E2E verificaría:

1. El usuario puede entrar a la página
2. Puede buscar un producto
3. Puede agregarlo al carrito
4. Puede proceder al pago
5. La compra se registra correctamente

Todo esto de forma automática, sin intervención humana.

---

## ¿Por qué son importantes?

### Ventajas de las pruebas E2E:

1. **Confianza en el producto**: Sabes que la aplicación funciona como se espera
2. **Detección temprana de errores**: Encuentras problemas antes de que lleguen a producción
3. **Ahorro de tiempo**: Automatizar pruebas es más rápido que probar manualmente
4. **Documentación viva**: Las pruebas muestran cómo se debe usar la aplicación
5. **Regresión**: Evitan que cambios nuevos rompan funcionalidades existentes

### Cuándo usar pruebas E2E:

- Flujos críticos del negocio (login, compras, pagos)
- Funcionalidades que usan múltiples componentes
- Antes de lanzar una nueva versión
- Después de cambios importantes en el código

---

## Tipos de pruebas en desarrollo de software

Las pruebas E2E son solo un tipo de prueba. Aquí está la pirámide de testing:

```
        /\
       /  \      E2E Tests (pocas, lentas, costosas)
      /----\
     /      \    Integration Tests (medianas)
    /--------\
   /          \  Unit Tests (muchas, rápidas, baratas)
  /____________\
```

### 1. Pruebas Unitarias (Unit Tests)

- Prueban una función o componente individual
- Son rápidas y específicas
- Ejemplo: Probar que una función suma(2, 3) devuelve 5

### 2. Pruebas de Integración (Integration Tests)

- Prueban cómo interactúan varios componentes
- Verifican que las partes funcionen juntas
- Ejemplo: Probar que el formulario envía datos a la API correctamente

### 3. Pruebas End-to-End (E2E Tests)

- Prueban el flujo completo de la aplicación
- Simulan el comportamiento del usuario
- Ejemplo: Probar todo el proceso de registro de un usuario

---

## ¿Qué es Playwright?

Playwright es una herramienta de automatización de navegadores desarrollada por Microsoft.

### Características principales:

- **Multi-navegador**: Funciona con Chrome, Firefox, Safari y Edge
- **Automatización completa**: Puede hacer clic, escribir, navegar, etc.
- **Rápido y confiable**: Espera automáticamente a que los elementos estén listos
- **Capturas y videos**: Puede grabar lo que sucede durante las pruebas
- **API moderna**: Usa async/await de JavaScript

### ¿Cómo funciona Playwright?

1. **Inicia un navegador**: Abre Chrome, Firefox o Safari
2. **Controla el navegador**: Ejecuta acciones como un usuario real
3. **Verifica resultados**: Comprueba que la aplicación responde correctamente
4. **Reporta resultados**: Indica si las pruebas pasaron o fallaron

### Alternativas a Playwright:

- **Selenium**: La herramienta más antigua y conocida
- **Cypress**: Popular en el ecosistema JavaScript
- **Puppeteer**: Similar a Playwright, también de Google

---

## Construcción paso a paso del proyecto

Este proyecto fue construido siguiendo estos pasos:

### Paso 1: Crear la aplicación web básica

**Objetivo**: Tener algo que probar

Creamos una aplicación web simple con:
- Un archivo HTML con estructura básica
- Un botón que el usuario puede hacer clic
- Un párrafo donde aparecerá el resultado
- JavaScript para manejar el evento de clic

**Relación con E2E**: Esta es la aplicación que vamos a probar. Sin una aplicación, no hay nada que probar.

### Paso 2: Agregar estilos

**Objetivo**: Hacer la interfaz visualmente clara

Creamos un archivo CSS para:
- Hacer la página atractiva visualmente
- Facilitar la identificación de elementos
- Mejorar la experiencia del usuario

**Relación con E2E**: Los estilos no afectan la funcionalidad de las pruebas, pero hacen más fácil ver qué está pasando cuando ejecutamos las pruebas en modo "headed".

### Paso 3: Configurar el proyecto Node.js

**Objetivo**: Gestionar dependencias y scripts

Creamos `package.json` para:
- Definir las dependencias del proyecto (Playwright)
- Crear scripts para ejecutar comandos fácilmente
- Documentar el proyecto

**Relación con E2E**: Playwright es una librería de Node.js, por lo que necesitamos npm para instalarlo y gestionarlo.

### Paso 4: Instalar y configurar Playwright

**Objetivo**: Preparar la herramienta de testing

Creamos `playwright.config.js` para:
- Definir dónde están las pruebas (carpeta `tests/`)
- Configurar timeouts y reintentos
- Especificar qué navegadores usar
- Configurar capturas de pantalla y videos

**Relación con E2E**: Esta configuración le dice a Playwright cómo ejecutar las pruebas.

### Paso 5: Escribir la prueba E2E

**Objetivo**: Automatizar la verificación de la funcionalidad

Creamos `tests/basic.spec.js` para:
- Definir qué acciones debe realizar la prueba
- Especificar qué resultados esperamos
- Automatizar el proceso de verificación

**Relación con E2E**: Este es el corazón del proyecto. Aquí definimos exactamente qué debe hacer Playwright para probar nuestra aplicación.

---

## Análisis detallado de cada archivo

### index.html - La aplicación web

```html
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Demo E2E - Pruebas con Playwright</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <div class="container">
        <h1>Demo de Pruebas End-to-End</h1>
        <p class="description">
            Esta es una aplicación simple para demostrar cómo Playwright 
            puede tomar control del navegador y probar la interfaz de usuario.
        </p>
        
        <div class="demo-section">
            <button id="btn">Haz clic aquí</button>
            <p id="result"></p>
        </div>
    </div>
    
    <script src="app.js"></script>
</body>
</html>
```

**Elementos clave para testing:**

- `<button id="btn">`: El botón tiene un ID único que Playwright usará para encontrarlo
- `<p id="result"></p>`: El párrafo también tiene un ID para verificar su contenido
- Los IDs son cruciales para las pruebas E2E porque permiten identificar elementos de forma única

**Por qué es importante para E2E:**

Los IDs (`id="btn"`, `id="result"`) son selectores que Playwright usa para encontrar elementos en la página. Sin identificadores únicos, sería difícil localizar elementos específicos.

---

### app.js - La lógica de la aplicación

```javascript
// Obtener referencias a los elementos del DOM
const button = document.getElementById('btn');
const result = document.getElementById('result');

// Agregar evento de clic al botón
button.addEventListener('click', () => {
    result.textContent = '¡Botón clickeado!';
});
```

**Qué hace este código:**

1. `getElementById('btn')`: Busca el botón en el HTML
2. `getElementById('result')`: Busca el párrafo en el HTML
3. `addEventListener('click', ...)`: Espera a que el usuario haga clic
4. `result.textContent = '...'`: Cambia el texto del párrafo

**Por qué es importante para E2E:**

Esta es la funcionalidad que estamos probando. La prueba E2E verificará que cuando Playwright haga clic en el botón, el texto cambie correctamente.

---

### tests/basic.spec.js - La prueba E2E

```javascript
const { test, expect } = require('@playwright/test');

test.describe('Demo E2E - Prueba de botón', () => {
    test('debe mostrar mensaje al hacer clic en el botón', async ({ page }) => {
        // 1. Navegar a la página
        await page.goto('http://localhost:8080');
        
        // 2. Verificar que el botón existe
        const button = page.locator('#btn');
        await expect(button).toBeVisible();
        
        // 3. Verificar que el resultado está vacío inicialmente
        const result = page.locator('#result');
        await expect(result).toBeEmpty();
        
        // 4. Hacer clic en el botón
        await button.click();
        
        // 5. Verificar que el texto esperado aparece
        await expect(result).toHaveText('¡Botón clickeado!');
    });
});
```

**Desglose línea por línea:**

#### Línea 1: Importar herramientas de Playwright
```javascript
const { test, expect } = require('@playwright/test');
```
- `test`: Función para definir una prueba
- `expect`: Función para hacer verificaciones (assertions)

#### Línea 3: Agrupar pruebas relacionadas
```javascript
test.describe('Demo E2E - Prueba de botón', () => {
```
- `test.describe`: Agrupa pruebas relacionadas bajo un nombre
- Es opcional pero ayuda a organizar

#### Línea 4: Definir una prueba específica
```javascript
test('debe mostrar mensaje al hacer clic en el botón', async ({ page }) => {
```
- `test(...)`: Define una prueba individual
- `async`: La prueba es asíncrona (usa await)
- `{ page }`: Playwright nos da un objeto "page" que representa la página del navegador

#### Línea 6: Navegar a la página
```javascript
await page.goto('http://localhost:8080');
```
- `page.goto(...)`: Abre la URL especificada
- `await`: Espera a que la página cargue completamente

#### Líneas 9-10: Encontrar el botón y verificar que existe
```javascript
const button = page.locator('#btn');
await expect(button).toBeVisible();
```
- `page.locator('#btn')`: Busca el elemento con id="btn"
- `expect(...).toBeVisible()`: Verifica que el botón sea visible en la página
- Si el botón no existe o no es visible, la prueba falla

#### Líneas 13-14: Verificar estado inicial
```javascript
const result = page.locator('#result');
await expect(result).toBeEmpty();
```
- `page.locator('#result')`: Busca el párrafo con id="result"
- `expect(...).toBeEmpty()`: Verifica que esté vacío al inicio

#### Línea 17: Simular clic del usuario
```javascript
await button.click();
```
- `button.click()`: Hace clic en el botón
- Esto dispara el evento que definimos en `app.js`

#### Línea 20: Verificar el resultado
```javascript
await expect(result).toHaveText('¡Botón clickeado!');
```
- `expect(...).toHaveText(...)`: Verifica que el texto sea exactamente el esperado
- Si el texto no coincide, la prueba falla

**Flujo completo de la prueba:**

1. Playwright abre el navegador
2. Navega a http://localhost:8080
3. Busca el botón con id="btn"
4. Verifica que el botón sea visible
5. Busca el párrafo con id="result"
6. Verifica que esté vacío
7. Hace clic en el botón
8. Verifica que el texto cambió a "¡Botón clickeado!"
9. Si todo pasó, la prueba es exitosa

---

### playwright.config.js - Configuración de Playwright

```javascript
const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  timeout: 30000,
  retries: 0,
  use: {
    headless: true,
    viewport: { width: 1280, height: 720 },
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  projects: [
    {
      name: 'chromium',
      use: { browserName: 'chromium' },
    },
  ],
});
```

**Configuraciones importantes:**

- `testDir: './tests'`: Dónde buscar los archivos de prueba
- `timeout: 30000`: Tiempo máximo (30 segundos) para cada prueba
- `retries: 0`: No reintentar pruebas fallidas (útil para debugging)
- `headless: true`: Ejecutar sin mostrar el navegador (más rápido)
- `viewport`: Tamaño de la ventana del navegador
- `screenshot: 'only-on-failure'`: Capturar pantalla solo si falla
- `video: 'retain-on-failure'`: Guardar video solo si falla
- `browserName: 'chromium'`: Usar Chrome/Edge para las pruebas

**Por qué es importante:**

Esta configuración controla cómo se ejecutan las pruebas. Puedes cambiar `headless: false` para ver el navegador, o agregar más navegadores para probar en Firefox o Safari.

---

### package.json - Configuración del proyecto

```json
{
  "name": "e2e-qa-demo",
  "version": "1.0.0",
  "description": "Demo simple de pruebas End-to-End con Playwright",
  "scripts": {
    "test": "playwright test",
    "test:headed": "playwright test --headed",
    "test:ui": "playwright test --ui",
    "serve": "npx http-server . -p 8080"
  },
  "keywords": ["e2e", "playwright", "testing", "demo"],
  "author": "",
  "license": "MIT",
  "devDependencies": {
    "@playwright/test": "^1.40.0"
  }
}
```

**Scripts importantes:**

- `npm test`: Ejecuta las pruebas en modo headless
- `npm run test:headed`: Ejecuta las pruebas mostrando el navegador
- `npm run test:ui`: Abre la interfaz visual de Playwright
- `npm run serve`: Inicia el servidor web local

**Por qué es importante:**

Los scripts facilitan ejecutar comandos complejos. En lugar de escribir `playwright test --headed`, solo escribes `npm run test:headed`.

---

## Conceptos clave

### 1. Selectores

Los selectores son formas de encontrar elementos en la página:

- `#btn`: Busca por ID
- `.clase`: Busca por clase CSS
- `button`: Busca por etiqueta HTML
- `text=Haz clic`: Busca por texto visible

### 2. Assertions (Verificaciones)

Las assertions verifican que algo sea verdadero:

- `toBeVisible()`: El elemento es visible
- `toBeEmpty()`: El elemento está vacío
- `toHaveText(...)`: El elemento tiene cierto texto
- `toBeEnabled()`: El elemento está habilitado

### 3. Async/Await

JavaScript asíncrono permite esperar a que las acciones terminen:

```javascript
await page.goto(...)  // Espera a que la página cargue
await button.click()  // Espera a que el clic se complete
```

### 4. Locators

Los locators son referencias a elementos en la página:

```javascript
const button = page.locator('#btn')  // Crea una referencia
await button.click()                  // Usa la referencia
```

### 5. Headless vs Headed

- **Headless**: El navegador corre sin interfaz gráfica (más rápido)
- **Headed**: El navegador se muestra en pantalla (útil para debugging)

---

## Relación entre los archivos y las pruebas E2E

### Flujo completo:

1. **index.html**: Define la estructura de la página que vamos a probar
2. **app.js**: Implementa la funcionalidad que queremos verificar
3. **styles.css**: Hace la interfaz visual (no afecta las pruebas)
4. **package.json**: Define cómo instalar y ejecutar todo
5. **playwright.config.js**: Configura cómo se ejecutan las pruebas
6. **tests/basic.spec.js**: Define qué probar y cómo verificarlo

### ¿Por qué necesitamos cada archivo?

- Sin **index.html** y **app.js**: No hay aplicación que probar
- Sin **package.json**: No podemos instalar Playwright
- Sin **playwright.config.js**: Playwright no sabe cómo ejecutar las pruebas
- Sin **tests/basic.spec.js**: No hay pruebas que ejecutar

---

## Conclusión

Este proyecto demuestra los conceptos fundamentales de las pruebas E2E:

1. **Automatización**: Las pruebas se ejecutan sin intervención humana
2. **Simulación de usuario**: Playwright actúa como un usuario real
3. **Verificación**: Las assertions comprueban que todo funcione correctamente
4. **Repetibilidad**: Puedes ejecutar las pruebas cuantas veces quieras

Las pruebas E2E son una herramienta poderosa para asegurar la calidad del software y dar confianza de que la aplicación funciona como se espera.
