class JavaScriptDelays{

    get mainTitleFromJavaScriptDelay() {
       return cy.get("h1[itemprop='headline']");
        
      }

    getMainTitleText() {
      return this.mainTitleFromJavaScriptDelay.then(($title) => {
        return cy.wrap($title.text());
      });
    }

    printTitleOfJavaScriptDelay(){
      this.mainTitleFromJavaScriptDelay.then(($title) => {
        // Aquí puedes acceder al texto del elemento
        const titulo = $title.text();
        // Imprime el texto del título en la consola de Cypress
        cy.log('El título es de esta sección es: ' + titulo); // Usando cy.log para imprimir en la consola de Cypress
      });
  
    }
     
    selectBtnStart() {
        cy.get('#start').click();
        
      }
    
    get msgDelayLiftOff(){
        return cy.get('#delay');
    }

    verifyIfLiftOffMsgIsPresent(){
      this.msgDelayLiftOff.then(($msg) => {
        const message = $msg.val();
        cy.log('Se está visualizando el componente y es: ' + message); 
       }); 
    }
      
    
}
export default JavaScriptDelays;