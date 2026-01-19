Feature: File Download

  As a user
  I want to download files from the application
  So I can verify that the download was successful


  Scenario: Download PDF file successfully
    Given I am on the home page
    When I navigate to the File Download page
    And I download the PDF file
    Then the file should be downloaded successfully
