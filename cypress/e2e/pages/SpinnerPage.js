class SpinnerPage{

  verifySpinnerDisappears() {
    cy.get('.spinner', { timeout: 10000 }).should('have.class', 'spinner-hidden');
  }
      


              
}
export default SpinnerPage;