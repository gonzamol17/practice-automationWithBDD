Feature: Form Field

  Scenario: Verify Form Field functionality
    Given the user is on the home page
    When the user navigates to the Form Field section
    Then the Form Field main title is displayed
    When the user fills out the form with valid data
    Then a confirmation message is displayed
