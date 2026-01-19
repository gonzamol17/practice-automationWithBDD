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

When("the user opens the Form Modal", () => {
  modalPage.selectBtnFormModal();
});

Then("the modal form is displayed correctly", () => {
  modalPage.activeModalOverlay
    .should("exist")
    .and("be.visible");

  modalPage.activeFormModal
    .should("be.visible")
    .within(() => {
      modalPage.txtNameFormField.should("have.length", 1);
      modalPage.txtEmailFormField.should("have.length", 1);
      modalPage.txtTextAreaFormField.should("have.length", 1);
    });

  modalPage.txtNameFormField.should("be.visible");
  modalPage.txtEmailFormField.should("be.visible");
  modalPage.txtTextAreaFormField.should("be.visible");
});

When("the user submits the modal form", () => {
  modalPage.sendFormalModal();
  cy.wait(1000);
});
