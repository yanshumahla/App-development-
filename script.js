
  let students = [];
  let studyGroup = [];

  fetch("studentData.json")
    .then(res => res.json())
    .then(data => {
      students = data;
      displayStudents(students);
    });

  function displayStudents(list) {
    const table = document.getElementById("studentTable");
    table.innerHTML = "";

    list.forEach(s => {
      table.innerHTML += `
        <tr>
          <td>${s.name}</td>
          <td>${s.marks}</td>
          <td><button onclick="addToGroup(${s.id})">Add</button></td>
        </tr>`;
    });
  }

  function searchStudent() {
    const text = document.getElementById("searchBox").value.toLowerCase();
    const filtered = students.filter(s =>
      s.name.toLowerCase().includes(text)
    );
    displayStudents(filtered);
  }

  function addToGroup(id) {
    const student = students.find(s => s.id === id);

    if (!studyGroup.some(s => s.id === id)) {
      studyGroup.push(student);
      displayGroupTable();
      updateStatistics();
    }
  }

  function displayGroupTable() {
    const table = document.getElementById("groupTable");
    table.innerHTML = "";

    studyGroup.forEach(s => {
      table.innerHTML += `
        <tr>
          <td>${s.name}</td>
          <td>${s.marks}</td>
        </tr>`;
    });
  }

  function updateStatistics() {
    document.getElementById("totalStudents").innerText = studyGroup.length;

    let sum = studyGroup.reduce((total, s) => total + s.marks, 0);
    let avg = studyGroup.length ? (sum / studyGroup.length).toFixed(2) : 0;

    document.getElementById("averageMarks").innerText = avg;
  }
