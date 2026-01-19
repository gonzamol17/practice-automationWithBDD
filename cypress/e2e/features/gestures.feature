Feature: Gestures

  Scenario: Verify drag and drop gestures work correctly
    Given the user is on the home page
    When the user navigates to the Gestures section
    And the user performs drag and drop actions
    Then the drag and drop action should be successful
