import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import HomePage from "../../pages/HomePage.js";
import TablesPage from "../../pages/TablesPage.js";

const homePage = new HomePage();
const tablesPage = new TablesPage();

let countriesArray = [];

Given("the user is on the home page", () => {
  cy.visit("/");
});

When("the user navigates to the Tables section", () => {
  homePage.selectBtnTables();
});

When(
  "the user gets all countries from the Sortable Table with {string} rows per page",
  (numPag) => {
    tablesPage
      .getAllCountriesVisibleAndNotVisible1(numPag)
      .then((countries) => {
        countriesArray = countries;
      });
  }
);

Then(
  "the list of countries should include:",
  (dataTable) => {
    const expectedCountries = dataTable.rawTable.flat();
    expect(countriesArray).to.include.members(expectedCountries);
  }
);
