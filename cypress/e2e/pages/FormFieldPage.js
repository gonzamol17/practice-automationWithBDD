class FormFieldPage{

      get mainTitleFromFormField() {
       return cy.get("h1[itemprop='headline']");
     
       }   
  
      get txtNameField() {
        return cy.get('#name-input');
      }

      completeNameField(name){
        this.txtNameField.type(name)
      }

      get txtPasswordField() {
        return cy.get('input[type="password"]');
      }

      get checkBoxDrink() {
        return cy.get('label[for*="drink"]');
       }

      get radioButtonColor() {
        return cy.get('label[for*="color"]');
      }

      get dropdownAutomation() {
        return cy.get('#automation');
      }

      get itemsAutomationTools() {
        return cy.get('#feedbackForm>ul>li');
      }

      get txtEmailField() {
        return cy.get('[data-cy="email"]');
      }

      get txtMessageField() {
        return cy.get('[data-cy="message"]');
      }

      get btnSubmitForm() {
        return cy.get('[data-cy="submit-btn"]');
      }

      selectSubmitForm() {
        this.btnSubmitForm.click();
      }

      get redWarningRequiredValue() {
        return cy.get('p.red_txt');
      }

      showRedWarningRequiredValue(){
        this.redWarningRequiredValue.then(($el) => {
          const warningText = $el.text(); // Obtiene el texto
          cy.log('Contenido del warning: ' + warningText); // Imprime el texto en la consola
          expect(warningText).to.equal(' * Required');
        });
      }

      completeForm(name, password, drinkPar, colorPar, optionAutomation, toolsPar, emailPar, textPar) {
        this.txtNameField.type(name);
        this.txtPasswordField.type(password);
        //this.favoriteDrinkFromCheckbox;
        //cy.get('label[for*="drink"]').
        this.checkBoxDrink.each(($checkbox, index, $list) => {
            const drink = $checkbox.text();
            if(drink == drinkPar){
                cy.log(drink);
                cy.wrap($checkbox).click();
            }
               
        })

        //cy.get('label[for*="color"]')
        this.radioButtonColor.each(($checkbox, index, $list) => {
            const color = $checkbox.text();
            if(color == colorPar){
                  cy.log(color);
                  cy.wrap($checkbox).click();
              }
                 
        })

      this.dropdownAutomation.select(optionAutomation).should('have.value', optionAutomation)
      this.itemsAutomationTools.each(($checkbox, index, $list) => {
          const tools = $checkbox.text();
          if(tools == toolsPar){
            cy.wrap($checkbox).should('have.text', toolsPar);
            cy.log("Se ha encontrado la tools en el listado y es: "+tools);
          }
      
        })
        this.txtEmailField.type(emailPar).should('have.value', emailPar);
        this.txtMessageField.type(textPar);
        //this.btnSubmitForm.click();
        this.selectSubmitForm();
      }

    verifyWindowAlertConfirmed(){
      cy.on('window:alert', (alertText) => {
        expect(alertText).to.equal('Message received!'); // Verifica el texto del alert
      });
    }





}
export default FormFieldPage;