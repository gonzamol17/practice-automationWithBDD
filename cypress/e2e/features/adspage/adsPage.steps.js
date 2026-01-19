import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import HomePage from "../../pages/HomePage.js";
import AdsPage from "../../pages/AdsPage.js";

const homePage = new HomePage();
const adsPage = new AdsPage();

Given("I am on the home page", () => {
  cy.visit("/");
});

When("I click the Ads button", () => {
  homePage.selectBtnAds();
});

Then("I should see the Ads pop-up", () => {
  adsPage.verifyIfPopUpItsVisible();
});

Then("I should see the label from the Ads page", () => {
  adsPage.verifyIfLblFromAdsPageIsPresent();
});
