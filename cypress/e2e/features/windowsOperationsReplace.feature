Feature: Windows Operations - Replace Windows

  As a user
  I want to verify the Replace Windows functionality
  So that the page redirects correctly

  Scenario: Verify Replace Windows redirects correctly
    Given the user is on the home page
    When the user navigates to the Windows Operations section
    And the user clicks on Replace Windows
    Then the page should redirect to the new URL
