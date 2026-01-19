import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import HomePage from "../../pages/HomePage.js";
import UploadFile from "../../pages/UploadFile.js";
import 'cypress-file-upload';

const homePage = new HomePage();
const uploadFile = new UploadFile();

Given("I am on the home page", () => {
  cy.visit("/");
});

When("I navigate to the File Upload page", () => {
  homePage.selectBtnFileUpload();
});

When("I upload a file", () => {
  uploadFile.uploadFile("pruebaUpload.txt");
  uploadFile.confirmUpload();
});

Then("the file should be uploaded successfully", () => {
  uploadFile.successMessage
    .should("be.visible")
    .and("contain", "Thank you for your message");
});
