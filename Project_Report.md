# Automated Login Testing System Using Playwright

## Project Overview

This project is an automated login testing system developed using Playwright and JavaScript. 

The main goal of the project is to automate the testing process of a login page by validating different login scenarios such as valid login, invalid login, empty fields, and incorrect credentials.

The system uses Playwright for browser automation and follows the Page Object Model (POM) design pattern for better code organization and maintainability.

---

## Project Objectives

- Automate login functionality testing
- Reduce manual testing effort
- Validate multiple login scenarios
- Generate automated test reports
- Learn modern automation testing tools and frameworks

---

## Technologies Used

- Playwright
- JavaScript
- Node.js
- Visual Studio Code
- HTML
- CSS

---

## Project Structure

- pages/
  - login.html
  - loginPage.js

- tests/
  - login.spec.js

- playwright-report/
- test-results/

---

## Features Tested

- Valid login
- Invalid password
- Empty email field
- Empty password field
- Empty email and password fields

---

## Test Credentials

Email: admin@test.com

Password: 123456


---

## Findings

During the project development, automated testing helped identify validation issues quickly and reduced repetitive manual testing work.

The Playwright framework provided fast browser automation and accurate test execution. The Page Object Model structure improved code readability and maintainability.

The generated HTML report made it easier to analyze test execution results.

---

## Challenges Faced

- Understanding Playwright setup for the first time
- Creating and organizing project folders properly
- Learning Page Object Model structure
- Handling file paths for local HTML testing
- Debugging blank browser screen issues
- Understanding Playwright Inspector and report generation

---

## Solutions Applied

- Used Playwright documentation and debugging tools
- Organized files into pages and tests folders
- Used proper selectors for automation
- Verified HTML file paths carefully
- Used Playwright Inspector for step-by-step execution

---

## Conclusion

This project successfully automated login functionality testing using Playwright.

The system can validate multiple login scenarios automatically and generate execution reports efficiently.

The project improved understanding of browser automation, Playwright framework usage, test case design, and automation project structure.

---

## Future Improvements

- Add screenshot capturing for failed tests
- Add cross-browser testing
- Integrate CI/CD pipeline using GitHub Actions
- Connect with real websites and APIs
- Add data-driven testing support
- Add advanced reporting dashboards

---

## GitHub Repository

GitHub repository link will be added here after uploading the project to GitHub.

---

## Author

Name: Afrina Amir

Project: Automated Login Testing System Using Playwright
## GitHub Repository

https://github.com/AFRINA5/automated-login-testing-system-playwright

## Manual Test Cases

| Test Case ID | Scenario | Input | Expected Result | Status |
|--------------|----------|-------|----------------|--------|
| TC-01 | Valid Login | admin@test.com / 123456 | Login successful | Passed |
| TC-02 | Invalid Password | admin@test.com / wrong123 | Invalid credentials message | Passed |
| TC-03 | Empty Email | Empty email / 123456 | Email is required message | Passed |
| TC-04 | Empty Password | admin@test.com / Empty password | Password is required message | Passed |
| TC-05 | Empty Fields | Empty email / Empty password | Required field validation message | Passed |