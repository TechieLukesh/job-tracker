const jobForm = document.getElementById("job-form");
const jobList = document.getElementById("job-list");

let jobs = JSON.parse(localStorage.getItem("jobs")) || [];

function renderJobs() {
  jobList.innerHTML = "";
  jobs.forEach((job) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${job.company}</td>
      <td>${job.role}</td>
      <td>${job.status}</td>
      <td>${job.date}</td>
      <td><a href="${job.link}" target="_blank">View</a></td>
    `;
    jobList.appendChild(row);
  });
}

jobForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const newJob = {
    company: document.getElementById("company").value,
    role: document.getElementById("role").value,
    link: document.getElementById("link").value,
    status: document.getElementById("status").value,
    date: document.getElementById("date").value,
  };
  jobs.push(newJob);
  localStorage.setItem("jobs", JSON.stringify(jobs));
  renderJobs();
  jobForm.reset();
});

renderJobs();
