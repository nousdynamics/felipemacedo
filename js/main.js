/**
 * Felipe Macedo — Link in Bio
 * Scripts leves: ano dinâmico, lazy loading e reveal on scroll
 */

(function () {
  "use strict";

  var SITE_URL = "https://felipemacedo.com.br";

  /* Ano no rodapé */
  var yearEl = document.getElementById("footer-year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  /* Lazy loading nativo com fallback */
  var images = document.querySelectorAll("img[loading='lazy']");
  if ("loading" in HTMLImageElement.prototype) {
    images.forEach(function (img) {
      img.addEventListener("error", function () {
        img.alt = "Imagem indisponível";
      });
    });
  }

  /* Reveal suave ao scroll (respeita reduced motion) */
  var prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (!prefersReducedMotion && "IntersectionObserver" in window) {
    var revealItems = document.querySelectorAll(".reveal-on-scroll");

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    revealItems.forEach(function (el) {
      el.classList.add("reveal");
      observer.observe(el);
    });
  } else {
    document.querySelectorAll(".reveal-on-scroll").forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  /* ─── Formulário de lead → WhatsApp ───
     Coloque o número (só dígitos, ex: 5511999999999) para a mensagem
     chegar pré-preenchida. Vazio = usa o link de catálogo (fallback). */
  var WHATSAPP_NUMBER = "";
  var WHATSAPP_FALLBACK = "https://wa.me/message/DJRIERBRYGW7F1";

  var modal = document.getElementById("lead-modal");
  var openBtn = document.querySelector("[data-open-form]");
  var leadForm = document.getElementById("lead-form");

  function buildWhatsAppUrl(name, phone, org) {
    if (!WHATSAPP_NUMBER) {
      return WHATSAPP_FALLBACK;
    }
    var msg =
      "Olá Felipe! Quero garantir minha vaga no diagnóstico gratuito.\n\n" +
      "Nome: " + name + "\n" +
      "WhatsApp: " + phone +
      (org ? "\nInstituição/Cidade: " + org : "");
    return "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(msg);
  }

  if (modal && openBtn && leadForm && typeof modal.showModal === "function") {
    var lastFocused = null;

    openBtn.addEventListener("click", function () {
      lastFocused = document.activeElement;
      modal.showModal();
      var firstInput = modal.querySelector("input");
      if (firstInput) {
        firstInput.focus();
      }
    });

    modal.querySelectorAll("[data-close-form]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        modal.close();
      });
    });

    /* Clique no backdrop fecha */
    modal.addEventListener("click", function (event) {
      if (event.target === modal) {
        modal.close();
      }
    });

    /* Devolve o foco ao botão ao fechar */
    modal.addEventListener("close", function () {
      if (lastFocused && typeof lastFocused.focus === "function") {
        lastFocused.focus();
      }
    });

    leadForm.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!leadForm.checkValidity()) {
        leadForm.reportValidity();
        return;
      }
      var data = new FormData(leadForm);
      var name = (data.get("name") || "").toString().trim();
      var phone = (data.get("phone") || "").toString().trim();
      var org = (data.get("org") || "").toString().trim();

      var url = buildWhatsAppUrl(name, phone, org);
      modal.close();
      window.open(url, "_blank", "noopener");
    });
  } else if (openBtn) {
    /* Sem suporte a <dialog>: vai direto pro WhatsApp */
    openBtn.addEventListener("click", function () {
      window.open(WHATSAPP_FALLBACK, "_blank", "noopener");
    });
  }

  /* Analytics placeholder — descomente e configure se necessário */
  /*
  window.dataLayer = window.dataLayer || [];
  function gtag(){ dataLayer.push(arguments); }
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
  */

  /* Expor URL do site para uso externo se necessário */
  document.documentElement.dataset.siteUrl = SITE_URL;
})();
