RIX --- Spending Analyzer
Understand your spending. Make informed decisions.
RIX is a personal-finance prototype focused on helping users organize transaction information and understand their spending through clear summaries, category-based analysis, and visual insights.
Live website: https://rix.base44.app
Project name: RIX --- Spending Analyzer
Development platform: Base44
Project status: Prototype
Important: RIX is presented as a prototype. Features and integrations should only be described as working when they have been implemented and tested in the deployed version. This README does not claim that RIX currently connects to bank accounts or processes real UPI payments.
Payment capture happens on the backend, so the client secret is never exposed in the browser.
License
Released under the MIT License, an OSI-approved open source license.
Table of Contents
About the Project
Problem Statement
Project Goals
Core Feature Areas
Design Approach
How It Works
Technology and Development
Privacy and Security
Current Scope and Limitations
Future Improvements
Live Demo
Project Credits
About the Project
Digital payments make everyday transactions convenient, but reviewing a long transaction history does not always make it easy to understand spending habits. RIX is designed to make that information easier to interpret.
The project brings transaction organization and spending analysis into a single experience. Its goal is to help users review where their money goes, understand category-wise expenses, and make more informed day-to-day decisions.
Problem Statement
People may make frequent digital transactions but still have difficulty: - Understanding how much they spend over a selected period. - Identifying the categories that contribute most to their expenses. - Reviewing transaction records in an organized way. - Comparing actual spending with a planned budget. - Recognizing changes and recurring patterns in their spending.
RIX explores how a clear dashboard and useful analysis can make these tasks easier.
Project Goals
Present financial activity in a simple, readable interface.
Organize transaction records into meaningful categories.
Summarize spending over useful time periods.
Use charts and visual summaries to communicate spending patterns.
Support better budgeting and financial awareness.
Treat financial information with care and transparency.
Core Feature Areas
The following describes the intended feature areas of RIX. Before submission, make sure each item matches what is actually available in the live prototype.
Feature area                        Purpose
Dashboard                           Give users an at-a-glance view of available financial summaries and recent activity.
Transaction history                 Present transaction records in an organized format.
Spending categories                 Group expenses into categories such as food, travel, shopping, and bills.
Spending analytics                  Show category breakdowns and spending trends using visual summaries.
Budget tracking                     Help users compare recorded expenses with planned limits, where implemented.
Spending insights                   Highlight useful observations based on the transaction data available to the app.
Demo/sample data                    Allow users to explore the prototype without implying that sample records are real transactions.
Design Approach
RIX uses a minimal, modern and technology-focused visual direction.
Brand colours
Deep Black --- #050505
Neon Red --- #F32E35
Indigo --- #4E50DE
Silver --- #C0C0C0
Design principles
Clarity: Make important totals and summaries easy to find.
Consistency: Use a consistent visual language across screens.
Simplicity: Avoid unnecessary complexity in financial information.
Responsive design: Aim for a usable experience across mobile and desktop screens.
Visual communication: Use charts and category summaries where they make information easier to understand.
How It Works
At a high level, the intended user journey is:
Open the RIX website.
Explore the dashboard and available financial summaries.
Review the transaction information available in the prototype.
View category-wise spending and visual analysis.
Use available budget or insight features to reflect on spending patterns.
The exact workflow depends on the functionality enabled in the current deployed version.
Technology and Development
RIX was developed using Base44 as its application-building platform.
The exact underlying frontend framework, backend services, database, authentication implementation, and integrations should be documented from the actual Base44 project configuration. They are intentionally not guessed in this README.
Development approach
Define the problem and intended user experience.
Plan the dashboard and main feature areas.
Build the prototype using Base44.
Configure the available data and application behaviour.
Test the deployed experience and correct issues.
Document implemented features and remaining limitations.
Privacy and Security
Financial applications should handle user information responsibly. RIX follows these principles as design goals:
Request only information needed for the prototype's features.
Keep credentials and private configuration values out of public client-side code.
Use appropriate authentication and access controls where account features are enabled.
Validate user-provided information.
Clearly identify sample or demonstration data.
Never ask users to enter or share UPI PINs, OTPs, banking passwords, or card security codes in RIX.
Any real-money payment capability requires an authorized payment provider and appropriate verification. A demonstration screen or sample transaction must not be represented as a completed real payment.
Current Scope and Limitations
RIX is a prototype. The live website should be treated according to the features that are currently implemented and tested.
Unless these integrations have been separately completed and verified, do not assume that the prototype provides: - Live bank-account synchronization. - Production UPI transfers or real-money payment processing. - Automatic access to bank statements. - Guaranteed fraud detection or financial recommendations.
Spending insights are only as complete and accurate as the data available to the application.
Future Improvements
Potential future development areas include: - Secure, consent-based transaction data import where supported. - Integration with an authorized payment provider for eligible payment workflows. - More detailed monthly and yearly spending reports. - Recurring-expense identification. - Custom budget alerts and savings-goal tracking. - Improved accessibility and localization. - Expanded privacy controls and security testing.
Live Demo
Visit the deployed RIX prototype:
https://rix.base44.app
Project Credits
Project: RIX --- Spending Analyzer
Platform: Base44
Live URL: https://rix.base44.app tested end to end in the free PayPal sandbox.
How RIX uses PayPal and AI
The hackathon requirement is to integrate the PayPal developer platform (free sandbox) together with an AI tool. RIX does both.
PayPal developer platform (sandbox)
Tool
What it does in RIX
Creates and captures payment orders so users can complete payments inside RIX
Sandbox accounts (business and personal)
Lets every payment be tested with fake money, with no real funds moved
All PayPal calls use the sandbox environment. No live credentials are used anywhere.
AI
Tool
What it does in RIX
Base44 built-in AI (LLM integration, InvokeLLM)
Categorizes transactions, writes spending insights, answers questions in the chat assistant, and produces forecasts and anomaly flags
The AI receives the user's transaction, budget and goal data as context and returns structured results (categories, insights, flags) that the app displays.
Other tools and platforms
Base44 — app builder and hosting: front end, data entities, authentication and backend functions.
No optional sponsor tools (APIMatic, Postman/Astro, Render) are used.
Setup instructions
Prerequisites
A Base44 account
1. Get the code
git clone https://github.com/<your-username>/rix-spending-analyzer.git
cd rix-spending-analyzer
2. Create PayPal sandbox credentials
Sign in at https://developer.paypal.com and open Apps & Credentials.
Switch to Sandbox, then choose Create App.
Copy the Client ID and Secret.
Open Testing Tools → Sandbox Accounts and note the generated personal (buyer) account. You will use it to test payments.
3. Configure environment variables
Copy the example file and fill in your sandbox values:
cp .env.example .env
In Base44, add the same three values as environment variables or secrets in your app's settings so backend functions can read them. Never commit .env.
4. Run the app
Import or recreate the project in Base44 and publish it.
The Base44 AI integration is built in, so no AI API key is needed.
Open the app and sign in.
5. Test the PayPal flow
Start a payment in the app.
When the PayPal window opens, sign in with the sandbox personal account from step 2.
Approve the payment. You should see a successful capture, and the sandbox business account balance changes in the PayPal developer dashboard.
Security notes
Sandbox credentials only. Do not use live PayPal credentials with this project.
Secrets live in environment variables, never in source control.
Payment capture happens on the backend, so the client secret is never exposed in the browser.
License
Released under the MIT License, an OSI-approved open source license.