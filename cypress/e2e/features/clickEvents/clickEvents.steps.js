import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import HomePage from '../../pages/HomePage';
import ClickEventsPage from '../../pages/ClickEventsPage';

const homePage = new HomePage();
const clickEventsPage = new ClickEventsPage();

Given('I open the application', () => {
    cy.visit("/");
});

When('I navigate to the Click Events page', () => {
    homePage.selectBtnClickEvents();

    clickEventsPage.getMainTitle().invoke('text').then((text) => {
        expect(text.trim()).to.equal('Click Events');
    });
});

When('I select the animal {string}', (animal) => {
    clickEventsPage.selectAnimal(animal);
});

Then('I should see the sound {string}', (expectedSound) => {
    clickEventsPage.getAnimalSound().should('have.text', expectedSound);

    // Mantengo tu pausa opcional
    cy.wait(1000);
});