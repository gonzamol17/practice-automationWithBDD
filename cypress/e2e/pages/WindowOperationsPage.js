class WindowOperationsPage {
  get btnNewTab() {
    return cy.get('button[onclick="newTab()"]');
  }

  selectTheBtnNewTab() {
    this.btnNewTab.click();
  }

  get giveMeCurrentUrl() {
    return cy.url();
  }

  get btnReplaceWindows() {
    return cy.get('button[onclick="newWindowSelf()"]');
  }

  selectTheReplaceWindowsBtn() {
    this.btnReplaceWindows.click();
  }


  openNewWindow() {
  let newWindowUrl;

  cy.window().then((win) => {
    // Interceptamos window.open
    cy.stub(win, 'open').callsFake((url) => {
      newWindowUrl = url; // Guardamos la URL
      // ⚠ No usar cy.log ni cy.visit aquí
    });

    // Hacemos clic en el botón para abrir la ventana
    this.selectTheBtnNewTab();
  });

  // Ejecutamos los comandos Cypress fuera del stub
  cy.then(() => {
    cy.log('Se intentó abrir una nueva ventana con URL:', newWindowUrl);
    cy.visit(newWindowUrl); // Visitamos la URL capturada
  });
}

  /**
   * Verifica la URL de la nueva ventana
   * @param {string} expectedUrl 
   */
  verifyNewWindowUrl(expectedUrl) {
    cy.url().should('eq', expectedUrl);
    cy.log('Estamos en la nueva ventana:', expectedUrl);
  }

  verifyTheBehaviorCurrentUrl() {
      cy.url().should('include', '/window-operations/'); 
       
  }

  verifyTheBehaviorNewUrl() {
    // 1. Verificar que la URL inicial es la esperada antes de hacer clic
    cy.url().should('eq', 'https://practice-automation.com/window-operations/');

    cy.window().then((window) => {
      const originalLocation = window.location.href;
      console.log(originalLocation);
  });
    
    // 2. Hacer clic en el botón de "replace_windows" para redirigir a la nueva URL
    this.selectTheReplaceWindowsBtn();

    // 3. Verificar que la URL cambió correctamente después de hacer clic
    cy.location('href', {timeout: 2000}).should('eq', 'https://automatenow.io/');
       
}

 clickReplaceWindow() {
    let newUrl = '';

    // Stub para capturar la URL que se abriría
    cy.window().then((win) => {
      cy.stub(win, 'open').callsFake((url) => {
        newUrl = url; // Guardamos la URL en variable
      }).as('windowOpen');
    });

    // Hacer clic en el botón
    this.btnReplaceWindows.click();

    // Visitamos la URL capturada de manera segura
    cy.then(() => {
      if (newUrl) {
        cy.visit(newUrl);
        cy.log('Visitando la URL de Replace Windows:', newUrl);
      }
    });

    // Devolver la URL capturada para que el step pueda hacer la asserción
    return cy.then(() => newUrl);
  }


}
export default WindowOperationsPage;
