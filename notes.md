# CS 260 Notes

MODIFY This file represents what I have learned about web programming.

I love web programming

- [My startup](https://startup.cs260.click)
- [My simon](https://simon.cs260.click)

## Helpful links

- [Course instruction](https://github.com/webprogramming260)
- [Canvas](https://byu.instructure.com)
- [MDN](https://developer.mozilla.org)

## AWS

URL: https://sugarsantillan.com    ----> now secured :)
Server Address: http://44.205.198.203/
ssh -i ./cs260-key.pem ubuntu@44.205.198.203

I created an AWS EC2 instance using the CS 260 class AMI and connected to it using SSH. I also configured the security group to allow SSH, HTTP, and HTTPS traffic.
I then bought my name sugarsantillan.com through AWS Route 53. I created root and wildcard DNS A records pointing to my server’s public IP address.
I configured Caddy. I enabled automatic HTTPS certificate management and HTTP-to-HTTPS redirects. And finally I configured Caddy to forward startup requests to port 4000 and Simon requests to port 3000. Got everything to work. 

## HTML

I learned how HTML uses built-in elements and attributes to structure webpages. It is not used for color or scheme. CSS handles that part. HTML is just building the elements and structure of a webpage. I also learned how deployment scripts use SSH and SCP to connect to an AWS server, remove the previous website files, and upload the updated files using my .pem key.

## CSS

I learned how CSS controls the visual appearance of the HTML structure. I created a shared `main.css` file so that my different HTML pages can use the same styling instead of repeating CSS on every page.

I also learned how to use Tailwind CSS alongside my own CSS. Tailwind provides utility classes that make it easier to create layouts using Flexbox and Grid, while my `main.css` file handles most of the custom styling for the application.

I learned how responsive design allows the layout to change based on screen size. For example, my pricing page displays Loan Details, Pricing, and Eligible Lenders side-by-side on large screens, rearranges them on medium screens, and stacks them vertically on small screens.

Some CSS concepts I want to remember:

- `display: flex` is useful for arranging and aligning elements.
- `display: grid` is useful for creating responsive columns.
- `@media` can change styling based on screen size.
- `:hover`, `:focus`, `:checked`, and `:disabled` style different element states.
- `overflow-x: auto` prevents wide tables from overflowing the page on small screens.
- `#name` selects an ID, `.name` selects a class, and `body` is an element selector.


## React

React builds interactive user interfaces from reusable components. JSX lets a component describe the HTML-like structure it renders. Components can receive **props** from their parent and use **state** for data that changes over time; updating state causes React to render the updated interface.

React Router connects URL paths to page components. In this application, `/` displays Login, `/leads` displays Leads, and `/pricing` displays Pricing. Router links navigate between these views without loading a separate HTML page.

### Running the application locally

After cloning the repository and opening its folder in a terminal, install the dependencies and start the development server:

```sh
npm install
npm run dev
```

Vite serves the app locally and updates it during development. `npm run build` creates the production site in `dist/`, and `npm run preview` serves that build locally for checking.

`node_modules/` contains installed dependencies and can be recreated with `npm install`; it should not be committed. `.gitignore` keeps it and other generated or local-only files out of Git. The generated `dist/` folder is also ignored and can be recreated by running the build.


### React Components and Props

I learned how to break down a webpage into smaller reusable components instead of putting everything into one large file. For my startup, I created separate components for the Login, Leads, and Pricing pages. I also created shared components such as Navbar, Footer, PageLayout, FormInput, and AddLeadForm.

One thing I found useful was passing props into components. For example, I created a FormInput component that accepts different labels, input types, and placeholders. This allows me to reuse the same component for multiple fields instead of writing the same HTML structure repeatedly.

### React Hooks and State

I learned how to use the `useState` hook to store information that changes while the application is running.

For example, I used `useState` to control whether the Add Lead popup is visible:

```jsx
const [showAddLead, setShowAddLead] = useState(false);
```

When the user clicks the Add Lead button, the state changes to `true`, causing React to display the popup. When they close it, the state changes back to `false`.

I also used state to store leads temporarily. When a user fills out the form and clicks Save Lead, the new lead is added to an array.

```jsx
setLeads((previousLeads) => [...previousLeads, newLead]);
```

The `...` spread operator copies the existing array and adds the new lead. React then automatically updates the table without needing to refresh the page.

One limitation is that the leads are not permanently stored. Refreshing the page or navigating away from the Leads page resets the data because there is no database or local storage yet.

### Rendering Arrays with map()

I learned how React can display information dynamically using JavaScript arrays and the `map()` function.

Instead of manually creating a table row for every borrower, I can loop through the leads array and generate the rows automatically.

```jsx
{leads.map((lead) => (
  <tr key={lead.id}>
    <td>{lead.fullName}</td>
    <td>{lead.address}</td>
    <td>{lead.creditScore}</td>
  </tr>
))}
```

The `key` attribute helps React identify each row when information changes.

### React Forms

I learned how to use HTML forms inside React components. I created an Add Lead popup that collects borrower information such as their name, property address, credit score, loan type, and loan amount.

I used `FormData` to retrieve the values entered into the form and `event.preventDefault()` to prevent the browser from refreshing when the form is submitted.

The information is then passed from the AddLeadForm component to the Leads component using a function provided through props.

### React Router and Single-Page Applications

One thing I learned is that React applications don't need separate HTML files for every page. Previously, my startup used individual HTML files for Login, Leads, and Pricing.

Now React Router handles navigation between these pages using components.

I also learned that the `Link` component is used instead of traditional HTML links for internal navigation.

```jsx
<Link to="/pricing">View Pricing</Link>
```

This allows the application to navigate between pages without reloading the entire website.

### React Development and Debugging

One challenge I encountered while migrating my startup to React was maintaining the original CSS formatting. Some of the styling didn't work correctly after converting the HTML into JSX, particularly the Leads table.

I learned that reusable components can simplify the structure of an application, but it's important to make sure the existing CSS selectors still match the new components.

I also learned how to use `npm run build` to check whether the React application can be compiled for production.

I used AI tools to help create components, troubleshoot errors, and improve the CSS. I reviewed the changes and tested the application as I worked through the deliverable.

## Simon React Phase 2: Reactivity

- React useState manages data that changes in a component.
- React useEffect runs code after rendering and can clean up event listeners.
- Props allow parent components to pass data and functions to children.
- React re-renders components when their state changes.
- localStorage saves data, such as Simon scores, between browser sessions.
- The Simon game uses state to track button sequences and player progress.
- Vite builds React applications into production files.
- Deployed Simon React to AWS using deployReact.sh.



## React Reactivity

I learned how to use React's useState hook to store and update data in components. When state changes, React automatically updates the interface.
I used useEffect to save lead information to localStorage. This allows leads to remain available after refreshing the page.
I also learned how to use conditional rendering and JavaScript array methods such as map and filter to build an interactive lender eligibility matrix.
One important concept I learned is that calculated values, such as LTV and lender eligibility, do not need separate state variables. React can calculate them directly from existing state whenever the component renders.


## Startup Service

I learned how to build a backend using Node.js and Express.
I created API endpoints for registration, login, logout,
loan products, and lead management.
I used BCrypt to hash passwords and HTTP-only cookies
to authenticate users.
I connected React to the backend using fetch() and
integrated a third-party quote API.
Users and leads are temporarily stored in memory.
Persistent storage will be added in Startup DB.



## Startup DB

MongoDB Atlas now stores users and mortgage leads in the `startup` database on the existing cluster. Simon uses a separate database and was not modified. The connection module pings Atlas and creates indexes before Express starts listening, so the service cannot silently fall back to temporary arrays.

BCrypt hashes passwords; MongoDB never receives plaintext passwords. BCrypt accepts at most 72 UTF-8 bytes, so longer passwords are rejected rather than silently truncated. Login generates a random 256-bit token, stores its SHA-256 hash and expiry in MongoDB, and sends the token in an HTTP-only, SameSite cookie. Production adds Secure. Logout removes the stored hash, and login rotates the session. Authentication checks expiry on every protected request.

The lead owner comes from the authenticated user, never from submitted JSON. MongoDB queries always filter by owner, and `_id` is excluded from responses to preserve the frontend's existing `id` format. Lead records and authentication survive backend restarts.

`service/dbConfig.json` stays local with owner-only permissions and is ignored by Git. Generated `build/` packages and cookie jars are also ignored. Database credentials, raw driver errors, and connection URLs must never be logged. TLS certificate verification stays enabled.

Local verification on November 17, 2026 used fictional accounts and leads only. The opt-in integration test checks real Atlas persistence, user isolation, hashes, cookie flags, session invalidation/expiry, Vite proxy requests, and restart behavior, then cleans up its records and processes. The production frontend build passed. No Git commits, pushes, or AWS deployment were performed. See README.md for commands and remaining submission steps.



## Startup Service

I learned how to build a backend using Node.js and Express. I created API endpoints for user registration, login, logout, loan products, and mortgage lead management.

React communicates with the backend using `fetch()`. The application also retrieves programming quotes from a third-party API.

## What changed with Startup DB

Originally, users and leads were stored temporarily in memory. This meant data could disappear when the backend restarted.

MongoDB Atlas now stores user accounts and mortgage leads permanently. React retrieves the information through authenticated API requests.

I also learned how database indexes work, how BCrypt protects passwords, and how HTTP-only cookies can be used for authentication.

The Leads dashboard now supports creating and deleting records, searching, filtering, sorting, analytics, and CSV exports.

The most important lesson was understanding how the frontend, backend, and database work together to create a persistent web application.


## WebSocket

- WebSocket provides persistent, bidirectional communication between clients and servers.
- Unlike HTTP, WebSocket allows the server to send information without waiting for a client request.
- The WebSocket connection begins with an HTTP upgrade handshake.
- The `ws` package provides WebSocket functionality in Node.js.
- WebSocket can share the same HTTP server as Express.
- PeerProxy broadcasts messages to connected clients while excluding the original sender.
- Ping and pong messages verify that connections are still active.
- JSON.stringify() serializes messages, and JSON.parse() converts them back into JavaScript objects.
- Vite requires a WebSocket proxy with `ws: true` during development.
- Chrome DevTools provides a WebSocket message inspector under the Network tab.
- Production applications should use WSS for encrypted WebSocket communication.

### Simon WebSocket

I configured and deployed Simon WebSocket to my AWS EC2 instance. I also upgraded the MongoDB driver and resolved all reported npm dependency vulnerabilities.

Production URL: https://simon.sugarsantillan.com