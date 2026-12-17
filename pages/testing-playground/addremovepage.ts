import { expect, type Locator, type Page } from '@playwright/test';


export class AddRemovePage {
    readonly page: Page;
    readonly pageHeader: Locator;
    readonly buttonAddElement: Locator;
    readonly buttonClearStorage: Locator;
    readonly buttonRemoveElement: Locator;

    constructor(page: Page){
        this.page = page;
        this.pageHeader = page.locator('h1', {hasText:'Add/Remove'})
        this.buttonAddElement = page.getByTestId('add-element');
    
    }



    
}