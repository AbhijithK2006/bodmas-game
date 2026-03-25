# BODMAS Defuser Game

A fast-paced, educational puzzle game that tests your knowledge of the BODMAS rule (Brackets, Orders, Division/Multiplication, Addition/Subtraction).

## Overview
Players act as scientists defusing a math-based explosive laboratory test. The ordnance is presented as a glowing circuit board of numbers (nodes) and math operators (wires).

To defuse the explosive correctly, you must **click the operators in strict BODMAS sequence**. 
- Correctly clicking an operator merges the numbers and earns points.
- Incorrectly clicking an operator results in a time penalty (-10 seconds) and a Defusal Strike.
- 3 Strikes or running out of time results in Game Over.
- Complete 4 levels to unlock **HARDCORE MODE**!

## Technologies
- **HTML5 & CSS3:** For the responsive, high-tech "Light Lab Theme" and animations.
- **Vanilla JavaScript:** Powers the BODMAS parsing engine, scoring, and timer mechanics.
- **PHP:** Simple session handling to track user progression across levels.

## How to Play Locally
1. Clone or copy this repository into your local web server's root directory (e.g., `htdocs` for XAMPP).
2. Start your PHP web server.
3. Open a browser and navigate to `http://localhost/bodmas-game/index.php`.
4. Click **INITIATE_TEST** and defuse the math!
