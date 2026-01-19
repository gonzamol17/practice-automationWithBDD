class ModalPage{

    get btnSimpleModal(){
        return cy.get('#simpleModal');
    }

    selectBtnSimpleModal() {
        this.btnSimpleModal.click();
      
    }

    get msnFromSimpleModal(){
        return cy.get('.custom-position');
    }

    manageSimpleModal(){
        this.msnFromSimpleModal
        .invoke('text')
        .then((modalText) => {
        // Imprime el texto del modal en la consola
        cy.log(modalText); // O simplemente console.log(modalText) si prefieres
        expect(modalText).to.contain('Hi, I’m a simple modal.');
        });
               
    }

    get visibleSimpleModal() {
  return cy.get('.pum-overlay:visible');
}

closeSimpleModal() {
  this.visibleSimpleModal
    .find('button.popmake-close')
    .click();
}

    get btnFormModal(){
        return cy.get('#formModal');
    }

    selectBtnFormModal() {
        this.btnFormModal.click();
      
    }

    get txtNameFormField(){
        return cy.get('input.name')
    }

    get txtEmailFormField(){
        return cy.get('input.email')
    }

    get txtTextAreaFormField(){
        return cy.get('textarea.textarea')
    }

    // ✅ overlay activo
    get activeModalOverlay() {
        return cy.get('.pum-overlay.pum-active');
    }

     // ✅ container DENTRO del overlay activo
    get activeFormModal() {
        return this.activeModalOverlay.find('.pum-container');
    }

    get btnSubmitForm(){
        return cy.get('.pushbutton-wide');
    }

    sendFormalModal(){
        this.btnSubmitForm.click();
    }
    
               
}
export default ModalPage;
