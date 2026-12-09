# Mortgage - Underwriting Matrix

Developed by Sugar Santillan for BYU CS 260.

- [Live Application](https://startup.sugarsantillan.com)
- [GitHub Repository](https://github.com/sugar-s-santillan/startup)
- [Simon Application](https://simon.sugarsantillan.com)
- [My Notes](notes.md)

## Purpose

The purpose of this application is to improve an existing webpage within the company portal I work with. The portal is currently used to manage mortgage leads and active mortgage loans. When a loan officer selects a lead, they can access that lead's profile, which contains information collected through a third-party advertising company.

The existing lead profile also includes a pricing calculator that was intended to help loan officers estimate potential loan terms. However, mortgage pricing depends on too many variables for a simple calculator to accurately account for.

My goal is to replace this portion of the webpage with an underwriting guideline matrix. One of the biggest challenges loan officers face is determining which lenders a borrower may qualify with before attempting to price the loan.

The guideline matrix uses information about the borrower and loan to identify lenders whose requirements are not met. It consolidates important lender guidelines into one location, allowing loan officers to quickly compare available options.

Ultimately, this improvement is intended to make the qualification and pricing process faster, simpler, and more organized.

> AI was used to revise and summarize the Purpose section.

## Elevator Pitch

This project improves an existing mortgage lead portal by replacing an ineffective pricing calculator with an underwriting guideline matrix that helps loan officers quickly determine which lenders a borrower may qualify with.

Instead of searching through lender guidelines or relying on trial and error, loan officers have important qualification criteria consolidated in one place.

The return on investment comes primarily from saving time, reducing qualification errors, and helping loan officers move leads through the mortgage process more efficiently. It also serves as a learning tool, allowing newer loan officers to understand why borrowers qualify or do not qualify for certain loan products.

If this application helps one loan officer close one additional loan per year, it will have already been worth developing.

> AI was used to revise and summarize the Elevator Pitch section.

## Design

### Figma Design

[View Figma Design](images/Screenshot%202026-09-08%20at%208.57.32 AM.png)

### Original Hand-Drawn Design

[View Hand-Drawn Outline](images/IMG_6722.HEIC)

The Figma design was created based on our existing webpage. My goal was to expand the webpage by adding an underwriting guideline matrix that uses borrower information and eligibility criteria to identify lenders that may be appropriate for a loan.

The hand-drawn outline served as an initial rough draft before developing the more detailed Figma design.

> AI was used to revise and summarize the Design section.

## Key Features

- User registration, login, and logout.
- Secure, persistent user authentication.
- Mortgage lead creation and deletion.
- User-specific mortgage lead storage.
- Lead searching, sorting, and filtering.
- Dashboard statistics and loan volume calculations.
- CSV export of mortgage leads.
- Borrower and property information.
- Interactive loan-to-value calculations.
- Underwriting guideline matrix.
- Automatic lender eligibility evaluation.
- Explanations for lender disqualification.
- Real-time lead synchronization through WebSocket.
- Live connection status and activity notifications.
- Responsive desktop and mobile layouts.

The lender matrix demonstrates qualification logic using sample lender guidelines. It is not intended to provide actual mortgage pricing or final underwriting decisions.

## Technologies

| Technology | Implementation |
| --- | --- |
| HTML | Provides the structure of the application through semantic HTML and JSX. |
| CSS | Provides styling, responsive layouts, tables, forms, and visual indicators. |
| Tailwind CSS | Provides utility classes for layout and responsive design. |
| JavaScript | Handles application logic, calculations, validation, and interactivity. |
| React | Provides reusable components, state management, hooks, and routing. |
| Vite | Provides the development server, API proxy, WebSocket proxy, and production bundling. |
| Node.js | Runs the backend JavaScript application. |
| Express | Provides HTTP API endpoints and serves the production frontend. |
| MongoDB Atlas | Stores user accounts, authentication sessions, and mortgage leads. |
| BCrypt | Securely hashes user passwords. |
| WebSocket | Provides real-time lead synchronization and activity notifications. |
| Third-party API | Retrieves programming quotes displayed in the application. |
| AWS EC2 | Hosts the production application. |
| Caddy | Provides reverse proxying and HTTPS support. |
| PM2 | Manages the production Node.js process. |
| GitHub | Provides version control and source code management. |

## 🚀 Specification Deliverable

- [x] I completed the prerequisites for this deliverable (Git commit requirement).
- [x] Proper use of Markdown.
- [x] A concise and compelling elevator pitch.
- [x] Description of key features.
- [x] Description of how each required technology will be used, including the third-party API and WebSocket.
- [x] Rough sketches and design references for the application.

## 🚀 AWS Deliverable

- [x] **Rented EC2 server** - Created an AWS EC2 instance using the CS 260 AMI.
- [x] **Leased domain name** - Registered sugarsantillan.com through AWS Route 53.
- [x] **Server accessible** - Configured DNS records, Caddy, HTTPS certificates, and reverse proxying.

Domain: https://sugarsantillan.com

## 🚀 HTML Deliverable

- [x] I completed the prerequisites for this deliverable (Simon deployed, GitHub link, Git commits).
- [x] **HTML pages** - Created Login, Leads, and Pricing pages.
- [x] **Proper HTML element usage** - Used semantic elements, forms, tables, headers, and navigation.
- [x] **Links** - Added navigation and GitHub repository links.
- [x] **Text** - Added descriptive application content and borrower information.
- [x] **Third-party API placeholder** - Included a placeholder for external information.
- [x] **Images** - Included application images and design references.
- [x] **Login placeholder** - Created the initial login interface.
- [x] **DB data placeholder** - Created sample borrower and mortgage lead information.
- [x] **WebSocket placeholder** - Included a placeholder for real-time updates.

## 🚀 CSS Deliverable

- [x] I completed the prerequisites for this deliverable (Simon deployed, GitHub link, Git commits).

- [x] **Visually appealing colors and layout** - Created a consistent professional design across the Login, Leads, and Pricing pages using cards, styled forms, navigation, tables, buttons, and responsive containers.

- [x] **Use of a CSS framework** - Added Tailwind CSS and used utility classes for layout, Flexbox, Grid, spacing, and responsive behavior.

- [x] **All visual elements styled using CSS** - Created a shared `main.css` stylesheet that styles application elements.

- [x] **Responsive to window resizing** - Used Flexbox and CSS Grid throughout the application. The pricing page adapts between desktop, tablet, and mobile layouts.

- [x] **Use of an imported font** - Imported the Inter font from Google Fonts.

- [x] **Different types of selectors** - Used element, class, ID, and pseudo selectors, including `:hover`, `:focus`, `:checked`, and `:disabled`.

## 🚀 React Part 1: Routing Deliverable

- [x] I completed the prerequisites for this deliverable (Simon deployed, GitHub link, Git commits).

- [x] **Bundled using Vite** - Converted the original HTML application into a React application using Vite.

- [x] **Components** - Created reusable React components for Login, Leads, Pricing, Navbar, Footer, PageLayout, FormInput, and AddLeadForm.

- [x] **Router** - Implemented React Router to navigate between application pages without reloading the entire website.

### Application Routes

| Route | Page |
| --- | --- |
| `/` | Login and registration |
| `/leads` | Mortgage leads dashboard |
| `/pricing` | Underwriting guideline matrix |

## 🚀 React Part 2: Reactivity Deliverable

- [x] I completed the prerequisites for this deliverable (Simon deployed, GitHub link, Git commits).

- [x] **All functionality implemented or mocked out** - Implemented an initial mock login system, lead creation, searching, persistent localStorage data, and an interactive underwriting guideline matrix.

- [x] **Hooks** - Used `useState`, `useEffect`, and other React functionality to manage application data and dynamically update the interface.

The original mock authentication and localStorage implementation were subsequently replaced with Express and MongoDB Atlas.

The underwriting matrix evaluates sample lender requirements based on property value, loan amount, credit score, LTV, loan purpose, loan product, and property type.

## 🚀 Service Deliverable

- [x] I completed the prerequisites for this deliverable (Simon deployed, GitHub link, Git commits).

- [x] **Node.js/Express HTTP service** - Created an Express backend that handles authentication and mortgage lead management.

- [x] **Static middleware for frontend** - Configured Express to serve the production React application.

- [x] **Calls to third-party endpoints** - Integrated an external programming quote API.

- [x] **Backend service endpoints** - Implemented REST API endpoints for authentication, loan products, and mortgage leads.

- [x] **Frontend calls service endpoints** - React communicates with the backend using `fetch()`.

- [x] **Registration, login, logout, and restricted endpoints** - Implemented user authentication and protected routes.

- [x] **Uses BCrypt to hash passwords** - Passwords are hashed before being stored.

## 🚀 DB Deliverable

For this deliverable, I integrated MongoDB Atlas into the mortgage application.

- [x] **Stores application data in MongoDB** - Mortgage leads are stored in the `startup.leads` collection and remain available after refreshing the page or restarting the backend.

- [x] **Stores user credentials in MongoDB** - Registered users are stored in the `startup.users` collection. Passwords are hashed using BCrypt.

- [x] **Authentication and sessions** - Login creates an HTTP-only cookie, and MongoDB stores a hashed session token with an expiration date.

- [x] **User-specific data** - Each lead belongs to an authenticated owner. Database queries filter records by owner to prevent unauthorized access.

- [x] **Frontend integration** - React retrieves persistent data through the Express API instead of localStorage.

- [x] **Lead management improvements** - Added validation, deletion, searching, sorting, filtering, dashboard statistics, and CSV export.

- [x] **Database configuration security** - MongoDB credentials are stored in `service/dbConfig.json`, which is excluded from Git.

### MongoDB Structure

Database: `startup`

| Collection | Purpose |
| --- | --- |
| `users` | Stores email addresses, BCrypt password hashes, and authentication sessions. |
| `leads` | Stores mortgage leads associated with authenticated users. |

### Database Security

- Passwords are hashed using BCrypt.
- Session tokens are hashed using SHA-256 before being stored.
- Authentication cookies are HTTP-only and SameSite.
- Production authentication cookies use the Secure attribute.
- Sessions expire after seven days.
- Login rotates the existing session token.
- Lead ownership is determined by the authenticated user.
- Database credentials are excluded from version control.
- TLS certificate verification remains enabled.
- Database indexes support uniqueness and efficient record retrieval.

## 🚀 WebSocket Deliverable

For this deliverable, I implemented real-time synchronization of mortgage leads across connected browser tabs.

- [x] **Backend listens for WebSocket connections** - Created a WebSocket server using the `ws` package that shares the existing Express HTTP server through the `/ws` endpoint.

- [x] **Frontend makes WebSocket connections** - Created a reusable React hook that establishes WebSocket connections, receives messages, and automatically reconnects when connections are interrupted.

- [x] **Data sent over WebSocket connections** - The backend broadcasts events whenever mortgage leads are successfully created or deleted in MongoDB.

- [x] **WebSocket data displayed** - The Leads dashboard displays connection status and activity notifications. Incoming events trigger synchronization of the leads table and dashboard statistics.

- [x] **Application functionality implemented** - WebSocket events are connected to actual database operations rather than mocked data. Connections are authenticated, and notifications are restricted to the account that owns the corresponding leads.

- [ ] **Final prerequisites and production verification** - Confirm final Git commits, production WebSocket connectivity, and end-to-end functionality after deployment.

### WebSocket Features

- Real-time lead creation notifications.
- Real-time lead deletion notifications.
- Automatic synchronization across browser tabs.
- Live connection status indicators.
- Automatic reconnection with backoff.
- Ping/pong heartbeat monitoring.
- Authentication using existing session cookies.
- Account-specific event broadcasting.
- Session validation for connected clients.
- Protection against stale synchronization responses.
- Duplicate submission prevention.
- Connection cleanup when leaving the dashboard.
- Automatic selection of WS or WSS.
- Vite WebSocket proxy configuration.

### WebSocket Events

| Event | Description |
| --- | --- |
| `connected` | Indicates that an authenticated WebSocket connection has been established. |
| `leadCreated` | Indicates that a new mortgage lead has been saved. |
| `leadDeleted` | Indicates that an existing mortgage lead has been deleted. |

### Example WebSocket Message

```json
{
  "type": "leadCreated",
  "message": "A new lead was added to your pipeline",
  "timestamp": "2026-12-09T04:00:00.000Z"
}
```

WebSocket notifications do not contain sensitive borrower information. When a notification arrives, the frontend retrieves the latest authorized lead records through the Express API.

MongoDB remains the single source of truth for application data.

## Application Architecture

```mermaid
flowchart TD
    A[React Frontend] <-->|HTTP and WebSocket| B[Express Backend]
    B <-->|Database Queries| C[MongoDB Atlas]
    A -->|HTTP Request| D[Third-Party Quote API]
    E[Caddy Reverse Proxy] <-->|HTTPS and WSS| A
    E <--> B
```

### HTTP API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/health` | Check backend health. |
| GET | `/api/products` | Retrieve available loan products. |
| POST | `/api/auth/create` | Register a new user. |
| POST | `/api/auth/login` | Authenticate a user. |
| DELETE | `/api/auth/logout` | Log out. |
| GET | `/api/auth/me` | Retrieve the authenticated user. |
| GET | `/api/leads` | Retrieve the current user's leads. |
| POST | `/api/leads` | Create a mortgage lead. |
| DELETE | `/api/leads/:id` | Delete an owned mortgage lead. |

### WebSocket Endpoint

| Protocol | Endpoint |
| --- | --- |
| Development | `ws://localhost:5173/ws` |
| Production | `wss://startup.sugarsantillan.com/ws` |

## Running Locally

### Requirements

- Node.js 22 or compatible version.
- npm.
- MongoDB Atlas account and database configuration.

### Install Dependencies

```bash
npm install
npm install --prefix service
```

### Configure MongoDB

Create `service/dbConfig.json` using the structure provided in `service/dbConfig.json.example`.

Provide valid MongoDB Atlas credentials and ensure the development computer is authorized through Atlas Network Access.

Never commit database credentials to GitHub.

### Start the Backend

```bash
cd service
npm start
```

The backend runs on port 4000.

### Start the Frontend

In a separate terminal, from the repository root:

```bash
npm run dev
```

Open:

http://localhost:5173

Vite forwards HTTP requests through `/api` and WebSocket connections through `/ws` to the backend.

## Testing

### Production Build

```bash
npm run build
```

### Backend Tests

```bash
npm test --prefix service
```

### Live MongoDB Integration Tests

```bash
npm run test:db --prefix service
```

The live MongoDB tests require valid Atlas credentials and network access. Stop manually running backend processes before executing these tests.

### WebSocket Verification

The latest WebSocket review included five focused automated tests covering:

- WebSocket authentication.
- Account isolation.
- Event broadcasting.
- Automatic reconnection.
- Stale synchronization responses.
- Vite WebSocket proxying.

All five focused tests passed. The production build and Git diff checks also passed.

Three opt-in Atlas tests were skipped during the latest review. Live production Caddy and WSS verification remains pending.

### Manual Verification

To verify real-time functionality:

1. Log in to the application.
2. Open the Leads dashboard in two browser tabs.
3. Confirm that both tabs display an active WebSocket connection.
4. Create a fictional mortgage lead in one tab.
5. Verify that the lead appears in the other tab automatically.
6. Delete the lead and verify that both dashboards update.
7. Verify that a separate account cannot receive another user's lead events.
8. Interrupt the backend connection and verify automatic reconnection.

## Deployment

The application is hosted on AWS EC2 using Caddy and PM2.

### Deploy Startup

From the repository root:

```bash
bash deployService.sh -k ../cs260-key.pem -h sugarsantillan.com -s startup
```

The deployment script builds the React frontend, packages the backend, uploads the application to AWS, installs production dependencies, and restarts the PM2 service.

### Production URLs

- Startup: https://startup.sugarsantillan.com
- Simon: https://simon.sugarsantillan.com
- GitHub: https://github.com/sugar-s-santillan/startup

## Future Improvements

- Integration with actual lender underwriting guidelines.
- Additional loan products and qualification criteria.
- Lead editing functionality.
- More detailed borrower profiles.
- Advanced loan qualification calculations.
- Role-based access control.
- Shared team workspaces.
- Additional real-time activity notifications.
- Authentication rate limiting.
- Pagination for larger lead datasets.

## AI Usage

AI tools were used throughout the development process to assist with code generation, debugging, documentation, design improvements, and automated testing.

The project provided practical experience with frontend development, backend services, database integration, authentication, deployment, and real-time communication.