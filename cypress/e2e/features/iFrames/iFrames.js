import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import HomePage from "../../pages/HomePage.js";
import IframesPage from "../../pages/IframesPage.js";

const homePage = new HomePage();
const iframesPage = new IframesPage();

Given("the user is on the home page", () => {
  cy.visit("/");
});

When("the user navigates to the Iframes section", () => {
  homePage.selectBtnIframes();
});

Then("the user should see {int} iframes", (expectedCount) => {
  iframesPage.validarCantidadIframesEsperada().then((actualCount) => {
    expect(actualCount).to.equal(expectedCount);
  });
});

Then("the user logs the ids of all iframes", () => {
  iframesPage.loguearIdsDeIframes();
});
