const { test, expect } = require('@playwright/test');

test.describe('Demo E2E - Prueba de botón', () => {
    test('debe mostrar mensaje al hacer clic en el botón', async ({ page }) => {
        // 1. Navegar a la página
        await page.goto('http://localhost:8080');
        await page.waitForTimeout(3000); // Esperar 3 segundos
        
        // 2. Verificar que el botón existe
        const button = page.locator('#btn');
        await expect(button).toBeVisible();
        await page.waitForTimeout(3000); // Esperar 3 segundos
        
        // 3. Verificar que el resultado está vacío inicialmente
        const result = page.locator('#result');
        await expect(result).toBeEmpty();
        await page.waitForTimeout(3000); // Esperar 3 segundos
        
        // 4. Hacer clic en el botón
        await button.click();
        await page.waitForTimeout(3000); // Esperar 3 segundos
        
        // 5. Verificar que el texto esperado aparece
        await expect(result).toHaveText('¡Botón clickeado!');
        await page.waitForTimeout(3000); // Esperar 3 segundos antes de cerrar
    });
});
