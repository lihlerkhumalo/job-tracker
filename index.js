const jobForm = document.getElementById("jobForm");
const jobTableBody = document.querySelector("#jobTable tbody");
const filterStatus = document.getElementById("filterStatus");
const exportBtn = document.getElementById("exportBtn");

let jobs = [];
try {
  jobs = JSON.parse(localStorage.getItem("jobs")) || [];
} catch (e) {
  jobs = [];
}

function saveJobs() {
  try {
    localStorage.setItem("jobs", JSON.stringify(jobs));
  } catch (e) {
    // localStorage may be unavailable or full
  }
}

function renderJobs() {
  jobTableBody.innerHTML = "";
  const filter = filterStatus.value;
  jobs.forEach((job, index) => {
    if (filter !== "All" && job.status !== filter) return;
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${job.company}</td>
      <td>${job.role}</td>
      <td>${job.status}</td>
      <td>
        <button onclick="deleteJob(${index})">Delete</button>
      </td>
    `;
    jobTableBody.appendChild(row);
  });
}

jobForm.addEventListener("submit", e => {
  e.preventDefault();
  const company = document.getElementById("company").value;
  const role = document.getElementById("role").value;
  const status = document.getElementById("status").value;

  jobs.push({ company, role, status });
  saveJobs();
  renderJobs();
  jobForm.reset();
});

function deleteJob(index) {
  jobs.splice(index, 1);
  saveJobs();
  renderJobs();
}

filterStatus.addEventListener("change", renderJobs);

exportBtn.addEventListener("click", () => {
  let csvContent = "data:text/csv;charset=utf-8,Company,Role,Status\n";
  jobs.forEach(job => {
    csvContent += `${job.company},${job.role},${job.status}\n`;
  });
  const encodedUri = encodeURI(csvContent);
  const link = document.createElement("a");
  link.setAttribute("href", encodedUri);
  link.setAttribute("download", "job_applications.csv");
  document.body.appendChild(link);
  link.click();
});

renderJobs();