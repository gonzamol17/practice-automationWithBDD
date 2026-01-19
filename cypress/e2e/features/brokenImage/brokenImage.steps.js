import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import HomePage from '../../pages/HomePage.js';
import BrokenImagesPage from '../../pages/BrokenImagesPage.js';

const homePage = new HomePage();
const brokenImagesPage = new BrokenImagesPage();

Given('I am on the home page', () => {
    cy.visit("/");
});

When('I click the Broken Images', () => {
    homePage.selectBtnBrokenImages();
    
});

Then('{int} broken images should be detected', (expectedCount) => {
    brokenImagesPage.getBrokenImagesCount().then((brokenCount) => {
        cy.log(`🧩 Imágenes rotas detectadas: ${brokenCount}`);
        expect(brokenCount).to.eq(expectedCount);
    });
});