import type { NextRequest } from "next/server";
import { createMailer } from "@/lib/mailer";
import visitors from "@/library/visitors.json";

type Visit = Record<keyof typeof visitors.labels, string>;
type VersionStep = { from: number; name: string };
type Rule = { name: string; pattern: string; version?: string; versionMap?: VersionStep[] };
type NetworkInfo = { asn?: string; as_name?: string; country?: string };

export const TurnVisitTrack = process.env.NODE_ENV !== "development";

const HOUR = 60 * 60 * 1000;
const botPattern = new RegExp(visitors.botPattern, "i");
const recentVisitors = new Map<string, number>();
const pendingVisitors = new Map<string, () => void>();
const sentTimes: number[] = [];

function readHeader(request: NextRequest, name: string) {
  return request.headers.get(name)?.trim() || "";
}

function decode(value: string) {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

function firstHeader(request: NextRequest, names: string[]) {
  const name = names.find((item) => readHeader(request, item));
  return name ? decode(readHeader(request, name)) : "";
}

function unquote(value: string) {
  return value.replace(/^"|"$/g, "");
}

function singleLine(text: string) {
  return text.replace(/[\r\n]+/g, " ");
}

function findRule(text: string, rules: Rule[]) {
  return rules.find((rule) => new RegExp(rule.pattern, "i").test(text));
}

function capture(text: string, pattern?: string) {
  return pattern ? new RegExp(pattern, "i").exec(text)?.[1] || "" : "";
}

function orUnknown(value: string) {
  return value || visitors.unknownLabel;
}

function getIp(request: NextRequest) {
  return readHeader(request, "x-forwarded-for").split(",")[0].trim() || readHeader(request, "x-real-ip");
}

function getBrowser(request: NextRequest, userAgent: string) {
  const rule = findRule(userAgent, visitors.browsers);
  if (!rule) {
    return visitors.unknownLabel;
  }
  const brands = [...readHeader(request, "sec-ch-ua-full-version-list").matchAll(/"([^"]+)";v="([^"]+)"/g)]
    .map((match) => ({ brand: match[1], version: match[2] }))
    .filter((item) => !/not.a.brand/i.test(item.brand));
  const hinted = brands.find((item) => item.brand !== "Chromium") || brands[0];
  return [rule.name, hinted?.version || capture(userAgent, rule.version)].filter(Boolean).join(" ");
}

function getSystem(request: NextRequest, userAgent: string) {
  const rule: Rule | undefined = findRule(userAgent, visitors.systems);
  if (!rule) {
    return visitors.unknownLabel;
  }
  const hinted = unquote(readHeader(request, "sec-ch-ua-platform-version"));
  const major = Number.parseInt(hinted, 10);
  const mapped = rule.versionMap && hinted ? rule.versionMap.find((step) => major >= step.from)?.name : "";
  const version = mapped || (rule.versionMap ? "" : hinted) || capture(userAgent, rule.version).replace(/_/g, ".");
  return [rule.name, version].filter(Boolean).join(" ");
}

function getModel(request: NextRequest, userAgent: string) {
  const hinted = unquote(readHeader(request, "sec-ch-ua-model"));
  const model = hinted || visitors.modelPatterns.map((pattern) => capture(userAgent, pattern)).find(Boolean) || "";
  return visitors.ignoredModels.includes(model) ? "" : model.trim();
}

function getArchitecture(request: NextRequest, userAgent: string) {
  const arch = unquote(readHeader(request, "sec-ch-ua-arch"));
  const bitness = unquote(readHeader(request, "sec-ch-ua-bitness"));
  if (arch) {
    return bitness ? `${arch} ${bitness}-bit` : arch;
  }
  return orUnknown(findRule(userAgent, visitors.architectures)?.name || "");
}

function getLanguages(request: NextRequest) {
  return readHeader(request, "accept-language")
    .split(",")
    .map((item) => item.split(";")[0].trim())
    .filter(Boolean)
    .join(", ");
}

export function getVisitorKey(request: NextRequest) {
  return `${getIp(request)} ${readHeader(request, "user-agent")}`;
}

export function isTrackable(request: NextRequest) {
  if (!TurnVisitTrack || !visitors.enabled || !process.env.MAIL_HOST || !process.env.MAIL || request.method !== "GET") {
    return false;
  }
  if (request.cookies.has(visitors.cookieName)) {
    return false;
  }
  const ip = getIp(request);
  const userAgent = readHeader(request, "user-agent");
  return Boolean(ip && userAgent) && !visitors.localAddresses.includes(ip) && !botPattern.test(userAgent);
}

export function needsHints(request: NextRequest) {
  return Boolean(readHeader(request, "sec-ch-ua")) && !readHeader(request, "sec-ch-ua-platform-version");
}

export function claimVisit(key: string) {
  const now = Date.now();
  for (const [visitor, time] of recentVisitors) {
    if (now - time > visitors.cookieHours * HOUR) {
      recentVisitors.delete(visitor);
    }
  }
  while (sentTimes.length > 0 && now - sentTimes[0] > HOUR) {
    sentTimes.shift();
  }
  if (recentVisitors.has(key) || sentTimes.length >= visitors.maxEmailsPerHour) {
    return false;
  }
  recentVisitors.set(key, now);
  sentTimes.push(now);
  return true;
}

export function holdVisit(key: string, visit: Visit) {
  return new Promise<void>((resolve) => {
    const timer = setTimeout(() => {
      pendingVisitors.delete(key);
      resolve(claimVisit(key) ? sendVisitAlert(visit) : undefined);
    }, visitors.hintWaitMs);
    pendingVisitors.set(key, () => {
      clearTimeout(timer);
      pendingVisitors.delete(key);
      resolve();
    });
  });
}

export function releaseVisit(key: string) {
  pendingVisitors.get(key)?.();
}

export function collectVisit(request: NextRequest): Visit {
  const userAgent = readHeader(request, "user-agent");
  const geo = visitors.geoHeaders;
  const latitude = firstHeader(request, geo.latitude);
  const longitude = firstHeader(request, geo.longitude);
  const hasCoordinates = Boolean(latitude && longitude);
  const model = getModel(request, userAgent);
  const memory = readHeader(request, "sec-ch-device-memory") || readHeader(request, "device-memory");
  const location = [firstHeader(request, geo.city), firstHeader(request, geo.region), firstHeader(request, geo.country)];

  return {
    time: new Intl.DateTimeFormat("en-GB", {
      dateStyle: "medium",
      timeStyle: "medium",
      timeZone: visitors.timeZone,
    }).format(new Date()),
    ip: getIp(request),
    location: orUnknown(location.filter(Boolean).join(", ")),
    coordinates: hasCoordinates ? `${latitude}, ${longitude}` : visitors.unknownLabel,
    map: hasCoordinates ? visitors.mapUrl.replace("{lat}", latitude).replace("{lon}", longitude) : visitors.unknownLabel,
    timeZone: orUnknown(firstHeader(request, geo.timeZone)),
    isp: "",
    asn: "",
    browser: getBrowser(request, userAgent),
    system: getSystem(request, userAgent),
    device: orUnknown(findRule(userAgent, visitors.devices)?.name || ""),
    brand: orUnknown(findRule(`${model} ${userAgent}`, visitors.brands)?.name || ""),
    model: orUnknown(model),
    architecture: getArchitecture(request, userAgent),
    memory: memory ? `${memory} GB` : visitors.unknownLabel,
    languages: orUnknown(getLanguages(request)),
    referrer: readHeader(request, "referer") || visitors.directLabel,
    page: `${request.nextUrl.pathname}${request.nextUrl.search}`,
    userAgent,
  };
}

async function lookupNetwork(ip: string): Promise<NetworkInfo | null> {
  const token = process.env.IPINFO_TOKEN;
  if (!token) {
    return null;
  }
  try {
    const response = await fetch(visitors.ipLookupUrl.replace("{ip}", encodeURIComponent(ip)), {
      headers: { Authorization: `Bearer ${token}`, Accept: "application/json" },
      cache: "no-store",
      signal: AbortSignal.timeout(visitors.ipLookupTimeoutMs),
    });
    return response.ok ? ((await response.json()) as NetworkInfo) : null;
  } catch {
    return null;
  }
}

export async function sendVisitAlert(visit: Visit) {
  const network = await lookupNetwork(visit.ip);
  const missing = process.env.IPINFO_TOKEN ? visitors.unknownLabel : visitors.notSetUpLabel;
  const filled: Visit = {
    ...visit,
    location: visit.location === visitors.unknownLabel && network?.country ? network.country : visit.location,
    isp: network?.as_name || missing,
    asn: network?.asn || missing,
  };
  const keys = Object.keys(visitors.labels) as (keyof Visit)[];
  const text = keys.map((key) => `${visitors.labels[key]}: ${singleLine(filled[key])}`).join("\n");
  const subject = singleLine(`${visitors.mailSubjectPrefix} ${filled.location}, ${filled.browser} on ${filled.system}`);

  try {
    await createMailer().sendMail({
      from: { name: visitors.mailSenderName, address: process.env.MAIL_USER || "" },
      to: process.env.MAIL,
      subject,
      text,
    });
  } catch (error) {
    console.error("Visitor alert email failed", error);
  }
}
