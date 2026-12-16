import data from "@/generated/events.json";

export type TradeShow = {
  id: string;
  name: string;
  country: string;
  city?: string;
  venue?: string;
  start: string;
  end?: string;
  field?: string;
  organizer?: string;
  lead?: string;
  admission?: string;
  overview?: string[];
  url?: string;
  sources?: { name: string; title?: string; url: string }[];
};

export const tradeShows = ((data as { events: TradeShow[] }).events ?? []).slice().sort((a, b) => (a.start < b.start ? -1 : 1));
export const tradeShowById = (id: string) => tradeShows.find((e) => e.id === id);
