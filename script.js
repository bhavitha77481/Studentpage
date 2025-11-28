// Example: Large list of students
const students = [];
for (let i = 1; i <= 105; i++) { // 105 students
  students.push("Student " + i);
}

const studentsPerPage = 10;
let currentPage = 1;

const studentListDiv = document.getElementById('studentList');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

function renderPage(page) {
  studentListDiv.innerHTML = "";
  const start = (page - 1) * studentsPerPage;
  const end = start + studentsPerPage;
  const pageStudents = students.slice(start, end);

  pageStudents.forEach(student => {
    const div = document.createElement('div');
    div.className = "student";
    div.textContent = student;
    studentListDiv.appendChild(div);
  });

  // Disable buttons if on first or last page
  prevBtn.disabled = page === 1;
  nextBtn.disabled = end >= students.length;
}

// Button click events
prevBtn.addEventListener('click', () => {
  if (currentPage > 1) {
    currentPage--;
    renderPage(currentPage);
  }
});

nextBtn.addEventListener('click', () => {
  if ((currentPage * studentsPerPage) < students.length) {
    currentPage++;
    renderPage(currentPage);
  }
});

// Initial render
renderPage(currentPage);
