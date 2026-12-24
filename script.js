const filters = document.querySelectorAll(".filter");
const projects = document.querySelectorAll(".project");

filters.forEach((button) => {
  button.addEventListener("click", () => {
    filters.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");

    const filter = button.dataset.filter;
    projects.forEach((project) => {
      project.classList.toggle(
        "hidden",
        filter !== "all" && project.dataset.category !== filter
      );
    });
  });
});

document.getElementById("year").textContent = new Date().getFullYear();
