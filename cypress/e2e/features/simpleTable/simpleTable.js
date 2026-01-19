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

When("the user reads the Simple Table data", () => {
  tablesPage.showMeDataSimpleTable();
});

Then("the Simple Table should be displayed with data", () => {
  tablesPage.dataSimpleTable.should("be.visible");
  tablesPage.dataSimpleTable
    .find("tbody tr")
    .should("have.length.greaterThan", 0);
});
