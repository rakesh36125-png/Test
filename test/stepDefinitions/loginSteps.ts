import { ConfigReader } from "../utils/configReader";
import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { LoginPage } from '../pageObjects/loginPage';
import dotenv from 'dotenv';

dotenv.config();

const APP_URL = process.env.APP_URL;
const USER = process.env.USER;
const PASSWORD = process.env.PASSWORD;

let loginPage: LoginPage;

Given('I launch the application', async function () {
    loginPage = new LoginPage(this.page);
    await this.page.goto(APP_URL || '');
});

When('I enter valid Username and Password', async function () {
    await loginPage.enterUsername(USER || '');
    await loginPage.enterPassword(PASSWORD || '');
});

When('I click the login button', async function () {
    await loginPage.clickLoginButton();
});

Then('I should be redirected to the homepage', async function () {
    await expect(loginPage.isLoginButtonVisible()).resolves.toBe(false);
});
