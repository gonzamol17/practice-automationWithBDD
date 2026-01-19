import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import HomePage from "../../pages/HomePage.js";
import WindowOperationsPage from "../../pages/WindowOperationsPage.js";

const homePage = new HomePage();
const windowPage = new WindowOperationsPage();

Given("the user is on the home page", () => {
  cy.visit("/");
});

When("the user navigates to the Windows Operations section", () => {
  homePage.selectBtnWindowsOperations();
});

When("the user clicks on Replace Windows", () => {
  windowPage.clickReplaceWindow();
});

Then("the page should redirect to the new URL", () => {
  cy.url({ timeout: 5000 }).should("eq", "https://automatenow.io/");
});
