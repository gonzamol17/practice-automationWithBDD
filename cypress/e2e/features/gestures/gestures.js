import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import HomePage from "../../pages/HomePage.js";
import GesturePage from "../../pages/GesturePage.js";

const homePage = new HomePage();
const gesturePage = new GesturePage();

Given("the user is on the home page", () => {
  cy.visit("/");
});

When("the user navigates to the Gestures section", () => {
  homePage.selectBtnGestures();
});

When("the user performs drag and drop actions", () => {
  gesturePage.dragTheElementAndDropThisPlace();
  gesturePage.dragFromAndDropTo();
});

Then("the drag and drop action should be successful", () => {
  gesturePage.checkIfTheDragAndDropItsOk();
});
