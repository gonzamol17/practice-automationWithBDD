Feature: Iframes

  Scenario: Verify iframe count and display their IDs
    Given the user is on the home page
    When the user navigates to the Iframes section
    Then the user should see 4 iframes
    And the user logs the ids of all iframes

