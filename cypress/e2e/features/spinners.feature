Feature: Spinner functionality

  As a user
  I want to see a spinner while data is loading
  So that I know the process is still running

  Scenario: Verify spinner behavior during slow network response
    Given the user is on the home page
    And the API response is slow
    When the user starts the spinner process
    Then the spinner should disappear once the process finishes
