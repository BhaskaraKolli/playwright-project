const{test, expect} = require('@playwright/test');

test('Login with valid credentials', async({page}) => {

    //1. Navigate to the login page
    await page.goto('https://www.saucedemo.com/');

    //2. Enter valid username
    await page.fill('#user-name', 'standard_user');

    //3. Enter valid password
    await page.fill('#password', 'secret_sauce');

    //4. Click on the login button
    await page.click('#login-button');

    //5. Verify dashboard
    await expect(page).toHaveURL(/inventory/);
    await expect(page.locator('.title')).toHaveText('Products');
});

