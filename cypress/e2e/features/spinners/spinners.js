import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import HomePage from "../../pages/HomePage.js";
import SpinnerPage from "../../pages/SpinnerPage.js";

const homePage = new HomePage();
const spinnerPage = new SpinnerPage();

Given("the user is on the home page", () => {
 cy.visit("/");
});

When("the API response is slow", () => {
  cy.intercept("GET", "/api/datos", (req) => {
    req.on("response", (res) => {
      res.setDelay(10000); // 10 segundos de retraso
    });
  }).as("slowApi");
});

When("the user starts the spinner process", () => {
  homePage.selectBtnSpinners();
});

Then("the spinner should disappear once the process finishes", () => {
  spinnerPage.verifySpinnerDisappears();
});
