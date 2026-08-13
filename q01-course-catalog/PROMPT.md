# Question 1 (5 points): Course Catalog

A department wants a page that lists its courses and marks which ones still have
open seats.

Your task is to:

1. Create a `CourseList` component that receives the array of courses through a
   prop named `courses`.
2. Render one `Course` child component per course, passing `id`, `title`,
   `instructor` and `seats` down via props. Give each child a proper `key`.
3. Inside `Course`, render the course as:
   - a heading containing `<id> - <title>`
   - a line `Instructor: <instructor>`
   - a status line: `Open (<seats> seats)` when `seats` is greater than 0,
     otherwise exactly `Full`
4. Inside `CourseList`, render a summary line `Open courses: <X> of <Y>` where
   `X` is the number of courses with seats remaining and `Y` is the total number
   of courses.

No `useState` is required anywhere in this question.

**Setup:** create a new React app with `npx create-react-app my-first-app`, then
replace `src/App.js` with the provided `starter/App.js`. **Do not modify App.js.**

**Submit two files:** `CourseList.js` and `Course.js`

**Expected output**

```
Course Catalog
EE460N - Computer Architecture
Instructor: Dr. Rivera
Full
EE461L - Software Engineering and Design Lab
Instructor: Dr. Samant
Open (14 seats)
EE422C - Software Design and Implementation II
Instructor: Dr. Okafor
Open (3 seats)
Open courses: 2 of 3
```
