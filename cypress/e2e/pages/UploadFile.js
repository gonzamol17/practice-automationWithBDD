class UploadFile{

  get inputFile() {
    return cy.get('input.wpcf7-form-control.upload');
  }

  get btnUpload() {
    return cy.get('#upload-btn'); // Ajustá el selector según tu HTML
  }

  get successMessage() {
    return cy.get('.wpcf7-response-output'); // Ajustá también si es necesario
  }

  uploadFile(fileName) {
    this.inputFile.attachFile(fileName);
  }

  confirmUpload() {
    this.btnUpload.click();
  }


   

    
               
}
export default UploadFile;

