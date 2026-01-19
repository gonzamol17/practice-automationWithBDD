import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import HomePage from "../../pages/HomePage.js";
import SliderPage from "../../pages/SliderPage.js";

const homePage = new HomePage();
const sliderPage = new SliderPage();

Given("the user is on the home page", () => {
  cy.visit("/");
});

When("the user navigates to the Sliders section", () => {
  homePage.selectBtnSliders();
});

Then("the slider initial value should be {string}", (expectedValue) => {
  sliderPage.getSliderValue().should("eq", expectedValue);
});

When("the user changes the slider value to {string}", (value) => {
  sliderPage.setSliderValue(value);
});

Then("the slider value should be {string}", (expectedValue) => {
  sliderPage.getSliderValue().should("eq", expectedValue);
});
