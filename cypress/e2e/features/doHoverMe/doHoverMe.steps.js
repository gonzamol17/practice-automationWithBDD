import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import HomePage from "../../pages/HomePage.js";
import HoverPage from "../../pages/HoverPage.js";

const homePage = new HomePage();
const hoverPage = new HoverPage();


Given("I am on the home page", () => {
    cy.visit("/");
});


When("I click on Hover button", () => {
    homePage.selectBtnHover();
});

Then("I hover over the image", () => {
     hoverPage.getHoverTitleText().then((text) => {
        expect(text.trim()).to.eq("You did it!");
    });
});
