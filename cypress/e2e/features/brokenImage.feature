Feature: Verificar imágenes rotas

  Scenario: Validar que la página Broken Images muestra 2 imágenes rotas
    Given I am on the home page
    When I click the Broken Images
    Then 2 broken images should be detected