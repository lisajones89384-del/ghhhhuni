const fs = require("fs");
const path = require("path");

// --- Minimal .env loader (no external dependency) ---
function loadEnv() {
    const envPath = path.resolve(process.cwd(), ".env");
    if (!fs.existsSync(envPath)) return;

    const lines = fs.readFileSync(envPath, "utf-8").split(/\r?\n/);
    for (const line of lines) {
        const trimmed = line.trim();
        if (!trimmed || trimmed.startsWith("#")) continue;

        const eqIndex = trimmed.indexOf("=");
        if (eqIndex === -1) continue;

        const key = trimmed.slice(0, eqIndex).trim();
        let value = trimmed.slice(eqIndex + 1).trim();

        if (
            (value.startsWith('"') && value.endsWith('"')) ||
            (value.startsWith("'") && value.endsWith("'"))
        ) {
            value = value.slice(1, -1);
        }

        if (!(key in process.env)) {
            process.env[key] = value;
        }
    }
}

loadEnv();

// --- Required ---
const redirectUrl = process.env.REDIRECT_URL;

if (!redirectUrl) {
    throw new Error("REDIRECT_URL environment variable is missing!");
}

// --- Config object (sirf REDIRECT_URL) ---
const config = {
    REDIRECT_URL: redirectUrl
};

// --- Write config.js ---
fs.writeFileSync(
    path.resolve(process.cwd(), "config.js"),
    `// AUTO-GENERATED — do not edit. Run: npm run build\n` +
    `window.APP_CONFIG = ${JSON.stringify(config, null, 2)};\n`
);

console.log("✅ config.js generated successfully!");
console.log("   REDIRECT_URL =", config.REDIRECT_URL);