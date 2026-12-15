(() => {
  const field = document.getElementById("dialogField");
  if (!field || !window.MutationObserver) return;

  const addDiceToLevelUps = () => {
    const groups = field.querySelectorAll(".levelup-group");
    if (groups.length && !field.querySelector(".levelup-current-stats")) {
      const details = document.createElement("details");
      details.className = "levelup-current-stats";
      const summary = document.createElement("summary");
      summary.textContent = "Current stats";
      const grid = document.createElement("div");
      grid.className = "levelup-current-stats-grid";

      const stats = Array.from(document.querySelectorAll("#abilities .ability")).map((ability) => ({
        label: ability.querySelector("small")?.textContent.trim() || "Ability",
        value: ability.querySelector(".ability-value")?.textContent.trim() || "—"
      }));
      const currentHp = document.getElementById("hpCurrent")?.textContent.trim() || "—";
      const maxHp = document.getElementById("hpMax")?.textContent.trim() || "—";
      stats.push(
        { label: "HP", value: currentHp + " / " + maxHp },
        { label: "AC", value: document.getElementById("acView")?.textContent.trim() || "—" }
      );

      stats.forEach(({ label, value }) => {
        const item = document.createElement("div");
        item.className = "levelup-current-stat";
        const name = document.createElement("span");
        name.textContent = label;
        const statValue = document.createElement("strong");
        statValue.textContent = value;
        item.append(name, statValue);
        grid.append(item);
      });

      details.append(summary, grid);
      field.insertBefore(details, groups[0]);
    }

    groups.forEach((group) => {
      const input = group.querySelector(".levelup-hp");
      if (!input || group.querySelector(".levelup-die-roll")) return;

      const existingLabel = Array.from(group.querySelectorAll("label")).find(
        (label) => label.htmlFor === input.id
      );
      const labelText = existingLabel?.textContent.trim() || "HP increase (1–10)";
      existingLabel?.remove();

      const row = document.createElement("div");
      row.className = "levelup-hp-row";

      const hpLabel = document.createElement("label");
      hpLabel.htmlFor = input.id;
      hpLabel.append(document.createTextNode(labelText), input);
      row.append(hpLabel);

      const button = document.createElement("button");
      button.type = "button";
      button.className = "levelup-die-roll";
      const level = group.querySelector("h3")?.textContent.replace(/^Level\s+/, "") || "";
      button.setAttribute("aria-label", "Roll a D10 for level " + level + " HP increase");

      const canvas = document.createElement("canvas");
      canvas.className = "levelup-die-model";
      canvas.width = 192;
      canvas.height = 192;
      canvas.setAttribute("aria-hidden", "true");
      const caption = document.createElement("span");
      caption.textContent = "D10";
      button.append(canvas, caption);

      const status = document.createElement("small");
      status.className = "levelup-die-status";
      status.setAttribute("aria-live", "polite");
      status.textContent = "Tap D10 to roll HP";
      row.append(button, status);

      const abilityGrid = group.querySelector(".levelup-grid");
      if (abilityGrid) group.insertBefore(row, abilityGrid);
      else group.append(row);

      if (window.archmagesGateDice) window.archmagesGateDice.render(canvas, 10);
      button.addEventListener("click", () => {
        const roll = 1 + Math.floor(Math.random() * 10);
        status.textContent = "Rolling D10...";
        if (!window.archmagesGateDice) {
          status.textContent = "Dice are unavailable.";
          return;
        }
        input.value = String(roll);
        window.archmagesGateDice.roll(canvas, 10, roll, () => {
          status.textContent = "Rolled " + roll + "; HP increase set to " + roll + ".";
        });
      });
    });

    const prompt = field.querySelector(".notice");
    if (prompt && prompt.textContent.startsWith("Choose an HP increase")) {
      prompt.textContent = "Tap a D10 or enter an HP increase from 1 to 10, then choose three different abilities for each new level. Ability totals cannot exceed +10.";
    }
  };

  const observer = new MutationObserver(addDiceToLevelUps);
  observer.observe(field, { childList: true, subtree: true });
})();
