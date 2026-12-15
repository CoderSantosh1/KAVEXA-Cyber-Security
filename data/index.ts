import json from "./data.json";
import type { SiteData } from "@/type/section";

/** All site content, checked against the types. Edit data.json to change text or images. */
export const data: SiteData = json;
export const { common, collections, sections, pages } = data;
