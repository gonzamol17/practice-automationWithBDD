Feature: Prompt Pop Up Cancel

  Scenario: Verify Prompt Pop Up cancel functionality
    Given the user is on the home page
    When the user navigates to the Pop Ups section
    And the user cancels the Prompt Pop Up
    Then the prompt message should be "Fine, be that way..."


