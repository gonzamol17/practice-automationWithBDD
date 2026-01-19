import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import HomePage from "../../pages/HomePage.js";
import JavaScriptDelays from "../../pages/JavaScriptDelays.js";

const homePage = new HomePage();
const javaScriptDelay = new JavaScriptDelays();

Given("the user is on the home page", () => {
  cy.visit("/");
});

When("the user navigates to the JavaScript Delays section", () => {
  homePage.selectBtnJavaScriptDelays();
});

Then("the JavaScript Delay title should be {string}",
  (expectedTitle) => {
    javaScriptDelay.getMainTitleText().then((actualTitle) => {
      expect(actualTitle).to.equal(expectedTitle);
    });
  }
);

Then("the user prints the JavaScript Delay title", () => {
  javaScriptDelay.printTitleOfJavaScriptDelay();
});

When("the user starts the JavaScript Delay process", () => {
  javaScriptDelay.selectBtnStart();
  cy.wait(11000);
});
