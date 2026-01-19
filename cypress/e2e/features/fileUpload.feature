Feature: File Upload

  Scenario: Subir un archivo correctamente
    Given I am on the home page
    When I navigate to the File Upload page
    And I upload a file
    Then the file should be uploaded successfully
