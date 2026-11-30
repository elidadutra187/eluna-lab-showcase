// Clean-room educational examples. No commercial application code is imported.
export function imagePlan(csv, filenames) {
  if (
    typeof csv !== "string" ||
    typeof filenames !== "string" ||
    csv.length > 100000 ||
    filenames.length > 100000
  )
    throw Error("Entrada inválida ou grande demais.");
  // RFC-style quoted fields, including commas and escaped quotes.
  const rows = [];
  let row = [],
    field = "",
    quoted = false,
    closed = false;
  for (let i = 0; i <= csv.length; i++) {
    const ch = i === csv.length ? "\n" : csv[i];
    if (quoted) {
      if (ch === '"') {
        if (csv[i + 1] === '"') {
          field += '"';
          i++;
        } else {
          quoted = false;
          closed = true;
        }
      } else {
        if (i === csv.length) throw Error("CSV incompleto.");
        field += ch;
      }
      continue;
    }
    if (ch === '"') {
      if (field || closed) throw Error("CSV inválido.");
      quoted = true;
      continue;
    }
    if (ch === "," || ch === "\n" || ch === "\r") {
      row.push(field);
      field = "";
      closed = false;
      if (ch !== ",") {
        if (row.some((v) => v !== "")) rows.push(row);
        row = [];
        if (ch === "\r" && csv[i + 1] === "\n") i++;
      }
      continue;
    }
    if (closed) throw Error("CSV inválido.");
    field += ch;
  }
  if (rows.length < 2 || rows[0].join(",") !== "sku,name")
    throw Error("Use cabeçalho sku,name e ao menos um produto.");
  const products = new Map();
  for (const values of rows.slice(1)) {
    if (
      values.length !== 2 ||
      !/^[-A-Za-z0-9_]{1,64}$/.test(values[0]) ||
      !values[1].trim() ||
      products.has(values[0])
    )
      throw Error("Produto incompleto ou SKU duplicado.");
    products.set(values[0], values[1]);
  }
  const files = filenames
      .split(/\r?\n/)
      .map((s) => s.trim())
      .filter(Boolean),
    seen = new Set();
  return files.map((filename) => {
    if (seen.has(filename)) throw Error("Arquivo duplicado.");
    seen.add(filename);
    const match =
      /^([-A-Za-z0-9_]+)_([1-9][0-9]*)\.(?:jpg|jpeg|png|webp)$/i.exec(filename);
    const sku = match?.[1];
    return match && products.has(sku)
      ? {
          filename,
          sku,
          product: products.get(sku),
          status: "review_match",
          dry_run: true,
        }
      : { filename, status: "review_unmatched", dry_run: true };
  });
}

export function campaignPlan(input) {
  if (
    !input ||
    typeof input.client !== "string" ||
    !input.client.trim() ||
    input.client.length > 80 ||
    Object.keys(input).some((k) => !["client", "campaigns"].includes(k)) ||
    !Array.isArray(input.campaigns) ||
    !input.campaigns.length ||
    input.campaigns.length > 50
  )
    throw Error("Plano inválido. Use apenas o contrato de exemplo.");
  const seen = new Set();
  let cents = 0;
  const campaigns = input.campaigns.map((c) => {
    if (
      !c ||
      Object.keys(c).some(
        (k) => !["name", "objective", "daily_budget_brl"].includes(k),
      ) ||
      typeof c.name !== "string" ||
      !c.name.trim() ||
      c.name.length > 80 ||
      seen.has(c.name) ||
      !["awareness", "traffic", "leads", "sales"].includes(c.objective) ||
      typeof c.daily_budget_brl !== "number" ||
      !Number.isFinite(c.daily_budget_brl) ||
      c.daily_budget_brl < 0 ||
      c.daily_budget_brl > 100000
    )
      throw Error("Campanha inválida ou duplicada.");
    const amount = Math.round(c.daily_budget_brl * 100);
    if (Math.abs(c.daily_budget_brl * 100 - amount) > 1e-7)
      throw Error("Use no máximo duas casas decimais.");
    seen.add(c.name);
    cents += amount;
    return {
      name: c.name,
      objective: c.objective,
      daily_budget_brl: amount / 100,
    };
  });
  return {
    client: input.client,
    campaigns,
    total_daily_budget_brl: cents / 100,
    currency: "BRL",
    dry_run: true,
    submission: "not_implemented",
  };
}

export function taskPlan(minutes) {
  if (!Number.isInteger(minutes) || minutes < 0 || minutes > 60)
    throw Error("Escolha de 0 a 60 minutos.");
  const examples = [
    { task: "Organizar lista de leitura fictícia", minutes: 3 },
    { task: "Revisar calendário de demonstração", minutes: 5 },
    { task: "Separar material de um exercício", minutes: 10 },
  ];
  let left = minutes;
  const selected = examples.filter((item) => {
    if (item.minutes > left) return false;
    left -= item.minutes;
    return true;
  });
  return {
    selected,
    remaining_minutes: left,
    fictional: true,
    persistence: "none",
  };
}

export {
  tenantKey,
  projectEvent,
} from "../packages/tenant-contracts/index.mjs";
