import { expect, type Locator, type Page } from '@playwright/test';

export class HomePage {
    readonly page: Page;
    readonly pageHeader: Locator;
    readonly pageText: Locator
    readonly textInputSearchScenarios: Locator;
    readonly linkScenarioText: Locator;

    constructor(page: Page){
        this.page = page;
        this.textInputSearchScenarios = page.locator("#scenario-search");
        this.linkScenarioText = page.locator("a[href*='add-remove']");
        this.pageHeader = page.locator('h1', {hasText: 'Testing Playground'});
        this.pageText = page.locator('h2', {hasText: 'Practise test automation on the parts of the web that make it hard'});
    }

    async navigation(){
        await this.page.goto("https://nearform.github.io/testing-playground/");
    }

    async getStarted(){
        await expect(this.pageHeader).toBeVisible();
    }

    async search_and_click_Scenarios(){
        await this.textInputSearchScenarios.click();
        await this.textInputSearchScenarios.fill("Add/Remove");
        await this.linkScenarioText.click();
    }


}