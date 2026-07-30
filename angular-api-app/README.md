# Angular 22 API Client Application

## Overview

This project is a client-side web application developed using Angular 22. 
The main purpose of this application is to demonstrate my understanding of Angular concepts such as routing, API integration using HttpClient, Angular services, and reactive forms with validation.

The application contains multiple pages where users can navigate between sections, view data retrieved from a public API, and submit feedback through a validated form.

---

## Features

The application includes the following features:

- A Home page with an introduction to the project.
- An API Data page that retrieves and displays data from a public API.
- A Feedback page with a reactive form.
- Client-side navigation using Angular Router.
- API communication using Angular HttpClient and services.
- Form validation with user-friendly error messages.

---

## Technologies Used

The project was developed using:

- Angular 22
- TypeScript
- Standalone Components
- Angular Router
- Angular HttpClient
- Reactive Forms
- HTML
- CSS

---

## Public API Used

For the API Data page, I used the JSONPlaceholder public API:

https://jsonplaceholder.typicode.com/posts

The application fetches post data from the API and displays the information dynamically on the page.

---

## Installation

To run this project locally, first install all required dependencies.

Open the project folder in the terminal and run:

```bash
npm install
```

---

## Running the Application

After installing the dependencies, start the Angular development server:

```bash
ng serve
```

Open the browser and visit:

```
http://localhost:4200/
```

The application will load and can be tested locally.

---

## Project Structure

The main application files include:

- `src/app/home`  
  Contains the Home page component.

- `src/app/api-data`  
  Contains the API Data page component for displaying API responses.

- `src/app/feedback`  
  Contains the reactive feedback form with validation.

- `src/app/services/api.service.ts`  
  Contains the service responsible for handling API requests.

- `src/app/app.routes.ts`  
  Contains Angular routing configuration.

---

## Build for Deployment

To create a production build, run:

```bash
ng build
```

The generated production files will be available inside the `dist` folder.

---

## Deployment

The application was deployed using Netlify.

Deployment steps:

1. Created a production build using Angular CLI.
2. Connected the GitHub repository with Netlify.
3. Configured the build settings.
4. Published the application online.

The deployed application is available through the public Netlify URL.

---

## GitHub Submission

The complete Angular 22 project has been uploaded to GitHub.

The repository contains:

- Angular source code
- Components
- Services
- Routing configuration
- README documentation

