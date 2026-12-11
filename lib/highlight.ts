// Tiny syntax highlighter for the code editor in the service-page hero.
// Same token rules as the original generator, output as HTML strings.

const KW =
  "assign|form|endform|const|let|async|await|function|return|export|default|if|true|false|new|add_action|register_block_type|wp_dequeue_style|is_woocommerce|is_cart|useState|useMemo|fetch|JSON";

const TOKEN = new RegExp(
  "(?<com>//[^\\n]*|<!--.*?-->|/\\*.*?\\*/|-{5,})" +
    "|(?<liq>\\{%-?|-?%\\}|\\{\\{|\\}\\}|<\\?php)" +
    "|(?<str>'[^'\\n]*'|\"[^\"\\n]*\")" +
    "|(?<ok>\\[ok\\])|(?<fix>\\[fix\\])" +
    "|(?<tag></?[A-Za-z][\\w-]*|/?>)" +
    "|(?<var>--[\\w-]+|\\$\\w+|#[0-9A-Fa-f]{6}\\b)" +
    "|(?<kw>\\b(?:" + KW + ")\\b)" +
    "|(?<num>\\b\\d+(?:px)?\\b)" +
    "|(?<fn>\\b[a-zA-Z_]\\w*(?=\\())" +
    "|(?<pipe>\\|)",
  "gs",
);

const GROUPS = ["com", "liq", "str", "ok", "fix", "tag", "var", "kw", "num", "fn", "pipe"] as const;

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;");

export function highlight(code: string): string {
  let out = "";
  let pos = 0;
  for (const m of code.matchAll(TOKEN)) {
    const start = m.index ?? 0;
    if (start > pos) out += esc(code.slice(pos, start));
    const g = GROUPS.find((k) => m.groups?.[k] !== undefined) ?? "com";
    out += `<span class="tk-${g}">${esc(m[0])}</span>`;
    pos = start + m[0].length;
  }
  return out + esc(code.slice(pos));
}
