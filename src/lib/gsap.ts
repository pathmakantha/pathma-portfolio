"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

/**
 * The one place plugins are registered.
 *
 * Every animation imports gsap from here rather than from "gsap" directly, so
 * a bundle can never reach a ScrollTrigger call before the plugin exists, and
 * so there is exactly one copy of the registry in the graph.
 *
 * ScrollTrigger and SplitText are both free as of GSAP 3.13 — no Club licence
 * and no gsap-trial package is involved.
 */
gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

export { gsap, ScrollTrigger, SplitText, useGSAP };
