IXOpilot Test Automation Project
This project contains automated E2E tests for the IXOpilot web application using Playwright and JavaScript.

Prerequisites
Node.js (v18 or higher)

NPM (comes with Node.js)

How to Run the Tests
Clone/Unzip the project folder.

Open the terminal in the project directory.

Install dependencies:

Bash
npm install
Install Playwright Browsers:

Bash
npx playwright install
Run all tests:

Bash
npx playwright test
Show HTML report:

Bash
npx playwright show-report
Implementation Details
The project follows a modular structure to ensure maintainability:

functions/: Contains reusable logic like login and fillAircraft data forms. This reduces code duplication.

tests/: Contains the actual test scenarios (Create and Delete aircraft).

Page Object Pattern (Partial): Logic for interacting with specific components is separated from the test flow.

Code Description
create_aircraft.spec.js: Navigates to the Aircraft section, fills in the mandatory fields using a helper function, and verifies the success message and the presence of the new record.

delete_aircraft.spec.js: Logs in, selects a specific aircraft record, and performs a deletion with a confirmation step.