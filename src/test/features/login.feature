@smoke
Feature: Haritha_08-07-2026 Login Functionality

  Scenario Outline: Login validation with multiple credentials
    Given the user is on the Demo Web Shop login page
    When the user clicks the Login link
    And the user enters the email "<email>"
    And the user enters the password "<password>"
    And the user clicks the Log in button
    Then the message "<message>" should be displayed

    Examples:
      | email               | password | message                                                    |
      | haritha11@gmail.com | haritha  |                                                            |
      | haritha@gmail.com   | haritha  | The credentials provided are incorrect                     |
      | haritha11@gmail.com | hari     | The credentials provided are incorrect                     |
      |                     |          | No customer account found                                  |
      |                     | haritha  | No customer account found                                  |
      | haritha11@gmail.com |          | Login was unsuccessful. Please correct the errors and try again. |