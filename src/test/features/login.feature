@smoke
Feature: Haritha_08-07-2026 Login Functionality

  Scenario Outline: Login validation with multiple credentials
    Given the user is on the Demo Web Shop login page
    When the user clicks the Login link
    And the user enters the email "<email>"
    And the user enters the password "<password>"
    And the user clicks the Log in button
    Then the login result should be "<result>"
    And the message "<message>" should be displayed

    Examples:
      | email                  |password    | result  | message                |
      | haritha11@gmail.com    | haritha    | success |                                   |
      | haritha@gmail.com      | haritha    | fail | The credentials provided are incorrect                     |
      | haritha11@gmail.com    | hari       | fail| The credentials provided are incorrect                     |
      |                        |            | fail| No customer account found                                  |
      |                        | haritha    | fail | No customer account found                                  |
      | haritha11@gmail.com    |            | fail | Login was unsuccessful. Please correct the errors and try again. |