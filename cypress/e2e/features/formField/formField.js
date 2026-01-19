import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import HomePage from "../../pages/HomePage.js";
import FormFieldPage from "../../pages/FormFieldPage.js";

const homePage = new HomePage();
const formFieldPage = new FormFieldPage();

Given("the user is on the home page", () => {
  cy.visit("/");
});

When("the user navigates to the Form Field section", () => {
  homePage.selectBtnFormField();
});

Then("the Form Field main title is displayed", () => {
  formFieldPage.mainTitleFromFormField
    .should("be.visible")
    .and("have.text", "Form Fields");
});

When("the user fills out the form with valid data", () => {
  const textPar = "This is the string that says which animals devour which";

  formFieldPage.completeForm(
    "Pedro",
    "PedroRoña123",
    "Wine",
    "Green",
    "yes",
    "Cypress",
    "pepito@hotmail.com",
    textPar
  );
});

Then("a confirmation message is displayed", () => {
  cy.on("window:alert", (alertText) => {
    expect(alertText).to.eq("Message received!");
  });
});
