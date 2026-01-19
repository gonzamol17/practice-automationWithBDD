import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import HomePage from "../../pages/HomePage.js";
import ModalPage from "../../pages/ModalPage.js";

const homePage = new HomePage();
const modalPage = new ModalPage();

Given("the user is on the home page", () => {
  cy.visit("/");

});

When("the user navigates to the Modals section", () => {
  homePage.selectBtnModals();
});

When("the user opens the Simple Modal", () => {
  modalPage.selectBtnSimpleModal();
});

When("the user interacts with the Simple Modal", () => {
  modalPage.manageSimpleModal();
});

Then("the user closes the Simple Modal", () => {
  modalPage.closeSimpleModal();
});
