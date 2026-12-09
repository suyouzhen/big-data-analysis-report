const SCENARIOS = {
  retail: {
    trendTitle: "電商零售：月度資料處理量趨勢（TB）",
    trendSub: "含雙11檔期流量高峰與即時推薦日誌",
    labels: ["2025 Q3", "2025 Q4", "2026 Q1", "2026 Q2", "2026 Q3", "2026 Q4"],
    values: [42, 78, 61, 69, 85, 112],
    sources: [
      { name: "APP/網頁點擊行為流", pct: 44 },
      { name: "訂單與交易明細", pct: 26 },
      { name: "會員與行銷互動", pct: 18 },
      { name: "物流與庫存異動", pct: 12 }
    ],
    summary:
      "重點洞察：電商場域中非結構化點擊流佔整體數據量逾四成，透過即時串流推薦模型與購物車挽回策略，促成大檔期轉換率提升 21.4%，庫存週轉天數縮短 5.2 天。"
  },
  manufacturing: {
    trendTitle: "智慧製造：感測與影像分析容量（TB）",
    trendSub: "涵蓋機台高頻時序數據與 AOI 瑕疵檢測影像",
    labels: ["2025 Q3", "2025 Q4", "2026 Q1", "2026 Q2", "2026 Q3", "2026 Q4"],
    values: [65, 74, 88, 96, 115, 134],
    sources: [
      { name: "機台 PLC 高頻感測", pct: 48 },
      { name: "AOI 光學檢測影像", pct: 29 },
      { name: "MES 製程與工單紀錄", pct: 15 },
      { name: "設備維修保養日誌", pct: 8 }
    ],
    summary:
      "重點洞察：產線感測與影像資料成長最為顯著；導入邊緣預處理加上預測性維護模型後，關鍵設備異常提前 6 小時預警，非計畫停機時間降低 31%。"
  },
  finance: {
    trendTitle: "金融風控：高頻交易稽核與圖譜分析量（TB）",
    trendSub: "支援即時反詐欺與多維度信用風險評估",
    labels: ["2025 Q3", "2025 Q4", "2026 Q1", "2026 Q2", "2026 Q3", "2026 Q4"],
    values: [31, 36, 40, 47, 55, 64],
    sources: [
      { name: "刷卡與轉帳交易串流", pct: 41 },
      { name: "裝置指紋與網銀日誌", pct: 27 },
      { name: "關聯帳戶圖譜特徵", pct: 20 },
      { name: "外部徵信與法遵資料", pct: 12 }
    ],
    summary:
      "重點洞察：金融分析更重視極低延遲與資料真實性（Veracity）；結合串流規則引擎與圖神經網路，異常交易攔截反應壓縮至 120 毫秒內，誤報率下降 22%。"
  },
  healthcare: {
    trendTitle: "精準醫療：臨床與影像研究整合量（TB）",
    trendSub: "嚴格落實去識別化與權限分級下之多模態分析",
    labels: ["2025 Q3", "2025 Q4", "2026 Q1", "2026 Q2", "2026 Q3", "2026 Q4"],
    values: [28, 35, 44, 52, 66, 79],
    sources: [
      { name: "醫學影像（CT / MRI）", pct: 46 },
      { name: "電子病歷與檢驗數值", pct: 25 },
      { name: "穿戴式生理監測", pct: 17 },
      { name: "基因定序與臨床試驗", pct: 12 }
    ],
    summary:
      "重點洞察：醫療領域兼具高多樣性與高隱私要求；透過聯邦學習與標準化 FHIR 格式整合跨院影像及病歷資料，輔助早期風險篩檢準確率達 93.5%。"
  }
};

