import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import HomePage from "../../pages/HomePage.js";
import PopUpPage from "../../pages/PopUpPage.js";

const homePage = new HomePage();
const popUpPage = new PopUpPage();


Given("I am on the Home page", () => {
  cy.visit("/"); 
});


When("I click on Pop Ups section", () => {
  homePage.selectBtnPopUps();
});

When("I select the Tooltip option", () => {
  popUpPage.selectTooltipOption();
});


Then("I should see the Cool button tooltip displayed", () => {
  popUpPage.coolBtnTextIsPresented().then((text) => {
    expect(text.trim()).to.equal("Cool text");
  });
});