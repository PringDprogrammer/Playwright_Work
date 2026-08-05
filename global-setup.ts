import { chromium, expect} from '@playwright/test';

async function globalSetup() {

    const browser = await chromium.launch({headless: false});
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto(process.env.BASE_URL!);
    await page.getByPlaceholder('Username').fill(process.env.USERNAME!);
    await page.getByPlaceholder('Password').fill(process.env.PASSWORD!);
    await page.getByRole('button', { name: 'Login' }).click();
    await page.waitForURL('**/inventory.html');

    expect(await page.url()).toContain('inventory.html');
    expect(page.getByText('Swag Labs')).toBeVisible();

    await page.context().storageState({ path: 'auth-user.json' });
    console.log('SUCCESS: User Authenticate saved to auth-user.json');
};

export default globalSetup;
