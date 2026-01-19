class PopUpPage{

    get btnAlertPopUpAction(){
        return cy.get('#alert');
    }

    selectBtnAlertPopUpAction() {
        this.btnAlertPopUpAction.click();
       
    }
    
    get btnConfirmPopUpAction(){
      return cy.get('#confirm');
    }

    get confirmedMsgAlert(){
      return cy.get('#confirmResult');
    }
    
    selectBtnConfirmPopUpOkAction() {
      this.btnConfirmPopUpAction.click();
      cy.on('window:alert', (alertText) => {
          expect(alertText).to.equal('OK or Cancel, which will it be?'); // Verifica el texto del alert
      });
      cy.on('window:confirm', () => true); // Aquí respondemos "OK"     
    }   
 
    selectBtnConfirmPopUpCancelAction() {
      this.btnConfirmPopUpAction.click();
      cy.on('window:alert', (alertText) => {
          expect(alertText).to.equal('OK or Cancel, which will it be?'); // Verifica el texto del alert
      });
      cy.on('window:confirm', () => false); // Aquí respondemos "OK"
     
    } 

    get btnPromptPopUpAction(){
      return cy.get('#prompt');
    }

    get promptMsgAlert(){
      return cy.get('#promptResult');
    }

    selectBtnPromptPopUpOkAction(name) {
      cy.window().then((win) => {
      cy.stub(win, 'prompt').returns(name); // Simulamos que el usuario ingresa "Gonzalo"
      });
      // Ahora hacemos clic en el botón que disparará el prompt
      this.btnPromptPopUpAction.click();
         
    } 

    selectBtnPromptPopUpCancelAction() {
      cy.window().then((win) => {
        cy.stub(win, 'prompt').returns(null); // Simulamos que el usuario cancela (el prompt devuelve `null`)
      });
      // Ahora hacemos clic en el botón que disparará el prompt
      this.btnPromptPopUpAction.click();
    } 

    get seeTooltipOption(){
      return cy.get('div.tooltip_1');
    }

    selectTooltipOption(){
      this.seeTooltipOption.click();
    }

    get coolBtnText(){
      return cy.get('#myTooltip');
    }

    coolBtnTextIsPresented(){
     this.coolBtnText.click();
     return this.coolBtnText.invoke('text');
    }

              
}
export default PopUpPage;