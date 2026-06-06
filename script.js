(function () {
  "use strict";

  /* ── Utilitários de formatação ── */
  const formatCPF = (value) => {
    const digits = value.replace(/\D/g, "").slice(0, 11);
    return digits
      .replace(/(\d{3})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d{1,2})$/, "$1-$2");
  };

  const formatRG = (value) => {
    const digits = value.replace(/\D/g, "").slice(0, 9);
    return digits
      .replace(/(\d{2})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d{1})$/, "$1-$2");
  };

  const formatPhone = (value) => {
    const digits = value.replace(/\D/g, "").slice(0, 11);
    if (digits.length <= 10) {
      return digits
        .replace(/(\d{2})(\d)/, "($1) $2")
        .replace(/(\d{4})(\d)/, "$1-$2");
    }
    return digits
      .replace(/(\d{2})(\d)/, "($1) $2")
      .replace(/(\d{5})(\d)/, "$1-$2");
  };

  const formatCurrency = (value) => {
    const digits = value.replace(/\D/g, "");
    if (!digits) return "";
    const num = parseInt(digits, 10) / 100;
    return num.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  };

  const parseCurrency = (value) => {
    const digits = value.replace(/\D/g, "");
    return digits ? parseInt(digits, 10) / 100 : 0;
  };

  /* ── Validação CPF ── */
  const validateCPF = (cpf) => {
    const digits = cpf.replace(/\D/g, "");
    if (digits.length !== 11 || /^(\d)\1+$/.test(digits)) return false;

    let sum = 0;
    for (let i = 0; i < 9; i++) sum += parseInt(digits[i], 10) * (10 - i);
    let rest = (sum * 10) % 11;
    if (rest === 10) rest = 0;
    if (rest !== parseInt(digits[9], 10)) return false;

    sum = 0;
    for (let i = 0; i < 10; i++) sum += parseInt(digits[i], 10) * (11 - i);
    rest = (sum * 10) % 11;
    if (rest === 10) rest = 0;
    return rest === parseInt(digits[10], 10);
  };

  const validateEmail = (email) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const validateAge = (dateStr) => {
    if (!dateStr) return false;
    const birth = new Date(dateStr + "T00:00:00");
    const today = new Date();
    let age = today.getFullYear() - birth.getFullYear();
    const m = today.getMonth() - birth.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) age--;
    return age >= 18 && age <= 100;
  };

  /* ── Máscaras de input ── */
  const cpfInput = document.getElementById("cpf");
  const rgInput = document.getElementById("rg");
  const phoneInput = document.getElementById("telefone");
  const valorInput = document.getElementById("valorEmprestimo");

  cpfInput?.addEventListener("input", (e) => {
    e.target.value = formatCPF(e.target.value);
  });

  rgInput?.addEventListener("input", (e) => {
    e.target.value = formatRG(e.target.value);
  });

  phoneInput?.addEventListener("input", (e) => {
    e.target.value = formatPhone(e.target.value);
  });

  valorInput?.addEventListener("input", (e) => {
    e.target.value = formatCurrency(e.target.value);
  });

  /* ── Navegação mobile ── */
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");

  navToggle?.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(open));
  });

  navLinks?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      navToggle?.setAttribute("aria-expanded", "false");
    });
  });

  /* ── Header scroll ── */
  const header = document.querySelector(".header");
  window.addEventListener("scroll", () => {
    header?.classList.toggle("scrolled", window.scrollY > 20);
  }, { passive: true });

  /* ── Contador animado no hero ── */
  const animateCounter = (el) => {
    const target = parseFloat(el.dataset.count);
    const isDecimal = !Number.isInteger(target);
    const duration = 1800;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = target * eased;

      if (isDecimal) {
        el.textContent = current.toFixed(2).replace(".", ",");
      } else if (target >= 1000) {
        el.textContent = Math.floor(current).toLocaleString("pt-BR");
      } else {
        el.textContent = Math.floor(current);
      }

      if (progress < 1) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  };

  const statsObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.querySelectorAll("[data-count]").forEach(animateCounter);
          statsObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  const heroStats = document.querySelector(".hero-stats");
  if (heroStats) statsObserver.observe(heroStats);

  /* ── Reveal on scroll ── */
  const revealEls = document.querySelectorAll(".card, .step, .section-header, .simulador-panel, .loan-form, .info-card, .requisitos-panel, .faq-item");
  revealEls.forEach((el) => el.classList.add("reveal"));

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
  );

  revealEls.forEach((el) => revealObserver.observe(el));

  /* ── Cards de benefícios — hover com cursor ── */
  const benefitCards = document.querySelectorAll(".card-benefit");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  benefitCards.forEach((card) => {
    let rafId = null;

    const setTransform = (scale, rotateX, rotateY) => {
      card.style.transform = `perspective(900px) scale(${scale}) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    };

    const resetCard = () => {
      card.classList.remove("is-hovered");
      card.style.setProperty("--mouse-x", "50%");
      card.style.setProperty("--mouse-y", "50%");
      setTransform(1, 0, 0);
    };

    card.addEventListener("mouseenter", () => {
      card.classList.add("is-hovered");
      if (prefersReducedMotion) setTransform(1.04, 0, 0);
    });

    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;

      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        card.style.setProperty("--mouse-x", `${x * 100}%`);
        card.style.setProperty("--mouse-y", `${y * 100}%`);

        if (prefersReducedMotion) {
          setTransform(1.04, 0, 0);
          return;
        }

        const rotateY = (x - 0.5) * 16;
        const rotateX = (0.5 - y) * 16;
        setTransform(1.07, rotateX, rotateY);
      });
    });

    card.addEventListener("mouseleave", () => {
      if (rafId) cancelAnimationFrame(rafId);
      resetCard();
    });
  });

  /* ── Simulador ── */
  const simValor = document.getElementById("simValor");
  const simPrazo = document.getElementById("simPrazo");
  const simValorOut = document.getElementById("simValorOut");
  const simPrazoOut = document.getElementById("simPrazoOut");
  const simParcela = document.getElementById("simParcela");

  const TAXA_MENSAL = 0.0149;

  const calcParcela = (valor, meses) => {
    const i = TAXA_MENSAL;
    const parcela = (valor * i * Math.pow(1 + i, meses)) / (Math.pow(1 + i, meses) - 1);
    return parcela;
  };

  const updateSimulador = () => {
    const valor = parseFloat(simValor.value);
    const prazo = parseInt(simPrazo.value, 10);
    simValorOut.textContent = valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
    simPrazoOut.textContent = `${prazo} meses`;
    const parcela = calcParcela(valor, prazo);
    simParcela.textContent = parcela.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  };

  simValor?.addEventListener("input", updateSimulador);
  simPrazo?.addEventListener("input", updateSimulador);
  updateSimulador();

  /* ── Validação do formulário ── */
  const form = document.getElementById("loanForm");
  const submitBtn = document.getElementById("submitBtn");
  const modal = document.getElementById("successModal");

  const validators = {
    nome: (v) => {
      const trimmed = v.trim();
      if (trimmed.length < 3) return "Informe seu nome completo.";
      if (!/\s/.test(trimmed)) return "Informe nome e sobrenome.";
      return "";
    },
    dataNascimento: (v) => {
      if (!v) return "Informe sua data de nascimento.";
      if (!validateAge(v)) return "É necessário ter entre 18 e 100 anos.";
      return "";
    },
    estadoCivil: (v) => (!v ? "Selecione seu estado civil." : ""),
    cpf: (v) => {
      if (!v) return "Informe seu CPF.";
      if (!validateCPF(v)) return "CPF inválido.";
      return "";
    },
    rg: (v) => {
      const digits = v.replace(/\D/g, "");
      if (digits.length < 7) return "Informe um RG válido.";
      return "";
    },
    telefone: (v) => {
      const digits = v.replace(/\D/g, "");
      if (digits.length < 10) return "Informe um telefone válido.";
      return "";
    },
    email: (v) => {
      if (!v) return "Informe seu e-mail.";
      if (!validateEmail(v)) return "E-mail inválido.";
      return "";
    },
    endereco: (v) => (v.trim().length < 10 ? "Informe o endereço completo." : ""),
    modalidade: (v) => (!v ? "Selecione a modalidade de crédito." : ""),
    tipoConta: (v) => (!v ? "Selecione o tipo de conta." : ""),
    valorEmprestimo: (v) => {
      if (!v || !v.trim()) return "Informe o valor do empréstimo.";
      const val = parseCurrency(v);
      if (val <= 0) return "Informe o valor do empréstimo.";
      if (val < 500) return "Valor mínimo: R$ 500,00.";
      if (val > 70000) return "Valor máximo: R$ 70.000,00.";
      return "";
    },
    seguroEmprestimo: (v) => (!v ? "Informe se deseja o seguro do empréstimo." : ""),
    consentimento: (_, el) => (!el.checked ? "É necessário autorizar o tratamento de dados." : ""),
  };

  const getSegurosSelecionados = () =>
    [...form.querySelectorAll('input[name="seguros[]"]:checked')].map((el) => el.value);

  const validateSegurosAdicionais = () => {
    const grid = document.getElementById("segurosGrid");
    const errorEl = document.getElementById("error-segurosAdicionais");
    const message = getSegurosSelecionados().length === 0
      ? "Selecione ao menos um seguro de interesse."
      : "";
    grid?.classList.toggle("invalid", !!message);
    if (errorEl) errorEl.textContent = message;
    return !message;
  };

  const seguroLabels = {
    vida: "Seguro de vida",
    casa: "Seguro residencial",
    carro: "Seguro auto",
    negocio: "Seguro do negócio",
    terceiros: "Seguro de terceiros",
    eletroeletronicos: "Seguro eletroeletrônicos",
  };

  const showError = (fieldId, message) => {
    const input = document.getElementById(fieldId);
    const errorEl = document.getElementById(`error-${fieldId}`);
    if (input) {
      input.classList.toggle("invalid", !!message);
      const hasValue = input.type === "checkbox" ? input.checked : Boolean(input.value?.trim());
      input.classList.toggle("valid", !message && hasValue);
    }
    if (errorEl) errorEl.textContent = message;
  };

  const validateField = (fieldId) => {
    const input = document.getElementById(fieldId);
    if (!input || !validators[fieldId]) return true;
    const message = validators[fieldId](input.type === "checkbox" ? null : input.value, input);
    showError(fieldId, message);
    return !message;
  };

  Object.keys(validators).forEach((fieldId) => {
    const input = document.getElementById(fieldId);
    if (!input) return;
    input.addEventListener("blur", () => validateField(fieldId));
    if (input.type === "checkbox" || input.tagName === "SELECT") {
      input.addEventListener("change", () => validateField(fieldId));
    } else {
      input.addEventListener("input", () => {
        if (input.classList.contains("invalid")) validateField(fieldId);
      });
    }
  });

  form.querySelectorAll('input[name="seguros[]"]').forEach((cb) => {
    cb.addEventListener("change", validateSegurosAdicionais);
  });

  form?.addEventListener("submit", async (e) => {
    e.preventDefault();

    let valid = true;
    Object.keys(validators).forEach((fieldId) => {
      if (!validateField(fieldId)) valid = false;
    });
    if (!validateSegurosAdicionais()) valid = false;

    if (!valid) {
      const firstInvalid = form.querySelector(".invalid, .seguros-grid.invalid");
      if (firstInvalid?.classList.contains("seguros-grid")) {
        firstInvalid.querySelector("input")?.focus();
      } else {
        firstInvalid?.focus();
      }
      return;
    }

    submitBtn.classList.add("loading");
    submitBtn.disabled = true;

    const formData = {
      nome: document.getElementById("nome").value.trim(),
      dataNascimento: document.getElementById("dataNascimento").value,
      estadoCivil: document.getElementById("estadoCivil").value,
      cpf: document.getElementById("cpf").value,
      rg: document.getElementById("rg").value,
      telefone: document.getElementById("telefone").value,
      email: document.getElementById("email").value.trim(),
      endereco: document.getElementById("endereco").value.trim(),
      modalidade: document.getElementById("modalidade").value,
      tipoConta: document.getElementById("tipoConta").value,
      valorEmprestimo: parseCurrency(document.getElementById("valorEmprestimo").value),
      seguroEmprestimo: document.getElementById("seguroEmprestimo").value,
      segurosAdicionais: getSegurosSelecionados(),
      enviadoEm: new Date().toISOString(),
    };

    await new Promise((r) => setTimeout(r, 1500));

    console.log("Solicitação de empréstimo:", formData);

    submitBtn.classList.remove("loading");
    submitBtn.disabled = false;

    const modalMessage = document.getElementById("modalMessage");
    let msg = `Olá, ${formData.nome.split(" ")[0]}! Recebemos sua solicitação de ${formData.valorEmprestimo.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}.`;

    if (formData.seguroEmprestimo === "sim") {
      msg += " Incluímos sua preferência pelo seguro do empréstimo na análise.";
    }

    if (formData.segurosAdicionais.length) {
      const nomes = formData.segurosAdicionais.map((id) => seguroLabels[id] || id).join(", ");
      msg += ` Também registramos interesse em: ${nomes}.`;
    }

    msg += ` Em breve entraremos em contato pelo e-mail ${formData.email}.`;
    modalMessage.textContent = msg;

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    form.reset();
    form.querySelectorAll(".valid, .invalid").forEach((el) => {
      el.classList.remove("valid", "invalid");
    });
    form.querySelectorAll(".error-msg").forEach((el) => {
      el.textContent = "";
    });
    document.getElementById("segurosGrid")?.classList.remove("invalid");
  });

  form?.addEventListener("reset", () => {
    setTimeout(() => {
      form.querySelectorAll(".valid, .invalid").forEach((el) => {
        el.classList.remove("valid", "invalid");
      });
      form.querySelectorAll(".error-msg").forEach((el) => {
        el.textContent = "";
      });
      document.getElementById("segurosGrid")?.classList.remove("invalid");
    }, 0);
  });

  /* ── Modal ── */
  document.querySelectorAll("[data-close-modal]").forEach((el) => {
    el.addEventListener("click", () => {
      modal.hidden = true;
      document.body.style.overflow = "";
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) {
      modal.hidden = true;
      document.body.style.overflow = "";
    }
  });
})();
