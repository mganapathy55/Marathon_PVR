import { test } from "@playwright/test";

test('PVR Cinemas ticket booking', async ({ page }) => {

    await page.goto("https://www.pvrcinemas.com/");
    await page.getByRole('combobox',{name:"Cities"}).fill('Chennai');
    await page.locator('//li[@class="p-autocomplete-item"]').click();
    await page.locator('//span[(text()="Cinema")]').click();
    await page.getByRole('img',{name:"O ROMEO"}).click();
    await page.getByRole('button',{name:"Book Now"}).click();
    await page.getByRole('heading',{name:"09:50 PM"}).click();
    await page.getByRole('button',{name:"Accept"}).click();
    await page.locator('//button[@class="sc-kCuUfV iBvycX reject-terms"]').click();
    await page.locator('//span[@id="EL.ELITE|F:10"]').click();
    await page.locator('//button[@class="sc-bbbBoY kbsOBB btn-proceeded"]').click();

}
)