import { chromium, expect} from '@playwright/test';
import fs from 'fs';

async function globalSetup() {

    const browser = await chromium.launch({headless: true});
    if (fs.existsSync('auth-user.json')) {
        const context = await browser.newContext({storageState: 'auth-user.json'});
        const page = await context.newPage();
        await page.goto(`${process.env.BASE_URL!}/inventory.html`);

        if(page.url().includes('/inventory.html')) {
            console.log('SUCCESS: User already authenticated');
            await browser.close();
            return;
        }
        console.log('INFO: User not authenticated, proceeding with login');
        await context.close();
    }

    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto(process.env.BASE_URL!);
    await page.getByPlaceholder('Username').fill(process.env.USERNAME!);
    await page.getByPlaceholder('Password').fill(process.env.PASSWORD!);
    await page.getByRole('button', { name: 'Login' }).click();
    await page.waitForURL('**/inventory.html');

    await expect(page.url()).toContain('inventory.html');
    await expect(page.getByText('Swag Labs')).toBeVisible();

    await page.context().storageState({ path: 'auth-user.json' });
    console.log('SUCCESS: User Authenticate saved to auth-user.json');
    await browser.close();
};

export default globalSetup;
