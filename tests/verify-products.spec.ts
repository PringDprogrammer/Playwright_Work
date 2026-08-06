import {test, expect} from '@playwright/test';
import {VerifyProductsPageObj} from "../pages/verify-products";
import {product_names} from "../constants/verify-product-constants";

test.describe('Verify Products', () => {
    let verifyProductsPage: VerifyProductsPageObj;

    test.beforeEach(async ({page}) => {
        await page.goto(`${process.env.BASE_URL}/inventory.html`);
        verifyProductsPage = new VerifyProductsPageObj(page);
    });

    test('Verify Product Names, Descriptions, and Prices', async () => {
        const productLocators = await verifyProductsPage.verifyProductsDetails();

        for(const [i, n] of product_names.entries()) {
            expect(productLocators.names[i]).toBe(n.name);
            console.log(`Product Name: ${productLocators.names[i]} | Expected Name: ${n.name}`);
            expect(productLocators.descriptions[i]).toBe(n.description);
            console.log(`Product Description: ${productLocators.descriptions[i]} | Expected Description: ${n.description}`);
            expect(productLocators.prices[i]).toBe(n.price);
            console.log(`Product Price: ${productLocators.prices[i]} | Expected Price: ${n.price}`);
        }
    });
});