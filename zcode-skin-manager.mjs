import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import os from "node:os";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));

const ASAR_CANDIDATES = [
  "C:\\Program Files\\ZCode\\resources\\app.asar",
  path.join(os.homedir(), "AppData\\Local\\Programs\\ZCode\\resources\\app.asar"),
];
const ASAR_PATH = ASAR_CANDIDATES.find((p) => fs.existsSync(p));
if (!ASAR_PATH) {
  console.error("ERROR_ASAR_NOT_FOUND", JSON.stringify({ tried: ASAR_CANDIDATES }));
  process.exit(1);
}

const BACKUP_DIR = path.join(os.homedir(), ".zcode\\backup\\skin-backup");
const ORIG_HTML_BACKUP = path.join(BACKUP_DIR, "index.html.orig");
const ORIG_META_BACKUP = path.join(BACKUP_DIR, "index-meta.json");

// 运行时资源部署位置（CSS 内部以 file:/// 绝对路径引用同目录资源）
const RUNTIME_DIR = path.join(os.homedir(), ".zcode\\skin-tools");
const RUNTIME_URL_BASE = "file:///" + RUNTIME_DIR.replace(/\\/g, "/");
const RUNTIME_CSS_NAME = "zcode-appearance-runtime.css";
const RUNTIME_JS_NAME = "zcode-appearance-runtime.js";

function sha256Hex(buf) {
  return crypto.createHash("sha256").update(buf).digest("hex");
}

