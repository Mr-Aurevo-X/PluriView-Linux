// Copyright (C) 2026 Mr-Aurevo-X
// SPDX-License-Identifier: GPL-3.0-or-later

import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { checksReleases, isAndroid, isLinux } from "../src/lib/platform";

const read = (path: string) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

test("android_is_detected_from_the_user_agent", () => {
  assert.ok(isAndroid("Mozilla/5.0 (Linux; Android 16; CPH2493 Build/AP3A; wv) AppleWebKit/537.36 Chrome/158.0 Mobile Safari/537.36"));
  assert.ok(isAndroid("Mozilla/5.0 (Linux; Android 10; CLT-L29; wv) AppleWebKit/537.36 Chrome/158.0 Mobile Safari/537.36"));
  assert.ok(!isAndroid("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/158.0 Safari/537.36 Edg/158.0"));
  assert.ok(!isAndroid(""));
});

test("phone_hides_window_controls", () => {
  const shell = read("src/components/app-shell.tsx");
  assert.match(shell, /mobile \? null : <TitleBar/);
  // Comme CryptoView : le liseré VoidGlow et les coins arrondis restent sur téléphone.
  assert.match(read("src/main.tsx"), /classList\.add\("mobile"\)/);
  assert.doesNotMatch(read("src/main.tsx"), /"window-max"/);
  assert.doesNotMatch(read("src/styles.css"), /html\.mobile \.void-frame \{ display: none; \}/);
  assert.match(read("src/styles.css"), /html\.mobile \.masthead \{ position: static; \}/);
});

test("the_generated_android_project_stays_out_of_the_linux_edition", () => {
  assert.match(read("../../.gitignore"), /^apps\/\*\/src-tauri\/gen\/android\/$/m);
  assert.match(read("src-tauri/tauri.conf.json"), /"identifier": "be\.pluriview\.desktop"/);
  assert.match(read(".gitignore"), /^src-tauri\/gen\/schemas$/m);
});

test("android_never_checks_the_windows_release", () => {
  assert.match(read("src/lib/use-updates.ts"), /if \(!inDesktop\(\) \|\| !checksReleases\(\)\) return;/);
  assert.equal(checksReleases("Mozilla/5.0 (Linux; Android 16; CPH2493 Build/AP3A; wv) AppleWebKit/537.36 Chrome/158.0 Mobile Safari/537.36"), false);
  assert.match(read("src/components/reader-panels.tsx"), /\{isAndroid\(\) \? \(\s*<p className="note">\{t\(ui, "appVersion"/);
});

test("phone_keeps_the_freshness_pill_on_one_line", () => {
  assert.match(read("src/styles.css"), /html\.mobile \.fresh-pill \{ white-space: nowrap; \}/);
});

test("linux_reads_its_own_release_repository_on_demand", () => {
  const gtk = "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/605.1.15 (KHTML, like Gecko)";
  assert.ok(isLinux(gtk));
  assert.ok(!isAndroid(gtk));
  assert.ok(checksReleases(gtk));
  assert.ok(!isLinux("Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 Chrome/158.0 Mobile Safari/537.36"));
  assert.match(read("src/components/reader-panels.tsx"), /isLinux\(\) \? "updateFlatpak" : "updateHint"/);
});
