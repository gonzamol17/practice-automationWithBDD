class HomePage{

    get btnJavaScriptDelays() {
       return cy.contains('a', 'JavaScript Delays');
        
      }
          
      selectBtnJavaScriptDelays() {
        this.btnJavaScriptDelays.click();
        
      }

      selectBtnFormField() {
        cy.contains('a', 'Form Fields').click();
        
      }

      get btnPopUps() {
        return cy.contains('a', 'Popups');
      }

      selectBtnPopUps() {
        this.btnPopUps.click();
        
      }

      get btnSliders() {
        return cy.contains('a', 'Sliders');
      }

      selectBtnSliders() {
        this.btnSliders.click();
        
      }

      get btnModals() {
        return cy.contains('a', 'Modals');
      }

      selectBtnModals() {
        this.btnModals.click();
        
      }

      get btnTables() {
        return cy.contains('a', 'Tables');
      }

      selectBtnTables() {
        this.btnTables.click();
        
      }

      get btnWindowsOperations() {
        return cy.contains('a', 'Window Operations');
      }

      selectBtnWindowsOperations() {
        this.btnWindowsOperations.click();
        
      }

      get btnHover() {
        return cy.contains('a', 'Hover');
      }

      selectBtnHover() {
        this.btnHover.click();
      }

      get btnAds() {
        return cy.contains('a', 'Ads');
      }

      selectBtnAds() {
        this.btnAds.click();
      }

      get btnGestures() {
        return cy.contains('a', 'Gestures');
      }

      selectBtnGestures() {
        this.btnGestures.click();
      }

      get btnFileDownload() {
        return cy.contains('a', 'File Download');
      }

      selectBtnFileDownload() {
        this.btnFileDownload.click();
      }

      get clickEvents() {
        return cy.contains('a', 'Click Events');
      }

      selectBtnClickEvents() {
        this.clickEvents.click();
      }

      get btnSpinners() {
        return cy.contains('a', 'Spinners');
      }

      selectBtnSpinners() {
        this.btnSpinners.click();
        
      }

      get btnFileUpload() {
        return cy.contains('a', 'File Upload');
      }

      selectBtnFileUpload() {
        this.btnFileUpload.click();
      }


      get btnIframes() {
        return cy.contains('a', 'Iframes');
      }

      selectBtnIframes() {
        this.btnIframes.click();
        
      }

      get btnBrokenImages() {
        return cy.contains('a', 'Broken Images');
      }

      selectBtnBrokenImages() {
        this.btnBrokenImages.click();
        
      }

       get btnAccordions() {
        return cy.contains('a', 'Accordions');
      }

      selectBtnAccordions() {
        this.btnAccordions.click();
      }
          
}
export default HomePage;

