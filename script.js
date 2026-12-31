const studentContainer = document.getElementById("studentContainer")
const studentCount = document.getElementById("studentCount")
const studentForm = document.getElementById("studentForm");
const searchInput = document.getElementById("searchInput")

const studentName = document.getElementById("studentName");
const studentId = document.getElementById("studentId");
const studentCourse = document.getElementById("studentCourse");
const studentYear = document.getElementById("studentYear");


let students = [
    {
        id: 1,
        name: "John Mwangi",
        course: "Software Development",
        year: 1
    },

    {
        id: 2,
        name: "Sarah Wanjiku",
        course: "Cybersecurity",
        year: 2
    },

    {
        id: 3,
        name: "David Otieno",
        course: "Web Development",
        year: 1
    },

    {
        id: 4,
        name: "Kevin Nyogesa",
        course: "Javascript",
        year: 2
    }
];

function displayStudents(studentsToDisplay) {
studentContainer.innerHTML = "";
studentsToDisplay.forEach(function(student) {
    studentContainer.innerHTML += `
    <tr>
    <td>${student.id}</td>
     <td>${student.name}</td>
      <td>${student.course}</td>
       <td>${student.year}</td>
        <td>

        <button class="delete_btn" data-id="${student.id}">Delete</button>
        
        </td>
    
    
    </tr>
    
    
    `
})

studentCount.textContent = `Total Students: ${studentsToDisplay.length}`;


}
displayStudents(students)

studentForm.addEventListener("submit", function(event) {
    event.preventDefault()
    const name = studentName.value.trim()
    const id = Number(studentId.value.trim())
    const course = studentCourse.value.trim()
    const year = Number(studentYear.value)

    const newStudent = {
        id: id,
        name: name,
        course: course,
        year: year
    }

    students.push(newStudent)
    displayStudents(students)
})

studentContainer.addEventListener("click", function(event) {
if (event.target.classList.contains("delete_btn")) {
    const studentId = Number(event.target.dataset.id)

    students = students.filter(function(student) {
        return student.id !== studentId
    })
    displayStudents(students)
}
})

function searchStudents() {
    const searchTerm = searchInput.value.trim().toLowerCase()

const filteredStudents = students.filter(function(student) {
    return student.name.toLowerCase() .trim().includes(searchTerm)
})
displayStudents(filteredStudents)
}
searchInput.addEventListener("input", searchStudents)