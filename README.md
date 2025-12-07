# 📋 Interactive Job Application Form (Vanilla JS)

This project is a dynamic, user-friendly job application form built with **HTML**, **CSS**, and **Vanilla JavaScript**. 

The main goal of this project was not just to create a static form, but to master **DOM Manipulation**, **Event Listeners**, and **User Experience (UX)** best practices by implementing real-time validation and feedback.

## 🚀 Features

### 1. Smart Input Handling
-   **Auto-Capitalization:** Automatically capitalizes the first letter of the *Name* field as the user types (`input` event).
-   **Input Sanitization (Regex):** The *Last Name* field strictly prohibits numbers and special characters. It automatically cleans the input using Regex (`/[^a-zA-Z]/g`).
-   **Phone Number Cleaning:** Automatically removes non-numeric characters from the *Phone* input to ensure data consistency.

### 2. Logic & Validation
-   **Age Restriction:** Calculates age based on the birthdate. If the user is under 18, the input is cleared, and an alert is shown (`Date` object manipulation).
-   **Real-time Email Validation:** Checks for `@` and `.` symbols while typing. It provides visual feedback (Green/Red borders) instead of annoying alerts.
-   **Character Counter:** A dynamic character counter for the *Address/Message* text area. It calculates the remaining characters (limit: 250) and turns red when the limit is exceeded.

### 3. DOM Manipulation techniques
-   **Dynamic Element Creation:** The character counter label (`<small>`) is created entirely via JavaScript (`createElement`) and injected into the DOM using `parentNode.appendChild`.
-   **NodeList Iteration:** Handles multiple radio buttons (Gender selection) efficiently using `querySelectorAll` and `forEach` loops.

---

## 📚 Bug Diary & Key Learnings

Building this project involved overcoming several logic and syntax challenges. Here are the key lessons learned during development:

### 🧠 1. Data Types Matter (String vs. Date Object)
* **The Bug:** Tried to use `.getFullYear()` directly on `e.target.value`.
* **The Fix:** `const date = new Date(e.target.value);`
* **Lesson:** Input values are always **Strings**. They must be converted into **Objects** (like `new Date()`) before using specific methods.

### 🏗️ 2. DOM Architecture (Parent vs. Child)
* **The Bug:** Tried to append the character counter directly inside a `<textarea>`.
* **The Fix:** `TextArea.parentNode.appendChild(counterElement);`
* **Lesson:** Self-closing or text-only tags (like `textarea` or `input`) cannot have child elements. New elements must be appended to their **Parent Container** or inserted as siblings.

### ⚡ 3. UX: Alert vs. Visual Feedback
* **The realization:** Using `alert()` inside an `input` event stops the user every time they press a key.
* **The Fix:** Switched to changing `style.borderColor` (Green/Red).
* **Lesson:** Never interrupt the user flow. Passive visual cues are much better for User Experience than aggressive pop-ups.

### 🔍 4. Scope & Variables
* **The Bug:** Defined a variable inside an `if` block (`const InputBox...`) and tried to access it in the `else` block.
* **The Fix:** Moved the variable definition to the top of the function.
* **Lesson:** Block scope is real. Variables defined inside `{ }` cannot be seen from the outside.

---

## 🛠️ Technologies Used

* **HTML5** (Semantic structure)
* **CSS3** (Responsive design & Container Queries)
* **JavaScript (ES6+)** (Logic, DOM, Events)

## 🏃‍♂️ How to Run

1.  Clone this repository.
2.  Open `index.html` in your browser.
3.  Open the Console (F12) to see specific logs regarding the validation logic.

---

> *"Stop memorizing code, start understanding the algorithm."*