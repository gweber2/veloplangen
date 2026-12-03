const siteRoot = new URL("../", document.currentScript.src);

function setupContactForm() {
  const form = document.querySelector("#contactForm");
  if (!form) return;
  const close = document.querySelector("#closeForm");
  const attachment = document.querySelector("#contactAttachment");
  const attachmentLabel = document.querySelector("#fileupload");
  const feedback = document.querySelector("#contactFeedback");
  const submit = form.querySelector('button[type="submit"]');
  const requiredFields = [...form.querySelectorAll("[required]")];
  let opener;
  let closeTimer;
  let sending = false;

  function showError(message) {
    feedback.textContent = message;
    form.classList.add("error");
  }

  function showFieldError(field) {
    const errorId = field.id + "Error";
    let error = document.getElementById(errorId);
    if (field.validity.valid) {
      error?.remove();
      field.removeAttribute("aria-invalid");
      field.removeAttribute("aria-describedby");
      return;
    }

    if (!error) {
      error = document.createElement("span");
      error.id = errorId;
      error.className = "contact-field-error";
      error.setAttribute("role", "alert");
      const placement = field.type === "checkbox" ? field.closest("label") : field;
      placement.after(error);
    }
    error.textContent = field.validity.typeMismatch
      ? "Veuillez fournir une adresse électronique valide."
      : "Ce champ est obligatoire.";
    field.setAttribute("aria-invalid", "true");
    field.setAttribute("aria-describedby", errorId);
  }

  for (const field of requiredFields) {
    field.addEventListener("invalid", (event) => {
      event.preventDefault();
      showFieldError(field);
      if (field === requiredFields.find((required) => !required.validity.valid)) {
        field.focus();
      }
    });
    field.addEventListener("input", () => {
      if (field.hasAttribute("aria-invalid")) showFieldError(field);
    });
  }

  function hide() {
    if (sending) return;
    clearTimeout(closeTimer);
    if (form.classList.contains("success")) {
      form.reset();
      attachmentLabel.classList.remove("success");
    }
    form.classList.remove("active", "success", "error");
    opener?.focus();
  }

  document.querySelectorAll("#triggerContactForm[aria-haspopup='dialog'], .triggercontact[aria-haspopup='dialog']").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      opener = link;
      form.classList.add("active");
      document.querySelector("#contactName").focus();
    });
  });
  close.addEventListener("click", (event) => {
    event.preventDefault();
    hide();
  });
  form.addEventListener("keydown", (event) => {
    if (event.key === "Escape") hide();
    if (event.key !== "Tab") return;
    const controls = [...form.querySelectorAll("a[href], input, textarea, button")].filter(
      (control) => control.getClientRects().length && !control.disabled,
    );
    const first = controls[0];
    const last = controls.at(-1);
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  attachment.addEventListener("change", () => {
    const file = attachment.files[0];
    const invalid = file && (file.size > 10 * 1024 * 1024 || !/\.(jpe?g|gif|png|pdf)$/i.test(file.name));
    attachmentLabel.classList.toggle("success", Boolean(file && !invalid));
    form.classList.remove("error");
    if (invalid) {
      attachment.value = "";
      showError("Choisissez une image JPG, GIF, PNG ou un PDF de 10 Mo maximum.");
    }
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (sending || form.classList.contains("success")) return;

    const endpoint = URL.canParse(window.veloplangenContactEndpoint ?? "")
      ? new URL(window.veloplangenContactEndpoint)
      : null;
    if (endpoint?.protocol !== "https:" || endpoint.username || endpoint.password) {
      showError("L’envoi est actuellement indisponible.");
      return;
    }

    const data = new FormData(form);
    if (!attachment.files.length) data.delete("attachment");
    sending = true;
    submit.disabled = true;
    form.classList.remove("error");
    form.classList.add("loading");
    feedback.textContent = "Envoi en cours…";
    close.focus();

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
        credentials: "omit",
        redirect: "error",
        referrerPolicy: "no-referrer",
        signal: AbortSignal.timeout(30000),
      });
      if (!response.ok) throw new Error("Contact request failed");
      const result = await response.json();
      if (result.success !== true && result.success !== 1) {
        throw new Error("Contact request rejected");
      }
      feedback.textContent = typeof result.message === "string" && result.message.trim()
        ? result.message
        : "Votre message a bien été envoyé.";
      form.classList.add("success");
      closeTimer = setTimeout(hide, 4000);
    } catch {
      showError("L’envoi a échoué. Veuillez réessayer.");
    } finally {
      sending = false;
      submit.disabled = false;
      form.classList.remove("loading");
      if (form.classList.contains("error")) submit.focus();
    }
  });
}

function setupPrivacyPreferences() {
  const key = "veloplangen-privacy";
  const preferenceLifetime = 30 * 24 * 60 * 60 * 1000;
  let preference;
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    if (saved?.expires > Date.now()) preference = saved.value;
  } catch {
    // The controls also work for the current page when storage is disabled.
  }

  const panel = document.querySelector('.rgpd-panel > [data-service="analytics"]');
  function save(value) {
    preference = value;
    try {
      localStorage.setItem(key, JSON.stringify({ value, expires: Date.now() + preferenceLifetime }));
    } catch {
      // The preference remains available in memory.
    }
    panel?.classList.toggle("allowed", value === "allow");
    panel?.classList.toggle("disallowed", value !== "allow");
    document.querySelector(".rgpd-data-control-banner")?.remove();
  }

  panel?.classList.toggle("allowed", preference === "allow");
  panel?.classList.toggle("disallowed", preference !== "allow");
  panel?.querySelector(".rgpd-allowcookies").addEventListener("click", (event) => {
    event.preventDefault();
    save("allow");
  });
  panel?.querySelector(".rgpd-disallowcookies").addEventListener("click", (event) => {
    event.preventDefault();
    save("deny");
  });

  if (preference) return;
  const banner = document.createElement("div");
  banner.className = "rgpd-data-control-banner";
  banner.innerHTML = `<p>Cette version enregistre vos préférences de confidentialité sur cet appareil. Consultez notre <a class="cookie-policy" target="_blank" rel="noopener">politique de cookies</a> pour plus d’informations. <a href="#" class="rgpd-data-control-accept-all-button">J'accepte</a><a class="rgpd-data-control-configure-button">Paramétrer</a></p>`;
  const policyURL = new URL("politique-cookies/", siteRoot);
  banner.querySelector(".cookie-policy").href = policyURL;
  const configure = banner.querySelector(".rgpd-data-control-configure-button");
  configure.href = policyURL;
  configure.addEventListener("click", () => save("deny"));
  banner.querySelector(".rgpd-data-control-accept-all-button").addEventListener("click", (event) => {
    event.preventDefault();
    save("allow");
  });
  document.body.append(banner);
}

setupContactForm();
setupPrivacyPreferences();
