import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import HomePage from "../../pages/HomePage.js";
import PopUpPage from "../../pages/PopUpPage.js";

const homePage = new HomePage();
const popUpPage = new PopUpPage();

Given("the user is on the home page", () => {
  cy.visit("/");
});

When("the user navigates to the Pop Ups section", () => {
  homePage.selectBtnPopUps();
});

When(
  "the user accepts the Prompt Pop Up with name {string}",
  (name) => {
    popUpPage.selectBtnPromptPopUpOkAction(name);
  }
);

Then(
  "the prompt message should be {string}",
  (expectedMessage) => {
    popUpPage.promptMsgAlert
      .should("contain", expectedMessage);
  }
);
