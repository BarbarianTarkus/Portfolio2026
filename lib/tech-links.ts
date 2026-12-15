/**
 * Official pages and documentation for the technologies shown on the site.
 *
 * The project tags are icon-only, so each tile links to the source of truth for
 * that stack instead of leaving the reader with a logo and no way to learn what
 * it is. Tags without an unambiguous official page stay unlinked rather than
 * pointing somewhere approximate.
 *
 * @module
 */

const TECH_LINKS: Record<string, string> = {
  // Project stacks.
  Deno: "https://deno.com/",
  "Fresh 2": "https://fresh.deno.dev/",
  Preact: "https://preactjs.com/",
  SQLite: "https://www.sqlite.org/",
  Tailwind: "https://tailwindcss.com/",
  Python: "https://www.python.org/",
  Astro: "https://astro.build/",
  TinaCMS: "https://tina.io/",
  Cloudflare: "https://www.cloudflare.com/",
  "GitHub Actions": "https://github.com/features/actions",
  PHP: "https://www.php.net/",
  Moodle: "https://moodle.org/",
  PyInstaller: "https://pyinstaller.org/",
  TypeScript: "https://www.typescriptlang.org/",
  "Deno KV": "https://docs.deno.com/deploy/kv/",
  Oak: "https://oakserver.org/",
  PostgreSQL: "https://www.postgresql.org/",
  PostgREST: "https://postgrest.org/",
  Svelte: "https://svelte.dev/",
  Docker: "https://www.docker.com/",
  "C++": "https://isocpp.org/",
  Java: "https://dev.java/",
  Bash: "https://www.gnu.org/software/bash/",
  ReScript: "https://rescript-lang.org/",
  DynamoDB: "https://aws.amazon.com/dynamodb/",
  "Azure Functions": "https://learn.microsoft.com/azure/azure-functions/",
  CSS: "https://developer.mozilla.org/docs/Web/CSS",
  MySQL: "https://www.mysql.com/",
  Unity: "https://unity.com/",
  WooCommerce: "https://woocommerce.com/",
  WordPress: "https://wordpress.org/",
  Arduino: "https://www.arduino.cc/",
  ESP32: "https://www.espressif.com/en/products/socs/esp32",
  "C#": "https://learn.microsoft.com/dotnet/csharp/",
  "Meta Quest": "https://www.meta.com/quest/",
  OpenXR: "https://www.khronos.org/openxr/",
  Kotlin: "https://kotlinlang.org/",
  Android: "https://www.android.com/",
  "Jetpack Compose": "https://developer.android.com/compose",
  "Material 3": "https://m3.material.io/",
  OkHttp: "https://square.github.io/okhttp/",
  Glance: "https://developer.android.com/glance",
  Rune: "https://github.com/anomalyco/rune",
  cpal: "https://github.com/RustAudio/cpal",
  Symphonia: "https://github.com/pdeljanov/Symphonia",
  "signalsmith-stretch":
    "https://github.com/Signalsmith-Audio/signalsmith-stretch",
  "yt-dlp": "https://github.com/yt-dlp/yt-dlp",
  MSIX: "https://learn.microsoft.com/windows/msix/",

  // Work history and homelab stacks.
  jQuery: "https://jquery.com/",
  Git: "https://git-scm.com/",
  Bitbucket: "https://bitbucket.org/",
  Jira: "https://www.atlassian.com/software/jira",
  Angular: "https://angular.dev/",
  "Google APIs": "https://cloud.google.com/apis/docs/overview",
  "Microsoft Graph": "https://learn.microsoft.com/graph/",
  Linux: "https://www.kernel.org/",
  Windows: "https://www.microsoft.com/windows/",
  "Active Directory":
    "https://learn.microsoft.com/windows-server/identity/ad-ds/get-started/virtual-dc/active-directory-domain-services-overview",
  OpenGnsys: "https://opengnsys.es/",
  "Raspberry Pi": "https://www.raspberrypi.com/",

  // Home stack and homelab chips.
  JavaScript: "https://developer.mozilla.org/docs/Web/JavaScript",
  Rust: "https://www.rust-lang.org/",
  "Synology NAS": "https://www.synology.com/",
  Ansible: "https://www.ansible.com/",
  Rsync: "https://rsync.samba.org/",
  WireGuard: "https://www.wireguard.com/",
  OpenVPN: "https://openvpn.net/",
  Gitea: "https://about.gitea.com/",
  SonarQube: "https://www.sonarsource.com/products/sonarqube/",
  "Cloudflare Tunnel":
    "https://developers.cloudflare.com/cloudflare-one/connections/connect-networks/",
  BIND9: "https://www.isc.org/bind/",
  DHCP: "https://www.rfc-editor.org/rfc/rfc2131.html",
  Nagios: "https://www.nagios.org/",
  nftables: "https://www.netfilter.org/projects/nftables/",
  SSH: "https://www.openssh.com/",
  WiFi: "https://www.wi-fi.org/",

  // Agentic AI. OpenCode, Claude Code and Gemini CLI are not in the current
  // stack but stay ready for a future project fiche.
  "DeepSeek Harness": "https://www.deepseek.com/en/harness/",
  OpenCode: "https://opencode.ai/",
  "Claude Code": "https://claude.com/product/claude-code",
  "Gemini CLI": "https://github.com/google-gemini/gemini-cli",
  Pi: "https://pi.dev/",
  "Gentle Shell": "https://gentlemanprogramming.com/gentle-shell/",
  MCP: "https://modelcontextprotocol.io/",
  Skills: "https://agentskills.io/home",
  Ollama: "https://ollama.com/",
};

/** Official page for a technology tag, when one exists. */
export function techLinkForTag(tag: string): string | undefined {
  return TECH_LINKS[tag];
}
