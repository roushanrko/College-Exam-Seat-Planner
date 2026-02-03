# College Exam Seat Planner

A simple, single-page web application that helps allocate classrooms for exams using the **minimum number of rooms** while **preferring lower-floor classrooms first**.

Built with plain **HTML, CSS, and JavaScript** – no backend or build tools required.

---

## Features

- **Add Classroom**
  - Enter `roomId`, `capacity`, `floorNo`, and whether it is `nearWashroom`.
  - Validates:
    - Room ID is required and unique.
    - Capacity is a positive number.
    - Floor number is 0 or higher.

- **View All Classrooms**
  - Displays all classrooms in a table.
  - Sorted by **floor number (ascending)**, then by **room ID**.

- **Allocate Exam Seats**
  - Input: `totalStudents`.
  - Uses a greedy allocation strategy:
    1. Sort classrooms by **floorNo ascending** (lower floors first).
    2. For rooms on the same floor, sort by **capacity descending** (larger rooms first) to reduce the number of rooms used.
    3. Pick rooms in that order until total capacity ≥ totalStudents.
  - Output:
    - If enough seats:
      - List of allocated rooms with room ID, floor, near-washroom flag, and capacity.
      - Summary with:
        - total students,
        - number of rooms used,
        - total capacity,
        - unused seats.
    - If capacity is insufficient:
      - Shows the required message: **“Not enough seats available”** and displays the maximum available seats.
    - If no classrooms exist:
      - Prompts the user to add classrooms first.

---

## How to Run

1. Ensure these files are in the same folder:
   - `index.html`
   - `style.css`
   - `script.js`
   - `README.md` (this file)
2. Open `index.html` in any modern web browser (Chrome, Edge, Firefox, etc.).  
   - On Windows, you can simply double-click `index.html`.
3. Use the UI:
   - **Add Classroom** section to add room details.
   - **All Classrooms** table to verify entries.
   - **Allocate Exam** section to enter total students and see allocation in the output panel.

No installation, compilation, or internet connection is required.

---

## Notes for Evaluation / Viva

- **Data Model**
  - `roomId` (string, unique)
  - `capacity` (number)
  - `floorNo` (number, 0 = ground floor)
  - `nearWashroom` (boolean)

- **Greedy Strategy Rationale**
  - We must:
    - Prefer **lower floors**.
    - Use the **minimum number of rooms**.
  - Sorting by `floorNo` ascending guarantees lower floors are chosen first.
  - Within each floor, choosing larger rooms first (capacity descending) tends to minimize the room count because each chosen room contributes as many seats as possible before moving on.

This README can be shown along with the app as documentation of requirements, design choices, and how to run the project.

