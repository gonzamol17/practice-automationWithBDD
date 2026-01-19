Feature: Slider functionality

  Scenario: Verify slider initial value and change
    Given the user is on the home page
    When the user navigates to the Sliders section
    Then the slider initial value should be "25"
    When the user changes the slider value to "70"
    Then the slider value should be "70"

