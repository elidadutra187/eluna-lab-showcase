import test from "node:test";
import assert from "node:assert/strict";
import {
  imagePlan,
  campaignPlan,
  taskPlan,
  tenantKey,
  projectEvent,
} from "../demos/contracts.mjs";
test("image review uses SKU when product names collide and never imports files", () => {
  const rows = imagePlan(
    'sku,name\nDEMO-001,"Caderno, Aurora"\nDEMO-002,"Caderno, Aurora"',
    "DEMO-002_1.jpg\nUNKNOWN_1.png",
  );
  assert.equal(rows[0].sku, "DEMO-002");
  assert.equal(rows[0].product, "Caderno, Aurora");
  assert.equal(rows[0].dry_run, true);
  assert.equal(rows[1].status, "review_unmatched");
});
test("CSV rejects duplicate identity, malformed quoting and duplicate assets", () => {
  assert.throws(() => imagePlan("sku,name\nA,A\nA,B", "A_1.jpg"));
  assert.throws(() => imagePlan('sku,name\nA,"unfinished', "A_1.jpg"));
  assert.throws(() => imagePlan("sku,name\nA,Demo", "A_1.jpg\nA_1.jpg"));
});
test("campaign planning uses integer cents and implements no provider submission", () => {
  const result = campaignPlan({
    client: "Loja Aurora fictícia",
    campaigns: [
      { name: "A", objective: "traffic", daily_budget_brl: 10.11 },
      { name: "B", objective: "sales", daily_budget_brl: 0.22 },
    ],
  });
  assert.equal(result.total_daily_budget_brl, 10.33);
  assert.equal(result.submission, "not_implemented");
  assert.equal(result.dry_run, true);
});
test("campaign planning refuses credentials, invalid money and duplicate names", () => {
  const row = { name: "A", objective: "traffic", daily_budget_brl: 10 };
  assert.throws(() =>
    campaignPlan({ client: "Demo", campaigns: [row], api_key: "fictional" }),
  );
  for (const n of [NaN, Infinity, -1, 1.234])
    assert.throws(() =>
      campaignPlan({
        client: "Demo",
        campaigns: [{ ...row, daily_budget_brl: n }],
      }),
    );
  assert.throws(() => campaignPlan({ client: "Demo", campaigns: [row, row] }));
});
test("task demo respects available minutes without collecting health data", () => {
  assert.deepEqual(taskPlan(0).selected, []);
  const result = taskPlan(8);
  assert.equal(result.selected.length, 2);
  assert.equal(result.remaining_minutes, 0);
  assert.equal(result.persistence, "none");
  assert.throws(() => taskPlan(-1));
});
test("generic tenant contracts separate platforms and refuse cross-store projection", () => {
  const context = { platform: "nuvemshop", store: "demo_a" },
    tenant = tenantKey(context.platform, context.store);
  assert.notEqual(tenant, tenantKey("yampi", "demo_a"));
  assert.throws(() =>
    projectEvent(
      { tenant: tenantKey("nuvemshop", "demo_b"), id: "event_1", version: 1 },
      context,
    ),
  );
  assert.equal(
    projectEvent({ tenant, id: "event_1", version: 1 }, context).tenant,
    tenant,
  );
  assert.throws(() => tenantKey("shopify", "a:b"));
});
