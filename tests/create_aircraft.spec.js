import { test, expect } from '@playwright/test';
import { login } from './functions/login_function.js'; // import login function
import { fillAircraft } from './functions/aircraft_data.js'; // import login function

test('Create new aircraft', async ({ page }) => {
    //go to website 
    await page.goto('/');

    //log in
    await login(page, 'testpl80@gmail.com', 'testPASS123!@');

    //Go to aircraft section
    await page.getByRole('button', { name: 'Aircraft' }).click();
    await page.getByRole('button', { name: 'New aircraft' }).click();

    //Added aircraft data
    // Poradie: page, reg, type, cruise, burn, descent, climb, iasClimb, iasDesc
    await fillAircraft(page, 'AIR444', 'C172', '190', '80', '12', '5', '80', '80');

    //Save and check if it was successful
    await page.getByRole('button', { name: 'Save' }).click();
    await expect(page.getByText('Aircraft saved successfully')).toBeVisible({ timeout: 7000 });

    //Find aircraft
    //await page.getByLabel('Fulltext search').fill('AIR444');
    //await page.locator('input[id="textfield-searchTextField"]').fill('AIR555');
   
    //check aircraft is added
    //await expect(page.getByText('AIR888'), { exact: true }).toBeAttached({ timeout: 7000 });
    await expect(page.getByText(/AIR777/i)).toBeAttached();

    await page.getByRole('textbox', { name: 'Fulltext search' }).fill('AIR444');
   

    });


