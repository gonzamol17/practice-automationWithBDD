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

Then("all countries from the sortable table are displayed", () => {
  tablesPage.showMeDataSortableTable();
});
