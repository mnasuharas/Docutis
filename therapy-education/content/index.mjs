/* Single entry point for all content. Data only, no logic. */
import { sources } from "./sources.mjs";
import { medications } from "./medications.mjs";
import { conditions } from "./conditions.mjs";
import { topics, comparisons } from "./topical.mjs";
import { failures } from "./failure.mjs";
import { decisions } from "./decisions.mjs";
export const content = Object.freeze({ sources, medications, conditions, topics, comparisons, failures, decisions });
