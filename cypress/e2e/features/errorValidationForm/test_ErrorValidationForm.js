import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import HomePage from "../../pages/HomePage.js";
import JavaScriptDelay from "../../pages/JavaScriptDelay.js";
import FormFieldPage from "../../pages/FormFieldPage.js";

const homePage = new HomePage();
const javaScriptDelay = new JavaScriptDelay();
const formFieldPage = new FormFieldPage();

Given("I am on the home page", () => {
    cy.visit("/");
});

When("I navigate to the Form Field page", () => {
    homePage.selectBtnFormField();
    javaScriptDelay.mainTitleFromJavaScriptDelay
        .should("have.text", "Form Fields");
});

When("I submit the form without filling any fields", () => {
    formFieldPage.selectSubmitForm();
});

Then("I should see the required field warning message", () => {
    formFieldPage.showRedWarningRequiredValue();
});
