class ClickEventsPage{

    get mainTitle(){
        return cy.get('h1[itemprop="headline"]')
; 
    }

    getMainTitle() {
        return this.mainTitle;
    }

    
    selectAnimal(animal) {
        return cy.contains('button', animal).click();
    }

    
    getAnimalSound() {
        return cy.get('#demo'); 
    }

    
               
}
export default ClickEventsPage;