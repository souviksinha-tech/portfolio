// Dynamically add skills
const skills = ["HTML", "CSS", "JavaScript", "Python", "Git", "Responsive Design"];
const skillsList = document.getElementById('skills-list');

skills.forEach(skill => {
     const li = document.createElement('li');
     li.textContent = skill;
     skillsList.appendChild(li);
});

// Dynamically update copyright year
const yearSpan = document.getElementById('year');
yearSpan.textContent = new Date().getFullYear();
