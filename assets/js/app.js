(function () {
  const content = window.siteContent;

  if (!content) {
    return;
  }

  const storageKey = "marmasanPlannerState";
  const byId = (id) => document.getElementById(id);
  const isLiveLink = (href) => Boolean(href && href !== "#");

  const escapeHtml = (value) => String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

  const setText = (id, value) => {
    const node = byId(id);
    if (node && typeof value === "string") {
      node.textContent = value;
    }
  };

  const setLink = (id, link) => {
    const node = byId(id);
    if (!node || !link) {
      return;
    }

    const live = isLiveLink(link.href);
    node.href = link.href || "#";
    node.textContent = link.label || node.textContent;

    if (live && link.external !== false) {
      node.target = "_blank";
      node.rel = "noreferrer";
      node.removeAttribute("aria-disabled");
      node.removeAttribute("tabindex");
      node.removeAttribute("title");
    } else {
      node.removeAttribute("target");
      node.removeAttribute("rel");

      if (!live) {
        node.setAttribute("aria-disabled", "true");
        node.setAttribute("tabindex", "-1");
        node.setAttribute("title", "Replace the placeholder URL in content/site-content.js");
      } else {
        node.removeAttribute("aria-disabled");
      }
    }
  };

  const getLinkAttributes = (href, options = {}) => {
    const attributes = [`href="${escapeHtml(href || "#")}"`];
    const live = isLiveLink(href);

    if (live && options.external !== false) {
      attributes.push('target="_blank"', 'rel="noreferrer"');
    }

    if (!live) {
      attributes.push('aria-disabled="true"', 'tabindex="-1"', 'title="Replace the placeholder URL in content/site-content.js"');
    }

    return attributes.join(" ");
  };

  const createChips = (items, className) => items.map((item) => (
    `<span class="${className}">${escapeHtml(item)}</span>`
  )).join("");

  const createFloatingTrack = (items, variant) => {
    const cards = items.map((item) => `
      <article class="floating-card floating-card--${variant}">
        <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.alt)}" loading="eager" decoding="async">
      </article>
    `).join("");

    return `<div class="floating-track-strip">${cards}${cards}</div>`;
  };

  const createInfoCard = (item) => `
    <article class="info-card" data-reveal>
      <h3>${escapeHtml(item.title)}</h3>
      <p>${escapeHtml(item.text)}</p>
    </article>
  `;

  const createPosterCard = (item) => `
    <article class="poster-card" data-reveal>
      <button
        type="button"
        class="media-trigger"
        data-preview="${escapeHtml(item.image)}"
        data-title="${escapeHtml(item.title)}"
        data-description="${escapeHtml(item.description)}">
        <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.alt)}" loading="lazy" decoding="async">
      </button>
      <div class="media-copy">
        <h3>${escapeHtml(item.title)}</h3>
        <p>${escapeHtml(item.description)}</p>
      </div>
    </article>
  `;

  const createBannerCard = (item) => `
    <article class="banner-card" data-reveal>
      <button
        type="button"
        class="media-trigger"
        data-preview-layout="banner"
        data-preview="${escapeHtml(item.image)}"
        data-title="${escapeHtml(item.title)}"
        data-description="${escapeHtml(item.description)}">
        <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.alt)}" loading="lazy" decoding="async">
      </button>
      <div class="media-copy media-copy--banner">
        <h3>${escapeHtml(item.title)}</h3>
        <p>${escapeHtml(item.description)}</p>
      </div>
    </article>
  `;

  const createPlannerField = (field) => {
    const control = field.type === "textarea"
      ? `<textarea id="${escapeHtml(field.id)}" name="${escapeHtml(field.id)}" rows="4" placeholder="${escapeHtml(field.placeholder)}"></textarea>`
      : `<input id="${escapeHtml(field.id)}" name="${escapeHtml(field.id)}" type="${escapeHtml(field.type)}" placeholder="${escapeHtml(field.placeholder)}">`;

    return `
      <label class="planner-field" for="${escapeHtml(field.id)}">
        <span>${escapeHtml(field.label)}</span>
        ${control}
      </label>
    `;
  };

  const renderHero = () => {
    setText("brand-name", content.brand.name);
    setText("brand-role", content.brand.role);
    setText("hero-eyebrow", content.hero.eyebrow);
    const heroTitle = byId("hero-title");

    if (heroTitle) {
      heroTitle.innerHTML = content.hero.titleHtml || escapeHtml(content.hero.title || "");
    }

    setText("hero-summary", content.hero.summary);
    setText("hero-note", content.hero.note);
    setLink("hero-primary-cta", content.hero.primaryAction);
    setLink("hero-secondary-cta", content.hero.secondaryAction);
    setLink("nav-cta", content.brand.navCta);

    const heroChips = byId("hero-chips");
    if (heroChips) {
      heroChips.innerHTML = createChips(content.hero.chips, "hero-chip");
    }

    const postersTop = byId("track-posters-top");
    const banners = byId("track-banners");
    const postersBottom = byId("track-posters-bottom");

    if (postersTop) {
      postersTop.innerHTML = createFloatingTrack(content.hero.tracks.postersTop, "poster");
    }

    if (banners) {
      banners.innerHTML = createFloatingTrack(content.hero.tracks.banners, "banner");
    }

    if (postersBottom) {
      postersBottom.innerHTML = createFloatingTrack(content.hero.tracks.postersBottom, "poster");
    }
  };

  const renderWork = () => {
    setText("work-eyebrow", content.work.eyebrow);
    setText("work-title", content.work.title);
    setText("work-summary", content.work.summary);
    setText("poster-kicker", content.work.posters.kicker);
    setText("poster-title", content.work.posters.title);
    setText("banner-kicker", content.work.banners.kicker);
    setText("banner-title", content.work.banners.title);

    const workInfo = byId("work-info");
    const posterGrid = byId("poster-grid");
    const bannerRibbon = byId("banner-ribbon");

    if (workInfo) {
      workInfo.innerHTML = content.work.cards.map(createInfoCard).join("");
    }

    if (posterGrid) {
      posterGrid.innerHTML = content.work.posters.items.map(createPosterCard).join("");
    }

    if (bannerRibbon) {
      bannerRibbon.innerHTML = content.work.banners.items.map(createBannerCard).join("");
    }
  };

  const renderPlanner = () => {
    setText("planner-eyebrow", content.planner.eyebrow);
    setText("planner-title", content.planner.title);
    setText("planner-summary", content.planner.summary);
    setText("planner-save-note", content.planner.saveNote);
    setText("planner-estimate-note", content.planner.estimateNote);
    setText("planner-hours-unit", content.planner.hours.unitLabel);

    const packages = byId("planner-packages");
    const services = byId("planner-services");
    const billing = byId("planner-billing");
    const formFields = byId("planner-fields");

    if (packages) {
      packages.innerHTML = content.planner.packages.map((item, index) => `
        <button
          type="button"
          class="planner-choice planner-choice--package"
          data-package-id="${escapeHtml(item.id)}"
          aria-pressed="${index === 1 ? "true" : "false"}">
          <span class="planner-choice-label">${escapeHtml(item.label)}</span>
          <span class="planner-choice-copy">${escapeHtml(item.summary)}</span>
        </button>
      `).join("");
    }

    if (services) {
      services.innerHTML = content.planner.services.map((item, index) => `
        <button
          type="button"
          class="planner-choice planner-choice--service"
          data-service-id="${escapeHtml(item.id)}"
          aria-pressed="${index === 0 ? "true" : "false"}">
          ${escapeHtml(item.label)}
        </button>
      `).join("");
    }

    if (billing) {
      billing.innerHTML = content.planner.billingCycles.map((item, index) => `
        <button
          type="button"
          class="planner-billing-toggle"
          data-billing-id="${escapeHtml(item.id)}"
          aria-pressed="${index === 0 ? "true" : "false"}">
          ${escapeHtml(item.label)}
        </button>
      `).join("");
    }

    if (formFields) {
      formFields.innerHTML = content.planner.fields.map(createPlannerField).join("");
    }

    setText("planner-download-brief", content.planner.downloads.brief.label);
    setText("planner-download-invoice", content.planner.downloads.invoice.label);
  };

  const renderContact = () => {
    setText("contact-eyebrow", content.contact.eyebrow);
    setText("contact-title", content.contact.title);
    setText("contact-summary", content.contact.summary);
    setText("identity-name", content.contact.identityName);
    setText("identity-role", content.contact.identityRole);
    setText("contact-note", content.contact.note);
    setLink("behance-link", content.contact.behance);

    const identityMeta = byId("identity-meta");
    if (identityMeta) {
      identityMeta.innerHTML = createChips(content.contact.identityMeta, "identity-chip");
    }

    const actionsWrap = byId("contact-actions");
    if (actionsWrap) {
      actionsWrap.innerHTML = content.contact.actions.map((item) => `
        <a class="button ${item.primary ? "button-primary" : "button-secondary"}" ${getLinkAttributes(item.href)}>
          ${escapeHtml(item.label)}
        </a>
      `).join("");
    }
  };

  const loadPlannerState = () => {
    const defaults = {
      packageId: "pro",
      serviceId: content.planner.services[0].id,
      hours: content.planner.hours.min,
      billingId: content.planner.billingCycles[0].id,
      clientName: "",
      clientCompany: "",
      clientEmail: "",
      projectName: "",
      deadline: "",
      deliverables: "",
      notes: ""
    };

    try {
      const raw = localStorage.getItem(storageKey);
      if (!raw) {
        return defaults;
      }

      return { ...defaults, ...JSON.parse(raw) };
    } catch (error) {
      return defaults;
    }
  };

  const setupPlanner = () => {
    const state = loadPlannerState();
    const packageWrap = byId("planner-packages");
    const serviceWrap = byId("planner-services");
    const billingWrap = byId("planner-billing");
    const decrement = byId("hours-decrement");
    const increment = byId("hours-increment");
    const hoursValue = byId("planner-hours-value");
    const priceValue = byId("planner-price");
    const priceSuffix = byId("planner-price-suffix");
    const summaryLabel = byId("planner-summary-label");
    const summaryCopy = byId("planner-summary-copy");
    const includedScope = byId("planner-included-scope");
    const plannerStatus = byId("planner-status");
    const downloadBrief = byId("download-brief");
    const downloadInvoice = byId("download-invoice");
    const form = byId("planner-fields");

    if (!packageWrap || !serviceWrap || !billingWrap || !decrement || !increment || !hoursValue || !priceValue || !priceSuffix || !summaryLabel || !summaryCopy || !includedScope || !plannerStatus || !downloadBrief || !downloadInvoice || !form) {
      return;
    }

    const save = () => {
      localStorage.setItem(storageKey, JSON.stringify(state));
      plannerStatus.textContent = "Saved locally";
    };

    const getSelectedPackage = () => content.planner.packages.find((item) => item.id === state.packageId) || content.planner.packages[0];
    const getSelectedService = () => content.planner.services.find((item) => item.id === state.serviceId) || content.planner.services[0];
    const getSelectedBilling = () => content.planner.billingCycles.find((item) => item.id === state.billingId) || content.planner.billingCycles[0];

    const calculatePrice = () => {
      if (state.packageId === "base") {
        return null;
      }

      const hoursFactor = state.hours / content.planner.pricing.baseHours;
      const cycle = getSelectedBilling();
      return Math.round(content.planner.pricing.proMonthlyUsd * hoursFactor * cycle.multiplier);
    };

    const updateSummary = () => {
      const selectedPackage = getSelectedPackage();
      const selectedService = getSelectedService();
      const selectedBilling = getSelectedBilling();
      const price = calculatePrice();

      packageWrap.querySelectorAll("[data-package-id]").forEach((button) => {
        const active = button.getAttribute("data-package-id") === state.packageId;
        button.classList.toggle("is-active", active);
        button.setAttribute("aria-pressed", active ? "true" : "false");
      });

      serviceWrap.querySelectorAll("[data-service-id]").forEach((button) => {
        const active = button.getAttribute("data-service-id") === state.serviceId;
        button.classList.toggle("is-active", active);
        button.setAttribute("aria-pressed", active ? "true" : "false");
      });

      billingWrap.querySelectorAll("[data-billing-id]").forEach((button) => {
        const active = button.getAttribute("data-billing-id") === state.billingId;
        button.classList.toggle("is-active", active);
        button.setAttribute("aria-pressed", active ? "true" : "false");
      });

      hoursValue.textContent = `${state.hours}H`;
      summaryLabel.textContent = selectedPackage.label === "Pro" ? `${selectedBilling.label} retainer` : "Project quote";
      summaryCopy.textContent = `${selectedService.label} / ${selectedPackage.short}`;
      includedScope.textContent = state.packageId === "pro"
        ? content.planner.invoiceTemplate.includedScope
        : "Scope, quantity, revisions, and delivery pace are defined from the brief before quoting.";

      if (price === null) {
        priceValue.textContent = content.planner.pricing.baseLabel;
        priceSuffix.textContent = "";
      } else {
        priceValue.textContent = `$${price.toLocaleString("en-US")}`;
        priceSuffix.textContent = ` / ${selectedBilling.id === "monthly" ? "mo" : selectedBilling.id === "quarterly" ? "qtr" : "yr"}`;
      }
    };

    const plannerFields = content.planner.fields.map((field) => byId(field.id)).filter(Boolean);
    plannerFields.forEach((field) => {
      field.value = state[field.name] || "";
      field.addEventListener("input", () => {
        state[field.name] = field.value;
        save();
      });
    });

    packageWrap.addEventListener("click", (event) => {
      const button = event.target.closest("[data-package-id]");
      if (!button) {
        return;
      }

      state.packageId = button.getAttribute("data-package-id");
      updateSummary();
      save();
    });

    serviceWrap.addEventListener("click", (event) => {
      const button = event.target.closest("[data-service-id]");
      if (!button) {
        return;
      }

      state.serviceId = button.getAttribute("data-service-id");
      updateSummary();
      save();
    });

    billingWrap.addEventListener("click", (event) => {
      const button = event.target.closest("[data-billing-id]");
      if (!button) {
        return;
      }

      state.billingId = button.getAttribute("data-billing-id");
      updateSummary();
      save();
    });

    decrement.addEventListener("click", () => {
      state.hours = Math.max(content.planner.hours.min, state.hours - content.planner.hours.step);
      updateSummary();
      save();
    });

    increment.addEventListener("click", () => {
      state.hours = Math.min(content.planner.hours.max, state.hours + content.planner.hours.step);
      updateSummary();
      save();
    });

    const buildBriefText = () => {
      const service = getSelectedService();
      const billing = getSelectedBilling();
      const price = calculatePrice();

      return [
        "MARMASAN PROJECT BRIEF",
        "",
        `Client: ${state.clientName || "[not provided]"}`,
        `Company: ${state.clientCompany || "[not provided]"}`,
        `Email: ${state.clientEmail || "[not provided]"}`,
        `Project: ${state.projectName || "[not provided]"}`,
        `Service: ${service.label}`,
        `Package: ${getSelectedPackage().label}`,
        `Reserved hours / business day: ${state.hours}`,
        `Billing: ${billing.label}`,
        `Planning figure: ${price === null ? "Custom quote" : `$${price} ${content.planner.pricing.currencyLabel}`}`,
        `Deadline: ${state.deadline || "[not provided]"}`,
        "",
        "Deliverables:",
        state.deliverables || "[not provided]",
        "",
        "Notes:",
        state.notes || "[not provided]",
        "",
        "Planner note:",
        content.planner.estimateNote
      ].join("\n");
    };

    const buildInvoiceRequestText = () => {
      const service = getSelectedService();
      const billing = getSelectedBilling();
      const price = calculatePrice();
      const selectedPackage = getSelectedPackage();
      const description = state.packageId === "pro"
        ? `${content.planner.invoiceTemplate.includedScope} Service focus: ${service.label}. Reserved hours / business day: ${state.hours}.`
        : `Custom ${service.label} engagement based on approved brief. Reserved hours / business day target: ${state.hours}.`;

      return [
        "MARMASAN INVOICE REQUEST DRAFT",
        "",
        `From: ${content.planner.invoiceTemplate.senderName}`,
        `Location: ${content.planner.invoiceTemplate.location}`,
        `Email: ${content.planner.invoiceTemplate.email}`,
        `Phone / Telegram / WhatsApp: ${content.planner.invoiceTemplate.phone}`,
        "",
        `Bill To: ${state.clientCompany || state.clientName || "[client not provided]"}`,
        `Contact person: ${state.clientName || "[not provided]"}`,
        `Client email: ${state.clientEmail || "[not provided]"}`,
        "",
        `Project: ${state.projectName || "[not provided]"}`,
        `Package: ${selectedPackage.label}`,
        `Service: ${service.label}`,
        `Period: ${billing.label}`,
        `Description of services: ${description}`,
        `Draft amount: ${price === null ? "Custom quote required" : `$${price} ${content.planner.pricing.currencyLabel}`}`,
        "",
        "Payment terms:",
        ...content.planner.invoiceTemplate.paymentTerms.map((item) => `- ${item}`),
        "",
        "Client notes:",
        state.notes || "[not provided]",
        "",
        "Deliverables / scope:",
        state.deliverables || "[not provided]"
      ].join("\n");
    };

    const downloadText = (filename, text) => {
      const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = filename;
      document.body.append(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
    };

    downloadBrief.addEventListener("click", () => {
      downloadText("marmasan-project-brief.txt", buildBriefText());
    });

    downloadInvoice.addEventListener("click", () => {
      downloadText("marmasan-invoice-request.txt", buildInvoiceRequestText());
    });

    updateSummary();
  };

  const setupLightbox = () => {
    const lightbox = byId("lightbox");
    const image = byId("lightbox-image");
    const title = byId("lightbox-title");
    const description = byId("lightbox-description");
    const closeButton = byId("lightbox-close");
    const stage = lightbox ? lightbox.querySelector(".lightbox-stage") : null;
    let lastTrigger = null;

    if (!lightbox || !image || !title || !description || !closeButton || !stage) {
      return;
    }

    const close = () => {
      lightbox.classList.remove("is-open");
      lightbox.classList.remove("is-banner-view");
      lightbox.setAttribute("aria-hidden", "true");
      image.src = "";
      document.body.style.overflow = "";

      if (lastTrigger) {
        lastTrigger.focus();
      }
    };

    const open = (trigger) => {
      lastTrigger = trigger;
      image.src = trigger.dataset.preview || "";
      image.alt = trigger.dataset.title || "Project preview";
      title.textContent = trigger.dataset.title || "Preview";
      description.textContent = trigger.dataset.description || "";
      lightbox.classList.toggle("is-banner-view", trigger.dataset.previewLayout === "banner");
      lightbox.classList.add("is-open");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      closeButton.focus();
    };

    document.addEventListener("click", (event) => {
      const trigger = event.target.closest(".media-trigger");
      if (trigger) {
        open(trigger);
      }

      if (event.target === lightbox) {
        close();
      }
    });

    closeButton.addEventListener("click", close);

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && lightbox.classList.contains("is-open")) {
        close();
      }
    });
  };

  const setupRevealObserver = () => {
    const nodes = document.querySelectorAll("[data-reveal]");
    if (!nodes.length) {
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.16,
      rootMargin: "0px 0px -8% 0px"
    });

    nodes.forEach((node) => observer.observe(node));
  };

  const setupSectionObserver = () => {
    const sections = document.querySelectorAll("[data-section]");
    const links = document.querySelectorAll("[data-nav-link]");

    if (!sections.length || !links.length) {
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }

        const name = entry.target.getAttribute("data-section");
        links.forEach((link) => {
          const active = link.getAttribute("data-nav-link") === name;
          link.classList.toggle("is-active", active);

          if (active) {
            link.setAttribute("aria-current", "page");
          } else {
            link.removeAttribute("aria-current");
          }
        });
      });
    }, {
      threshold: 0.45
    });

    sections.forEach((section) => observer.observe(section));
  };

  const setupTopbar = () => {
    const topbar = byId("topbar");
    if (!topbar) {
      return;
    }

    const update = () => {
      topbar.classList.toggle("is-scrolled", window.scrollY > 16);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
  };

  const markReady = () => {
    window.setTimeout(() => {
      document.body.classList.add("is-ready");
      document.body.classList.remove("is-loading");
    }, 200);
  };

  renderHero();
  renderWork();
  renderPlanner();
  renderContact();
  setupPlanner();
  setupLightbox();
  setupRevealObserver();
  setupSectionObserver();
  setupTopbar();

  if (document.readyState === "complete") {
    markReady();
  } else {
    window.addEventListener("load", markReady, { once: true });
  }
}());
