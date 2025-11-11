
const schedule = [
  { "subject": "Data Structures", "time": "9:00 AM", "faculty": "Dr. Sharma" },
  { "subject": "DBMS", "time": "10:00 AM", "faculty": "Prof. Mehta" },
  { "subject": "Operating Systems", "time": "11:30 AM", "faculty": "Ms. Rao" },
  { "subject": "DMGT", "time": "1:00 PM", "faculty": "Dr. Patel" }
];

function loadSchedule() {
  let table = document.getElementById("scheduleTable");
  let loading = document.getElementById("loading");


  let header = "<tr><th>Subject</th><th>Time</th><th>Faculty</th></tr>";

  
  let rows = schedule.map(item =>
    `<tr><td>${item.subject}</td><td>${item.time}</td><td>${item.faculty}</td></tr>`
  ).join("");

  
  table.innerHTML = header + rows;

  
  loading.style.display = "none";
  table.classList.remove("hidden");
}

setTimeout(loadSchedule, 3000);
