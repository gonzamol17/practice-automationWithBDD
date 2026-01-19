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
  "the user searches for the product {string} in the Simple Table",
  (productName) => {
    tablesPage.getPriceOfProduct(productName).then((price) => {
      // price ahora es un string o null
      cy.wrap(price).as("productPrice");
    });
  }
);

Then("the product should be displayed with its price", () => {
  cy.get("@productPrice").then((price) => {
    expect(price, "Check if product exists").to.not.be.null;
    cy.log(`The product price is: ${price}`);
  });
});