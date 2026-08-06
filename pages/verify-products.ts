import {Locator, Page, expect} from "@playwright/test";
import {product_names} from "../constants/verify-product-constants";

export class VerifyProductsPageObj {

    readonly page: Page;
    readonly productNames: Locator;
    readonly inventory_item_desc: Locator;
    readonly inventory_item_price: Locator;
    public addToCartButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.productNames = this.page.locator('.inventory_item_name ');
        this.inventory_item_desc = this.page.locator('.inventory_item_desc');
        this.inventory_item_price = this.page.locator('.inventory_item_price');
        this.addToCartButton = this.page.getByRole('button', { name: 'Add to cart' });
    }

    async verifyProductsDetails() {
        return {
            names: await this.productNames.allTextContents(),
            descriptions: await this.inventory_item_desc.allTextContents(),
            prices: await this.inventory_item_price.allTextContents()
        };
    }


}