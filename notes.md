# CS 260 Notes

This file represents what I have learned about web programming throughout CS 260.

I love web programming.

- [My Startup](https://startup.sugarsantillan.com)
- [My Simon](https://simon.sugarsantillan.com)
- [My GitHub Repository](https://github.com/sugar-s-santillan/startup)

## Helpful Links

- [Course Instruction](https://github.com/webprogramming260)
- [Canvas](https://byu.instructure.com)
- [MDN](https://developer.mozilla.org)
- [React Documentation](https://react.dev)
- [Express Documentation](https://expressjs.com)
- [MongoDB Documentation](https://www.mongodb.com/docs/)
- [Vite Documentation](https://vite.dev)

## AWS

Domain: https://sugarsantillan.com

I created an AWS EC2 instance using the CS 260 class AMI and connected to it using SSH. I configured the security group to allow SSH, HTTP, and HTTPS traffic.

I registered sugarsantillan.com through AWS Route 53 and created root and wildcard DNS A records pointing to my server's public IP address.

I configured Caddy to automatically manage HTTPS certificates, redirect HTTP traffic to HTTPS, and forward requests to the appropriate backend services.

- Startup runs on port 4000.
- Simon runs on port 3000.
- Caddy handles incoming HTTPS traffic.
- PM2 keeps Node.js services running in production.

### Connecting to AWS

```bash
ssh -i ./cs260-key.pem ubuntu@sugarsantillan.com
```

### Useful Server Commands

```bash
pm2 list
pm2 logs startup
pm2 restart startup
node --version
npm --version
```

### Deployment

I learned how deployment scripts use SSH and SCP to connect to a remote server, package application files, upload them, install dependencies, and restart backend services.

The `.pem` key authenticates the SSH connection and should never be committed to GitHub.

## HTML

I learned how HTML uses built-in elements and attributes to structure webpages.

HTML defines the content and structure of a webpage, while CSS controls its visual appearance and JavaScript provides interactivity.

Some important HTML elements include:

- `header` for introductory content.
- `nav` for navigation.
- `main` for primary page content.
- `section` for related content.
- `form` for user input.
- `table` for structured information.
- `footer` for supporting information.

Semantic HTML makes webpages easier to understand, maintain, and navigate.

## CSS

I learned how CSS controls the visual appearance of HTML.

I created a shared `main.css` file so that different pages could reuse the same styling instead of repeating CSS.

I also learned how to use Tailwind CSS alongside custom CSS. Tailwind provides utility classes that make it easier to create layouts using Flexbox and Grid.

My pricing page displays loan details and lender information differently depending on screen size.

### Important CSS Concepts

- `display: flex` arranges and aligns elements.
- `display: grid` creates structured layouts and responsive columns.
- `@media` changes styling based on screen size.
- `:hover`, `:focus`, `:checked`, and `:disabled` style different element states.
- `overflow-x: auto` prevents wide tables from overflowing smaller screens.
- `#name` selects an ID.
- `.name` selects a class.
- `body` selects an HTML element.

### Responsive Design

Responsive design allows a webpage to adapt to different screen sizes.

Instead of building separate desktop and mobile applications, CSS can rearrange the same elements depending on the available space.

## JavaScript

JavaScript provides interactivity and application logic.

I learned how to use:

- Variables and constants.
- Functions and arrow functions.
- Arrays and objects.
- Conditional statements.
- Array methods.
- Asynchronous functions.
- Promises.
- Event handlers.
- JSON serialization.

### Arrow Functions

```javascript
const calculateLTV = (loanAmount, propertyValue) => {
  return (loanAmount / propertyValue) * 100;
};
```

Arrow functions provide a concise way to define functions.

### Array Methods

```javascript
const eligibleLenders = lenders.filter(
  (lender) => creditScore >= lender.minimumCreditScore
);
```

The `filter()` method creates a new array containing elements that meet a condition.

Other useful array methods include:

- `map()` transforms elements.
- `find()` retrieves the first matching element.
- `reduce()` combines elements into a single result.
- `sort()` changes the ordering of elements.

### Asynchronous JavaScript

```javascript
async function loadLeads() {
  const response = await fetch('/api/leads');
  const leads = await response.json();
  return leads;
}
```

The `async` and `await` keywords make asynchronous operations easier to read and manage.

## React

React builds interactive user interfaces using reusable components.

JSX allows components to describe HTML-like structures inside JavaScript.

Components receive information through props and manage changing information through state.

Updating state causes React to render the updated interface.

### Running React Locally

```bash
npm install
npm run dev
```

Vite serves the application locally and automatically updates it during development.

```bash
npm run build
```

This creates the production frontend in the `dist/` directory.

The `node_modules/` and `dist/` directories can be recreated and should not be committed to Git.

### React Components and Props

I learned how to break a webpage into smaller reusable components instead of placing everything in one large file.

For my startup, I created individual components for:

- Login.
- Leads.
- Pricing.
- Navbar.
- Footer.
- PageLayout.
- FormInput.
- AddLeadForm.

Props allow information and functions to be passed from parent components to child components.

For example, my FormInput component accepts different labels, input types, and placeholders.

This allows the same component to be reused across multiple forms.

### React Hooks and State

I learned how to use `useState` to store information that changes while an application is running.

```jsx
const [showAddLead, setShowAddLead] = useState(false);
```

When the user clicks the Add Lead button, the state changes to true and React displays the popup.

I also used state to store lead information.

```jsx
setLeads((previousLeads) => [
  ...previousLeads,
  newLead,
]);
```

The spread operator copies the existing array and adds the new lead.

React then updates the interface without refreshing the entire page.

Initially, leads were stored temporarily in React state. I later added localStorage and eventually replaced it with MongoDB Atlas.

### useEffect

The `useEffect` hook allows React components to perform side effects.

Examples include:

- Fetching information from an API.
- Saving information to localStorage.
- Registering event listeners.
- Establishing WebSocket connections.
- Cleaning up network connections.

An effect can return a cleanup function that runs when the component unmounts or when its dependencies change.

### useMemo

The `useMemo` hook can be used to calculate derived values based on existing state.

I used this concept for dashboard statistics, filtering, sorting, and loan calculations.

Calculated information does not always need to be stored in separate state variables.

### Rendering Arrays with map()

React can dynamically generate interface elements from JavaScript arrays.

```jsx
{leads.map((lead) => (
  <tr key={lead.id}>
    <td>{lead.fullName}</td>
    <td>{lead.address}</td>
    <td>{lead.creditScore}</td>
  </tr>
))}
```

The `key` attribute helps React identify individual elements when information changes.

### React Forms

I created an Add Lead popup that collects borrower information, including:

- Borrower name.
- Property address.
- Credit score.
- Loan type.
- Loan amount.

I used `FormData` to retrieve values entered into forms and `event.preventDefault()` to prevent the browser from refreshing when a form is submitted.

The information is passed between components using functions provided through props.

### React Router

React applications do not need separate HTML files for every page.

React Router handles navigation between page components.

My startup uses the following routes:

| Route | Page |
| --- | --- |
| `/` | Login |
| `/leads` | Leads |
| `/pricing` | Pricing |

The `Link` component provides navigation without reloading the entire application.

```jsx
<Link to="/pricing">View Pricing</Link>
```

### React Development and Debugging

One challenge I encountered while migrating my startup to React was maintaining the original CSS formatting.

Some CSS selectors no longer matched after converting HTML into JSX.

I learned that reusable components simplify application structure, but existing styles must still match the rendered elements.

I also learned how to use browser Developer Tools and production builds to identify problems.

## Simon React: Reactivity

While completing Simon React, I learned:

- `useState` manages changing component data.
- `useEffect` performs side effects and cleans up listeners.
- Props pass information and functions between components.
- React re-renders components when state changes.
- localStorage preserves information between browser sessions.
- Simon uses state to track game sequences and player progress.
- Vite builds React applications for production.
- Deployment scripts upload production files to AWS.

## Startup React: Reactivity

I used React state to manage borrower information, authentication, loan scenarios, and application forms.

Initially, I used localStorage to preserve mortgage leads after refreshing the page.

I also created an interactive underwriting guideline matrix using conditional rendering and JavaScript array methods.

The matrix evaluates sample lender eligibility based on information such as:

- Credit score.
- Property value.
- Loan amount.
- Loan-to-value ratio.
- Loan purpose.
- Loan product.
- Property type.

One important lesson was that calculated values, such as LTV and lender eligibility, can be derived directly from existing application state.

## Node.js

Node.js allows JavaScript to run outside a web browser.

This makes it possible to use JavaScript for backend development, database operations, authentication, and network communication.

### npm

npm manages JavaScript dependencies and application scripts.

```bash
npm install
npm install express
npm install ws
npm start
```

The `package.json` file defines dependencies, scripts, and application information.

The `package-lock.json` file records dependency versions to help reproduce installations.

### Debugging Node.js

I learned how to use VS Code to debug Node.js applications.

Breakpoints allow execution to pause at specific lines so that variables, function calls, and application behavior can be inspected.

## HTTP

HTTP provides communication between clients and servers through a request-response model.

The client sends a request, and the server returns a response.

### Common HTTP Methods

| Method | Purpose |
| --- | --- |
| GET | Retrieve information. |
| POST | Create information. |
| PUT | Replace information. |
| PATCH | Update information. |
| DELETE | Remove information. |

### Common HTTP Status Codes

| Status | Meaning |
| --- | --- |
| 200 | Successful request. |
| 201 | Resource created. |
| 204 | Successful request without response content. |
| 400 | Invalid request. |
| 401 | Authentication required. |
| 403 | Access forbidden. |
| 404 | Resource not found. |
| 500 | Internal server error. |

## Express

Express is a Node.js framework that simplifies the creation of HTTP servers and API endpoints.

```javascript
import express from 'express';

const app = express();

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.listen(4000);
```

Express provides routing, middleware, request handling, and response handling.

### Middleware

Middleware executes during the request-response process.

```javascript
app.use(express.json());
```

This middleware parses incoming JSON request bodies.

Middleware can also be used for authentication, cookie parsing, static file serving, and error handling.

## Startup Service

I created an Express backend for my mortgage application.

The backend provides API endpoints for:

- User registration.
- Login.
- Logout.
- Authentication verification.
- Loan products.
- Mortgage lead management.

React communicates with the backend using `fetch()`.

I also integrated a third-party programming quote API.

Initially, users and leads were stored temporarily in memory. Restarting the backend caused that information to disappear.

I later replaced the temporary storage with MongoDB Atlas.

## Authentication

I learned how authentication allows a server to identify users and protect restricted information.

### BCrypt

BCrypt hashes passwords before they are stored.

```javascript
const passwordHash = await bcrypt.hash(password, 10);
```

Passwords should never be stored in plaintext.

During login, BCrypt compares the submitted password against the stored hash.

BCrypt accepts a maximum of 72 UTF-8 bytes, so my application rejects longer passwords rather than silently truncating them.

### Authentication Cookies

My application uses HTTP-only cookies to store authentication tokens.

HTTP-only cookies cannot be accessed through ordinary browser JavaScript.

The application also uses:

- SameSite cookies to restrict cross-site cookie usage.
- Secure cookies in production.
- Randomly generated session tokens.
- Hashed session tokens in MongoDB.
- Seven-day session expiration.

A new login replaces the previous session token.

Logout invalidates the stored session.

### Protected Routes

Protected API endpoints verify the user's session before returning restricted information.

The frontend also checks authentication before displaying protected application pages.

Backend authentication remains necessary because frontend restrictions alone do not prevent unauthorized API requests.

## MongoDB

MongoDB is a document-oriented database.

Instead of storing information in relational tables, MongoDB stores documents in collections.

Documents contain fields and values similar to JavaScript objects.

### MongoDB Atlas

MongoDB Atlas provides a hosted MongoDB database.

I learned how to configure:

- Database users.
- Network access.
- Connection credentials.
- Database collections.
- Database indexes.
- Secure database connections.

Database credentials should never be committed to GitHub.

## Startup DB

I integrated MongoDB Atlas into my mortgage application.

The startup uses its own database named `startup`.

Simon uses a separate database on the same cluster.

### Collections

| Collection | Purpose |
| --- | --- |
| `users` | Stores registered users and authentication sessions. |
| `leads` | Stores mortgage leads. |

### Database Persistence

MongoDB allows information to remain available after refreshing the webpage or restarting the backend.

React retrieves lead information through authenticated HTTP API requests.

The database is the application's single source of truth.

### Data Ownership

Each mortgage lead belongs to an authenticated user.

The backend determines the owner from the authenticated session instead of trusting ownership information submitted by the frontend.

Database queries filter records by owner.

This prevents users from accessing or deleting another user's leads.

### Database Indexes

I learned that indexes improve database lookup performance and can enforce uniqueness.

My application uses indexes for:

- Unique email addresses.
- Unique lead IDs.
- Session token lookups.
- Lead ownership queries.

### Database Configuration

MongoDB credentials are stored in:

```text
service/dbConfig.json
```

This file is excluded from Git.

TLS certificate verification remains enabled.

The application verifies the database connection and creates necessary indexes before accepting HTTP requests.

### Lead Management

The Leads dashboard supports:

- Creating mortgage leads.
- Deleting mortgage leads.
- Searching.
- Filtering.
- Sorting.
- Dashboard statistics.
- CSV exports.

The most important lesson was understanding how the frontend, backend, and database work together to create a persistent web application.

## WebSocket

WebSocket provides persistent, bidirectional communication between clients and servers.

Unlike HTTP, WebSocket allows a server to send information without waiting for a new client request.

### HTTP vs. WebSocket

| HTTP | WebSocket |
| --- | --- |
| Request-response communication. | Persistent communication. |
| Client initiates requests. | Either side can send messages. |
| Each operation uses an HTTP request. | Multiple messages share an established connection. |
| Useful for retrieving and modifying resources. | Useful for real-time notifications and synchronization. |

### WebSocket Handshake

A WebSocket connection begins with an HTTP upgrade request.

If the server accepts the request, it responds with:

```text
101 Switching Protocols
```

The connection then remains open for WebSocket communication.

### WebSocket Protocols

- `ws://` provides standard WebSocket communication.
- `wss://` provides encrypted WebSocket communication using TLS.

Production applications should use WSS.

### WebSocket in the Browser

```javascript
const protocol =
  window.location.protocol === 'https:' ? 'wss:' : 'ws:';

const socket = new WebSocket(
  `${protocol}//${window.location.host}/ws`
);

socket.onmessage = (event) => {
  console.log(JSON.parse(event.data));
};
```

The browser provides a built-in WebSocket API.

### WebSocket in Node.js

The `ws` package provides WebSocket functionality for Node.js.

```bash
npm install ws
```

A WebSocket server can share the same HTTP server as Express.

This allows an application to provide HTTP endpoints and real-time communication without running separate backend services.

### WebSocket Events

Important WebSocket events include:

- `open` when a connection is established.
- `message` when information is received.
- `close` when a connection ends.
- `error` when a connection encounters a problem.

### JSON Messages

JavaScript objects can be converted into JSON strings before transmission.

```javascript
socket.send(JSON.stringify({
  type: 'leadCreated',
  message: 'A new lead was added',
}));
```

The receiving client uses `JSON.parse()` to convert the message back into a JavaScript object.

### Ping and Pong

Ping and pong messages allow the server to determine whether clients are still connected.

If a client stops responding, the server can terminate the inactive connection.

This prevents inactive connections from accumulating unnecessarily.

### WebSocket Debugging

Chrome Developer Tools provides a WebSocket inspector.

To inspect messages:

1. Open Developer Tools.
2. Navigate to Network.
3. Select the WS filter.
4. Select the WebSocket connection.
5. Inspect the Messages tab.

This allows developers to verify that messages are being sent and received correctly.

## Simon WebSocket

I configured and deployed Simon WebSocket to my AWS EC2 instance.

Simon uses WebSocket to notify connected players when game activity occurs.

I learned how the PeerProxy implementation broadcasts messages to connected clients and excludes the original sender.

I also upgraded the MongoDB driver and resolved reported npm dependency vulnerabilities.

Production URL:

https://simon.sugarsantillan.com

## Startup WebSocket

I integrated WebSocket communication into my existing React and Express mortgage application.

The purpose of this implementation is to synchronize mortgage leads across connected browser tabs.

When a mortgage lead is created or deleted, the backend sends a notification to connected clients belonging to the same account.

React receives the notification and retrieves the latest authorized records through the HTTP API.

The leads table and dashboard statistics then update automatically.

### Backend Implementation

I created a WebSocket server in:

```text
service/peerProxy.js
```

The WebSocket server shares the existing Express HTTP server.

It handles:

- Connection upgrades.
- Session authentication.
- Account-specific broadcasting.
- Connection heartbeat monitoring.
- Inactive connection termination.
- Session validation.
- Connection cleanup.

### WebSocket Authentication

WebSocket connections use the application's existing authentication cookies.

Before accepting a connection, the backend verifies the session token against MongoDB.

Each connection is associated with the authenticated account.

Notifications are only sent to clients belonging to the appropriate account.

This is especially important for a mortgage application because borrower information should not be shared with unauthorized users.

### WebSocket Broadcasting

The backend sends notifications when database operations successfully complete.

The application uses three primary event types:

| Event | Purpose |
| --- | --- |
| `connected` | Confirms that the connection is established. |
| `leadCreated` | Indicates that a lead was created. |
| `leadDeleted` | Indicates that a lead was deleted. |

WebSocket messages do not contain sensitive borrower information.

Instead, they notify the frontend that it should retrieve updated information from the protected API.

### React WebSocket Hook

I created a reusable React hook in:

```text
src/hooks/useWebSocket.js
```

The hook manages:

- Establishing WebSocket connections.
- Receiving messages.
- Tracking connection status.
- Automatically reconnecting.
- Reconnection backoff.
- Cleaning up connections.

Using a custom hook separates WebSocket connection logic from the dashboard interface.

### Dashboard Synchronization

The Leads dashboard responds to WebSocket notifications by retrieving updated mortgage leads.

Because dashboard statistics are calculated from the leads state, the table and statistics update together.

This allows the application to synchronize across browser tabs without manually refreshing the webpage.

### Vite WebSocket Proxy

During local development, the frontend runs on port 5173 and the backend runs on port 4000.

Vite forwards WebSocket connections to the backend.

```javascript
'/ws': {
  target: 'ws://localhost:4000',
  ws: true,
}
```

The `ws: true` option enables WebSocket proxying.

In production, Caddy handles reverse proxying and encrypted WSS connections.

### WebSocket Debugging and Improvements

One issue I encountered was that the Leads component was not calling the WebSocket hook.

Although the backend and hook had been implemented, the dashboard never established the connection.

I also identified potential synchronization issues caused by competing HTTP requests.

With assistance from Codex, I corrected the hook integration and improved:

- Cancellable synchronization requests.
- Duplicate submission prevention.
- Reconnection backoff.
- Connection cleanup.
- Heartbeat overlap prevention.
- Protection against stale responses.

This taught me that implementing a feature is not enough. Every part of the application must be connected correctly, and asynchronous operations must be coordinated.

### WebSocket Testing

The latest review passed five focused automated tests covering authentication, account isolation, broadcasting, reconnection, stale responses, and Vite proxying.

The production build and Git diff checks also passed.

Three opt-in Atlas tests were skipped during this review.

Final production verification requires deploying the application and confirming that WSS connections and real-time synchronization work through Caddy.

## Git and GitHub

Git provides version control for application development.

I learned how to create meaningful commits, review changes, and push updates to GitHub.

### Common Git Commands

```bash
git status
git diff
git add .
git commit -m "Describe changes"
git push
git pull
git log --oneline
```

### Branches

Branches allow developers to work on features independently without immediately changing the main branch.

```bash
git switch -c feature/websocket
```

After reviewing and testing changes, branches can be merged into the main branch.

### Gitignore

The `.gitignore` file prevents generated files and sensitive information from being committed.

Examples include:

```text
node_modules/
dist/
build/
service/dbConfig.json
*.pem
```

## Application Testing

Throughout this course, I learned the importance of testing applications before deployment.

Testing can include:

- Verifying API endpoints.
- Testing authentication.
- Testing database persistence.
- Checking account isolation.
- Inspecting WebSocket messages.
- Running automated tests.
- Building production files.
- Testing responsive layouts.
- Verifying deployed functionality.

### Useful Commands

```bash
npm run build
npm test --prefix service
npm run test:db --prefix service
git diff --check
```

A successful production build confirms that the frontend can be compiled, but it does not guarantee that every application feature works correctly.

Manual testing and production verification remain important.

## Final Application Architecture

My startup now combines several technologies into a full-stack web application.

```mermaid
flowchart TD
    A[React Frontend] <-->|HTTP Requests| B[Express Backend]
    A <-->|WebSocket Events| B
    B <-->|Database Operations| C[MongoDB Atlas]
    A --> D[Third-Party API]
    E[AWS and Caddy] <--> B
```

React handles the user interface.

Express handles application logic, authentication, and API endpoints.

MongoDB stores persistent information.

WebSocket provides real-time notifications and synchronization.

AWS hosts the application, Caddy provides HTTPS and reverse proxying, and PM2 manages the backend process.

## Final Reflection

Throughout CS 260, I learned how to develop a full-stack web application from its initial design through production deployment.

I started with basic HTML and CSS, then introduced JavaScript, React, backend services, authentication, database integration, and WebSocket communication.

One of the most valuable lessons was understanding how these technologies work together rather than viewing them as independent tools.

My startup also gave me an opportunity to apply course concepts to a real business problem involving mortgage lead management and underwriting qualification.

I used AI tools throughout the course to assist with development, debugging, documentation, and testing. This helped me understand unfamiliar technologies and identify problems more efficiently.

The project has provided a foundation that I can continue building upon in future software development projects.