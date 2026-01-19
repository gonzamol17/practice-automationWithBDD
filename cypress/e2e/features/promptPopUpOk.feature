Feature: Prompt Pop Up Ok

  Scenario: Verify Prompt Pop Up OK functionality
    Given the user is on the home page
    When the user navigates to the Pop Ups section
    And the user accepts the Prompt Pop Up with name "Pedrito"
    Then the prompt message should be "Nice to meet you, Pedrito"
