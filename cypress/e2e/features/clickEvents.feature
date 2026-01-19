Feature: Click Events
  As a user
  I want to click different animal buttons
  So that I can see the correct sound displayed

  Scenario Outline: Display correct sound for each animal
    Given I open the application
    When I navigate to the Click Events page
    And I select the animal "<animal>"
    Then I should see the sound "<sound>"

  Examples:
    | animal | sound |
    | Cat    | Meow! |
    | Pig    | Oink! |
    | Dog    | Woof! |
    | Cow    | Moo!  |