 🧮 Vanilla JS & PHP Calculator

A sleek, lightweight, and fully functional web calculator built from scratch using HTML5, CSS3, JavaScript, and PHP. 

This project was built to master DOM manipulation, event handling, state/logic parsing, and server-side deployment without relying on heavy frameworks.

🔗 **[Live Demo](http://mycalculator-app.infinityfreeapp.com)**



✨ Features

* **Dynamic Math Parser:** Parses and evaluates calculations from a string input.
* **Chained Operations:** Allows you to continuously chain math operations (e.g., `5 + 5` -> `10` -> `+ 2` -> `12`).
* **Dry & Modular Code:** Utilizes dynamic helper functions to bind event listeners rather than repeating code for all 10 digit buttons.
* **Smart UI Safety:** Prevents double-operator inputs (like `5 + * 3`) and protects the UI from breaking if you hit equals on a trailing operator.
* **Insta-Clear:** Full reset functionality with a dedicated Clear button.
* **PHP-Backed Hosting:** Deployed on a live Apache/PHP server environment.



 🛠️ Tech Stack

* **Frontend:** HTML5, CSS3, JavaScript (ES6+)
* **Backend & Hosting:** PHP, InfinityFree (Apache Server)



💡 What I Learned

Every developer has to build a calculator, but doing it *right* is harder than it looks! During this build, I learned how to:
1. **Manage State Effectively:** Transitioning from treating inputs as raw DOM values to managing a reliable string representation (`decision`) that mirrors the UI.
2. **Apply the DRY Principle:** Refactored multiple individual number click events into a single, scalable event handler mapping.
3. **Handle Edge Cases:** Figured out how to safely handle math parsing logic, avoiding infinite loops and breaking conditions when a user hits the operator or equals buttons in an unexpected order.
4. **Deploy to a Production Server:** Moved the project from a local environment to a live PHP-configured server using FTP and directory management.



🚀 How to Run Locally

1. Clone this repository:
   ```bash
   git clone [https://github.com/IsamEltawil/Calculator.git](https://github.com/IsamEltawil/Calculator.git)
