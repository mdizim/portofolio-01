// Data dummy keterampilan dan proyek
const skills = [
  { name: "HTML", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
  { name: "CSS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
  { name: "JAVASCRIPT", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
  { name: "MYSQL", icon: "https://images.icon-icons.com/1381/PNG/512/mysqlworkbench_93532.png" },
  { name: "GOLANG", icon: "https://go.dev/blog/go-brand/Go-Logo/PNG/Go-Logo_Blue.png" },
  { name: "JAVA", icon: "https://img.icons8.com/color/512/java-coffee-cup-logo.png"},
  { name: "MS. WORD", icon: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQVGWVfx9omokGgeHFteOh1K_tPkTcfc0i_7Q&s" } // fallback icon
];

const projects = [
{
  title: "Kursus Web PTA/ATA 2024/2025",
  description: `
    <ul class="project-detail">
      <li>Mempelajari instalasi, operasi, dan administrasi pada SQL Server Management Studio.</li>
      <li>Membuat dan memodifikasi Database pada SQL Server.</li>
      <li>Mempelajari dasar bahasa pemrograman GOLANG dan implementasi CRUD-nya.</li>
    </ul>
  `
}
];

// Render keterampilan
const skillList = document.getElementById("skill-list");
skills.forEach(skill => {
  const li = document.createElement("li");

  const img = document.createElement("img");
  img.src = skill.icon;
  img.alt = skill.name;
  img.classList.add("skill-icon");

  const span = document.createElement("span");
  span.textContent = skill.name;

  li.appendChild(img);
  li.appendChild(span);
  skillList.appendChild(li);
});


// Tampilkan proyek
const projectList = document.getElementById("project-list");
projects.forEach(project => {
  const card = document.createElement("div");
  card.classList.add("card");

  const title = document.createElement("h3");
  title.textContent = project.title;

  const desc = document.createElement("div");
  desc.innerHTML = project.description; // GANTI dari .textContent ke .innerHTML

  card.appendChild(title);
  card.appendChild(desc);
  projectList.appendChild(card);
});

