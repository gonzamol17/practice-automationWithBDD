Feature: JavaScript Delays

  Scenario: Verify JavaScript Delay functionality
    Given the user is on the home page
    When the user navigates to the JavaScript Delays section
    Then the JavaScript Delay title should be "JavaScript Delays"
    And the user prints the JavaScript Delay title
    When the user starts the JavaScript Delay process