function renderTrendChart(labels, values) {
  const wrap = document.getElementById("trendChart");
  const w = 520;
  const h = 250;
  const pad = { top: 24, right: 24, bottom: 38, left: 42 };
  const plotW = w - pad.left - pad.right;
  const plotH = h - pad.top - pad.bottom;
  const maxVal = Math.max(...values) * 1.15;

  const points = values.map((v, i) => {
    const x = pad.left + (i / (values.length - 1)) * plotW;
    const y = pad.top + plotH - (v / maxVal) * plotH;
    return { x, y, v, label: labels[i] };
  });

  const linePath = points.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ");
  const areaPath = `${linePath} L ${points[points.length - 1].x.toFixed(1)} ${(pad.top + plotH).toFixed(1)} L ${points[0].x.toFixed(1)} ${(pad.top + plotH).toFixed(1)} Z`;

  const gridLines = [0.25, 0.5, 0.75, 1].map((ratio) => {
    const y = pad.top + plotH * (1 - ratio);
    const val = Math.round(maxVal * ratio);
    return `
      <line x1="${pad.left}" y1="${y.toFixed(1)}" x2="${w - pad.right}" y2="${y.toFixed(1)}" stroke="var(--border)" stroke-dasharray="4 4" />
      <text x="${pad.left - 8}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-size="11" fill="var(--text-muted)">${val}</text>
    `;
  }).join("");

  const dots = points.map((p) => `
    <circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="4.5" fill="var(--primary)" stroke="var(--surface)" stroke-width="2" />
    <text x="${p.x.toFixed(1)}" y="${(p.y - 10).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="700" fill="var(--text)">${p.v}</text>
    <text x="${p.x.toFixed(1)}" y="${h - 12}" text-anchor="middle" font-size="11" fill="var(--text-muted)">${p.label}</text>
  `).join("");

  wrap.innerHTML = `
    <svg viewBox="0 0 ${w} ${h}" role="img" aria-label="資料量成長折線圖">
      <defs>
        <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="var(--primary)" stop-opacity="0.28" />
          <stop offset="100%" stop-color="var(--primary)" stop-opacity="0.02" />
        </linearGradient>
      </defs>
      ${gridLines}
      <line x1="${pad.left}" y1="${pad.top + plotH}" x2="${w - pad.right}" y2="${pad.top + plotH}" stroke="var(--border)" />
      <path d="${areaPath}" fill="url(#areaGrad)" />
      <path d="${linePath}" fill="none" stroke="var(--primary)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
      ${dots}
    </svg>
  `;
}

function renderBarChart(sources) {
  const wrap = document.getElementById("barChart");
  const w = 520;
  const h = 250;
  const rowH = 52;
  const startY = 26;
  const barX = 165;
  const maxBarW = 290;

  const rows = sources.map((item, idx) => {
    const y = startY + idx * rowH;
    const barW = (item.pct / 55) * maxBarW;
    return `
      <text x="8" y="${y + 18}" font-size="12.5" font-weight="600" fill="var(--text)">${item.name}</text>
      <rect x="${barX}" y="${y + 4}" width="${maxBarW}" height="18" rx="9" fill="var(--surface-alt)" />
      <rect x="${barX}" y="${y + 4}" width="${barW.toFixed(1)}" height="18" rx="9" fill="${idx === 0 ? "var(--primary)" : "var(--accent)"}" />
      <text x="${barX + maxBarW + 12}" y="${y + 18}" font-size="12.5" font-weight="700" fill="var(--text)">${item.pct}%</text>
    `;
  }).join("");

  wrap.innerHTML = `
    <svg viewBox="0 0 ${w} ${h}" role="img" aria-label="資料來源佔比長條圖">
      ${rows}
    </svg>
  `;
}

function applyScenario(key) {
  const data = SCENARIOS[key];
  if (!data) return;
  document.getElementById("trendTitle").textContent = data.trendTitle;
  document.getElementById("trendSub").textContent = data.trendSub;
  document.getElementById("scenarioSummary").textContent = data.summary;
  renderTrendChart(data.labels, data.values);
  renderBarChart(data.sources);
}

document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    applyScenario(btn.dataset.scenario);
  });
});

const themeBtn = document.getElementById("themeToggle");
themeBtn.addEventListener("click", () => {
  const isDark = document.documentElement.getAttribute("data-theme") === "dark";
  document.documentElement.setAttribute("data-theme", isDark ? "light" : "dark");
  themeBtn.textContent = isDark ? "深色模式" : "淺色模式";
});

document.getElementById("printBtn").addEventListener("click", () => {
  window.print();
});

applyScenario("retail");
