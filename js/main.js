const navLinks = Array.from(document.querySelectorAll(".nav-link"));

//Handling Active class
navLinks.map((link, index) => {
  link.addEventListener("click", () => {
    link.classList.add("active");
    navLinks.forEach((link) => {
      if (link != navLinks[index]) {
        link.classList.remove("active");
      }
    });
  });
});
