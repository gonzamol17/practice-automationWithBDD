import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import HomePage from "../../pages/HomePage.js";
import DownloadFile from "../../pages/DownloadFile.js";

const homePage = new HomePage();
const downloadFile = new DownloadFile();

Given("I am on the home page", () => {
    cy.visit("/");
});

When("I navigate to the File Download page", () => {
    homePage.selectBtnFileDownload();
});

When("I download the PDF file", () => {
    downloadFile.downloadPdfFile();
});

Then("the file should be downloaded successfully", () => {
    downloadFile.getDownloadedPdf().should((fileContent) => {
        expect(fileContent.length).to.be.greaterThan(100);
    });
});
