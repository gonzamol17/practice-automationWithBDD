import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import HomePage from "../../pages/HomePage.js";
import TablesPage from "../../pages/TablesPage.js";

const homePage = new HomePage();
const tablesPage = new TablesPage();

Given("the user is on the home page", () => {
  cy.visit("/");
});

When("the user navigates to the Tables section", () => {
  homePage.selectBtnTables();
});

When(
  "the user calculates the total sum of products from the Simple Table",
  () => {
    tablesPage.doTheTotalSumOfProducts().as("totalAmount");
  }
);

Then("the total amount should be correctly calculated", () => {
  tablesPage.doTheTotalSumOfProducts().then((expectedTotal) => {
    cy.get("@totalAmount").then((actualTotal) => {
      expect(actualTotal).to.be.closeTo(expectedTotal, 0.01);
    });
  });
});
