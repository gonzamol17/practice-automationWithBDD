import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import HomePage from "../../pages/HomePage.js";
import PopUpPage from "../../pages/PopUpPage.js";

const homePage = new HomePage();
const popUpPage = new PopUpPage();

Given("I am on the Home page", () => {
    cy.visit("/"); // Ajusta la URL de tu home
});

When('I click on Popups button', (buttonName) => {
    homePage.selectBtnPopUps();
   
});

When('I click on Alert Pop Up button', (buttonName, name) => {
    popUpPage.selectBtnAlertPopUpAction()
    
});

Then('I should see alert with text {string}', (expectedText) => {
    cy.on('window:alert', (alertText) => {
        expect(alertText).to.equal(expectedText);
    });
});

