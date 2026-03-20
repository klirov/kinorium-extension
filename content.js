const style = document.createElement("style");
style.textContent = `
  .main-container,
  .topMenu__wrapper,
  .topMenu,
  .main-table_content,
  .container__bottom-buttons,
  .footer-wrapper {
    max-width: 1600px !important; 
    width: 100% !important;
  }
`;
document.head.append(style);

const tableStyle = document.createElement("style");
tableStyle.textContent = `
  * {
  font-family: Inter, sans-serif !important;
  }

  .serial-page__rating-table,
  .serial-rating-table-wrap {
    max-width: 100% !important;
    width: 100% !important;
    margin: 20px 0 !important;
  }

  .serial-rating-table {
    width: 100% !important;
    table-layout: fixed !important;
  }

  .serial-rating-table td {
    height: 40px !important;
    padding: 0 !important;
    vertical-align: middle !important;
  }

  .serial-rating-table__link-episode {
    display: flex !important;
    align-items: center;
    justify-content: center;
    height: 100% !important;
    width: 100% !important;
    font-size: 16rem !important;
    font-weight: 500 !important;
    text-decoration: none !important;
  }

  .serial-rating-table__count-row {
    font-size: 14rem !important;
    color: #888 !important;
    background: transparent !important;
  }
`;
document.head.append(tableStyle);

(function changeColors() {
  const applyHeatMap = () => {
    const table = document.querySelector(".serial-rating-table");
    if (!table) return;

    table.style.setProperty("font-family", "'Inter', sans-serif", "important");
    table.style.setProperty("font-variant-numeric", "tabular-nums", "important");

    const cells = table.querySelectorAll("td:not(.serial-rating-table__count-row)");

    cells.forEach((cell) => {
      if (cell.dataset.applied === "true") return;

      const ratingLink = cell.querySelector(".serial-rating-table__link-episode");
      if (!ratingLink) return;

      const score = parseFloat(ratingLink.textContent.trim().replace(",", "."));

      if (!isNaN(score)) {
        let bgColor = "";
        let textColor = "#fff";

        if (score >= 9) bgColor = "#1b5e20";
        else if (score >= 8.5) bgColor = "#2e7d32";
        else if (score >= 8) bgColor = "#43a047";
        else if (score >= 7.5) bgColor = "#7cb342";
        else if (score >= 7) bgColor = "#c0ca33";
        else if (score >= 6.5) {
          bgColor = "#fdd835";
          textColor = "#000";
        } else if (score >= 6) {
          bgColor = "#ffb300";
          textColor = "#000";
        } else if (score >= 5) {
          bgColor = "#fb8c00";
          textColor = "#000";
        } else if (score >= 4) bgColor = "#e53935";
        else bgColor = "#b71c1c";

        cell.style.setProperty("background-color", bgColor, "important");
        cell.style.setProperty("transition", "background-color 0.25s ease, color 0.25s ease", "important");

        ratingLink.style.setProperty("color", textColor, "important");

        cell.dataset.applied = "true";
      }
    });
  };

  applyHeatMap();

  const observer = new MutationObserver(() => {
    applyHeatMap();
  });

  observer.observe(document.body, {
    childList: true,
    subtree: true,
  });
})();
