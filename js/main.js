(function () {
  "use strict";

  var racine = document.documentElement;
  racine.classList.add("js");

  // Site ouvert directement depuis l'ordinateur (aperçu avant mise en ligne) :
  // les liens « ./ » vers l'accueil ouvriraient la liste des fichiers du dossier.
  // On les envoie vers index.html. En ligne, rien ne change.
  if (window.location.protocol === "file:") {
    document.querySelectorAll('a[href^="./"]').forEach(function (lien) {
      var adresse = lien.getAttribute("href");
      if (adresse === "./" || adresse.charAt(2) === "#") {
        lien.setAttribute("href", "index.html" + adresse.slice(2));
      }
    });
  }

  var sujets = Array.prototype.slice.call(document.querySelectorAll(".actu[data-mois]"));
  if (sujets.length) {
    var aujourdhui = new Date();
    var cle = aujourdhui.getFullYear() + "-" + String(aujourdhui.getMonth() + 1).padStart(2, "0");
    sujets.sort(function (a, b) {
      return a.getAttribute("data-mois") < b.getAttribute("data-mois") ? -1 : 1;
    });
    var sujet = sujets[0];
    sujets.forEach(function (element) {
      if (element.getAttribute("data-mois") <= cle) {
        sujet = element;
      }
    });
    sujets.forEach(function (element) {
      element.hidden = element !== sujet;
    });
  }

  var bouton = document.querySelector(".menu-bouton");
  var menu = document.getElementById("menu");

  function fermerMenu(rendreFocus) {
    if (!bouton) {
      return;
    }
    bouton.setAttribute("aria-expanded", "false");
    document.body.classList.remove("menu-ouvert");
    if (rendreFocus) {
      bouton.focus();
    }
  }

  if (bouton && menu) {
    bouton.addEventListener("click", function () {
      var ouvert = bouton.getAttribute("aria-expanded") === "true";
      bouton.setAttribute("aria-expanded", ouvert ? "false" : "true");
      document.body.classList.toggle("menu-ouvert", !ouvert);
      if (!ouvert) {
        var premier = menu.querySelector("a");
        if (premier) {
          premier.focus();
        }
      }
    });

    menu.addEventListener("click", function (evenement) {
      if (evenement.target.closest("a")) {
        fermerMenu(false);
      }
    });

    document.addEventListener("keydown", function (evenement) {
      if (evenement.key === "Escape" && bouton.getAttribute("aria-expanded") === "true") {
        fermerMenu(true);
      }
    });

    window.matchMedia("(min-width: 961px)").addEventListener("change", function (requete) {
      if (requete.matches) {
        fermerMenu(false);
      }
    });
  }

  var mouvementReduit = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var grandEcran = window.matchMedia("(min-width: 721px)").matches;

  if (!mouvementReduit && grandEcran && "IntersectionObserver" in window) {
    var observateur = new IntersectionObserver(function (entrees) {
      entrees.forEach(function (entree) {
        if (entree.isIntersecting) {
          entree.target.classList.add("est-visible");
          observateur.unobserve(entree.target);
        }
      });
    }, { rootMargin: "0px 0px -10% 0px" });

    document.querySelectorAll(".apparait").forEach(function (element) {
      var cadre = element.getBoundingClientRect();
      if (cadre.top < window.innerHeight) {
        return;
      }
      element.classList.add("attend");
      observateur.observe(element);
    });
  }

  if (!mouvementReduit && "IntersectionObserver" in window) {
    var observateurDefile = new IntersectionObserver(function (entrees) {
      entrees.forEach(function (entree) {
        if (entree.isIntersecting) {
          entree.target.classList.add("est-visible");
          observateurDefile.unobserve(entree.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });

    document.querySelectorAll(".defile, .defile-annee, .bloc-fondu").forEach(function (element) {
      if (element.getBoundingClientRect().top < window.innerHeight * 0.92) {
        return;
      }
      element.classList.add("attend");
      observateurDefile.observe(element);
    });
  }

  var paraphes = document.querySelectorAll(".paraphe");
  if ("IntersectionObserver" in window) {
    var observateurParaphe = new IntersectionObserver(function (entrees) {
      entrees.forEach(function (entree) {
        if (entree.isIntersecting) {
          entree.target.classList.add("trace");
          observateurParaphe.unobserve(entree.target);
        }
      });
    }, { threshold: 0.6 });
    paraphes.forEach(function (paraphe) {
      observateurParaphe.observe(paraphe);
    });
  } else {
    paraphes.forEach(function (paraphe) {
      paraphe.classList.add("trace");
    });
  }

  document.querySelectorAll("[data-imprimer]").forEach(function (element) {
    element.addEventListener("click", function () {
      window.print();
    });
  });
})();
