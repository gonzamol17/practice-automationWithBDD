import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import HomePage from "../../pages/HomePage.js";
import TablesPage from "../../pages/TablesPage.js";

const homePage = new HomePage();
const tablesPage = new TablesPage();

let selectedCountryData;

Given("the user is on the home page", () => {
  cy.visit("/");
});

When("the user navigates to the Tables section", () => {
  homePage.selectBtnTables();
});

When("the user searches for country {string}", (country) => {
  tablesPage.getPopulationOfCountry(country).then((data) => {
    selectedCountryData = data;
  });
});

Then("the population of the country should be displayed", () => {
  expect(selectedCountryData.country).to.exist;
  expect(selectedCountryData.population).to.exist;
  cy.log(
    `La población de ${selectedCountryData.country} es ${selectedCountryData.population}`
  );
});
