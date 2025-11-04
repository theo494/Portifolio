let tema = document.querySelector(".tema");
let corpo = document.body;

tema.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});

document.addEventListener("DOMContentLoaded", () => {
  const navLinks = document.querySelectorAll("nav ul li a");
  const sections = document.querySelectorAll("main[id], article[id]");

  function setActive() {
    let atual = "";
    const scrollY = window.pageYOffset;

    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 100;
      const sectionHeight = section.offsetHeight;

      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        atual = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href") === "#" + atual) {
        link.classList.add("active");
      }
    });
  }

  window.addEventListener("scroll", setActive);
  setActive();
});

function enviarFormulario() {
  alert("Formulário enviado!");
}

function mascara_numero() {
  var tel_formatado = document.getElementById("numero").value;
  if (tel_formatado[0] != "(") {
    if (tel_formatado[0] != undefined) {
      document.getElementById("numero").value = "(" + tel_formatado[0];
    }
  }

  if (tel_formatado[3] != ")") {
    if (tel_formatado[3] != undefined) {
      document.getElementById("numero").value =
        tel_formatado.slice(0, 3) + ")" + tel_formatado[3];
    }
  }

  if (tel_formatado[9] != "-") {
    if (tel_formatado[9] != undefined) {
      document.getElementById("numero").value =
        tel_formatado.slice(0, 9) + "-" + tel_formatado[9];
    }
  }
}


const modal = document.getElementById("meuModal");
const modalTitulo = document.getElementById("modalTitulo");
const linkGithub = document.getElementById("linkGithub");
const linkSite = document.getElementById("linkSite");
const fechar = document.querySelector(".fechar");


const botoesVerMais = document.querySelectorAll(".btn.ver");


botoesVerMais.forEach(btn => {
  btn.addEventListener("click", (e) => {
    e.preventDefault();


    const titulo = btn.dataset.projeto;
    const github = btn.dataset.github;
    const site = btn.dataset.site;


    modalTitulo.textContent = titulo;
    linkGithub.href = github;
    linkSite.href = site;

    modal.style.display = "block";
  });
});

fechar.addEventListener("click", () => {
  modal.style.display = "none";
});

window.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
  }
});
