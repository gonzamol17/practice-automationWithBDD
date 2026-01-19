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

Then("the first 10 countries in the sortable table should be displayed correctly", () => {
  const expectedCountries = [
    "India",
    "China",
    "United States",
    "Indonesia",
    "Pakistan",
    "Nigeria",
    "Brazil",
    "Bangladesh",
    "Russia",
    "Mexico"
  ];

  tablesPage.giveMeTheFirstListOfCountriesFromSortableTable().then((countries) => {
    expect(countries).to.deep.equal(expectedCountries);
    cy.log("Countries:", countries.join(", "));
  });
});


