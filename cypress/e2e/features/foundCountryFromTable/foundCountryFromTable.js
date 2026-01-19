///<reference types="cypress" />

import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import HomePage from "../../pages/HomePage.js";
import TablesPage from "../../pages/TablesPage.js";

const homePage = new HomePage();
const tablesPage = new TablesPage();

Given("the user is on the tables page", () => {
  cy.visit('/');
  homePage.selectBtnTables();
});

When(
  "the user searches for the country {string} in the sortable table",
  (country) => {
    tablesPage.searchAParticularCountryFromSearchBoxOnSortableTable(country);
    tablesPage.showMeCountryNameAndPopulation();
  }
);

Then(
  "the country {string} and its population should be displayed",
  (expectedCountry) => {
    cy.get("@countryData").then((result) => {
      cy.log(`Country found: ${result.country}`);
      cy.log(`Population: ${result.population}`);

      // ✅ Assertions belong to the test, not the Page Object
      expect(result.country).to.equal(expectedCountry);
      expect(result.population).to.not.be.empty;
    });
  }
);
