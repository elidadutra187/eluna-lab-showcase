export function tenantKey(platform, store) {
  if (
    !["nuvemshop", "yampi", "shopify"].includes(platform) ||
    typeof store !== "string" ||
    !/^[-A-Za-z0-9_.]{1,100}$/.test(store)
  )
    throw Error("INVALID_IDENTITY");
  return `${platform}:${store}`;
}

export function projectEvent(event, trustedContext) {
  if (
    !trustedContext ||
    event?.tenant !==
      tenantKey(trustedContext.platform, trustedContext.store) ||
    typeof event?.id !== "string" ||
    !/^[-A-Za-z0-9_]{1,64}$/.test(event.id) ||
    !Number.isSafeInteger(event.version) ||
    event.version < 1
  )
    throw Error("INVALID_EVENT_CONTEXT");
  return {
    tenant: event.tenant,
    event_id: event.id,
    version: event.version,
    idempotency_key: `${event.tenant}:${event.id}`,
  };
}
