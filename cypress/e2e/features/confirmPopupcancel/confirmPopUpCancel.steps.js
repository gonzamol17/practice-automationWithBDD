import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import HomePage from "../../pages/HomePage.js";
import PopUpPage from "../../pages/PopUpPage.js";

const homePage = new HomePage();
const popUpPage = new PopUpPage();

Given("I am on the Home page", () => {
    cy.visit("/");
});

When("I click on Popups button", () => {
    homePage.selectBtnPopUps();
});

When("I click on Confirm Pop Up button and cancel the action", () => {

    // Validar el texto del alert
    cy.on("window:alert", (alertText) => {
        expect(alertText).to.equal("OK or Cancel, which will it be?");
    });

    // Configurar la acción de cancel
    cy.on("window:confirm", () => false);

    popUpPage.selectBtnConfirmPopUpCancelAction();
});

Then('I should see confirm message {string}', (expectedMessage) => {
    popUpPage.confirmedMsgAlert.should("contain", expectedMessage);
});

