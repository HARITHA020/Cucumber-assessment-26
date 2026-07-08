@regression
Feature: Haritha_08-07-2026 Register Functionality in DemoWebshop

Scenario: Register with valid credentials
Given User on the register page
When User select gender
When User enter the FirstName,LastName,email,password,confirm password
When User click the Register button
Then user should see the successful register message

