import { test, expect } from "@playwright/test";
import { HomePage } from "../../pages/testing-playground/homepage";
import { AddRemovePage } from "../../pages/testing-playground/addremovepage";

test('Getting Started', async( {page} ) => {
    const homepage = new HomePage(page);

    await homepage.navigation();
    await homepage.getStarted();
    await expect(homepage.pageText).toHaveText('Practise test automation on the parts of the web that make it hard');
});

test('Search and click on Scenario', async( {page} ) => {
    const homepage = new HomePage(page);
    await homepage.navigation();
    await homepage.search_and_click_Scenarios();
    const addremovepage = new AddRemovePage(page);
    await expect(addremovepage.pageHeader).toBeVisible()
});