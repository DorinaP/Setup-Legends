# 1. Setup Legends
Single Page Application (SPA) for exploring and managing development-related content with user interaction and dynamic data handling.
Focused on modular architecture, authentication, and clean client-side logic.

## 2. Overview
**Setup Legends** is a client-side web application that allows users to interact with structured content through a modern SPA interface.

### Users can:

* Browse available items (setups / resources / content)
* View detailed information
* Register and login
* Create new entries
* Edit and delete their own content

The project demonstrates a full **CRUD lifecycle**, combined with authentication and dynamic UI behavior.

## 3. Tech Stack
* JavaScript (ES6+)
* page.js (routing)
* lit-html (templating)
* REST API (SoftUni local server)
* HTML & CSS

## 4. Application Structure
```
src/
  api/        → data layer (requests)
  views/      → UI pages
  lib/        → external libraries
  utils/      → helpers & session logic
  app.js      → routing & initialization
```

## 5. Authentication
The application supports:

* User registration
* Login
* Logout

### Behavior:

* Session data is stored in `sessionStorage`
* Navigation updates dynamically
* Authenticated users unlock additional actions

## 6. Features

### - Home Page
* Publicly accessible
* Entry point to the application

### - Dashboard / Catalog
* Displays all available items
* Sorted dynamically (usually by creation date)
* Accessible to all users

### - Create Item
Available only for logged-in users.

**Typical fields:**
* Title / Name
* Image URL
* Category / Type
* Description
On success → redirects to dashboard

### - Details Page
Displays full information about a selected item.

#### Conditional actions:
Guest - View only
Owner - Edit & Delete

### - Edit Item
* Only available to the creator
* Pre-filled form
* Validation before submission

### - Delete Item
* Requires confirmation
* Redirect after successful deletion

## 7. Core Logic

### - Authorization
* Token-based authentication
* Protected requests include `X-Authorization` header

### - Conditional Rendering
UI changes based on:

* Authentication state
* Ownership of content

### - Data Flow
* Fetch all items (catalog)
* Fetch single item (details)
* Create / update / delete operations

## 8. API Endpoints
### Users

* POST `/users/register`
* POST `/users/login`
* GET `/users/logout`

### Items (Generic Resource)

* GET `/data/items`
* POST `/data/items`
* GET `/data/items/:id`
* PUT `/data/items/:id`
* DELETE `/data/items/:id`

---
## 9. Key Implementation Highlights
* Modular SPA architecture
* Client-side routing
* Separation of concerns (API / UI / logic)
* Role-based UI behavior
* Clean handling of CRUD operations
  
## 10. Getting Started

### - install dependencies
npm install

### - start REST service
node server.js

### - run the application
npm start

## 11. Screenshots
### - guest view
  * home view
  <p>
    <img src="https://github.com/user-attachments/assets/80247461-d412-4443-869b-aa45a30bc278" width="48%" />
  </p>

  * setup showcases view
  <p>
    <img src="https://github.com/user-attachments/assets/ed823974-3ae9-4b74-82c4-4768b9007784" width="48%" />
  </p>

  * details view
  <p>
    <img width="48%" alt="image" src="https://github.com/user-attachments/assets/b6bb8797-fd9a-4f42-9021-c3b9d8ff50a7" />
  </p>

  * login and register view
<p>
  <img src="https://github.com/user-attachments/assets/c0d1898e-d6c3-45a0-8e92-ae7dcc7cb16c" width="48%" />
  <img src="https://github.com/user-attachments/assets/ebabc59e-44c7-47c3-b17c-79c13253f27f" width="48%" />
</p>

### - user view
  * other game details view
     <p>
      <img width="48%" alt="image" src="https://github.com/user-attachments/assets/0f6f2f46-4bcd-4651-9a47-6741dffd5a5a" />
       <img width="48%" alt="image" src="https://github.com/user-attachments/assets/a7e6487d-0a71-4a2f-83d4-06ab1d8f894b" />
    </p>

  * my game details view
    <p>
      <img width="48%" alt="image" src="https://github.com/user-attachments/assets/fc31ebd7-7633-45c3-9f5c-4a2e43fa9710" />
    </p>

  * create view
    <p>
      <img width="48%" alt="image" src="https://github.com/user-attachments/assets/d740e560-7dc8-4cb3-b100-b9897d9debaf" />
    </p>






---
