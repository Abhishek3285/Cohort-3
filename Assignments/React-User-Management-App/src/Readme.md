# React User Management App

A React-based User Management Application built to practice and understand core React concepts, form handling, validation, and component communication.

## 🚀 About the Project

This project is a single-page React application where users can add their profile information through a form and display it in user cards on the home page.

Each user card displays profile details, including a profile image, full name, email address, and mobile number. Users can also update or delete their profiles.

The main objective of this project was to gain practical experience with React component architecture, state management, props, and form validation using React Hook Form.

## 🛠️ Technologies Used

- React.js
- JavaScript (ES6+)
- Tailwind CSS
- React Hook Form
- HTML5

## ✨ Features

- Single-page application.
- Responsive UI styled with Tailwind CSS.
- Reusable React components.
- Add new user profiles.
- Display user information through user cards.
- Update existing user profiles.
- Delete user profiles.
- Form validation with React Hook Form.
- Required field validation.
- Email validation.
- Regex pattern validation.
- Display validation error messages.
- Reset form fields after submission.

## 🧠 React Concepts Implemented

### 1. Component-Based Architecture

Created separate components such as:

- Navbar
- User Cards
- Form Component
- Home Page

### 2. State Lifting

Used the `useState` hook in the parent component and passed the state and its updating function to child components to manage and share user data.

### 3. Props & Prop Drilling

Used props to pass data and functions between components and implemented prop drilling to make parent state accessible to nested child components.

### 4. React Hook Form

Implemented React Hook Form to manage form inputs and validation using:

- `register()` – Register form inputs.
- `handleSubmit()` – Handle form submission.
- `formState.errors` – Display validation errors.
- `reset()` – Reset form fields.
- `pattern` – Apply regex-based validation.

### 5. Form Validation

Implemented multiple validation rules:

- Required field validation.
- Email format validation.
- Regular expression (Regex) validation.
- Input validation with appropriate error messages.

### 6. Tailwind CSS

Used utility-first CSS classes to create a clean, responsive, and structured user interface.

## 📂 Main Components

| Component  | Responsibility                        |
| ---------- | ------------------------------------- |
| Navbar     | Navigation section                    |
| Home       | Main application page                 |
| Form       | Collect and validate user information |
| User Cards | Display user profile information      |

## 📚 What I Learned

Through this project, I improved my understanding of:

- React component architecture.
- Managing state with `useState`.
- Sharing data between components.
- State lifting and prop drilling.
- Handling forms using React Hook Form.
- Implementing regex-based validation.
- Creating reusable components.
- Styling applications using Tailwind CSS.
- Managing user interactions through React.

## 🎯 Project Goal

To strengthen my React fundamentals by building a practical application and understanding how different React concepts work together in a real-world development scenario.

---

**Built with ❤️ while learning React.js.**
