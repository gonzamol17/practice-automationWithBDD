class AdsPage{

    get msgFromPopUp(){
        return cy.get('//*[@id="popmake-1272"]/div[2]/p/text()');
    }

    get iconToClosePopUp(){
        return cy.get('#popmake-1272 button[aria-label="Close"]'); 
    }

    verifyIfPopUpItsVisible(){
        cy.contains('I am an ad.', { timeout: 5000 }).should('be.visible');
       this.iconToClosePopUp.click();

      }

    get lblFromAdsPage(){
        return cy.get("div[class='entry-content'] p strong"); 
    }

    verifyIfLblFromAdsPageIsPresent(){
        this.lblFromAdsPage
    .should('be.visible')
    .and('contain.text', 'Please make sure that ad blockers');
       
     } 
      
               
}
export default AdsPage;