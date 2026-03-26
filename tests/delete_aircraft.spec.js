import { test, expect } from '@playwright/test';
import { login } from './functions/login_function.js'; // import login function

test('test', async ({ page }) => {
    //go to website 
    await page.goto('/');

    //log in
    await login(page, 'testpl80@gmail.com', 'testPASS123!@');
    await page.getByRole('button', { name: 'Log in' }).click();

    //go to aircraft section
    await page.getByRole('button', { name: 'Aircraft' }).click();

    //Find aicraft
    await page.locator('div').filter({ hasText: /^TEST3HELICOPTERHelicopter$/ }).nth(1).click();

    // Click delete button
    await page.getByRole('button', { name: 'Delete' }).click();

    //Confirm delete?
    await page.getByRole('button', { name: 'Confirm' }).click();
    
    //Is item deleted?
    await page.getByText('Aircraft deleted successfully').click();




    });