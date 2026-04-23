$(document).ready(function () {

  // Typing Animation (MOVE HERE)
  new Typed("#typing", {
    strings: [
      "Web Developer",
      "Aspiring Software Engineer",
      "Frontend Developer"
    ],
    typeSpeed: 60,
    backSpeed: 40,
    backDelay: 1500,
    loop: true,
    smartBackspace: true,
    showCursor: true,
    cursorChar: "|"
  });

  // Load Projects
  $.getJSON("projects.json", function (data) {

    let output = "";

    data.forEach(project => {
      output += `
        <div class="col-md-4 col-sm-6">
          <div class="card project-card h-100">
            
            <div class="card-body">
              <h5 class="card-title">${project.title}</h5>
              <p class="card-text">${project.desc}</p>
            </div>

          </div>
        </div>
      `;
    });

    $("#projects-container").html(output);
  });

//CURSOR
const cursor = document.querySelector(".custom-cursor");

document.addEventListener("mousemove", (e) => {
  cursor.style.top = e.clientY + "px";
  cursor.style.left = e.clientX + "px";
});
const hoverElements = document.querySelectorAll("a, button");

hoverElements.forEach(el => {
  el.addEventListener("mouseenter", () => {
    cursor.style.transform = "translate(-50%, -50%) scale(2)";
  });

  el.addEventListener("mouseleave", () => {
    cursor.style.transform = "translate(-50%, -50%) scale(1)";
  });
});

});


// Smooth Scroll
$("a").on('click', function(e) {
    if (this.hash !== "") {
        e.preventDefault();
        $('html, body').animate({
            scrollTop: $(this.hash).offset().top - 70
        }, 800);
    }
});


// Image Modal
function openModal(src) {
    document.getElementById("imgModal").style.display = "block";
    document.getElementById("modalImg").src = src;
}

function closeModal() {
    document.getElementById("imgModal").style.display = "none";
}


// Skill Animation
$(window).on("scroll", function () {
  $(".skill-progress").each(function () {
    let position = $(this).offset().top;
    let scroll = $(window).scrollTop();
    let windowHeight = $(window).height();

    if (scroll + windowHeight > position) {
      let value = $(this).attr("data-progress");
      $(this).css("width", value);
    }
  });
});

