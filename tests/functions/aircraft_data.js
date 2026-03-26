// Function to fill the aircraft data
export async function fillAircraft(page, reg, type, cruise, burn, descent, climb, iasClimb, iasDesc) {
    await page.getByRole('textbox', { name: 'Registration *' }).fill(reg);
    await page.getByRole('textbox', { name: 'Type (ICAO) *' }).fill(type);
    await page.locator('#textfield-iasCruise').fill(cruise);
    await page.locator('#textfield-fuelBurn').fill(burn);
    await page.locator('#textfield-descentRate').fill(descent);
    await page.locator('#textfield-climbRate').fill(climb);
    await page.locator('#textfield-iasClimb').fill(iasClimb);
    await page.locator('#textfield-iasDesc').fill(iasDesc);
}