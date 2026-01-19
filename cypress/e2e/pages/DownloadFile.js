class DownloadFile{

    get btnDownloadPdfFile(){
        return cy.get('a[data-downloadurl*="https://practice-automation.com/download/download-file"]');
; 
    }

    downloadPdfFile() {
        this.btnDownloadPdfFile.click();
    }

      getDownloadedPdf() {
        return cy.readFile('cypress/downloads/test.pdf', 'binary');
    }

    get btnDownloadPdfFileWithPass() {
        return cy.get('.wpdm-download-locked.btn.btn-primary');
    }

      

    
               
}
export default DownloadFile;

