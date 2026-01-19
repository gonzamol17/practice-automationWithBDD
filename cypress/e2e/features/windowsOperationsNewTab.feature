Feature: Windows Operations - New Window

  As a user
  I want to verify the new window functionality
  So that I can ensure the window opens correctly

  Scenario: Verify new window opens
    Given the user is on the home page
    When the user navigates to the Windows Operations section
    And the user opens a new window
    Then the new window should open with the correct URL
