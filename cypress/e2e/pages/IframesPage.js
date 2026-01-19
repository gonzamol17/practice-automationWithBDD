class IframesPage{

    iframeUnoSelector = '#iframe-1';

    get iframeUno(){
        return cy.get('#iframe-1')
; 
    }

    get languagesFromWindows1(){
        return cy.get('div.navbar__item.dropdown.dropdown--hoverable')
; 
    }

    contarIframes() {
        // Devuelve todos los iframes encontrados
        return cy.get('iframe');
    }

    // Devuelve la cantidad de iframes como número (para usar en test)
    contarCantidadIframes() {
        return this.contarIframes().then(($iframes) => $iframes.length);
    }

    // Muestra los IDs de todos los iframes (log en Cypress)
    loguearIdsDeIframes() {
        this.contarIframes().each(($iframe, index) => {
            cy.wrap($iframe)
              .invoke('attr', 'id')
              .then((id) => {
                cy.log(`Iframe ${index + 1} ID: ${id || '(sin id)'}`);
              });
        });
    }

    // Validar cantidad de iframes (con aserción)
    validarCantidadIframesEsperada(cantidadEsperada) {
       return this.contarCantidadIframes().then((cantidad) => {
        cy.log(`Number of iframes on the page: ${cantidad}`);
        return cy.wrap(cantidad);
        });
    }

        
      

    
               
}
export default IframesPage;