// 将 runtime CSS/JS/图片部署到 ~/.zcode/skin-tools，并把 CSS 里的绝对路径改写为实际部署位置
function deployRuntimeFiles() {
  const srcCss = path.join(HERE, RUNTIME_CSS_NAME);
  const srcJs = path.join(HERE, RUNTIME_JS_NAME);
  if (!fs.existsSync(srcCss)) {
    throw new Error("Runtime CSS not found: " + srcCss);
  }
  if (!fs.existsSync(srcJs)) {
    throw new Error("Runtime JS not found: " + srcJs);
  }
  new Function(fs.readFileSync(srcJs, "utf8")); // 语法检查，坏文件直接中止

  fs.mkdirSync(path.join(RUNTIME_DIR, "assets"), { recursive: true });

  let css = fs.readFileSync(srcCss, "utf8");
  // 统一改写图片引用为部署机器的绝对 file:/// 路径：
  // 1) 旧式写死的 file:///.../skin-tools/ 绝对路径（换机后失效）
  // 2) 相对路径 assets/xxx.jpg（CSS 变量内相对 url 解析基准不可靠，必须展开为绝对地址）
  css = css.replace(/file:\/\/\/[^")]*?\/skin-tools\//g, RUNTIME_URL_BASE + "/");
  css = css.replace(/url\((["']?)([^"')]*?\/)?(yuki-[a-z-]+\.jpg)\1\)/g,
    (_m, _q, _p, file) => `url("${RUNTIME_URL_BASE}/assets/${file}")`);
  fs.writeFileSync(path.join(RUNTIME_DIR, RUNTIME_CSS_NAME), css);
  fs.copyFileSync(srcJs, path.join(RUNTIME_DIR, RUNTIME_JS_NAME));

  const deployed = [RUNTIME_CSS_NAME, RUNTIME_JS_NAME];
  const assetsDir = path.join(HERE, "assets");
  if (fs.existsSync(assetsDir)) {
    for (const name of fs.readdirSync(assetsDir)) {
      fs.copyFileSync(path.join(assetsDir, name), path.join(RUNTIME_DIR, "assets", name));
      deployed.push("assets/" + name);
    }
  }
  return deployed;
}

function readAsarInfo(fd) {
  const pickle = Buffer.alloc(16);
  fs.readSync(fd, pickle, 0, 16, 0);
  const paddedHeaderSize = pickle.readUInt32LE(4) - 8;
  const headerJsonSize = pickle.readUInt32LE(12);
  const dataStart = 16 + paddedHeaderSize;
  const headerBuf = Buffer.alloc(headerJsonSize);
  fs.readSync(fd, headerBuf, 0, headerJsonSize, 16);
  const header = JSON.parse(headerBuf.toString("utf8"));
  const indexEntry = header.files.out.files.renderer.files["index.html"];
  return { paddedHeaderSize, headerJsonSize, dataStart, headerBuf, indexEntry };
}

function updateIndexHashInHeader(headerBuf, indexEntry, oldHash, newHash) {
  if (oldHash.length !== 64 || newHash.length !== 64) {
    throw new Error("Invalid SHA256 hash length");
  }
  const headerStr = headerBuf.toString("utf8");
  const marker = `"index.html":{"size":${indexEntry.size},"offset":"${indexEntry.offset}"`;
  const pos = headerStr.indexOf(marker);
  if (pos === -1) {
    throw new Error("Could not locate unique renderer/index.html entry in ASAR header");
  }
  const sub = headerStr.slice(pos, pos + 320);
  if (!sub.includes(oldHash)) {
    throw new Error("Expected current SHA256 not found in index.html ASAR header entry");
  }
  const updatedSub = sub.replaceAll(oldHash, newHash);
  const updatedStr = headerStr.slice(0, pos) + updatedSub + headerStr.slice(pos + 320);
  const newBuf = Buffer.from(updatedStr, "utf8");
  if (newBuf.length !== headerBuf.length) {
    throw new Error("Header buffer size mismatch — aborting to protect ASAR offsets");
  }
  return newBuf;
}

function buildPatchedHtml(origHtml, targetByteLen) {
  const lines = origHtml.split(/\r?\n/);
  const filteredLines = lines.filter(
    (l) =>
      !l.includes("modulepreload") ||
      /chunk-|modulepreload-polyfill|preload-helper|bundle-mjs|jsx-runtime|react|utils-|button-|createLucideIcon|katex|IntlProvider|keyboardShortcuts|subagentsStore|parts-|styles-/.test(
        l,
      ),
  );

  let compacted = filteredLines
    .join("\n")
    .replace(/<style>([\s\S]*?)<\/style>/, (_, cssBody) => {
      const minCss = cssBody
        .replace(/\/\*[\s\S]*?\*\//g, "")
        .replace(/\s+/g, " ")
        .replace(/\s*([{};:,])\s*/g, "$1")
        .replace(/;}/g, "}")
        .trim();
      return `<style>${minCss}</style>`;
    })
    .replace(/>\s+</g, "><");

  // 引导块：从部署目录外链 runtime CSS 与 JS（体积仅数百字节，远小于原内嵌方案）
  const injectBlock =
    `<link id="zcode-appearance-ext-style" rel="stylesheet" href="${RUNTIME_URL_BASE}/${RUNTIME_CSS_NAME}">` +
    `<script id="zcode-appearance-ext-script" src="${RUNTIME_URL_BASE}/${RUNTIME_JS_NAME}"></script>`;
  const closeHeadIdx = compacted.indexOf("</head>");
  if (closeHeadIdx === -1) {
    throw new Error("Could not find </head> in renderer/index.html");
  }

  const basePatched =
    compacted.slice(0, closeHeadIdx) + injectBlock + "<!---->" + compacted.slice(closeHeadIdx);
  const diff = targetByteLen - Buffer.byteLength(basePatched, "utf8");
  if (diff < 0) {
    throw new Error(`Insufficient byte slack in index.html (short by ${-diff} bytes)`);
  }

  const finalHtml =
    compacted.slice(0, closeHeadIdx) +
    injectBlock +
    "<!--" +
    " ".repeat(diff) +
    "-->" +
    compacted.slice(closeHeadIdx);
  const outBuf = Buffer.from(finalHtml, "utf8");
  if (outBuf.length !== targetByteLen) {
    throw new Error(`Byte length mismatch: expected ${targetByteLen}, got ${outBuf.length}`);
  }
  return outBuf;
}

const action = process.argv[2] || "status";
fs.mkdirSync(BACKUP_DIR, { recursive: true });

const fd = fs.openSync(ASAR_PATH, "r+");
try {
  const info = readAsarInfo(fd);
  const htmlOffset = info.dataStart + Number(info.indexEntry.offset);
  const htmlSize = info.indexEntry.size;
  const curBuf = Buffer.alloc(htmlSize);
  fs.readSync(fd, curBuf, 0, htmlSize, htmlOffset);
  const curHtml = curBuf.toString("utf8");
  const curHash = sha256Hex(curBuf);
  const isSkinned =
    curHtml.includes('id="zcode-appearance-ext-style"') ||
    curHtml.includes('id="zcode-pro-agent-skin"');

  if (action === "apply") {
    let baseHtml = curHtml;
    if (!isSkinned) {
      fs.writeFileSync(ORIG_HTML_BACKUP, curBuf);
      fs.writeFileSync(
        ORIG_META_BACKUP,
        JSON.stringify(
          { size: htmlSize, offset: info.indexEntry.offset, sha256: curHash, backedUpAt: new Date().toISOString() },
          null,
          2,
        ),
      );
    } else {
      if (!fs.existsSync(ORIG_HTML_BACKUP)) {
        throw new Error("Original index.html backup missing at " + ORIG_HTML_BACKUP);
      }
      const origBuf = fs.readFileSync(ORIG_HTML_BACKUP);
      if (origBuf.length !== htmlSize) {
        throw new Error("Original index.html backup size mismatch");
      }
      baseHtml = origBuf.toString("utf8");
    }

    const deployed = deployRuntimeFiles();

    const patchedBuf = buildPatchedHtml(baseHtml, htmlSize);
    const patchedHash = sha256Hex(patchedBuf);
    const newHeaderBuf = updateIndexHashInHeader(
      info.headerBuf,
      info.indexEntry,
      info.indexEntry.integrity.hash,
      patchedHash,
    );

    fs.writeSync(fd, newHeaderBuf, 0, newHeaderBuf.length, 16);
    fs.writeSync(fd, patchedBuf, 0, patchedBuf.length, htmlOffset);
    console.log(
      "SUCCESS_APPLY_FINAL",
      JSON.stringify({ size: htmlSize, sha256: patchedHash, deployed, runtimeDir: RUNTIME_DIR }),
    );
  } else if (action === "restore") {
    if (!isSkinned) {
      console.log("ALREADY_ORIGINAL", JSON.stringify({ size: htmlSize, sha256: curHash }));
    } else {
      const origBuf = fs.readFileSync(ORIG_HTML_BACKUP);
      const origHash = sha256Hex(origBuf);
      const newHeaderBuf = updateIndexHashInHeader(
        info.headerBuf,
        info.indexEntry,
        info.indexEntry.integrity.hash,
        origHash,
      );
      fs.writeSync(fd, newHeaderBuf, 0, newHeaderBuf.length, 16);
      fs.writeSync(fd, origBuf, 0, origBuf.length, htmlOffset);
      console.log("SUCCESS_RESTORE", JSON.stringify({ size: htmlSize, sha256: origHash }));
    }
  } else {
    console.log(
      "STATUS",
      JSON.stringify({
        asar: ASAR_PATH,
        isSkinned,
        hasNativeExt: curHtml.includes('id="zcode-appearance-ext-script"'),
        usesExternalRuntime: curHtml.includes(RUNTIME_URL_BASE + "/" + RUNTIME_CSS_NAME),
        runtimeDeployed:
          fs.existsSync(path.join(RUNTIME_DIR, RUNTIME_CSS_NAME)) &&
          fs.existsSync(path.join(RUNTIME_DIR, RUNTIME_JS_NAME)),
        assetsDeployed: fs.existsSync(path.join(RUNTIME_DIR, "assets", "yuki-night.jpg")),
        size: htmlSize,
        headerHash: info.indexEntry.integrity.hash,
        actualHash: curHash,
        hashMatches: info.indexEntry.integrity.hash === curHash,
      }),
    );
  }
} finally {
  fs.closeSync(fd);
}
