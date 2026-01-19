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

When("the user opens a new window", () => {
  windowPage.openNewWindow();
});

Then("the new window should open with the correct URL", () => {
  windowPage.verifyNewWindowUrl("https://automatenow.io/"); // URL que abre el botón New Window
});