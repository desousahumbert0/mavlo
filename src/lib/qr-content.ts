/** Interprets text read from a QR code. Nothing here opens or fetches anything. */
export type QrKind = "url" | "wifi" | "email" | "phone" | "sms" | "vcard" | "geo" | "text";
export type QrContent = { kind: QrKind; label: string; fields: { name: string; value: string }[]; safeLink?: string };

function unescapeWifi(s: string): string {
  return s.replace(/\\([\\;,:"])/g, "$1");
}

function parseWifi(text: string) {
  const body = text.slice(5);
  const out: Record<string, string> = {};
  let key = "";
  let value = "";
  let inKey = true;
  for (let i = 0; i < body.length; i++) {
    const ch = body[i];
    if (ch === "\\" && i + 1 < body.length) {
      (inKey ? (key += ch + body[i + 1]) : (value += ch + body[i + 1]), (i += 1));
      continue;
    }
    if (inKey && ch === ":") inKey = false;
    else if (!inKey && ch === ";") {
      out[key.toUpperCase()] = unescapeWifi(value);
      key = "";
      value = "";
      inKey = true;
    } else if (inKey && ch === ";") {
      key = "";
    } else if (inKey) key += ch;
    else value += ch;
  }
  return out;
}

export function classifyQr(text: string): QrContent {
  const t = text.trim();
  if (/^https?:\/\//i.test(t)) {
    let safe: string | undefined;
    try {
      const u = new URL(t);
      if (u.protocol === "http:" || u.protocol === "https:") safe = u.href;
    } catch {
      /* not a valid URL, shown as text only */
    }
    return { kind: "url", label: "Web link", fields: [{ name: "Address", value: t }], safeLink: safe };
  }
  if (/^WIFI:/i.test(t)) {
    const w = parseWifi(t);
    const fields = [
      { name: "Network name", value: w.S ?? "" },
      { name: "Password", value: w.P ?? "" },
      { name: "Security", value: w.T ?? "" },
      ...(w.H ? [{ name: "Hidden network", value: w.H }] : []),
    ].filter((f) => f.value !== "" || f.name === "Network name");
    return { kind: "wifi", label: "Wi-Fi network", fields };
  }
  if (/^mailto:/i.test(t)) {
    const rest = t.slice(7);
    const [to, query = ""] = rest.split("?");
    const params = new URLSearchParams(query);
    const fields = [{ name: "To", value: decodeURIComponent(to) }];
    if (params.get("subject")) fields.push({ name: "Subject", value: params.get("subject") as string });
    if (params.get("body")) fields.push({ name: "Message", value: params.get("body") as string });
    return { kind: "email", label: "Email", fields };
  }
  if (/^tel:/i.test(t)) return { kind: "phone", label: "Phone number", fields: [{ name: "Number", value: t.slice(4) }] };
  if (/^smsto?:/i.test(t)) {
    const [num, ...msg] = t.replace(/^smsto?:/i, "").split(":");
    return { kind: "sms", label: "Text message", fields: [{ name: "To", value: num }, ...(msg.length ? [{ name: "Message", value: msg.join(":") }] : [])] };
  }
  if (/^BEGIN:VCARD/i.test(t)) {
    const fields: { name: string; value: string }[] = [];
    const names: Record<string, string> = { FN: "Name", ORG: "Company", TEL: "Phone", EMAIL: "Email", URL: "Website", TITLE: "Title", ADR: "Address" };
    for (const line of t.split(/\r?\n/)) {
      const m = /^([A-Z]+)(?:;[^:]*)?:(.*)$/i.exec(line);
      if (m && names[m[1].toUpperCase()]) fields.push({ name: names[m[1].toUpperCase()], value: m[2].replace(/\\([,;])/g, "$1").replace(/\\n/gi, "\n") });
    }
    return { kind: "vcard", label: "Contact card", fields };
  }
  if (/^geo:/i.test(t)) return { kind: "geo", label: "Location", fields: [{ name: "Coordinates", value: t.slice(4) }] };
  return { kind: "text", label: "Text", fields: [{ name: "Content", value: t }] };
}
