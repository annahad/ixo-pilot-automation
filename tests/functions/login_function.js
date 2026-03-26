//login function
export async function login(page, username, password) {

    await page.getByRole('textbox', { name: 'E-mail' }).fill(username);
    await page.getByRole('textbox', { name: 'Password * Did you forget' }).fill(password);
    await page.getByRole('button', { name: 'Log in' }).click();

}
