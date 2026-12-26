// SPDX-License-Identifier: CC-BY-4.0 AND MIT | (c) 2026 Benjamin Moss | instructional text: CC BY 4.0; program logic: MIT. See LICENSING.md
(() => {
  "use strict";
  const experiments = {
    "adv-logic-01": { section: 2, title: "Test a countervaluation" },
    "adv-logic-04": { section: 2, title: "Change a modal model" },
    "adv-logic-06": { section: 0, title: "Adjust the catalog-audit model" }
  };

  function posterior(prior, sensitivity, falsePositive) {
    const trueFlags = prior * sensitivity;
    const falseFlags = (1 - prior) * falsePositive;
    const evidence = trueFlags + falseFlags;
    return { trueFlags, falseFlags, evidence, probability: evidence ? trueFlags / evidence : null };
  }

  function valuations(p, q) {
    return { conditional: !p || q, converse: !q || p, countermodel: (!p || q) && q && !p };
  }

  function modal(access, w, v) {
    const values = [...(access.self ? [w] : []), ...(access.other ? [v] : [])];
    return { box: values.every(Boolean), diamond: values.some(Boolean), atW: w };
  }

  function render(id, index, parent, ui) {
    const instrument = experiments[id];
    if (!instrument || instrument.section !== index) return;
    const { el, select, details } = ui;
    const box = details(instrument.title, parent);
    box.className = "experiment";
    const flag = (label, checked) => {
      const control = el("input", "", el("label", label + " ", box));
      control.type = "checkbox";
      control.checked = checked;
      return control;
    };
    const status = () => {
      const p = el("p", "", box);
      p.setAttribute("role", "status");
      return p;
    };
    const truth = condition => condition ? "true" : "false";
    const watch = (inputs, action) => {
      inputs.forEach(input => input.addEventListener("change", action));
      action();
    };
    if (id === "adv-logic-01") {
      el("p", "Vary P and Q. The candidate inference is P → Q, Q ⊨ P.", box);
      const p = flag("P is true", false);
      const q = flag("Q is true", true);
      const result = status();
      watch([p, q], () => {
        const v = valuations(p.checked, q.checked);
        result.textContent = "P → Q is " + truth(v.conditional) + ". Q → P is " + truth(v.converse) + ". " +
          (v.countermodel ? "Both premises hold and P is false: this is a countermodel." :
            "This valuation does not refute the inference.");
      });
    }
    if (id === "adv-logic-04") {
      el("p", "Evaluate □P and ◇P at w. Any enabled edge is an accessible alternative.", box);
      const self = flag("w can access itself", false);
      const other = flag("w can access v", true);
      const w = flag("P is true at w", false);
      const v = flag("P is true at v", true);
      const result = status();
      watch([self, other, w, v], () => {
        const m = modal({ self: self.checked, other: other.checked }, w.checked, v.checked);
        result.textContent = "At w, □P is " + truth(m.box) + ", ◇P is " + truth(m.diamond) +
          ", and P is " + truth(m.atW) + ". " +
          (!self.checked && !other.checked ? "With no alternatives, the universal condition is vacuously satisfied." :
            m.box && !m.atW ? "This valuation refutes □P → P at w." : "");
      });
    }
    if (id === "adv-logic-06") {
      el("p", "Change the prevalence, sensitivity and false-positive rate. These are inputs to a stipulated model.", box);
      const pct = values => values.map(value => [String(value), value + "%"]);
      const prevalence = select("Error prevalence", pct([0, 1, 5, 20, 50, 100]), box);
      const sensitivity = select("Flag rate for an error", pct([0, 50, 75, 90, 100]), box);
      const falsePositive = select("Flag rate for a correct record", pct([0, 1, 9, 20, 50, 100]), box);
      prevalence.value = "1";
      sensitivity.value = "90";
      falsePositive.value = "9";
      const result = status();
      const number = new Intl.NumberFormat(undefined, { maximumFractionDigits: 2 });
      watch([prevalence, sensitivity, falsePositive], () => {
        const m = posterior(Number(prevalence.value) / 100, Number(sensitivity.value) / 100,
          Number(falsePositive.value) / 100);
        result.textContent = m.probability === null ?
          "The model gives the flag probability zero, so the posterior conditional on a flag is undefined." :
          "Per 10,000 records, expect " + number.format(10000 * m.trueFlags) + " flagged errors and " +
          number.format(10000 * m.falseFlags) + " flagged correct records. After a flag, the error probability is " +
          number.format(100 * m.probability) + "%.";
      });
    }
  }
  window.PHILOSOPHY_EXPERIMENTS = { render, posterior, valuations, modal };
})();
