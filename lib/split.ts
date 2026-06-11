/**
 * lib/split.ts — our own split-text utilities (no paid GSAP plugins).
 * Splits rendered text into char/word/line spans for staggered reveals.
 * Always call from client code after mount.
 */

/**
 * Wrap every word, then group words into per-line mask wrappers by
 * measuring offsetTop. Returns the inner line elements to animate.
 * The original text is preserved for screen readers via aria-label.
 */
export function splitLines(el: HTMLElement): HTMLElement[] {
  const text = el.textContent ?? "";
  el.setAttribute("aria-label", text);

  const words = text.split(/\s+/).filter(Boolean);
  el.innerHTML = "";
  const spans = words.map((w) => {
    const s = document.createElement("span");
    s.textContent = w;
    s.style.display = "inline-block";
    el.appendChild(s);
    el.appendChild(document.createTextNode(" "));
    return s;
  });

  // Group words sharing an offsetTop into lines.
  const lines: HTMLElement[][] = [];
  let top: number | null = null;
  spans.forEach((s) => {
    if (s.offsetTop !== top) {
      top = s.offsetTop;
      lines.push([]);
    }
    lines[lines.length - 1].push(s);
  });

  el.innerHTML = "";
  el.setAttribute("aria-hidden", "false");
  return lines.map((lineWords) => {
    const mask = document.createElement("span");
    mask.style.display = "block";
    mask.style.overflow = "hidden";
    const line = document.createElement("span");
    line.style.display = "block";
    line.textContent = lineWords.map((w) => w.textContent).join(" ");
    line.setAttribute("aria-hidden", "true");
    mask.appendChild(line);
    el.appendChild(mask);
    return line;
  });
}

/**
 * Wrap each character of `el`'s text in an inline-block span.
 * Returns the char elements; original text exposed via aria-label.
 */
export function splitChars(el: HTMLElement): HTMLElement[] {
  const text = el.textContent ?? "";
  el.setAttribute("aria-label", text);
  el.innerHTML = "";
  return [...text].map((ch) => {
    const s = document.createElement("span");
    s.textContent = ch === " " ? " " : ch;
    s.style.display = "inline-block";
    s.style.willChange = "transform";
    s.setAttribute("aria-hidden", "true");
    el.appendChild(s);
    return s;
  });
}
