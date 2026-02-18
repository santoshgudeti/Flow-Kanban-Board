📌 Product Requirements Document (PRD)
Product Name: Flow – Kanban Task Board
1. 📖 Product Overview

Flow is a lightweight, fully client-side Kanban-style task management application built using React 18+ and TypeScript.

The application allows users to:

Create tasks

Move tasks across workflow stages

Delete tasks

Persist board state in localStorage

The purpose of this product is to demonstrate:

Complex local state management

Clean UI interactions

Reliable client-side persistence

Strong TypeScript data modeling

No external APIs will be used.

2. 🎯 Product Objectives

Demonstrate advanced local state transitions.

Ensure smooth UI interactions without glitches.

Implement reliable localStorage persistence.

Maintain clean, professional UI using Tailwind CSS.

Handle all edge cases gracefully.

3. 👥 Target Users

Developers evaluating state management skills.

Hiring teams reviewing frontend capability.

Users needing a minimal offline task tracker.

4. 🧱 Functional Requirements
4.1 Column Layout

The board must contain exactly three fixed columns:

To Do

In Progress

Done

Each column:

Displays tasks belonging to that status.

Shows a placeholder when empty:

“No tasks in this column”

4.2 Task Model

Each task must contain:

interface Task {
  id: string;
  title: string;
  description: string;
  status: ColumnType;
  createdAt: number;
}

type ColumnType = "todo" | "inprogress" | "done";

4.3 Task Management

Users must be able to:

✅ Create Task

Input fields:

Title (required)

Description (required)

Validation:

No blank submissions

Trim whitespace

On success:

Task appears in “To Do”

Input fields reset

🔄 Move Task

Two allowed implementations:

Option A (Minimum Requirement):

“Move” button

Moves task forward:

To Do → In Progress → Done

Option B (Advanced):

Drag-and-Drop

Using dnd-kit (preferred)

Or react-beautiful-dnd

Must:

Instantly update UI

Avoid flicker/glitch

Update localStorage immediately

❌ Delete Task

Delete icon/button on each task

Immediate removal from state

Persist deletion in localStorage

4.4 Data Persistence

Use localStorage

Save tasks on every state change

Load tasks on initial app mount

Implementation strategy:

useEffect(() => {
  localStorage.setItem("flow_tasks", JSON.stringify(state));
}, [state]);

useEffect(() => {
  const saved = localStorage.getItem("flow_tasks");
  if (saved) dispatch({ type: "INITIALIZE", payload: JSON.parse(saved) });
}, []);

4.5 Empty States

If a column has zero tasks:

Show:

No tasks in this column


Styled with:

Muted text

Center alignment

Slight opacity

5. 🏗 Technical Requirements
5.1 Tech Stack
Layer	Technology
Framework	React 18+
Language	TypeScript
Styling	Tailwind CSS
State	useReducer (preferred)
Storage	localStorage
DnD (Optional)	dnd-kit
5.2 State Management

Must demonstrate:

Clear state transitions

Predictable reducer logic

No mutation of state

Example reducer structure:

type Action =
  | { type: "ADD_TASK"; payload: Task }
  | { type: "MOVE_TASK"; payload: { id: string; status: ColumnType } }
  | { type: "DELETE_TASK"; payload: string }
  | { type: "INITIALIZE"; payload: Task[] };


Reducer must:

Be pure

Avoid nested mutation

Return new objects

6. 🧠 Data Structure Design
Option A (Recommended – Flat Array)
Task[]


Filter by status inside each column.

Pros:

Simpler logic

Easier persistence

Easier drag-and-drop

Option B (Advanced – Column Map)
{
  todo: Task[];
  inprogress: Task[];
  done: Task[];
}


Pros:

Faster column access
Cons:

More complex move logic

Recommended: Flat array for clarity.

7. 🎨 UI/UX Requirements
Layout

Responsive grid (3 columns on desktop)

Stack columns vertically on mobile

Clean card-based design

Task Card

Rounded corners

Shadow

Hover elevation

Clear typography hierarchy

Interaction Feedback

Button hover states

Smooth transitions

Disabled submit on invalid input

Keyboard accessible

8. ⚠ Edge Cases
Scenario	Expected Behavior
Blank title	Show validation error
Blank description	Show validation error
Rapid clicks on Move	No duplication
Delete while moving	No crash
localStorage corrupted	Fallback to empty state
9. 🔍 Evaluation Mapping
State Integrity

Instant column updates

No visual lag

Data Structure

Clean reducer

Efficient updates

Minimal re-renders

UI Polish

Consistent spacing

Hover effects

Accessible buttons

Edge Cases

Validation handling

Safe localStorage parsing

No app crashes

10. 🚀 Deployment Requirements

Public GitHub repo

Clean commit history

Hosted on:

Vercel

Netlify

Or equivalent

README must include:

Setup instructions

Tech decisions

Tradeoffs

Optional enhancements

11. 🔮 Future Enhancements (Optional)

Task editing

Task priority levels

Due dates

Column reordering

Animations

Dark mode

IndexedDB instead of localStorage

Undo feature

12. 📊 Success Criteria

The product is successful if:

Tasks persist after refresh

Moving tasks feels instant

No console errors

UI feels production-ready

TypeScript is strictly typed

Code is readable and modular

✅ Final Summary

Flow is a frontend-only Kanban system built to evaluate:

Advanced React state modeling

Reducer design

TypeScript architecture

UI polish

Data persistence discipline

It must feel like a small production-grade SaaS feature — not a demo toy.