import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import HomePage from "../../pages/HomePage.js";
import AccordionsPage from "../../pages/AccordionsPage.js";

const homePage = new HomePage();
const accordionsPage = new AccordionsPage();

Given('I am on the home page', () => {
  cy.visit('/');  
})

When("I click the Accordions button", () => {
  homePage.selectBtnAccordions();   // equivalente a tu test
})

When("I expand the accordion item", () => {
  accordionsPage.selectTheArrowToExpand();
})

Then("I should see the accordion title {string}", (expectedTitle) => {
  accordionsPage.showExpandTitle().then((titleText) => {
    expect(titleText.trim()).to.equal(expectedTitle);
  });
});


