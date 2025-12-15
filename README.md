Automation Assignment – UI & API Testing
About This Project

This project is created as part of an automation testing assignment.
It demonstrates UI automation and API automation using Playwright with TypeScript for the Automation Anywhere Community Edition application.

The project is written in a simple and structured way, following the Page Object Model (POM) so that it is easy to understand, maintain, and extend.

What Is Covered
UI Automation

Login to the application

Create a Message Box Task

Create a Form with:

Text input field

File upload option

Validate:

UI element visibility

User interactions

Successful save and confirmation messages

API Automation

Create a Learning Instance using API

Validate:

Status code
Response data (ID, name, status)
Successful creation
Tools & Technologies Used
Playwright
TypeScript
Page Object Model (POM)
npm

Git & GitHub

Project Structure
pages/        → Page Object classes  
tests/ui/     → UI test cases  
tests/api/    → API test cases  
test-data/    → Files used for upload testing  

How to Run the Project
1. Install dependencies
npm install
npx playwright install

2. Set credentials

Create a .env file using .env.example and add:

USERNAME=your_username
PASSWORD=your_password
TOKEN=your_api_token

3. Run tests
npm run test

Why This Project

To practice real-world automation testing
To understand UI + API testing in one framework
To follow industry-standard automation practices
To prepare for interviews and job assignments

Notes

Credentials are not hardcoded for security reasons
UI selectors may change if the application UI is updated
The framework is easy to extend for more test cases