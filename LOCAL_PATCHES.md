# Local Patches — สิ่งที่แก้เองนอกเหนือจาก upstream

> เอกสารนี้บันทึก patch ที่เราแก้เองบน fork (`gftdon/9router`) แต่ยังไม่ได้ขึ้น upstream (`decolua/9router`)
> **ทุกครั้งที่อัปเดต 9router เวอร์ชันใหม่ ให้เช็คไฟล์นี้ก่อน** — ถ้า patch ถูกเขียนทับ ให้ re-apply ตามขั้นตอนด้านล่างของแต่ละเคส

## สถานะปัจจุบัน (อัปเดต 2026-12-17)

| รายการ | ค่า |
|---|---|
| Upstream base | `v0.5.116` (`1339107e` "0.5.116", **ไม่มี tag** — tag ล่าสุดของ upstream คือ `v0.5.112`) — merge `41393f64` (2026-11-08) + ถอด UA CLI ของ LP-040 `8f25c2d6` · deploy 2026-11-09 08:19 + push แล้ว · รอบก่อน `v0.5.104` (`87a74e1b`, มี tag) merge `c416e08f` + ถอด LP-016 `65cadf53` (deploy 2026-10-19) |
| รอบ v0.6.3 (2026-12-16) | branch `upgrade/v0.6.3` (แตกจาก `master` `8fc80f9f`; merge `33ce2bee` + เทส LP-044 `469c0da9` + docs) — build `9router-0.6.3.tgz` (SHA `704be360…`) · **ติดตั้ง + restart แล้ว 2026-12-17 08:57** · **fast-forward `master` + push แล้ว 2026-12-17** (push ปกติ ไม่ force, จาก `8fc80f9f`) · ดูหัวข้อ v0.6.3 |
| รอบ v0.5.131 (2026-12-12) | branch `upgrade/v0.5.131` (แตกจาก `upgrade/v0.5.128`; merge `5d84efab` + LP-044 `14cd82a5` + เทส LP-003 `7745c894` + docs) — build `9router-0.5.131.tgz` (SHA `9e14b63a…`) **ติดตั้ง + restart แล้ว 2026-12-12 10:35** · **fast-forward `master` + push แล้ว 2026-12-12** (push ปกติ ไม่ force, `592da238..b31bb0fc` รวมรอบ v0.5.128 ที่ค้างอยู่) · **ยืนยัน live แล้ว 2026-12-12:** combo `9-orchestrator` → `cx/gpt-6.3-astra(medium)` 6 request ติดกัน (10:48:35–10:49:15) DONE ทั้งหมด (IN ~193K, CACHE ↻190,848, TTFT ~1–2.3s) ไม่มี `no pricing entry … $0` · `wreq-js` runtime ติดตั้งเป็น 3.3.0 เองตอน 10:42:35 (request `cc/claude-haiku-5-5(high)` สำเร็จ) · ยังไม่มี traffic ของ `gpt-6.1-sol`/`gpt-6.2-sol` บน identity 0.177.3 |
| รอบ v0.5.128 (2026-12-09) | branch `upgrade/v0.5.128` (merge `8eadc395` + LP-004 `6b88db75` + docs) — build `9router-0.5.128.tgz` (SHA `a281d5ae…`) **ติดตั้ง + restart แล้ว 2026-12-09 20:28** (ดูแถว Build / Server) · merge เข้า master + push พร้อมรอบ v0.5.131 (2026-12-12) |
| รอบ v0.5.119 (2026-11-19) | branch `upgrade/v0.5.119` (merge `48b668f0` + `858d8010` + `affc008e` + `3c74b20e` + docs) — fast-forward `master` + push แล้ว 2026-11-19 (push ปกติ ไม่ force, `1e9b76a7..83a0e7dd` รวม commit LP-043 4 ตัวที่ค้างจากรอบก่อน) · **ติดตั้ง + restart แล้ว 2026-11-19 10:45** (ดู "Deploy + live verification (2026-11-19)" ในหัวข้อ v0.5.119) |
| `origin/master` (`gftdon/9router`) | push รอบ v0.6.3 (2026-12-17, push ปกติ ไม่ force) จาก `8fc80f9f` — fast-forward `master` จาก `upgrade/v0.6.3` + commit docs ที่บันทึก install/push นี้ · ก่อนหน้า push รอบ v0.5.131 (2026-12-12, push ปกติ ไม่ force) `592da238..b31bb0fc` — fast-forward `master` จาก `upgrade/v0.5.131` (รวม branch `upgrade/v0.5.128`) + commit docs ที่บันทึก push นี้ · ก่อนหน้า push รอบ v0.5.119 (2026-11-19) ถึง `592da238` |
| Build ที่ติดตั้ง global | `9router-0.6.3.tgz` (gitignored) build 2026-12-16 22:35 จาก `469c0da9` — 11,769,005 bytes, SHA-256 `704be3600b0262d92aa3a36b0df98deb28619582a18f99966067729b92585de4` — ติดตั้ง 2026-12-17 08:57 (`npm install --global`, ตรวจ SHA ก่อน, changed 11 packages) · rollback: `9router-0.5.131.tgz` SHA `9e14b63a…` (ตัวก่อนหน้า, ติดตั้ง 2026-12-12) |
| Server ที่รันอยู่ | LaunchAgent `com.9router.autostart` (`cli.js --tray --skip-update --log`) — `launchctl kickstart -k` 2026-12-17 08:57:07 หลังเช็ค request ค้าง = 0 ทั้งก่อนติดตั้งและก่อน kick (launcher PID 11015, server 11087 `next-server v16.5.1`; banner `🚀 9router v0.6.3`, `/api/health` 200 ใน ~4 วินาที, `/v1/models` 200) · `next-server v16.2.10` (PID 97955) เป็นของอีกโปรเจกต์ ไม่แตะ |
| Request logs | ปิดอยู่ — logs เดิมลบหมดแล้ว (2026-10-03 หลังทดสอบ LP-023..LP-025) เปิดใหม่ด้วย `ENABLE_REQUEST_LOGS=true 9router` เมื่อต้องดีบัก (เก็บ `x-api-key` แบบ plaintext) |
| ค้างตรวจ | Hermes settings ไม่ escape YAML/.env (MEDIUM เมื่อ `requireLogin=false`, ดู Security notes v0.5.104 / v0.5.99) · ใหม่ v0.5.116: `commandcode` auto-import ไม่อยู่ใน guard ของ dashboard, lazy runtime `npm install` ไม่ pin / ไม่ `--ignore-scripts`, TLS fallback แบบ insecure (ดู Security notes v0.5.116) |
| `cc/` (Claude) | ผู้ใช้ login ใหม่แล้ว 2026-10-19 (connection ใหม่ `75efbdff`, Account 2) — เดิม refresh token หมดอายุตั้งแต่ 2026-10-17 21:37 (`invalid_grant`, ทุก request 401→503) · ยืนยันเส้น `cc/` live หลัง login แล้ว (ดู Deploy v0.5.104) |
| LP-021 | ติดตั้งแล้ว (build จาก `2735ef3a`) และยืนยัน live กับ Claude Code จริงแล้ว (2026-10-03) — signature ที่ไม่ว่างของ kimi แก้ด้วย LP-022 |
| LP-043 | deploy 2026-11-09 13:41 (`cc49487c`, `2f30f42d`) + ยืนยัน live ผ่าน gateway: `gw/grok-video` + `image: { url }` + `720p` → 200, 1056×864 |

## สรุป patch ทั้งหมด (ตามลำดับ commit)

| Commit | ไฟล์ที่แก้ | แก้อะไร | สถานะ |
|---|---|---|---|
| `b55f405e` | `open-sse/providers/capabilities.js` | Patch 1: เหลือเฉพาะ strip effort suffix; ใช้ GLM-5.2 limits จาก upstream | ACTIVE / KEPT (v0.5.116 — upstream ยังไม่ strip suffix: `codex/gpt-6.1-sol(high)` ctx 1,050,000 แทน 272,000; v0.5.99: 34/53 model ต่าง) |
| `0bb6cc65` | `src/sse/services/model.js` | Patch 2: strip `[1m]` suffix ตอน resolve combo name | ACTIVE / REDUNDANT-สำหรับ chat path (v0.5.99) |
| `c31f4070` | `open-sse/translator/formats/gemini.js` | LP-006: strip schema annotations โดยรักษาชื่อ property จริง (เพิ่มทะเบียนย้อนหลัง) | **UPSTREAM_FIXED (`befb210b`, v0.5.128)** — cleaner แบบ allowlist ของ upstream; เทส LP-006 ผ่านกับโค้ด upstream (คงไฟล์เทสไว้) |
| `b35cdcac` (+ ปรับใน merge `c416e08f`) | `open-sse/translator/formats/claude.js`, `open-sse/handlers/chatCore.js` | LP-003: preserve native Claude thinking blocks and opaque signatures | ACTIVE / KEPT (v0.5.116 — conflict ใน `claude.js` มาจาก `0ad0a722` คนละบล็อก; `keepSignedBlankThinking` อยู่ใน chunk ที่ compile แล้ว) · MODIFIED (v0.5.104 — upstream `c8644368` ทิ้ง thinking ว่างบน passthrough; คง block ที่มี signature เมื่อปลายทางเป็น `claude`/`anthropic`) |
| `ac47e8b7` (+ `3c74b20e`; v0.5.128 แทนด้วย `6b88db75`) | `open-sse/executors/default.js`, `open-sse/utils/{claudeCliVersion,claudeCloaking}.js` | LP-004: forward the actual Claude Code client version → v0.5.128: ยกเวอร์ชัน fingerprint ของ gateway ตาม client Claude Code ตัวจริงที่ใหม่กว่า (มีเพดาน) | ACTIVE / **MODIFIED (v0.5.128** — upstream `85e9243f` ใช้ fingerprint ของ gateway เดียวต่อบัญชี (UA + billing rebuild) ไม่ส่ง UA ของ client ต่อ → ถอดการส่ง UA ต่อ + no-downgrade ของ `3c74b20e`; client 2.1.340 (`next`) > npm latest 2.1.337 → `6b88db75` ยกเวอร์ชันของ gateway เมื่อ request ยืนยันว่าเป็น Claude Code จริง) · เดิม MODIFIED (v0.5.119 — upstream `43bc940e` เขียนทับ `claude-cli/x.y.z` ขาออกทุกตัวใน `proxyAwareFetch` ด้วย npm latest ที่ cache 6 ชม. (floor 2.1.322) → ทับเวอร์ชันจริงของ client ได้ทั้งขาลง; `3c74b20e` ให้ rewrite ได้แค่ขาขึ้น · ส่วน "เวอร์ชัน static ล้าสมัย" UPSTREAM_FIXED) |
| `83bda598` | `open-sse/providers/shared.js` | LP-005: update the dashboard compatibility default for Opus 5.5 | UPSTREAM_FIXED (`cbffeb97`) |
| `cc49487c` + `2f30f42d` | `open-sse/executors/grok-web.js`, `open-sse/handlers/videoCore.js`, `open-sse/providers/registry/grok-web.js` | LP-043: `gw/grok-video` (Grok Web subscription) รับ `resolution` 480p/720p (เดิมฝัง 480p) + image-to-video ด้วยรูป 1 รูป (upload-file → `mediaGenInput.imageToVideo`) + videoCore รับ `image: { url }` แบบ xAI | ACTIVE · deploy + ยืนยัน live แล้ว 2026-11-09 13:41 |
| `6c969135` | `open-sse/transformer/streamToJsonConverter.js`, `open-sse/handlers/chatCore/sseToJsonHandler.js`, `open-sse/translator/{concerns/finishReason.js,response/openai-responses.js,schema/*}`, `open-sse/utils/usageTracking.js` | LP-041: Responses upstream จบด้วย `response.incomplete` (`max_output_tokens` — muse เมื่อ reasoning ใช้ budget หมด) → เดิมได้ 200 ว่าง `finish_reason: "in_progress"` และไม่บันทึก usage · ตอนนี้ได้ `length` / `max_tokens` / `status: incomplete` + usage | ACTIVE / KEPT (v0.5.116 — upstream `ca7b5401` เพิ่ม `RESPONSES_INCOMPLETE_REASON` แต่ใช้แค่ใน combo `emptyFailover`; แพตช์เปลี่ยนไปใช้ constant ของ upstream แทน `RESPONSES_INCOMPLETE` เดิม · เทส LP-041 บน upstream เปล่าแดง 9/9) · deploy + ยืนยัน live แล้ว 2026-10-15 10:35 |
| `9b61ee41` (− ราคา `affc008e`) | `open-sse/executors/antigravity.js`, `open-sse/providers/{shared.js,registry/antigravity.js,capabilities.js,pricing.js}` | LP-040: Gemini 4 Argon บน Antigravity — Google ให้เฉพาะ User-Agent ของ `agy` CLI (UA แบบ IDE ได้ 404) → ส่ง UA แบบ CLI **เฉพาะ** `gemini-4-argon*` + ลงทะเบียน `ag/gemini-4-argon-{high,medium,low}` และ `ag/gemini-4-argon` (→ medium) + caps + ราคา | **UPSTREAM_FIXED / REMOVED (v0.5.128** — upstream `767d7aeb` ลง alias `gemini-4-argon` เอง (→ high) ไม่มีโค้ดของ LP-040 เหลือ; ลบเทส `antigravity-gemini-4-argon`) · เดิม ACTIVE / MODIFIED (v0.5.116 — upstream `f172c3c4` (#4816) เปลี่ยน UA เป็น `antigravity/hub/2.24.0` + ลง `-medium`/`-low`; probe live 2026-11-08 UA hub 2.24.0 ได้ Argon 200 ทั้ง 3 ระดับ → **ถอด UA CLI แล้ว (`8f25c2d6`, ส่วนนี้ UPSTREAM_FIXED)** เหลือ alias `ag/gemini-4-argon` (→ medium) + ราคา · **v0.5.119: ราคา UPSTREAM_FIXED** (`4c7804ef` pattern `gemini-4-*` เรตเดียวกัน ต่างแค่ cache write ที่ Antigravity ไม่เคยรายงาน) → ถอด row ราคา (`affc008e`) **เหลือแค่ alias** · v0.5.104: `29fc880e` ลง `-high` + `*gemini-4*` caps → ทิ้ง caps row ของเอง) · deploy v0.5.99 2026-10-15 09:13 |
| `3848a5e2` + `eb2ce4e5` (+ `858d8010`) | `open-sse/providers/capabilities.js`, `open-sse/translator/formats/claude.js`, `open-sse/providers/pricing.js` | LP-039: Haiku 5.x ได้ `thinking: adaptive` + `output_config.effort` แทน `budget_tokens` (เดิมกฎของ Haiku 4.5 ครอบทุกรุ่น → `(high)` ขึ้น `THINK:25k`) · Haiku 4.5 ยังเป็น budget · ราคา Haiku 5.5 แบบ 2 ขั้นตามความยาว prompt ($0.10/$0.50 ≤100k, $0.50/$2.50 >100k; เดิมตก glob Haiku 4.5 แพง 10 เท่า) | ACTIVE / MODIFIED (**v0.5.128:** upstream `f87e3d0b` ใส่ `long_context` ใน row `claude-haiku-5-5` + คิดขั้นนี้ใน `calculateCostFromTokens` เอง → ถอด `HAIKU_5_5_PRICING` / `longContext` ของเรา เหลือ glob `claude-haiku-5-5*` ชี้ row ของ upstream (id มี suffix ยังตก `claude-haiku-*` แพง 10 เท่า) + caps pattern adaptive · v0.5.116 — upstream `0ad0a722` แทน regex `ADAPTIVE_THINKING_UNSUPPORTED` ด้วย `isAdaptiveThinkingUnsupported(model)` (Haiku ≥5 = adaptive) → ส่วน passthrough ของ `claude.js` UPSTREAM_FIXED ใช้ของ upstream; caps row `*claude*haiku-5*` upstream ยัง `claude-budget` → คง adaptive + ราคา · **v0.5.119 MODIFIED:** upstream `8aef7480` เพิ่ม exact caps `claude-haiku-5-5` = adaptive (ส่วน id นี้ UPSTREAM_FIXED; pattern ยังจำเป็นกับ id มี suffix/วันที่) + exact ราคา `claude-haiku-5-5` แบบเรตเดียว ที่ชนะ glob ของเรา → `858d8010` ใช้ object `HAIKU_5_5_PRICING` (มีขั้น >100k) ร่วมกันทั้ง exact row และ glob · v0.5.104: `f5f88039` conflict, ปรับเทส upstream 2 ไฟล์) · deploy 2026-10-08 09:33 |
| `c9dedf5e` | `open-sse/utils/usageTracking.js` | LP-038 (v0.5.128 MODIFIED: คู่กับ `preferNextInput` ของ upstream `dbe446d0` ซึ่งไม่ครอบ start ที่มี `cache_read: 0` ของ Kimi): Kimi stream ส่ง `message_start` แบบไม่มี cache (input = prompt ทั้งก้อน) แล้วค่อยแยก cache ใน `message_delta` → max-merge นับ cache ซ้ำ (input ~2 เท่า, cache ดูเหลือ 50%) · ให้ delta ที่มี `input_tokens` ทับค่าฝั่ง prompt | ACTIVE (deploy + ยืนยัน live แล้ว 2026-10-05 15:39) |
| `1271470a` | `open-sse/translator/concerns/passthroughThinking.js` (ใหม่), `open-sse/handlers/chatCore.js`, `thinkingUnified.js` (export `resolveFormat`) | LP-037: ใช้ effort จาก suffix ของ combo (`model(high)`) กับ request แบบ passthrough ด้วย — เดิมถูกตัดทิ้ง ส่งค่า thinking ของ client ไปแทน | ACTIVE / KEPT (v0.5.99 — Opus 5.5 เป็น always-thinking ตาม upstream `a07ed95b`: ส่ง effort อย่างเดียว; ปรับเทส) |
| `26267bb5` | `open-sse/executors/muse.js` | LP-036: ส่ง `prompt_cache_key` (จาก session ของ client) ให้ Muse — เดิม cache หลุด 0% เกือบครึ่งของ request | ACTIVE |
| `63a96737` | `open-sse/utils/streamHandler.js` | LP-035: บรรทัด `STALL TIMEOUT … chunks/bytes/sinceLast` พิมพ์เสมอ (เดิมผ่าน `dbg()` ที่ทำงานเฉพาะ dev) | ACTIVE |
| — (นอก repo) | `~/Library/LaunchAgents/com.9router.autostart.plist`, `~/Library/LaunchAgents/com.9router.logrotate.plist`, `~/.9router/bin/rotate-logs.sh` | LP-034: เปิด `--log` ให้ server เขียน console log ลง `~/.9router/logs/server.log` + หมุน log รายชั่วโมง (เดิม output ของ server ถูกทิ้ง) | ACTIVE (apply + ยืนยัน live แล้ว) |
| `f356ce30` | `src/app/(dashboard)/dashboard/usage/page.js` | LP-033: แท็บ Usage ค้างเมื่อ hard-load ด้วย `?tab=` → ใช้ `history.pushState` แทน `router.push` (บั๊ก upstream เดิม) | ACTIVE (deploy แล้ว) |
| `79698992` | `open-sse/handlers/chatCore.js` (+3 handlers, `requestDetail.js`), `open-sse/utils/sessionManager.js`, `src/lib/db/{schema.js,repos/usageRepo.js}`, `usage/page.js` + ไฟล์ใหม่ `src/lib/usage/sessionUsage.js`, `/api/usage/sessions`, `SessionsTab.js` | LP-032: บันทึก Session ID ของ client ลง `usageHistory` + แท็บ Usage › Sessions (ยอดรวมต่อ session, Detail แยกต่อ model) | ACTIVE (deploy + ยืนยัน live แล้ว) |
| `baedc557` | `open-sse/transformer/streamToJsonConverter.js`, `open-sse/handlers/chatCore/sseToJsonHandler.js` | LP-031: Responses upstream ส่ง `event: error` / `response.failed` หลัง HTTP 200 → client non-stream ได้ error (429 สำหรับ rate limit, 502 อื่นๆ) แทน 200 ว่าง เพื่อให้ account/combo fallback | ACTIVE (deploy + ยืนยัน live แล้ว) |
| `df7999a5` | `open-sse/executors/muse.js` | LP-028: ย้าย effort เข้า `reasoning` เมื่อ Responses body มี `input` เป็น string (แก้ LP-018) | ACTIVE (deploy + ยืนยัน live แล้ว) |
| `6a389c60` | `open-sse/handlers/chatCore.js` | LP-029: provider ที่ forceStream แต่ตอบ JSON ธรรมดา → ใช้ handler non-stream แทนการห่อ JSON เป็น SSE | ACTIVE / KEPT (v0.5.99 — ยังจำเป็นกับ provider forceStream ที่ตอบ JSON) |
| `cb1a19d1` | `open-sse/handlers/chatCore.js` | LP-030: upstream รูปแบบ Responses ที่ส่ง SSE ให้ client non-stream → แปลงด้วย SSE→JSON handler (เดิมได้ chat.completion ว่าง) | ACTIVE / MODIFIED (v0.5.99 — upstream `b00ba1aa` ครอบเส้นหลักแล้ว เหลือ source ตระกูล Gemini) |
| `d58788ff` | `open-sse/providers/thinkingLevels.js` | LP-027: ระดับ effort ของ muse-spark บน `opencode-go` = minimal…max (เดิม `ocg/…(max)` ถูกตัดเหลือ xhigh) | ACTIVE / KEPT (v0.5.116 — เทส `muse-direct-responses` เปลี่ยน URL ตาม upstream `7ef6df56` เป็น `/inference/go/openai/v1/responses`; assertion effort `max` เท่าเดิม) · deploy + ยืนยัน live แล้ว |
| `09c1e5a9` (v0.5.128 re-apply ใน `finalizeGeminiSchema` ของ upstream) | `open-sse/translator/formats/gemini.js`, `concerns/schemaPlaceholder.js`, `response/gemini-to-openai.js`, `chatCore/nonStreamingHandler.js`, `utils/stream.js`, `executors/antigravity.js` | LP-026 (เดิม Bug A): placeholder `reason` ของ schema ว่างเป็น optional + ตัดออกจาก tool call ที่ส่งกลับ client | ACTIVE (deploy + ยืนยัน live แล้ว) |
| `1df544ca` | `open-sse/providers/pricing.js` | LP-007: เรตตระกูล gpt-6 ตามราคาทางการ OpenAI | UPSTREAM_FIXED (`92c7bdd5`, v0.5.95) |
| `99ec5852` | `open-sse/providers/pricing.js` | LP-008: resolve ราคาเมื่อ model id มี effort suffix | ACTIVE / KEPT (v0.5.95) |
| `b6298d96` | `open-sse/providers/pricing.js` | LP-009: gpt-5.6 sol/luna/terra ไม่ตก wildcard + เรตตรงทางการ | ACTIVE / MODIFIED (v0.5.95 — upstream ใส่เรตผิด; cache write → 1.25x ตามทางการ) |
| `d09abdcb` | `src/lib/db/repos/usageRepo.js` | LP-010: warn เมื่อไม่มี pricing entry (เลิกเงียบ) | ACTIVE / KEPT (v0.5.95) |
| `594fcba0` | `tests/vitest.config.js` | LP-011: บังคับ DATA_DIR แยกตอนรันเทส (กัน DB จริงโดนเขียน) | ACTIVE / KEPT (v0.5.95) |
| `cc176d22` | `scripts/backfill-usage-cost.mjs`, `src/lib/db/helpers/dateKey.js` | LP-012: สคริปต์ backfill ยอด cost ย้อนหลัง | ACTIVE / KEPT (v0.5.95) |
| `ba910b94`, `d0da91c0` | `open-sse/utils/museSparkToolSchema.js`, `open-sse/executors/{opencode,opencode-go,opencode-zen,muse}.js` | LP-013: จำกัดความลึก tool schema ≤10 ชั้น เฉพาะ Muse Spark | ACTIVE / KEPT (v0.5.95) |
| `7fd7ee12`, `d48c12c8` | `open-sse/providers/registry/codex.js`, `open-sse/providers/pricing.js` | LP-014: bump Codex CLI identity → 0.159.0 + เพิ่ม gpt-6.1-sol | UPSTREAM_FIXED (`ca6e8407`, `dec820b9`, v0.5.95) |
| `c85dc41e` | `open-sse/config/grokCli.js` (+7 ไฟล์) | LP-015: backport upstream `6b9dc54d` — Grok CLI identity 0.2.99 → 1.0.44 (แก้ HTTP 426) | UPSTREAM_FIXED (`6b9dc54d` อยู่ใน v0.5.95 แล้ว) |
| `8f7c6cde` | `open-sse/handlers/chatCore/{sseToJsonHandler,nonStreamingHandler,claudeMessageBody}.js` | LP-016 (เดิม Bug C): `/v1/messages` + `stream:false` บน provider ที่บังคับ stream คืน Anthropic `message` แทน chat.completion | UPSTREAM_FIXED / REMOVED (`65cadf53`, 2026-10-19) — upstream `1d4335d4` (v0.5.104) ตัวแปลงเดียวกันที่ `translator/concerns/claudeMessage.js` + เรียกทั้ง 2 เส้น; เทส LP-016 เขียวบนโค้ด upstream |

| `010d2460` | `open-sse/handlers/chatCore.js` | LP-017: เลือก transport ตาม targetFormat ของ model เมื่อไม่มี transport ตรงกับ client (muse ยิงผิด URL → 400 `unknown parameter input`) | ACTIVE / MODIFIED (v0.5.99 — upstream `b00ba1aa` แก้เคส muse แล้ว เหลือ client ที่ไม่มี transport เช่น xiaomi-tokenplan mimo-v2.5-pro-claude) |
| `f2d5bba4` | `open-sse/executors/muse.js`, `open-sse/executors/index.js` | LP-018: MuseExecutor ย้าย `reasoning_effort` → `reasoning.effort` บน /v1/responses | ACTIVE / KEPT (v0.5.99 — ซ้อนทับ `b00ba1aa` บางส่วน, idempotent) |
| `d0da91c0` | `open-sse/executors/muse.js` | LP-013 (ขยาย): จำกัดความลึก tool schema ให้ provider `muse` ตรงด้วย | ACTIVE |
| `db547565` | `open-sse/providers/thinkingLevels.js` | LP-019: ระดับ effort ของ muse-spark บน `muse` = minimal…max (เดิม max ถูกตัดเหลือ xhigh) | ACTIVE / KEPT (v0.5.99 — upstream clamp max→xhigh; ปรับเทส `muse-responses-wire`) |
| `b528c903` | `open-sse/providers/registry/muse.js` | LP-020: `forceStream: true` ให้ muse — `stream:false` เคยได้ chat.completion ว่าง | UPSTREAM_FIXED / REMOVED (`06c1bbdb`, 2026-10-15) — upstream `b00ba1aa` (v0.5.99) พับ Responses SSE ให้ client non-stream เอง; A/B live กับ Meta ผลเท่ากันทุกแบบ · ติดตั้งแล้ว 2026-10-15 10:30 (muse non-stream/stream/Claude/Responses ผ่าน gateway ปกติ) |
| `2735ef3a` | `open-sse/translator/formats/claude.js` | LP-021: ทิ้ง thinking block ที่ไม่มี signature ก่อนส่ง Claude (แก้ 400 `Invalid signature`) — ปรับจาก LP-003 | ACTIVE (deploy + ยืนยัน live แล้ว; ไม่ครอบคลุม signature ของ kimi → LP-022) |
| `5c96c99e`, `4e8d2f28` | `open-sse/handlers/chatCore.js`, `open-sse/translator/formats/claude.js` | LP-022 (เดิม Bug E): Claude 400 `Invalid signature` → retry 1 ครั้งโดยตัด thinking ออก | ACTIVE (deploy + ยืนยัน live ทั้ง 2 commit) |
| `0a8e550c` | `open-sse/utils/stream.js`, `open-sse/handlers/chatCore/streamingHandler.js` | LP-023: stream Claude→Claude (passthrough) ถอดชื่อ tool ที่ถูก cloak (`_ide`) กลับ | ACTIVE / MODIFIED (v0.5.116 — upstream `95c9d03e` (#4986) ส่ง `toolNameMap` เข้า passthrough + `restoreToolNames` เอง → เหลือแค่ `decloakStreamChunk` ตัด `_ide` ของชื่อที่ไม่อยู่ใน map; เทส LP-023 บน upstream เปล่าแดง 1/3) · deploy + ยืนยัน live แล้ว |
| `a5027546` | `open-sse/handlers/chatCore/nonStreamingHandler.js` | LP-024 (เดิม Bug D): non-stream ที่ target เป็น Gemini/Antigravity/Claude/Ollama แปลงต่อจาก chat.completion เป็นรูปแบบของ client (Claude message / Responses) | ACTIVE (deploy + ยืนยัน live แล้ว) |
| `35f6bbe9` | `open-sse/executors/codex.js` | LP-025: ส่ง `strict:false` ให้ function tool ของ Codex เมื่อ client ไม่ได้ระบุ (กัน codex ใส่ optional argument ครบทุกตัว) | ACTIVE / MODIFIED (v0.5.99 — upstream `0dd4d6be` เก็บ strict ที่ระบุมา; เหลือ default `false`) |
| `14cd82a5` (+ merge `33ce2bee`, `469c0da9`) | `open-sse/providers/{capabilities.js,pricing.js}` (เดิม + `registry/codex.js`) | LP-044: รองรับ Codex `gpt-6.3-astra` (+ `[1m]`) — bump identity Codex CLI 0.167.1 → 0.177.3 (เดิม backend ตอบ 400 `model_not_in_accessible_catalog`), caps 272K/872K, ราคา 8/0.40/40 (+ long context >272K) | ACTIVE / **MODIFIED (v0.6.3 — CASE C):** upstream `07f4f3ac` (v0.6.2) ลง registry แบบ Lite + effort low…max (ตรง catalog `use_responses_lite: true`) + identity **0.177.1** + ราคา id หลัก → ส่วนนั้น UPSTREAM_FIXED ใช้ของ upstream · **เหลือ:** caps 272K/872K (upstream ได้ 1.05M จาก glob) + ราคา `gpt-6.3-astra[1m]` (alias ไป row ของ upstream; upstream = null → $0) |

> ทั้ง 2 patch แรกแก้ **Bug B (autocompact thrash)** ร่วมกัน — Patch 1 แก้ caps ผิด, Patch 2 ทำให้ client ขอ 1M window ผ่าน combo ได้จริง

## ตรวจ Local Patches เมื่ออัปเดตเป็น v0.6.3 — 2026-12-16

Upstream: tag `v0.6.3` = `44e0aa4f` "# v0.6.3 (2026-12-15)" — 58 commits, 291 ไฟล์ เทียบกับ `v0.5.131` (ผ่าน `v0.6.1` `2fb8f56f`, `v0.6.2` `467e8ed7`)
Branch `upgrade/v0.6.3` แตกจาก `master` (`8fc80f9f` = ตัวที่ติดตั้งอยู่): merge `33ce2bee` + `469c0da9` (เทส LP-044) — merge ตามแบบรอบก่อน ไม่ rebase · build 2026-12-16 (ผู้ใช้สั่งแค่ถึง build) → **ติดตั้ง + restart 2026-12-17 08:57 และ fast-forward `master` + push 2026-12-17** (ผู้ใช้สั่ง "ทำต่อได้เลย")
ตรวจ implementation จริงของ upstream + รันเทสเทียบ upstream เปล่า (worktree แยก, ใช้ `vitest.config.js` ของ LP-011 กัน DB จริง) — ไม่ได้ตัดสินจาก changelog/ชื่อ commit

### ไฟล์ที่ upstream แตะทับแพตช์ (23 ไฟล์ที่ทั้งสองฝั่งแก้; conflict 7 ไฟล์)

| ไฟล์ | upstream | ผล |
|---|---|---|
| `open-sse/providers/registry/codex.js` | `07f4f3ac` ลง `gpt-6.3-astra` (+`[1m]`) แบบ Lite + identity 0.177.1 | **conflict** — ใช้ของ upstream ทั้งไฟล์ (LP-044 ส่วน registry/identity → UPSTREAM_FIXED) |
| `tests/__baseline__/providers-baseline.json`, `tests/unit/codex-gpt6-lite.test.js` | `07f4f3ac` (0.177.1) | **conflict** — ใช้ของ upstream แต่**คง assertion LP-025** (`strict: false`) ใน `codex-gpt6-lite` |
| `open-sse/providers/pricing.js` | `07f4f3ac` ราคา `gpt-6.3-astra` / `gpt-6.2-astra` / `gpt-6.2-sol` (+ long context) | auto-merge แต่ได้ key `gpt-6.3-astra` ซ้ำ → ถอดแถว/constant ของ LP-044 เหลือ `MODEL_PRICING["gpt-6.3-astra[1m]"] = MODEL_PRICING["gpt-6.3-astra"]` (ใน merge commit) · LP-008/009/039 ครบ |
| `open-sse/handlers/chatCore/nonStreamingHandler.js`, `sseToJsonHandler.js` | `a6efec5f`/`0856cacc` แยกเป็น wrapper (`.finally(trackDone)`) + ตัวอ่าน | **conflict** — ใช้ wrapper ของ upstream, ย้าย param LP-032 (`usageSessionId`, `clientTool`) เข้า `readNonStreamingResponse` / `readForcedSSE` · LP-024/026/031/041 ครบ |
| `src/app/(dashboard)/dashboard/usage/page.js` | skeleton ใหม่ (`UsagePageSkeleton`/`UsageStatsSkeleton`) | **conflict** import — ใช้ skeleton ของ upstream, คง LP-033 (`history.pushState`, ไม่ import `useRouter`) + แท็บ Sessions (LP-032) |
| `CHANGELOG.md` | upstream ตัดประวัติเก่า (เหลือ ≥ v0.5.95) | **conflict** — ใช้ของ upstream (บันทึก local เดิม v0.5.82/v0.5.86 อยู่ในไฟล์นี้แล้ว) |
| `open-sse/handlers/chatCore.js` | `trackPendingRequest` → object `pending` (`finish`/`touch`), `clientRequestedStreaming` ส่งเข้า executor, custom prompt pairs | auto-merge · **ปรับ:** retry ของ LP-022 ส่ง `clientRequestedStreaming` เหมือน call หลัก (ใน merge commit; มีผลเฉพาะ codex จึงไม่เปลี่ยนพฤติกรรม Claude) · marker LP-017/022/029/030/037 ครบ |
| `open-sse/executors/codex.js` | `2ea6de0d` hold handshake แม้บัญชีเดียว + heartbeat + idle timeout | auto-merge — LP-025 ครบ |
| `open-sse/utils/{stream,streamHandler}.js`, `chatCore/streamingHandler.js` | `onTerminal` / `onFinish` / `onActivity` | auto-merge — LP-023/026/035 ครบ |
| `src/lib/db/schema.js` | เพิ่มคอลัมน์ `apiKeys` (limit/expiry/note) + index `idx_uh_key_ts` | auto-merge — `SCHEMA_VERSION` ยัง 2 ทั้งสองฝั่ง (คอลัมน์เพิ่มผ่าน `syncSchemaFromTables`) · คอลัมน์ LP-032 ครบ |
| ที่เหลือ (`default.js`, `claude.js`, `capabilities.js`, `antigravity.js`, `executors/index.js`, `streamToJsonConverter.js`, `usageRepo.js`, `codex-tool-normalization`, `opencode-go-session` test) | เปลี่ยนคนละบล็อก | auto-merge — จำนวน marker `LP-0xx`/`Patch 1/2` เท่าเดิมทุกไฟล์ |

### ผลประเมินรายแพตช์

| Patch | ผล | หลักฐานที่ตรวจจริงใน v0.6.3 |
|---|---|---|
| LP-044 — Codex gpt-6.3-astra | **MODIFIED (CASE C)** | registry (Lite, low…max — ตรง `~/.codex/models_cache.json` `use_responses_lite: true`), identity 0.177.1, ราคา id หลัก → ใช้ของ upstream · upstream เปล่า: caps `gpt-6.3-astra` / `[1m]` = 1,050,000 ทั้งคู่, ราคา `[1m]` = null → คง caps 272K/872K + alias ราคา `[1m]` · เทสปรับใน `469c0da9` |
| Patch 1 — strip effort suffix | KEPT | upstream เปล่า `codex/gpt-6.1-sol(high)` ctx 1,050,000 (แพตช์ 272,000) |
| LP-008 / LP-009 / LP-039 — pricing | KEPT | upstream เปล่า: `gpt-6-astra-high` = null, `gpt-5.6-sol` input 5 (ทางการ 4), `claude-haiku-5-5(high)` input 1 (ควร 0.10) |
| LP-025 — Codex `strict` | KEPT | `normalizeCodexTools` upstream เปลี่ยนแค่ข้อความ log / constraint (`#6040`) |
| LP-032 — Sessions | KEPT (ปรับตาม refactor) | ดูตาราง conflict · `SCHEMA_VERSION` 2 |
| LP-022 | KEPT (ปรับ) | retry ส่ง `clientRequestedStreaming` |
| LP-003 / LP-004 / LP-021 | KEPT | `claude.js` upstream แก้แค่ MiniMax-M4 `output_config`; `default.js` เพิ่มแค่ refresh ของ opencode-go/zen |
| LP-033 | KEPT | ยัง `pushState` (upstream ยัง `router.push`) |
| แพตช์อื่นทั้งหมด (ACTIVE) | KEPT | ไฟล์ไม่ถูกแตะ หรือ auto-merge คนละบล็อก + เทสผ่าน |

### Validation (2026-12-16)

- **Deps:** upstream bump `ws`, `node-forge`, `dompurify`, override `cross-spawn`/`minimatch`, เพิ่ม `subset-font` (dev) → `npm install` ที่ root (added 7, changed 5) · `tests/` ใช้ `node_modules` เดิม
- **Full suite:** HEAD (`469c0da9`) รันเดี่ยว **5,581 / 5,426 pass / 50 fail** · upstream เปล่า `v0.6.3` 5,411 / 5,256 / 50 → **ชุดที่แดงตรงกันทุกตัว** (แดงบน HEAD แต่เขียวบน upstream = 0, กลับกัน = 0) · รอบแรกที่รันสองชุดพร้อมกันมี timeout 5s เพิ่ม 2 ตัว (`muse-direct-responses`, `opencode-go-responses-nonstream` — test แรกของไฟล์ตอนเครื่องโหลดหนัก) รันเดี่ยวผ่าน · ชุดแดงเดิม: `oauth-cursor-auto-import` ×8, `token-refresh-generic` ×7, `golden-url-header` ×7, `qoder-proxy-replay` ×6, `translator-request-normalization` ×4, `codex-refresh-token` ×4 ฯลฯ
- **เทสของ local patch** (25 ไฟล์ที่มี `LP-0xx`/`Patch 1/2`): **334/334 ผ่าน**
- **Baselines:** `verify-oauth-urls` ตรง · `verify-alias` (`idToAlias`/`modelKeys` changed) และ `verify-providers` (3 diff: `claude.headers`, `qwencloud.transports`, `+ chatgpt`) — **เท่ากับ upstream เปล่าทุกจุด** (upstream ไม่ได้อัปเดต baseline เอง)
- **ESLint** (ไฟล์ที่ merge/แพตช์แตะ): 0 error, 1 warning เดิม (`registry/codex.js`)
- **Package:** ลบ `.next-cli-build` / `cli/app` ก่อน แล้ว `npm run cli:pack` จาก HEAD `469c0da9` (tree สะอาด) → exit 0 · `9router-0.6.3.tgz` (gitignored) **11,769,005 bytes**, SHA-256 `704be3600b0262d92aa3a36b0df98deb28619582a18f99966067729b92585de4`, 3,505 ไฟล์ · ตรวจ tarball: version 0.6.3; `0.177.1` มี / `0.177.3` = 0; `gpt-6.3-astra[1m]` มี; log LP-004 "by a native client" มี; LP-022 retry มี; `usageSessionId` มี · เล็กกว่า 0.5.131 ราว 3.7 MB เพราะ upstream `a6efec5f` subset icon font (font ใน static 4.0 MB → 376 KB)

### Security notes ของ upstream v0.6.3

ตรวจโดย agent read-only (อ่านโค้ด v0.6.3 จริง) + spot-check ข้อ MEDIUM-2 เอง — **ไม่มี HIGH** · การ resolve/แพตช์รอบนี้ไม่เปลี่ยน auth/credential/header · LP-044 ลด delta (identity เป็นของ upstream)
- **MEDIUM — per-key limit (ใหม่ใน v0.6.1 `8c6fb55a`) ไม่ครอบทุก endpoint:** limit รวมจาก `usageHistory` ของ key (`apiKeysRepo.js:110-119`) แต่ TTS / STT / video / search / fetch / Gemini-native TTS ไม่เขียนแถว usage → key ที่ตั้ง $5/เดือนเรียก `/v1/audio/speech` หรือ `/v1/videos/generations` ได้ไม่จำกัด (gate access/expiry ครอบทุกเส้นแล้ว — ปัญหาคือยอดใช้) · ถ้าจะใช้ per-key limit กับ key ที่แจกคนอื่น ให้ถือว่าคุมได้เฉพาะ chat/embeddings/images
- **MEDIUM (เดิม ตั้งแต่ v0.5.85 `b7446f8d`) — `/systemone` ข้าม gate API key ของ middleware:** rewrite `/systemone` → `/api/v1/systemone` (`next.config.mjs:92`) ไม่อยู่ใน `PUBLIC_PREFIXES` (`dashboardGuard.js:38`) → middleware ปล่อย `NextResponse.next()` · handler เช็ค key เฉพาะเมื่อ `requireApiKey` เปิด (`src/sse/handlers/systemone.js:49`) → caller ผ่าน tunnel/LAN ที่ไม่มี key ใช้เครดิต System One ได้ (เฉพาะเมื่อตั้ง provider นี้ไว้) · ยืนยันโค้ดแล้ว ไม่ได้ทดสอบ live
- **LOW:** limit ตรวจก่อน request ไม่จองยอด (request พร้อมกัน / combo fallback เกินเพดานได้; model ไม่มีราคา = $0 ไม่ถึง limit) · ChatGPT OAuth callback (`src/lib/oauth/utils/server.js:1243`) จำ `client_id` `oaiapp_*` จาก query ก่อนตรวจ session (process ในเครื่องรบกวน sign-in ได้ในหน้าต่าง 5 นาที — plausible) · `PUT /api/keys/[id]` รับ `isActive` ไม่ตรวจชนิด · `/v1/videos/[id]` ไม่มี gate (แค่ poll)
- **ตรวจแล้วปกติ:** `/api/keys*` อยู่หลัง dashboard auth (key holder แก้ limit ตัวเองไม่ได้) · middleware/keyAccess อ่าน key จากแหล่งเดียวกัน · expired key ถูกปฏิเสธที่ middleware · custom prompt pairs เป็นค่ากลางของ admin ไม่รั่วข้าม key · `/api/usage/stream` ต้อง auth · OAuth google-ai-plan bind 127.0.0.1 + ตรวจ state/Origin · executor ใหม่ (chatgpt, kimi, google-ai-plan, cursor) base URL คงที่ ไม่พบ SSRF · Cursor auto-import ใช้ `execFile` ค่าคงที่ (ALWAYS_PROTECTED + LOCAL_ONLY) · codex hold มีเพดาน 4 นาที / 256KB
- ไม่ได้แก้ในรอบนี้ (นอกขอบเขต upgrade) — ผู้สมัคร LP แยก: เพิ่ม `/systemone` เข้า `PUBLIC_PREFIXES`; บันทึก usage ของ TTS/STT/video/search ต่อ key · ค้างจากรอบก่อน: fallback TLS wire ทิ้ง `strictProxy`, lazy install `wreq-js` ไม่ pin

## ตรวจ Local Patches เมื่ออัปเดตเป็น v0.5.131 — 2026-12-12

Upstream: tag `v0.5.131` = `4dc4d3d2` "# v0.5.131 (2026-12-09)" — 21 commits, 74 ไฟล์ เทียบกับ `v0.5.128` (มี `v0.6.1` แล้วแต่ผู้ใช้สั่ง v0.5.131)
Branch `upgrade/v0.5.131` แตกจาก `upgrade/v0.5.128` (`af6ce730` — ตัวที่ติดตั้งอยู่; ยังไม่ merge เข้า master): merge `5d84efab` + LP-044 `14cd82a5` + `7745c894` (เทส LP-003) — merge ตามแบบรอบก่อน ไม่ rebase · **ยังไม่ติดตั้ง / ยังไม่ restart / ยังไม่ push** (ผู้ใช้สั่งแค่ถึง build)

### ไฟล์ที่ upstream แตะทับแพตช์ (6 ไฟล์ที่ทั้งสองฝั่งแก้ ไม่นับ `CHANGELOG.md`; conflict 2 ไฟล์)

| ไฟล์ | upstream | ผล |
|---|---|---|
| `open-sse/executors/default.js` | `e7b88b3e` (Claude Code TLS wire ผ่าน wreq-js, `CLAUDE_TLS_DIRECT_FETCH`) | **conflict** — คงบล็อก LP-004 (`noteNativeClaudeClientVersion`) ไว้ก่อนบล็อกเลือก TLS wire ของ upstream ทั้งคู่ |
| `open-sse/translator/formats/claude.js` | `f62c8c04` (`isKeepableClaudeSignature` = signature ที่เคยเห็น หรือรูปแบบ E/R/CAIS/CAQS; restore thinking ที่เก็บไว้ให้ client ที่ไม่ใช่ Claude) | **conflict** 3 hunk ใน `normalizeClaudePassthrough` — ใช้ของเรา (LP-003/LP-021: signature opaque, ทิ้งแค่ unsigned) · `prepareClaudeRequest` auto-merge ใช้ของ upstream ทั้งหมด |
| `open-sse/providers/capabilities.js` | `0a7a433e` (`refine(..., provider)` อ่าน caps ที่ผู้ใช้ประกาศให้ custom model), `1c6051a9` | auto-merge แต่ **ปรับ Patch 1**: ทาง suffix-stripped ส่ง `provider` เข้า `refine` ด้วย (ไม่งั้น custom model ที่ใช้ `(high)` ไม่ได้ caps ที่ประกาศ) — อยู่ใน merge commit |
| `open-sse/executors/index.js` | `f62c8c04` (`ClaudeExecutor`) | auto-merge — `MuseExecutor` ของ LP-018 ครบ |
| `tests/unit/codex-tool-normalization.test.js` | `9e44d6cc` (ตัด `uniqueItems`) | auto-merge — เทส LP-025 (`strict:false`) ครบ |

### ผลประเมินรายแพตช์

| Patch | ผล | หลักฐานที่ตรวจจริงใน v0.5.131 |
|---|---|---|
| LP-003 — native thinking | **KEPT (CASE C)** | `f62c8c04` แก้ต้นเหตุส่วนหนึ่ง (รู้จัก CAIS/CAQS แล้ว + จำ signature ที่ออกผ่าน gateway) แต่ passthrough ยัง**ทิ้ง** signature รูปแบบที่ไม่รู้จัก (แค่ warn) — ซึ่งคือบั๊กเดิมของ LP-003 เมื่อ Anthropic เปลี่ยนรูปแบบอีก และ Claude Code ส่ง signature ของตัวเองมาตรงๆ (store รู้จักเฉพาะที่ผ่าน gateway) → คง opaque ใน passthrough · เทส upstream `drops an unknown-format signature it never saw` ปรับเป็น "passthrough เก็บ, translated path ทิ้ง" (`7745c894`) |
| LP-021 / LP-022 | KEPT | `isUnsignedThinking` / `stripThinkingForSignatureRetry` / บล็อก retry ใน `chatCore.js` ไม่ถูกแตะ · ซ้อนกับ resend ของ `ClaudeExecutor` (เฉพาะเมื่อมี block ที่ store restore) ได้สูงสุด 3 POST ต่อ attempt — มีขอบเขต |
| LP-004 — Claude CLI version | KEPT | conflict แค่ตำแหน่งบล็อก · TLS wire ของ upstream ใช้ header ที่ `applyClaudeRequestHeaders` สร้าง (UA ยังผ่าน `getClaudeCliVersion()`) |
| Patch 1 — strip effort suffix | **MODIFIED** | ส่ง `provider` เข้า `refine` ตาม signature ใหม่ของ upstream |
| LP-018 / LP-025 / LP-039 | KEPT | auto-merge, marker ครบ, เทสผ่าน |
| LP-044 — Codex gpt-6.3-astra | **ใหม่ (ACTIVE)** | ดูหัวข้อ LP-044 |
| แพตช์อื่นทั้งหมด (ACTIVE) | KEPT | ไฟล์ของแพตช์ไม่ถูกแตะในรอบนี้ |

### Validation (2026-12-12)

- **Deps:** upstream bump `wreq-js` ^3.3.0 (devDependency) → `npm install` ที่ root ได้ 3.3.0 (repo ไม่ track lockfile, tree สะอาด) · `tests/` ใช้ `node_modules` เดิม (vitest 4.1.12)
- **Full suite:** upstream เปล่า `v0.5.131` 5,266 / 5,112 pass / 49 fail · HEAD (`14cd82a5`) 5,436 / 5,281 / 50 — แดงบน HEAD แต่เขียวบน upstream = **1** (`claude-thinking-store` "drops an unknown-format signature" = ผลตั้งใจของ LP-003 → ปรับเทสใน `7745c894` แล้วเขียว 17/17) → **หลังปรับ ชุดที่แดงเท่ากับ upstream (49)** · แดงบน upstream แต่เขียวบน HEAD = 0 · ชุดเดิม: `golden-url-header` ×7, `oauth-cursor-auto-import` ×8, `token-refresh-generic` ×7, `qoder-proxy-replay` ×6, `codex-refresh-token` ×4, `translator-request-normalization` ×4, `claude-header-forwarding` gotScraping ×2, `xai-oauth-service` ×2, `mimo-free.live` ×2, `combo-autoswitch` ×2 ฯลฯ
- **เทียบ fork เดิม (`af6ce730`) ไม่ได้ผล:** config vitest เก่า → 233/513 ไฟล์ load ไม่ขึ้น (`Cannot find module …/tests/stream` แบบรอบก่อน) — ใช้การเทียบกับ upstream เปล่า
- **เทสของ local patch** (25 ไฟล์ที่มี `LP-0xx`/`Patch 1/2` รวม `codex-gpt-6-3-astra`): **330/330 ผ่าน**
- **Baselines:** `verify-alias` (142 tokens) / `verify-oauth-urls` ตรง · `verify-providers` ต่าง 2 จุดเดิม (`claude.headers`, `qwencloud.transports`) เท่ารอบ v0.5.128 · แถว codex ตรงกับ baseline ที่อัปเดตเป็น 0.177.3
- **ESLint** (ไฟล์ที่ merge/แพตช์แตะ): 0 error, 1 warning เดิม (`import/no-anonymous-default-export` ใน `registry/codex.js`)
- **Package:** ลบ `.next-cli-build` / `cli/app` ก่อน แล้ว `npm run cli:pack` จาก HEAD `7745c894` (tree สะอาด) → exit 0, log ไม่มี error/warning · `9router-0.5.131.tgz` (gitignored) 15,516,983 bytes, SHA-256 `9e14b63a2529f8eddba3c7eff7b66864aab1b6e54a664eb935dd38c26bcaee56`, 3,515 ไฟล์ · ตรวจ tarball: version 0.5.131; `codex_cli_rs/0.177.3` มี / `0.167.1` = 0; `gpt-6.3-astra` 10 ไฟล์; log LP-004 "by a native client" มี; LP-022 retry มี; TLS wire มี
- **wreq-js ไม่ได้อยู่ใน package** — `lazyRuntime` ติดตั้งเองตอนใช้ · `~/.9router/runtime` มี 3.2.0 (< floor 3.3.0) → **request Claude แรกหลังติดตั้งจะสั่ง `npm install wreq-js@^3.3.0` (ต้องมี network)** ระหว่างนั้นใช้เส้น native

### Security notes ของ upstream v0.5.131

ตรวจโดย agent read-only (อ่านโค้ดจริง) + spot-check ข้อ 1 เอง — **ไม่มี HIGH** · LP-044 ไม่มีผลด้าน security (เปลี่ยน version string/registry/ราคา — ความเสี่ยงเป็นด้าน ToS ของการเลียนแบบ Codex CLI เหมือนเดิม)
- **MEDIUM — fallback ของ TLS wire ทิ้ง `strictProxy`** (`executors/default.js:26`, `e7b88b3e`): cert error ของ wreq-js → `proxyAwareFetch(url, …, { enabled: true, url: proxyUrl })` ไม่มี `strictProxy` → ถ้าเส้น undici ผ่าน proxy ล้มต่อ จะ "falling back to direct" ส่ง OAuth request ของ Claude ออก IP จริง (`proxyFetch.js:564`) · ยืนยันโค้ดแล้ว · trigger โดยเครือข่าย/proxy ที่ inspect TLS ไม่ใช่ client · กระทบเฉพาะ connection Claude ที่ตั้ง proxy แบบ strict (1 request แล้ว TLS wire ปิดทั้ง process) · ต่อกับ insecure-TLS retry เดิม (`proxyFetch.js:397-404`, ค้างตรวจตั้งแต่ v0.5.116)
- **MEDIUM/LOW — `npm install` แบบไม่ pin บนเส้น `cc/` หลัก** (`claudeTlsClient.js:106-118` → `lazyRuntime.js:72`): `wreq-js@^3.3.0 --prefer-online` ไม่มี integrity pin / ไม่ `--ignore-scripts` โหลดเข้า process ที่ถือ token ทั้งหมด · ล้มแล้วไม่จำ → offline/npm เสีย ทุก request Claude spawn npm ใหม่ · กลไกเดิมมีแล้ว (grok/opencode/playwright) แต่ตอนนี้ถึงเส้นหลัก
- **LOW — keep-alive replay ผ่าน proxy** (`proxyFetch.js:409-418`, `efd3da32`): replay ครอบ request ที่ผ่าน proxy ด้วย และรวม `ECONNRESET`/`UND_ERR_HEADERS_TIMEOUT` ที่ body อาจถึง upstream แล้ว → completion/image job ซ้ำ (เสียเงินซ้ำ) · ปิดได้ด้วย `FETCH_FRESH_RETRY=off`
- **LOW — thinking store:** restore ผูก provider+model+connection แต่ไม่ผูก API key ของ gateway — client อื่นบนบัญชี Claude เดียวกันต้องรู้ `toolu_` id ถึงจะได้ thinking ของอีกคน (ไม่พบทางรั่วของ id = plausible เท่านั้น) · `buildThinkingRecoveryBody` ไม่ดู binding (แย่สุด = ไล่ entry ของคนอื่นออก) · หน่วยความจำมีเพดาน (1000 entry / 64M chars / 50k signature) · body 400 ตัวแรกไม่ถูก cancel ตอน resend (รั่วเล็กน้อย)
- **LOW — HuggingFace fal** (`huggingface.js:82,156` → `_base.js:22`): fetch URL ที่ fal ตอบกลับโดยไม่มี SSRF guard (trigger ได้เฉพาะ upstream) · ข้อดี: URL รูปของ client ส่งไป fal แทนที่ gateway จะ fetch เอง
- **ตรวจแล้วปกติ:** Desearch (`fetchPublic`, ไม่ follow redirect, token ถูกปิดใน error) · `customCapsOverride` (อ่านเฉพาะ `true` ที่ประกาศ) · xAI TTS/STT (URL ตายตัว, `redirect: "error"`) · muse-web cookie · Kiro TokenType · TLS client (`redirect: "manual"`, header ตอบกลับผ่าน allowlist)
- ไม่ได้แก้ในรอบนี้ (นอกขอบเขต upgrade) — ผู้สมัคร LP แยก: ส่ง `strictProxy`/proxy options เดิมใน fallback ของ TLS wire, จำความล้มเหลวของ lazy install / pin `wreq-js`
- ข้อสังเกต (ไม่ใช่ security): upstream `gpt-6.2-astra` ยังไม่มี caps (ได้ 1.05M จาก glob) และไม่มีราคา (= $0) — ราคาทางการเท่ากับ 6.3-astra

## ตรวจ Local Patches เมื่ออัปเดตเป็น v0.5.128 — 2026-12-09

Upstream: tag `v0.5.128` = `1f3117cd` "docs(changelog): release v0.5.128" — 75 commits, 262 ไฟล์ เทียบกับ `v0.5.119` (`d1970ac9`; ผ่าน v0.5.123 `5ae63d22`)
Branch `upgrade/v0.5.128`: merge `8eadc395` + `6b88db75` (LP-004) — merge ตามแบบรอบก่อน ไม่ rebase · **ยังไม่ติดตั้ง / ยังไม่ restart / ยังไม่ push** (ผู้ใช้สั่งแค่ถึง build)
ตรวจ implementation จริงของ upstream + รันเทสเทียบ upstream เปล่า (worktree แยก) — ไม่ได้ตัดสินจาก changelog/ชื่อ commit

### ไฟล์ที่ upstream แตะทับแพตช์ (16 ไฟล์ที่ทั้งสองฝั่งแก้ ไม่นับ `CHANGELOG.md`; conflict 8 ไฟล์)

| ไฟล์ | upstream commit ใน v0.5.119..v0.5.128 | ผลต่อแพตช์ |
|---|---|---|
| `open-sse/executors/default.js` | `85e9243f` (Claude header → `applyClaudeRequestHeaders` ใน `claudeCloaking.js`; fingerprint เดียวต่อบัญชี OAuth) | **conflict** — ใช้ของ upstream; บล็อกส่ง UA ของ client ต่อ (LP-004 เดิม) ถอดออก → LP-004 ทำใหม่ใน `6b88db75` |
| `open-sse/translator/formats/gemini.js` | `befb210b` (schema cleaner แบบ allowlist `finalizeGeminiSchema` เดินเข้า `properties` เป็น child schema) | **conflict** ×2 — ใช้ของ upstream ทั้งไฟล์ (LP-006 UPSTREAM_FIXED) + ใส่ placeholder แบบ optional ของ LP-026 ใน `finalizeGeminiSchema` |
| `open-sse/executors/antigravity.js` | `2ed59a16`, `109e4816`, `0e6fb267` ฯลฯ (import ใหม่หลายตัว) | **conflict** (import) — import ของ upstream + `schemaPlaceholderProperties` ของ LP-026 |
| `open-sse/providers/pricing.js` | `f87e3d0b` (ราคา Claude จาก models.dev; `claude-haiku-5-5` มี `long_context` + `calculateCostFromTokens` คิดขั้น long context เอง; sonnet-5-5 cached 0.10) | **conflict** — ใช้ row ของ upstream; LP-039 เหลือแค่ glob `claude-haiku-5-5*` ชี้ row ของ upstream |
| `open-sse/providers/registry/antigravity.js` | `767d7aeb` (alias `gemini-4-argon` → high, Carbon → high, Neon) | **conflict** — ใช้ของ upstream ทั้งหมด (LP-040 UPSTREAM_FIXED) |
| `open-sse/providers/capabilities.js` | `25ec5b68` (GLM-5.4), `109e4816`, `53e2553b`, `4e548583` (`catalogProvider`, normalize `glm-x-y`) | **conflict** — Patch 1 (lookup id ที่ตัด suffix ก่อน) + `catalogProvider`/`normalizeGlm` ของ upstream |
| `open-sse/utils/usageTracking.js` | `dbe446d0` (Alibaba: `preferNextInput` เมื่อ start ไม่มี cache field) | **conflict** ×2 — คงทั้งคู่ (ดู LP-038) |
| `open-sse/translator/formats/claude.js` | `85e9243f`, `971ae638` (`shouldUseMidConversationSystem`, `normalizeClaudePassthrough(body, model, provider)`) | **conflict** — signature เดียวกับของเรา ใช้ของ upstream; LP-003/021/022 ครบ |
| `open-sse/handlers/chatCore.js` | `85e9243f` (ส่ง `provider` เข้า normalize), `90e72931`, `fdd942de` | auto-merge — call site เดียว; LP-017/022/029/030/032/037 ครบ |
| `open-sse/executors/codex.js` | `6677f5ab` (failover ตอน overload ก่อน commit stream) | auto-merge — `strict:false` ของ LP-025 ครบ |
| `open-sse/executors/opencode.js` | `c0feb3a0` (แปลคอมเมนต์) | auto-merge — LP-013 ครบ |
| `open-sse/handlers/chatCore/{requestDetail,streamingHandler}.js` | `f87e3d0b`, `dbe446d0`, `a63ed187` | auto-merge — LP-032 / LP-023 ครบ |
| `open-sse/providers/thinkingLevels.js`, `translator/concerns/thinkingUnified.js` | `767d7aeb`, `109e4816`, `ada236da` (Claude บน Antigravity → `gemini-level`/`gemini-budget`) | auto-merge — LP-019/027 ครบ; เทส LP-037 ข้อ antigravity ปรับตาม (ดูด้านล่าง) |
| `tests/unit/capabilities.test.js` | `53e2553b` | auto-merge |

### ผลประเมินรายแพตช์

| Patch | ผล | หลักฐานที่ตรวจจริงใน v0.5.128 |
|---|---|---|
| Patch 1 — strip effort suffix ใน capabilities | KEPT | upstream ยังไม่ strip `(level)` — merge เข้ากับ `catalogProvider` + `normalizeGlm` ของ upstream |
| Patch 2 — Combo `[1m]` | REDUNDANT สำหรับ chat path (คงเดิม) | `model.js` ไม่ถูกแตะ |
| LP-003 / LP-021 / LP-022 | KEPT | upstream เพิ่มแค่ `shouldUseMidConversationSystem` + param `provider` (ชื่อ/ตำแหน่งเดียวกับของเรา) |
| **LP-004** — native client version | **MODIFIED (CASE C)** | `85e9243f` ออกแบบใหม่: request OAuth ไป Anthropic ทุกตัวใช้ **fingerprint ของ gateway** — UA `claude-cli/<v> (external, cli)` + billing line ที่ rebuild ใหม่ (`cc_version=<v>`) โดย `<v>` = `getClaudeCliVersion()` (npm `latest` cache 6 ชม., floor 2.1.337) และตั้งใจ**ไม่ส่ง UA ของ client ต่อ** ("one OAuth account must always present the same gateway fingerprint") · ถ้าคงบล็อกส่ง UA ของ client แบบเดิม UA กับ `cc_version` ใน request เดียวจะไม่ตรงกัน → ถอด (พร้อม no-downgrade ของ `3c74b20e` ซึ่งไม่มีผลอีกแล้ว) · **บั๊กเดิมยังเกิดได้จริง:** Claude Code ของผู้ใช้ = **2.1.340 (channel `next`)** ขณะ npm `latest` = 2.1.337 → upstream เปล่าส่ง 2.1.337 · `6b88db75`: request ที่ `detectClaudeCodeRequest` ยืนยันว่าเป็น Claude Code จริง **ยกเวอร์ชันของ gateway ขึ้นเป็นของ client** ก่อนสร้าง body/header (UA + billing ขยับพร้อมกัน, ยังเป็น fingerprint เดียว) · จำกัด: major เดิม, minor ถัดไปได้ไม่เกิน 1, patch นำไม่เกิน 50; client เก่ากว่าไม่ทำให้ลด; env `CLAUDE_CLI_VERSION` ที่ pin ไว้ชนะ · เทสใหม่ `claude-cli-version-native-client` 7 ข้อ (ก่อนแก้แดง 6/7 — ข้อ integration ได้ `cc_version=2.1.337` แทน 2.1.340) + เทส Combo ใน `claude-client-version` เปลี่ยนเป็นตรวจ billing ของ client ที่ใหม่กว่า |
| LP-005 | UPSTREAM_FIXED (เดิม) | เทส dashboard Add Model ปรับ entrypoint เป็น `cli` (`CLAUDE_CODE_ENTRYPOINT` ของ upstream) |
| **LP-006** — Gemini schema annotation | **UPSTREAM_FIXED** (`befb210b`) | `finalizeGeminiSchema` เป็น allowlist (ตัด `errorMessage` ฯลฯ ทิ้งเอง) และเดิน `properties` เป็น child schema (ชื่อ property `errorMessage`/`title`/`format` รอด) · เทส LP-006 (`gemini-schema-clean-errormessage` 4/4, `gemini-unknown-schema-fields` 17/17) ผ่านกับ cleaner ของ upstream → ไม่มีโค้ดของเราเหลือ (คงไฟล์เทสไว้เป็น regression) |
| **LP-026** — placeholder `reason` | **MODIFIED (re-apply)** | cleaner ใหม่ของ upstream ยังใส่ `required: ["reason"]` → ย้าย `schemaPlaceholderProperties()` + ไม่ required มาไว้ใน `finalizeGeminiSchema`; ฝั่ง strip คำตอบ (`schemaPlaceholder.js`, handler) ไม่ถูกแตะ · `gemini-schema-placeholder-strip` 5/5 |
| LP-008 / LP-009 / LP-010 / LP-011 / LP-012 | KEPT | upstream `getPricingForModel` ยังไม่มี step 5; ราคา gpt-5.6 sol/luna/terra ของ upstream ยังเป็นเรตเดิม (sol $5/$30, luna $1/$6) |
| LP-013 / LP-018 / LP-019 / LP-027 / LP-028 / LP-036 | KEPT | `muse.js` ไม่ถูกแตะ; `thinkingLevels.js` / `opencode.js` merge สะอาด |
| LP-017 / LP-023 / LP-024 / LP-025 / LP-029..LP-033 / LP-035 / LP-041 / LP-043 | KEPT | merge สะอาด (ตารางด้านบน) |
| LP-037 — combo suffix บน passthrough | KEPT (ปรับเทส) | upstream `109e4816` ให้ `resolveFormat` แปลง `claude-adaptive` → `gemini-level` บน wire antigravity (Antigravity ส่ง thinking ของ Claude เป็น Gemini `thinkingConfig`) → เทสข้อ "skip Claude บน antigravity" เปลี่ยนเป็นคาด `gemini-level` ตาม upstream |
| **LP-038** — Kimi cache นับซ้ำ | **MODIFIED (CASE C)** | upstream `dbe446d0` (Alibaba) ทับ `prompt_tokens` ด้วยค่าจาก delta **เฉพาะเมื่อ start ไม่มี cache field เลย** — Kimi ส่ง start เป็น `{input: ทั้งก้อน, cache_read: 0}` (field มีค่า 0) จึงไม่เข้าเงื่อนไข → คง marker ของ LP-038 ไว้คู่กับ `preferNextInput` ของ upstream (`override = marker || preferNextInput`) · `cached-token-usage` ผ่านทั้งหมด |
| **LP-039** — Haiku 5.x adaptive + ราคา | **MODIFIED (CASE C)** | ราคา: `f87e3d0b` ใส่ `long_context` (เรตเดียวกับเรา) ใน row `claude-haiku-5-5` และ `calculateCostFromTokens` คิดขั้นนี้เอง → ถอด `HAIKU_5_5_PRICING` + โค้ด `longContext` ของเรา · upstream ยังไม่มี glob ของ 5.5 → `claude-haiku-5-5(high)` ตก `claude-haiku-*` (เรต Haiku 4.5, แพง 10 เท่า) → **เหลือ glob `claude-haiku-5-5*` ที่ชี้ `MODEL_PRICING["claude-haiku-5-5"]` ของ upstream** · caps: pattern `*claude*haiku-5*` upstream ยัง `claude-budget` → คง adaptive |
| **LP-040** — Gemini 4 Argon | **UPSTREAM_FIXED / REMOVED** | `767d7aeb` ลง alias `gemini-4-argon` เอง (→ **high**; ของเราเคยชี้ medium) → ไม่มีโค้ดของ LP-040 เหลือแล้ว · ลบเทส `antigravity-gemini-4-argon.test.js` (ทดสอบพฤติกรรมของ upstream ทั้งหมด และข้อ alias→medium ขัดกับ upstream) · ผู้ใช้เลิกใช้ Antigravity แล้วจึงไม่ probe live |
| LP-034 | KEPT (นอก repo) | — |

### Validation (2026-12-09)

- **Deps:** upstream bump `next` ^16.4.6 (ติดตั้งได้ 16.5.1), `node-forge` ^1.4.3 (1.4.4), `vitest` ^4.1.12 → `npm install` ที่ root ผ่าน · `tests/` เจอบั๊ก npm 10.9.9 (`Cannot read properties of null (reading 'edgesOut')`) ทั้งแบบมีและไม่มี `node_modules` → ติดตั้งด้วย `--legacy-peer-deps --no-package-lock` ได้ vitest 4.1.12
- **Full suite (รันพร้อมกันใน worktree แยก):** upstream เปล่า `v0.5.128` (ใส่ `vitest.config.js` ของ LP-011) 5,165 / 5,014 pass / 49 fail · **HEAD (ก่อนแก้ ratchet, `1b65a51c`) 5,328 / 5,177 / 49** · **ชุดที่แดงตรงกันทุกข้อ (49 = 49, แดงบน HEAD แต่เขียวบน upstream = 0)** — `golden-url-header` ×7, `token-refresh-generic` ×7, `oauth-cursor-auto-import` ×8, `qoder-proxy-replay` ×6, `translator-request-normalization` ×4, `codex-refresh-token` ×4, `claude-header-forwarding` (gotScraping) ×2, `xai-oauth-service` ×2, `combo-autoswitch` ×2, `mimo-free.live` ×2 (live) ฯลฯ
- **เทียบ master เดิม (`592da238`) ไม่ได้รอบนี้:** run แรกใช้ vitest 4.1.12 กับ config เก่า → 475 ไฟล์ load ไม่ขึ้น (`Cannot find module …/tests/stream`); `node_modules` เดิมของ `tests/` เสียจาก npm install ที่ล้ม (`@vitest/utils` หาย) → ใช้การเทียบกับ upstream เปล่า + เทส local patch แทน
- **เทสของ local patch (ไฟล์ที่มี `LP-0xx`/`Patch 1/2` + claude/capabilities/usage ที่เกี่ยว):** ผ่านทั้งหมด ยกเว้น `claude-header-forwarding` gotScraping 2 ข้อที่แดงบน upstream เปล่าเหมือนกัน
- **เทสที่เปลี่ยน:** ลบ `claude-cli-version-no-downgrade` (3c74b20e เลิกใช้) + `antigravity-gemini-4-argon` (LP-040); เพิ่ม `claude-cli-version-native-client` (7); `claude-client-version` เหลือ 8 (ลบ 3 ข้อที่ assert ว่าส่ง UA ของ client ต่อตรงๆ — พฤติกรรมที่ upstream ตั้งใจเลิก); `passthrough-suffix-thinking` ปรับ 1 ข้อ · หลังรันเทส `__snapshots__/golden-url-header.test.js.snap` ถูกเขียนทับ → คืนด้วย `git checkout`
- **Baselines:** `verify-alias` (142 tokens) / `verify-oauth-urls` ตรง · `verify-providers` ต่าง 2 จุด (`claude.headers`, `qwencloud.transports`) **เท่ากับ upstream v0.5.128 เปล่า**
- **ESLint:** 47 ไฟล์ (ไม่นับเทส) ที่ต่างจาก upstream — 0 error, 1 warning เดิม (`import/no-anonymous-default-export` ใน `registry/grok-web.js`)
- **แก้หลัง security review (ก่อน build สุดท้าย):** deep-reasoner พบว่า bound ของ LP-004 วัดจากค่าปัจจุบันซึ่ง client ยกเองได้ → request ซ้ำๆ ไต่ทีละ 50 patch / 1 minor ได้ไม่จำกัด (MEDIUM) · เทสใหม่ "repeated requests cannot ratchet" แดง (ยิง 10 ครั้งได้ 2.1.837) → แก้ให้เก็บค่าของ client แยก + วัด bound จาก npm/bundled เท่านั้น + log ทุกครั้งที่ยก (`CLAUDE gateway Claude CLI version raised to …`) → amend เป็น `6b88db75` · เทส LP-004 8/8, เทส local patch + claude ที่เกี่ยว 360/362 (2 ข้อ gotScraping แดงบน upstream เปล่าเหมือนกัน), ESLint ผ่าน
- **Package:** ลบ `.next-cli-build` / `cli/app` ก่อน แล้ว `npm run cli:pack` จาก HEAD `6b88db75` → exit 0 · `9router-0.5.128.tgz` (gitignored) 15,483,933 bytes, SHA-256 `a281d5aee27885ddda38eab096011bb25ac26917b34e77d3ff0f5ba35a844862`, 3,505 ไฟล์ · ตรวจ tarball: version 0.5.128 (root + app); log ยกเวอร์ชันของ LP-004 มี; glob `claude-haiku-5-5*` 2 ไฟล์; `HAIKU_5_5`/`longContext` เดิม 0; no-downgrade เดิม 0; `response.incomplete` 4; decloak `_ide`; retry `Invalid signature` ของ LP-022; marker LP-038; alias `gemini-4-argon` ของ upstream · **ยังไม่ติดตั้ง/restart** (ที่ติดตั้งอยู่ = `9router@0.5.119`, SHA ของ `9router-0.5.119.tgz` = `587be9e4…` ตรงกับที่บันทึก → ใช้เป็น rollback)

### Security notes ของ upstream v0.5.128

ตรวจโดย deep-reasoner read-only (อ่านโค้ดจริง) — **ไม่มี HIGH** · MEDIUM 1 ข้อเป็นของ local patch และแก้แล้ว
- **MEDIUM (แก้แล้ว) — LP-004 ratchet:** ดู Validation · ผู้ที่ trigger ได้ = ผู้มี API key ของ gateway หรือ process ใดๆ บนเครื่อง (`/v1` ยอม loopback, `dashboardGuard.js:162`) · หลังแก้ เพดานคงที่ = npm/bundled + 50 patch หรือ minor ถัดไป (≤ .50) · ค่าที่ยกแล้วยังเป็นของทั้ง process จนกว่า restart (ตั้งใจ: fingerprint เดียว) · ไม่มี credential ข้ามบัญชี
- **LOW — Reconnect บัญชี Claude คนละบัญชีบน connection เดิม:** cache account uuid (`claudeCloaking.js` `accountIdentityCache`) key แค่ `connectionId` → request ของบัญชีใหม่ใช้ `account_uuid` ของบัญชีเก่าได้ถึง 12 ชม. (หรือนานกว่าถ้า lookup ล้ม) = ผูก 2 บัญชีให้ Anthropic เห็น · ต้องมี admin reconnect เป็นคนละบัญชี
- **LOW — chatgpt-web ส่ง bearer + cookie ไปทุก host ที่ `download_url` ระบุ** (`executors/chatgpt-web/imageGenHttp.js:237-259`, `33d4997e`) — URL มาจากคำตอบของ chatgpt.com (ผู้โจมตีเลือกไม่ได้) แต่ถ้าเป็น CDN ภายนอกจะได้ session ไป + ไม่จำกัดขนาด response
- **LOW — ข้อยกเว้น SSRF ของ search (`bb4d86d4`) เข้าได้ผ่าน redirect:** origin ที่เชื่อถือมาจาก registry/env (`SEARXNG_URL`) เท่านั้น แต่ URL public ที่ client ส่งแล้ว redirect เข้า origin นั้นข้าม guard ใน hop นั้น — ผลจำกัดแค่ origin ของ SearXNG
- **ตรวจแล้วปกติ:** profile lookup ของ Claude ยิง `api.anthropic.com` ผ่าน proxy ของ connection · คัด header จาก client แค่ 3 ตัว (request id, agent id) ไม่รวม UA/auth · billing/cch ถูกตัดเมื่อไม่ใช่ Anthropic ตรง · credentials สร้างใหม่ต่อ request · Reconnect อยู่ใต้ `/api/oauth` (ต้อง auth) · Azure deployment ผ่าน `encodeURIComponent` · multipart Cloudflare ใช้ชื่อ script คงที่ · URL usage ของ DeepRelay/OpenDesign ฝัง https · ราคา models.dev ตรวจว่าเป็นตัวเลข (แต่ fetch ข้าม proxy แบบเดียวกับ npm lookup เดิม) · RTK ยัง fail-open
- **ไม่ได้ตรวจ:** Zed PKCS#1 v1.5 fallback (oracle), TLS curve default, kiro identity / `/responses` fallback, qoder signing, Firecrawl v2 · REA allow toggle (admin ปิด security paragraph ใน system prompt ของ client) เป็น policy ไม่ใช่ช่องโหว่ — ไม่ได้ยืนยันค่า default ใน settings
- ไม่ได้แก้ในรอบนี้ (นอกขอบเขต upgrade) — ผู้สมัคร LP แยก: key cache uuid ด้วย refresh token / ล้างตอน reconnect, แนบ auth ของ chatgpt-web เฉพาะ origin เดียวกับ `baseUrl`

## ตรวจ Local Patches เมื่ออัปเดตเป็น v0.5.119 — 2026-11-19

Upstream: tag `v0.5.119` = `d1970ac9` "Bump version" (ลูกของ `1855aa44` "# v0.5.119 (2026-11-11)") — 40 commits, 116 ไฟล์ เทียบกับ `1339107e` v0.5.116 (upstream สร้าง tag `v0.5.116` ย้อนหลังที่ `1339107e` แล้ว)
Branch `upgrade/v0.5.119` (fast-forward `master` + push แล้ว 2026-11-19): merge `48b668f0` + `858d8010` (LP-039) + `affc008e` (LP-040) + `3c74b20e` (LP-004) — merge ตามแบบรอบก่อน ไม่ rebase
ตรวจ implementation จริงของ upstream + รันเทสเทียบ upstream เปล่า (worktree แยก) + ดู `usageHistory` (cache write ของ gemini-4) — ไม่ได้ตัดสินจาก changelog/ชื่อ commit

### ไฟล์ที่ upstream แตะทับแพตช์ (14 ไฟล์ที่ทั้งสองฝั่งแก้ ไม่นับ `CHANGELOG.md`; conflict 4 ไฟล์)

| ไฟล์ | upstream commit ใน v0.5.116..v0.5.119 | ผลต่อแพตช์ |
|---|---|---|
| `open-sse/providers/registry/antigravity.js` | `8aef7480` (Gemini 4 Carbon high/medium/low + alias `gemini-4-carbon` → medium) | **conflict** — row Carbon ของ upstream + alias `gemini-4-argon` ของ LP-040 (upstream ยังไม่มี alias ของ Argon) |
| `tests/unit/capabilities.test.js`, `opencode-go-claude-haiku-55-thinking.test.js` | `8aef7480` (exact caps `claude-haiku-5-5` = adaptive) | **conflict** — รวม assertion 5.x adaptive ของ upstream + guard Haiku 4.5 = budget ของ LP-039 |
| `tests/unit/claude-cloaking.test.js` | `43bc940e` (floor `CLAUDE_CLI_VERSION` 2.1.280 → 2.1.322) | **conflict** — เศษชื่อเทสของ LP-005 (UPSTREAM_FIXED) → ใช้ของ upstream |
| `open-sse/providers/pricing.js` | `8aef7480` (exact `claude-haiku-5-5` เรตเดียว, Fable 5.2/5.1), `4c7804ef` (pattern `gemini-4-*`) | auto-merge แต่ **ขัด LP-039** (exact row ชนะ glob → ขั้น >100k หาย) + **ซ้ำ LP-040** (row ราคา Argon) |
| `open-sse/providers/capabilities.js` | `8aef7480`, `10b0afa4`, `2275bc0d` (nvidia), `14b27dc7` (sensenova-intl) | auto-merge — Patch 1 (strip suffix) + row haiku-5 ของ LP-039 ครบ |
| `open-sse/utils/stream.js` | `9ae6e147` (`[DONE]` ตัวเดียวบน passthrough) | auto-merge คนละบล็อกกับ LP-023 / LP-026 |
| `open-sse/executors/grok-web.js` | `97b2c545` (`ACCEPT_ENCODING` จาก `zstdCompat`) | auto-merge — LP-043 ครบ |
| `open-sse/executors/opencode.js` | `989b1eec` (retry 429 free lane), `a76c2afc` (proxy ผ่าน wreq-js) | auto-merge — `capToolSchemasDepth` ของ LP-013 ครบ |
| `open-sse/translator/formats/gemini.js` | `cdcd09cc` (ตัด `~optional`) | auto-merge — LP-006 (`isPropertyMap`) / LP-026 ครบ |
| `src/sse/services/model.js` | `29f3db11` (`fallbackToClaudeOAuth`) | auto-merge คนละฟังก์ชันกับ Patch 2 |
| tests: `providers-baseline.json`, `thinking-unified`, `codex-gpt6-lite` | `12e7930e` (ปลด Fable 5.1), `aaf9b65f` | auto-merge |

### ผลประเมินรายแพตช์

| Patch | ผล | หลักฐานที่ตรวจจริงใน v0.5.119 |
|---|---|---|
| Patch 1 — strip effort suffix ใน capabilities | KEPT | upstream `getCapabilitiesForModel` ยังไม่ strip suffix (บล็อก `lookupModel`/`lookupBase` มีแค่ฝั่งเรา) |
| Patch 2 — Combo `[1m]` | REDUNDANT สำหรับ chat path (คงเดิม) | `29f3db11` แตะแค่ `getModelInfo` |
| **LP-004** — native client version | **MODIFIED (CASE C)** | `43bc940e` เพิ่ม `utils/claudeCliVersion.js`: ดึง `@anthropic-ai/claude-code` latest จาก npm (cache 6 ชม., retry 10 นาที, floor 2.1.322) แล้ว `proxyAwareFetch` **เขียนทับ `claude-cli/x.y.z` ทุก header ขาออก** — รวม UA จริงของ client ที่ LP-004 ส่งต่อ · ส่วน "เวอร์ชัน static ล้าสมัย" = UPSTREAM_FIXED แต่เมื่อ client อัปเดตเร็วกว่า cache (หรือ npm ล่ม → floor) upstream จะ**ลด**เวอร์ชันลง = บั๊กเดิมของ LP-004 (`claude_code_version_too_old` ตอนโมเดลใหม่ออก) · ตอนตรวจ: client 2.1.328 = npm `latest` 2.1.328 จึงยังไม่เห็นผล · `3c74b20e`: rewrite ได้แค่ขาขึ้น + เทสใหม่ `claude-cli-version-no-downgrade` (บน upstream เปล่าแดง 2/3) · บล็อก `clientUserAgent` ใน `default.js` เท่าเดิม |
| LP-003 / LP-021 / LP-022 | KEPT | `claude.js`, `chatCore.js` ไม่ถูกแตะ |
| LP-006 / LP-026 | KEPT | `cdcd09cc` เพิ่ม `~optional` เข้ารายการ keyword; `isPropertyMap` / `schemaPlaceholderProperties` ครบ |
| LP-008 / LP-009 / LP-010 / LP-011 / LP-012 | KEPT | `pricing.js` upstream เพิ่มแค่ row ใหม่; `usageRepo.js`, `tests/vitest.config.js`, script backfill ไม่ถูกแตะ |
| LP-013 / LP-018 / LP-019 / LP-027 / LP-028 / LP-036 | KEPT | `muse.js`, `thinkingLevels.js` ไม่ถูกแตะ; `opencode.js` merge สะอาด |
| LP-017 / LP-024 / LP-025 / LP-029..LP-033 / LP-035 / LP-037 / LP-038 / LP-041 | KEPT | ไฟล์ของแพตช์ไม่ถูกแตะ (`chatCore.js`, `nonStreamingHandler.js`, `sseToJsonHandler.js`, `streamToJsonConverter.js`, `codex.js`, `usageTracking.js`, `streamHandler.js`, `usage/page.js`) · `fe0d1a29` แก้แค่การแสดง output_tokens ใน `RequestDetailsTab` |
| LP-023 — decloak passthrough | KEPT | `9ae6e147` แก้ `[DONE]` คนละบล็อก; `f4f5f183` rename `tool_reference` ฝั่ง request (ไม่ทับ decloak ฝั่ง response) |
| **LP-039** — Haiku 5.x adaptive + ราคา | **MODIFIED (CASE C)** | `8aef7480` เพิ่ม exact caps `claude-haiku-5-5` = adaptive (id นี้ UPSTREAM_FIXED; pattern `*claude*haiku-5*` upstream ยัง budget → คง row ไว้ให้ id มี suffix/วันที่) · exact **ราคา** `claude-haiku-5-5` เรต ≤100k อย่างเดียว ชนะ glob ของเรา → prompt >100k คิดถูกไป 5 เท่า (เทสเดิมจับไม่ได้เพราะใช้ id มี `(high)`) · `858d8010`: `HAIKU_5_5_PRICING` (มี `longContext`) ใช้ร่วมทั้ง exact row และ glob + เทส 2 ข้อของ id เปล่า (ก่อนแก้แดง 2/2) |
| **LP-040** — Gemini 4 Argon | **MODIFIED (CASE C — ราคา UPSTREAM_FIXED)** | `4c7804ef` pattern `gemini-4-*` = $2/$10/cache read $0.10/reasoning $10 เท่าของเรา ต่างแค่ cache write (เรา 2.50, upstream 0.1875) · `usageHistory`: cache_creation ของ gemini-4 ทุกแถว = 0 (Antigravity ไม่รายงาน) → ยอดเงินเท่ากัน และ row ของเราทำเทสของ upstream (`commandcode-new-models` › vertex `gemini-4-argon`) แดง → ถอด row ราคา (`affc008e`), เทส LP-040 เปลี่ยนเป็นตรวจ `getPricingForModel` · alias `gemini-4-argon` (→ medium) ยังต้องคง (upstream มี alias แค่ Carbon) |
| LP-043 — grok-web 720p / image-to-video | KEPT | `97b2c545` เปลี่ยนแค่ `Accept-Encoding` |
| LP-034 | KEPT (นอก repo) | — |

### Validation (2026-11-19)

- **Full suite (รัน 3 ชุดพร้อมกัน, เทียบราย assertion):** master เดิม `75af9185` 4,717 / 4,567 pass / 51 fail · upstream เปล่า `v0.5.119` (ใส่ `vitest.config.js` ของ LP-011 กัน DB จริงโดนเขียน) 4,727 / 4,576 / 49 · **HEAD `3c74b20e` 4,897 / 4,744 / 51**
- **pass→fail เทียบ master เดิม = 0 · เทสใหม่ที่แดง = 0 · แดงบน HEAD แต่เขียวบน upstream เปล่า = 0** · 51 ตัวที่แดงเป็นชุดเดิมของรอบ v0.5.116 (`golden-url-header` ×7, `token-refresh-generic`, `qoder-proxy-replay`, `xai-oauth-service`, `claude-header-forwarding` ×2 ฯลฯ) — `responses-incomplete-terminal` (LP-041) 2 ข้อแดงเฉพาะตอนเครื่องโหลดหนัก (master เดิมก็แดง) รันเดี่ยวผ่าน 11/11
- **เทสหาย 7 ข้อ:** upstream ปลด Fable 5.1 (`12e7930e`) 4 ข้อ, upstream เปลี่ยนเทส codex image / combo-caps 2 ข้อ, ชื่อเทส LP-005 ที่ใช้ของ upstream แทน 1 ข้อ; เทสราคา Argon เปลี่ยนชื่อ
- **เทสของ local patch (23 ไฟล์ที่มี `LP-0xx`/`Patch 1/2`) รันเดี่ยว:** 299/299 ผ่าน
- `tests/__baseline__/verify-no-regression.mjs` ใช้กับ JSON ของ vitest 4 ไม่ได้ (ชื่อไฟล์ออกมา `undefined`, นับ fail ทั้งหมดเป็น regression) → ใช้การเทียบรายเทสข้างบนแทน · หลังรันเทส `__snapshots__/golden-url-header.test.js.snap` ถูกเขียนทับ → คืนด้วย `git checkout -- tests/translator/__snapshots__/`
- **Baselines:** `verify-alias` (132 tokens) / `verify-oauth-urls` ตรง · `verify-providers` ต่าง 3 จุด (`nvidia.timeoutMs`, +`sensenova`, +`runcrate`) **เท่ากับ upstream v0.5.119 เปล่า** (snapshot ของ upstream ยังไม่อัปเดต)
- **ESLint:** 47 ไฟล์ (ไม่นับเทส) ที่ต่างจาก upstream — 0 error, 2 warning เดิม (`import/no-anonymous-default-export` ใน registry)
- **Deps:** upstream เปลี่ยน `undici` ^8.12.3 → ^7.30.2 (`94f141dd`, ให้ Node < 22.15 ใช้ได้) + `engines.node` ≥20.18.1 → รัน `npm install` ใน repo (changed 1 package, undici 8.12.4 → 7.30.2)
- **Package:** ลบ `.next-cli-build` / `cli/app` ก่อน แล้ว `npm run cli:pack` จาก HEAD `3c74b20e` → exit 0, log ไม่มี error · `9router-0.5.119.tgz` (gitignored) 16,671,327 bytes, SHA-256 `587be9e4f7a8cc98406e69fa8dc65c230166f3f613d919fc0d591f00f8af849f`, 3,694 ไฟล์ · ตรวจ tarball: version 0.5.119 (root + app); `applyClaudeCliVersion` แบบไม่ downgrade (`0>j(c,b)?`); `threshold:1e5` (Haiku 5.5) 2 ไฟล์; row ราคา Argon เดิม 0; alias `gemini-4-argon` + Carbon; UA hub 2.24.0, UA CLI `antigravity/cli/1.3.5` = 0; `response.incomplete` 5 ไฟล์; `strict:!1`; decloak `_ide`

### Deploy + live verification (2026-11-19)

- **เช็ค request ค้าง:** gateway ตัวเดิมไม่ได้รันผ่าน LaunchAgent (เปิดด้วยมือใน herdr ไม่มี `--log`) จึงนับ `▶ POST` จาก log ไม่ได้ → ใช้ `activeRequests` จาก `/api/usage/stream` (auth ด้วย CLI token ที่คำนวณจาก `~/.9router/machine-id` + `auth/cli-secret` โดยไม่พิมพ์ token) = `[]` 3 ครั้ง รวมครั้งสุดท้ายก่อน `kill` ทันที
- หยุด launcher 7984 / server 8042 ตอน 10:45:07 → `npm install --global ./9router-0.5.119.tgz` (changed 11 packages) → `launchctl kickstart` 10:45:14 → `/api/health` ok 10:45:18 (ดับ ~11 วินาที) · `npm ls -g` = `9router@0.5.119`, banner `🚀 9router v0.5.119`, Next.js 16.4.5, DB driver `better-sqlite3`
- **Live probe (ผ่าน gateway จริง):**
  - `cc/claude-haiku-5-5(high)` ผ่าน `claude -p --settings ~/.claude/settings.json.9router` → "PONG", log `FMT: claude (passthrough) · THINK:high` (LP-039 adaptive; ไม่มี `claude_code_version_too_old` = LP-004 ใช้ได้) · prompt 161,436 (cache write 161,432) → `usageHistory` cost **$0.100910 = เรตขั้น >100k** (เรตสั้นจะเป็น $0.0202) — ยืนยัน `858d8010` live
  - **ไม่ทดสอบ live:** LP-040 — **ผู้ใช้เลิกใช้ Antigravity ใน 9router แล้ว (2026-11-19)** ไม่มี connection `antigravity` ใน DB (ใช้ล่าสุด 2026-11-14 12:22) → ข้าม probe ของ `ag/` ในรอบต่อไป (warning `No credentials for antigravity` ใน log เป็นเรื่องปกติ); LP-040 ยังคงไว้ในโค้ดพร้อม unit test · LP-041 (connection `muse` ปิดอยู่เหมือนรอบก่อน)
- หลัง restart ไม่มี `✗ ERROR` / `no pricing` (มีแค่ warning antigravity ไม่มี credential ซึ่งเป็นสภาพเดิม)

### Security notes ของ upstream v0.5.119 (ตรวจโดย deep-reasoner read-only; spot-check บรรทัดหลักเอง)

- **ไม่มี HIGH / MEDIUM ใหม่** · route ใหม่ทั้งหมด (synthetic, clinepass, opencode-settings, `/api/providers/[id]/models` ฯลฯ) ตกเข้า deny-by-default ของ `src/dashboardGuard.js` → ต้องมี JWT/CLI token เมื่อ `requireLogin=true` (เครื่องนี้ใช่)
- **LOW — model list ของ Claude:** `src/app/api/providers/[id]/models/route.js:193-204` ส่ง OAuth bearer ไป `api.anthropic.com` (ปลายทางถูก) แต่ใช้ global fetch ไม่ผ่าน proxy ของ connection → IP จริงหลุดเมื่อ connection ตั้ง proxy ไว้
- **LOW — npm version lookup:** `proxyFetch.js:481` `ensureClaudeCliVersion(rawFetch)` ยิง `registry.npmjs.org` ตรง (ข้าม proxy / strictProxy) ทุกครั้งที่ cache หมดอายุ; ค่าตอบกลับตรวจแค่รูปแบบ `x.y.z` (ค่าปลอมสูงเกินจะไปประทับทุก request ของ Claude) — ไม่มี token ส่งออก · ปิดได้ด้วย env `CLAUDE_CLI_VERSION=<เวอร์ชัน>` ใน plist (LP-004 ไม่ downgrade ยังทำงาน)
- **LOW (ยืนยันไม่ครบ) — opencode wreq-js:** `opencodeTlsClient.js:132,146` `redirect: "follow"` พร้อม Authorization (ไม่ได้ตรวจว่า wreq-js ตัด credential ข้าม host หรือไม่) + header `x-9r-proxy-via` ตั้งจาก config ไม่ใช่ผลจริง · เครื่องนี้ไม่มี combo ที่ใช้ `oc/`
- ของเดิมที่ค้าง (commandcode auto-import, lazyRuntime, TLS fallback, Hermes ฯลฯ) ไม่ได้แย่ลง ยกเว้น opencode ใช้ wreq-js แม้ตั้ง proxy → lazyRuntime ถูก trigger บ่อยขึ้น
- ไม่ได้แก้ในรอบนี้ — ผู้สมัคร LP แยก: route model list ผ่าน `proxyAwareFetch`, ตั้ง `CLAUDE_CLI_VERSION` / ใส่เพดานเวอร์ชัน

## ตรวจ Local Patches เมื่ออัปเดตเป็น v0.5.116 — 2026-11-08

Upstream: `1339107e` "0.5.116" (99 commits, 377 ไฟล์เทียบกับ `87a74e1b` v0.5.104) — **ไม่มี tag `v0.5.116`** (tag ล่าสุดของ upstream = `v0.5.112`) จึงใช้ commit bump version ของ upstream
Merge commit ของ fork: `41393f64` (ทำบน branch `upgrade/v0.5.116` แล้ว fast-forward `master`) + `8f25c2d6` ถอด UA CLI ของ LP-040 — merge ตามแบบรอบก่อน ไม่ rebase
ตรวจ implementation จริงของ upstream + รันเทสของแพตช์บน upstream เปล่า (worktree แยก) + probe live UA ของ Argon — ไม่ได้ตัดสินจาก changelog/ชื่อ commit

### ไฟล์ที่ upstream แตะทับแพตช์ (27 ไฟล์ที่ทั้งสองฝั่งแก้ ไม่นับ `CHANGELOG.md`; conflict 9 ไฟล์)

| ไฟล์ | upstream commit ใน v0.5.104..v0.5.116 | ผลต่อแพตช์ |
|---|---|---|
| `open-sse/translator/schema/finishReasons.js`, `schema/index.js` | `ca7b5401` (`RESPONSES_STATUS` / `RESPONSES_INCOMPLETE_REASON` + `NO_RETRY_EMPTY_FINISH` ของ combo emptyFailover), `792f4719` | **conflict** — LP-041 (`RESPONSES_INCOMPLETE` ของเรา ค่าเดียวกัน) → ใช้ของ upstream; `concerns/finishReason.js` เปลี่ยนไป import `RESPONSES_INCOMPLETE_REASON` |
| `open-sse/utils/stream.js`, `handlers/chatCore/streamingHandler.js` | `95c9d03e` (#4992 เติม tool-call id, #4986 ส่ง `toolNameMap` เข้า passthrough + `restoreToolNames`), `b8331283` | **conflict** + auto-merge ได้ import `restoreToolNames` ซ้ำ (จะเป็น SyntaxError) — LP-023 → ตัดเหลือ decloak `_ide` หลังบล็อก restore ของ upstream |
| `open-sse/handlers/chatCore/sseToJsonHandler.js` | `b8331283` (`extractReasoningText`) | **conflict** (import) — `toOpenAIFinish` ของ LP-041 + ของ upstream |
| `open-sse/translator/concerns/thinkingUnified.js` | `b114fa9f`, `626a0684`, `f3e1f716`, `313559f4` (`isOpenAICompatibleNode`) | **conflict** — LP-037 ต้องใช้ `export function resolveFormat` (คงไว้) |
| `open-sse/translator/formats/claude.js` | `0ad0a722` (`isAdaptiveThinkingUnsupported`), `633c82f5` | **conflict** — regex ของ LP-039 → ใช้ฟังก์ชันของ upstream; LP-003/021/022 ไม่ถูกแตะ |
| `open-sse/translator/formats/gemini.js` | `7ba1d1ca` (MIME ของรูป remote), `8db1f4ae` (protobuf type predicate) | **conflict** (import) — `schemaPlaceholderProperties` ของ LP-026 + `DEFAULT_IMAGE_MIME`/`OPENAI_BLOCK` ของ upstream; LP-006 ครบ |
| `open-sse/providers/registry/antigravity.js`, `providers/shared.js` | `f172c3c4` (#4816: UA `antigravity/hub/2.24.0` + Argon `-medium`/`-low`) | **conflict** — LP-040 → row tier ของ upstream + alias ของเรา; ถอด UA CLI ใน `8f25c2d6` |
| `.gitignore` | `38a0c449` (`.scratch/`) | conflict — รวมทั้งสองฝั่ง |
| `open-sse/executors/antigravity.js`, `executors/index.js` | `38a0c449` (web-cookie executors) | auto-merge — `8f25c2d6` คืน `buildHeaders` เป็นแบบ upstream |
| `open-sse/handlers/chatCore.js` | `a3039ab1` (dedupe tool_reference), `82aeb907` (เลือก tier ของ Antigravity จาก effort ของ client), `8a842043` (RTK custom prompt) | auto-merge — LP-017/022/029/030/032/037 ครบ |
| `open-sse/handlers/chatCore/nonStreamingHandler.js` | `56dbf466` (SSE ที่มี `error` บน non-stream → คืน status ของ upstream) | auto-merge — เสริม LP-031 (คนละเส้น); LP-024/026 ครบ |
| `open-sse/providers/capabilities.js`, `pricing.js` | `f3e1f716`, `acb3c080` (GPT-6.1 Terra), `5cd4a756` (Kimi K3.1 Pro), `1da5b0d7` | auto-merge — Patch 1, row LP-039, ราคา LP-008/009/039/040 ครบ |
| `open-sse/providers/thinkingLevels.js` | `763fb687`, `313559f4`, `b8331283` | auto-merge — row muse-spark ของ LP-019/027 ครบ |
| `open-sse/executors/default.js`, `opencode.js`, `opencode-go.js` | `963787f7`, `3fd925ab`, `ce060c79` (free tier ผ่าน TLS client `wreq-js`), `b8331283`, `7ef6df56` (URL `/inference/go/...`) | auto-merge — `clientUserAgent` ของ LP-004, `capToolSchemasDepth` ของ LP-013 ครบ |
| tests: `capabilities`, `codex-gpt6-lite`, `opencode-go-session`, `thinking-unified`, `translator-helpers-edge`, `providers-baseline.json` | `b6a9ca43` (upstream triage เทสที่แดงบน master), `1da5b0d7`, `7ef6df56` ฯลฯ | auto-merge · `muse-direct-responses` (เทส LP-027) ปรับ URL หลัง merge |

### ผลประเมินรายแพตช์

| Patch | ผล | หลักฐานที่ตรวจจริงใน v0.5.116 |
|---|---|---|
| Patch 1 — strip effort suffix ใน capabilities | KEPT | upstream ยังไม่ strip suffix · probe caps (upstream เปล่า → merged): `codex/gpt-6.1-sol(high)` ctx 1,050,000 → 272,000 (= exact entry ใหม่ของ upstream เอง), `claude-opus-5-5(high)` canDisable true → false, `glm-5.2(high)` maxOutput 128000 → 131072 |
| Patch 2 — Combo `[1m]` | REDUNDANT สำหรับ chat path (คงเดิม) | `src/sse/services/model.js` ไม่ถูกแตะ |
| LP-003 — native thinking blocks | KEPT | conflict ใน `claude.js` เป็นบล็อก adaptive ของ `0ad0a722`; `normalizeClaudePassthrough` + `keepSignedBlankThinking` เท่าเดิม |
| LP-004 / LP-006 / LP-013 / LP-026 | KEPT | `default.js` ยังมีบล็อก `clientUserAgent`; `capToolSchemasDepth` ครบ 4 executor; `gemini.js` upstream ยัง `required = ["reason"]` |
| LP-008 / LP-009 / LP-010 / LP-011 / LP-012 | KEPT | `pricing.js` upstream เพิ่มแค่ row ใหม่ (Terra / Kimi K3.1); `usageRepo.js`, `tests/vitest.config.js`, script backfill ไม่ถูกแตะ |
| LP-017 / LP-022 / LP-029 / LP-030 / LP-032 / LP-037 | KEPT | marker ใน `chatCore.js` ครบ; `resolveFormat` ยัง export; `passthroughThinking.js`, `sessionManager.js`, `schema.js` (`SCHEMA_VERSION` 2) ไม่ถูกแตะ |
| LP-018 / LP-019 / LP-027 / LP-028 / LP-036 | KEPT | `muse.js` ไม่ถูกแตะ; row muse-spark (minimal…max) ทั้ง `muse` / `opencode-go` ครบ; เทส LP-027 เปลี่ยนแค่ URL ตาม `7ef6df56` |
| LP-021 | KEPT | `isUnsignedThinking` / `stripThinkingForSignatureRetry` ไม่ถูกแตะ |
| **LP-023** — decloak บน passthrough stream | **MODIFIED (CASE C)** | `95c9d03e` (#4986) ส่ง `toolNameMap` เข้า passthrough + `restoreToolNames` → ชื่อที่อยู่ใน map upstream คืนเองแล้ว · เทส LP-023 บน upstream เปล่า: ผ่าน 2/3, แดง 1 (`other_ide` ที่ไม่อยู่ใน map ไม่ถูกตัด) → เหลือ `decloakStreamChunk` ต่อจากบล็อกของ upstream |
| LP-024 / LP-031 / LP-033 / LP-035 / LP-038 | KEPT | `streamToJsonConverter.js`, `streamHandler.js`, `usageTracking.js`, `usage/page.js` ไม่ถูกแตะ · `56dbf466` จับ SSE `error` บนเส้น `nonStreamingHandler` (คนละเส้นกับ `event: error`/`response.failed` ของ LP-031) |
| LP-025 — Codex `strict` | KEPT | `codex.js` ไม่ถูกแตะ |
| **LP-039** — Haiku 5.x adaptive | **MODIFIED (CASE C)** | `0ad0a722` (#5183) `isAdaptiveThinkingUnsupported`: Haiku ≥5 = adaptive, 3.x/4.x downgrade = เจตนาเดียวกับ regex ของ LP-039 → ใช้ของ upstream (ส่วนนี้ UPSTREAM_FIXED) · caps row `*claude*haiku-5*` upstream ยัง `claude-budget` (`cc/claude-haiku-5-5(high)` upstream = budget, merged = adaptive) → คง row + ราคา Haiku 5.5 (upstream 0 hit) |
| **LP-040** — Gemini 4 Argon บน Antigravity | **MODIFIED (CASE C — ส่วน UA UPSTREAM_FIXED)** | `f172c3c4` UA `antigravity/hub/2.24.0` + row `-medium`/`-low` (ตรงกับของเรา) · **probe live 2026-11-08** (token ของ connection, ไม่พิมพ์): `fetchAvailableModels` IDE 2.22.0 = 23 โมเดล ไม่มี Argon / hub 2.24.0 = 26 มี Argon / CLI 1.3.5 = 26 · `generateContent` Argon high/medium/low: hub → **200 ทั้ง 3**, IDE 2.22.0 → 404 · executor ที่ merge แล้ว (in-process, UA hub): high / low / alias → 200 → ถอด UA CLI (`8f25c2d6`) เหลือ alias `gemini-4-argon` (→ medium; upstream ไม่มี row นี้) + ราคา (upstream 0 hit) · เทส LP-040 บน upstream เปล่าแดง 3 (alias ×2, ราคา) · หลัง `82aeb907` alias ใช้ effort ของ client เลือก tier ได้ด้วย: ไม่มี effort → `-medium(medium)`, `reasoning_effort: high` → `-high(high)`, `low` → `-low(low)`, `budget_tokens: 32000` → high |
| **LP-041** — `response.incomplete` | KEPT (CASE A, เปลี่ยนชื่อ constant) | upstream ใช้ `response.incomplete` แค่ใน `emptyFailover` (peek stream ของ combo) — ตัวแปลง non-stream / stream / usage ยังไม่รู้จัก · เทส `responses-incomplete-terminal` บน upstream เปล่าแดง 9/9 |
| LP-034 | KEPT (นอก repo) | — |

### ปฏิสัมพันธ์ใหม่กับ combo `emptyFailover` (`ca7b5401`)

- combo ที่เป็น **stream** จะ peek จนเจอ content แรก: ถ้า stream จบโดยไม่มี content (reasoning อย่างเดียวไม่นับ) → ข้ามไปโมเดลถัดไป เว้นแต่ finish = `content_filter` หรือเป็นโมเดลสุดท้าย
- ผลต่อ LP-041: เคส muse ที่ reasoning ใช้ budget หมด (จบ `length` ไม่มีข้อความ) บน **stream** ของ combo จะข้ามไปโมเดลถัดไปแทนการคืน `length` ว่าง (ต่างจาก v0.5.104) · บน **non-stream** (`8f4e3800`) `length` ยังนับเป็นการจบปกติ → คืน `length` ให้ client เหมือนเดิม — เป็นพฤติกรรมของ upstream ไม่ได้แก้

### Validation (2026-11-08)

- **Full suite (เทียบราย assertion กับ master ก่อน merge `b124a81d`):** 3,927 tests / 3,739 passed / 89 failed → HEAD `8f25c2d6` **4,706 tests / 4,559 passed / 48 failed**, fail→pass 64
- **pass→fail 29 + เทสใหม่แดง 1 — ไม่มีของแพตช์:** แดงเหมือนกันบน upstream เปล่า: `token-refresh-generic` ×7, `qoder-proxy-replay` ×6, `xai-oauth-service` ×2 (fetch endpoint discovery), `kiro-external-idp`, `headroom-responses-format`, `combo-credit-fallback` (เทสใหม่ของ upstream) · ขึ้นกับลำดับ (รันเดี่ยวผ่าน): `claude-header-forwarding`, `codex-refresh-token` ×4 · `golden-url-header` ×7 (cline, clinepass, codebuddy-cn/intl, kimi, minimax-code, minimax-code-global) = snapshot ของ upstream เก่า แดงเหมือนกันบน upstream เปล่า (ไฟล์ `__snapshots__/golden-url-header.test.js.snap` upstream track แล้ว — **ห้ามลบ**, คืนด้วย `git checkout -- tests/translator/__snapshots__/` ถ้าเทสเขียนทับ)
- **เทสหาย 43 ข้อ:** อยู่ในไฟล์ที่ upstream แก้ทั้งหมด ยกเว้น `antigravity-gemini-4-argon` 2 ข้อ (UA CLI) ที่ `8f25c2d6` เปลี่ยนเป็น "ส่ง UA hub เดียวกับทุกโมเดล"
- **ระหว่างทาง:** merge ดิบได้ `muse-direct-responses` แดง (URL ใหม่ของ upstream) → ปรับเทส · แดงเดิม 3 ข้อของรอบ v0.5.104 (`thinking-unified` GLM-5.2, `codex-gpt6-lite`, `translator-helpers-edge`) upstream แก้แล้วใน `b6a9ca43`
- **Baselines:** `verify-providers` (+`sensenova`, +`runcrate` = snapshot ของ upstream ยังไม่อัปเดต) / `verify-alias` (132 tokens) / `verify-oauth-urls` **เท่ากับ upstream v0.5.116 เปล่า**
- **ESLint:** 72 ไฟล์ที่ต่างจาก upstream — 0 error (warning เดิม `import/no-anonymous-default-export` ใน registry) · `git diff --check`: มีแค่ blank line ท้าย `antigravity-quota-routing.test.js` ของ upstream
- **Package:** `npm run cli:pack` ผ่าน log ไม่มี error/warning · ตรวจ tarball: version 0.5.116; UA hub 2.24.0 (2 ไฟล์), IDE 2.22.0 = 0, UA CLI `antigravity/cli/1.3.5` = **0** (0.5.104 มี 1); `response.incomplete` 5 ไฟล์; alias Argon; เงื่อนไข LP-003 `!(g&&!u(a))`; row haiku-5 adaptive; ราคา Argon; helper ของ LP-013; `strict:!1` ของ LP-025
- **Versions / deps:** root + CLI = 0.5.116 · upstream เปลี่ยน dependency: `next` ^16.1.6 → ^16.4.2, `undici` ^7.19.2 → ^8.12.3, `monaco-editor` → ^0.57.0, เพิ่ม `ajv`, `ws`; ลบ `express`, `http-proxy-middleware`, `react-is`, `selfsigned`; dev เพิ่ม `playwright-core`, `wreq-js`; `overrides` dompurify / ip-address · `npm audit --omit=dev` = 3: high `node-forge` ≤1.4.0 (direct, ใช้แค่สร้าง root CA ของ MITM ใน `src/mitm/cert/rootCA.js`, มีมาก่อนรอบนี้), high `source-map-js`, moderate `baseline-browser-mapping` (transitive, DoS) — ไม่ได้แก้

### Deploy + live verification (2026-11-09)

- ตอนสั่ง install มี session Claude Code ของผู้ใช้รัน multi-agent ผ่าน gateway (`9-orchestrator` / `9-fast-worker` / `9-deep-reasoner`) — รอช่วงว่างอยู่ ~7 นาทีไม่ว่าง ผู้ใช้สั่งให้ install ทันที → stream ที่ค้าง 3 ตัวถูกตัด, gateway ดับ 08:19:37–08:19:52 (~15 วินาที); session นั้นยิงต่อได้เองตั้งแต่ 08:19:56
- `npm install --global ./9router-0.5.116.tgz` (changed 11 packages) → `launchctl kickstart` → `/api/health` ok หลัง 6 วินาที, banner `🚀 9router v0.5.116`, Next.js 16.4.5, DB driver `better-sqlite3` · หลัง restart 21 request ไม่มี `✗ ERROR` / `no pricing`
- **Live probe (ผ่าน gateway จริง, non-stream):**
  - `ag/gemini-4-argon` (alias → medium, `THINK:medium`) / `ag/gemini-4-argon-low` / `ag/gemini-4-argon` + `reasoning_effort: high` (`THINK:high`) → 200 "PONG", `model=gemini-4-argon` ด้วย UA hub ของ upstream (LP-040 หลังถอด UA CLI) · `ag/gemini-3.8-flash` 200 · `usageHistory` บันทึกพร้อมราคา Argon
  - `cx/gpt-6.1-sol` `/v1/messages` → `type: message`, `end_turn`
  - `cc/claude-haiku-5-5(high)` ผ่าน `claude -p --settings ~/.claude/settings.json.9router` → "PONG", log `FMT: claude (passthrough) · THINK:high` (LP-039)
  - **ไม่ได้ทดสอบ live:** LP-041 — connection `muse` ถูกปิด (`isActive=0`) ตั้งแต่ 2026-11-06 03:17 (ใช้ล่าสุด 2026-10-19) ไม่เกี่ยวกับ upgrade และไม่ได้เปิดคืน; `cx/` ไม่ส่ง `max_tokens` ต่อ (ตอบเต็มแม้ตั้ง 16) จึงทำเคส `response.incomplete` ไม่ได้ — อาศัยเทส (ผ่านบน merged, แดง 9/9 บน upstream เปล่า)
- **Tray:** launcher ใหม่ขึ้น `⚠️ No tray icon — no handshake from the tray process within 3000ms` (upstream `8650b046` เพิ่ม timeout 3 วินาที) แต่ icon **ขึ้นจริง** — System Events เห็น status item ของ PID 72155 tooltip "9Router - Port 20128"; binary `~/.cache/node-systray/2.1.4/tray_darwin_release` เป็น x86_64 (รันผ่าน Rosetta, ไม่ได้ถูกแทนด้วย arm64) รันเดี่ยวตอบ `{"type": "ready"}` ใน 202 ms → ข้อความเป็น false alarm ช่วงเครื่องโหลดหนักตอน boot ไม่ได้แก้
- `⚠ Network-exposed … (bound 0.0.0.0)` ขึ้นเหมือน v0.5.104 (ไม่ใช่ของใหม่) — gateway ยังรับจาก LAN ได้ (`requireLogin` = true)

### Security notes ของ upstream v0.5.116 (ตรวจโดย deep-reasoner read-only; spot-check บรรทัดหลักเอง)

- **ไม่มี HIGH ใหม่**
- **MEDIUM — commandcode auto-import:** `src/app/api/oauth/commandcode/auto-import/route.js:65-73` คืน `apiKey` + `source` แต่ไม่อยู่ในรายการ always-protected / local-only ของ `src/dashboardGuard.js` (cursor อยู่ที่ :46, :85) — อ่าน key ได้เมื่อ `requireLogin=false` · **เครื่องนี้ไม่โดน:** `requireLogin` = default `true`, ไม่มี connection commandcode
- **MEDIUM — lazy runtime:** `open-sse/services/lazyRuntime.js:18-21` pin แบบ `^` (`playwright-core ^1.62.1`, `wreq-js ^3.2.0`) และ `:49` รัน `npm install --no-audit --no-fund --prefer-online` ไม่มี `--ignore-scripts` / integrity check → request แรกที่ใช้ web-cookie provider, `browserPool` หรือ `oc/` (free tier ผ่าน `opencodeTlsClient`) จะ npm install เวอร์ชันล่าสุดลง `~/.9router/runtime` ระหว่างรัน · **เครื่องนี้ยังไม่ถูก trigger:** ไม่มี connection web-cookie, ไม่มี combo ที่ใช้ `oc/`, `usageHistory` ของ `opencode` = 0 แถว
- **MEDIUM — web-cookie executors** (grok-web, chatgpt-web*, gemini-web, deepseek-web, muse-web, uc-web) + `browserPool` ไม่ใช้ proxy / `strictProxy` (IP จริงหลุด) — เครื่องนี้ไม่มี connection เหล่านี้
- **LOW:** grok-web ส่ง Cookie ไป host ของ video URL โดยไม่ตรวจ (`grok-web.js:66-87,575-577`) · `/api/providers/web-login` ไม่ใช่ local-only · อาจ bypass guard ด้วย path ที่ encode (`%2D`) — ยังไม่ยืนยัน · `browserPool` ใช้ `--no-sandbox`; CDP ของ Obscura บน 127.0.0.1 ไม่มี auth
- **ของเดิมที่ยังไม่แก้:** `proxyFetch.js:363-371` (ตั้งแต่ `b58bd804`) cert error → retry ด้วย `rejectUnauthorized:false` อัตโนมัติ เว้นแต่ตั้ง `STRICT_SSL=true`/`1` หรือ `strictTls` → ผู้ที่ MITM เครือข่ายได้อ่าน token ของ upstream ได้ (ระดับ HIGH เมื่อใช้บนเครือข่ายที่ไม่ไว้ใจ; log ขึ้น `[ProxyFetch] TLS cert verification failed`) · Cursor strict proxy (`cursor.js:267`), Hermes YAML, `byApiKey` ใช้ key เต็ม (ดู v0.5.104)
- ไม่ได้แก้ในรอบนี้ (นอกขอบเขต upgrade) — ผู้สมัครเป็น LP แยก: (1) เพิ่ม commandcode auto-import + web-login ใน `dashboardGuard` (2) lazyRuntime pin เวอร์ชันตรง + `--ignore-scripts` (3) ตั้ง `STRICT_SSL=true` ใน plist ของ LaunchAgent (ไม่ต้องแก้โค้ด) หรือทำ insecure fallback เป็น opt-in

## ตรวจ Local Patches เมื่ออัปเดตเป็น v0.5.104 — 2026-10-19

Upstream: tag `v0.5.104` = `87a74e1b` "# v0.5.104 (2026-10-15)" (37 commits, 140 files เทียบกับ `ce4460ef` v0.5.99) — รอบนี้ upstream สร้าง tag แล้ว
Merge commit ของ fork: `c416e08f` (ทำบน branch `upgrade/v0.5.104` แล้ว fast-forward `master`) + `65cadf53` ถอด LP-016 — merge ตามแบบรอบก่อน ไม่ rebase
ตรวจ implementation จริงของ upstream ทุกตัว + probe live (UA ของ Argon) + หลักฐานจาก `usageHistory`/transcript (thinking ว่าง) ไม่ได้ตัดสินจาก changelog/ชื่อ commit

### ไฟล์ที่ upstream แตะทับแพตช์ (18 ไฟล์ที่ทั้งสองฝั่งแก้ ไม่นับ `CHANGELOG.md`)

| ไฟล์ | upstream commit ใน v0.5.99..v0.5.104 | ผลต่อแพตช์ |
|---|---|---|
| `open-sse/providers/registry/antigravity.js` | `29fc880e` (ลง `gemini-4-argon-high`) | **conflict** — LP-040 (row `-high` เหมือนกันทุกตัวอักษร) |
| `open-sse/providers/capabilities.js` | `f5f88039` (`pdf: true` + row `*claude*haiku-5*` แบบ budget), `29fc880e` (`*gemini-4*`), `c8644368` (opencode-go haiku-5-5) | **conflict ×2** — LP-039, LP-040 |
| `open-sse/handlers/chatCore/nonStreamingHandler.js`, `sseToJsonHandler.js` | `1d4335d4` (ย้ายตัวแปลง Claude ไป `translator/concerns/claudeMessage.js` + เรียกในเส้น forced-SSE ทั้ง 2) | **conflict** (import) + import ชื่อซ้ำ/เรียกซ้ำใน `sseToJsonHandler` — LP-016 (ตรงกันทั้งตัว), import ของ LP-026 |
| `open-sse/executors/opencode-zen.js` | `59e9b526` (free-tier identity บน keyed lane), `ef4679df` | **conflict** (import) — LP-013 |
| `open-sse/translator/formats/claude.js` | `c8644368` (ทิ้ง thinking ว่าง ทั้ง passthrough และ `prepareClaudeRequest`; ตัด `context_management` ให้ provider ที่ไม่ใช่ Anthropic) | auto-merge แต่ **ขัด LP-003** (เทส LP-003 แดง 10) |
| `tests/unit/capabilities.test.js`, `opencode-go-claude-haiku-55-thinking.test.js` | `c8644368` / `f5f88039` | auto-merge แต่ **assertion ขัด LP-039** (haiku-5-5 นอก opencode-go = budget) |
| `open-sse/executors/antigravity.js` | `eb373017` (`normalizeGeminiContents(…, model)`) | auto-merge คนละบรรทัดกับ LP-026 / LP-040 |
| `open-sse/providers/shared.js` | `cff2b1d9` (UA IDE 2.11.0 → 2.22.0) | auto-merge — ค่าคงที่ของ LP-040 อยู่ถัดไป |
| `open-sse/executors/default.js` | `90f89471` (Nous attribution tags) | auto-merge คนละบล็อกกับ LP-004 |
| `open-sse/executors/opencode.js` | `5bdcd5e7` (free tier → `/inference/v1`), `ef4679df`, `e964e482` | auto-merge — LP-013 (`capToolSchemasDepth`) อยู่ครบ |
| `open-sse/handlers/chatCore.js` | `db81a8c9` (ข้อความ headroom), `cfd8c618` (`proxyPoolId`/`strictProxy`) | auto-merge — LP-017/022/029/030/032/037 ครบ |
| `open-sse/providers/thinkingLevels.js`, `translator/concerns/thinkingUnified.js` | `29fc880e` (gemini-4 = low/medium/high + clamp `minimal`), `165f9b90` (nous) | auto-merge — LP-019/027/037 ครบ (`resolveFormat` ยัง export) |
| `open-sse/translator/formats/gemini.js` | `eb373017` (Gemini 4: functionResponse ไว้ท้าย) | auto-merge — LP-006 (`isPropertyMap`) / LP-026 ครบ |
| `src/lib/db/repos/usageRepo.js` | `813a0121` (token fallback, mask key แบบ trim) | auto-merge คนละบล็อกกับ LP-010 / LP-032 |
| `tests/unit/codex-*.test.js`, `tests/translator/thinking-unified.test.js`, `providers-baseline.json` | `7878f53b` (gpt-5.5 → gpt-5.6-terra), `4c58e7f3`, `cff2b1d9` | auto-merge |

### ผลประเมินรายแพตช์

| Patch | ผล | หลักฐานที่ตรวจจริงใน v0.5.104 |
|---|---|---|
| Patch 1 — strip effort suffix ใน capabilities | KEPT | `capabilities.js` upstream ยังไม่ strip suffix (`replace(/\(` 0 hit) |
| Patch 2 — Combo `[1m]` | REDUNDANT สำหรับ chat path (คงเดิม) | `src/sse/services/model.js` ไม่ถูกแตะ |
| **LP-003** — native thinking blocks | **MODIFIED (CASE C)** | `c8644368` ทิ้ง thinking ที่ข้อความว่างใน `normalizeClaudePassthrough` (อ้างว่า Anthropic ตอบ 400 "each thinking block must contain non-whitespace thinking") แต่ **Anthropic รับ block ว่างที่มี signature**: Opus 5.5 / Fable 5.1 ตอบ thinking `""` + signature (display omitted) — transcript ล่าสุด 60 ไฟล์มี 15,741/19,843 block แบบนี้, session `3c3adff9` (2026-10-17) ผ่าน 9Router → `claude-opus-5-5(high)` **372/372 ok** ทั้งที่ส่ง block แบบนี้ 280 อัน, log ไม่มีข้อความ `non-whitespace thinking` เลย · (แก้ข้อสรุปหลัง probe live 2026-10-19: ตัด block ออกแล้ว Anthropic **ก็ตอบ 200** — การทิ้งของ upstream ไม่ทำให้ request พัง; เหตุผลที่คงไว้คือส่งประวัติตรงตามที่ Claude Code ส่งให้ Anthropic เอง และ signature เก็บ reasoning ที่เข้ารหัสไว้ ดู Deploy v0.5.104) → resolve: `normalizeClaudePassthrough(body, model, provider)` คง block ว่างที่**มี signature** เมื่อ provider = `claude`/`anthropic`; ปลายทางอื่น (`anthropic-compatible-*`) ยังทิ้งตาม upstream · เทส upstream `claude-empty-thinking-block` (ไม่ส่ง provider) ผ่านครบ · เพิ่มเทส 3 ข้อใน `claude-native-thinking` — ไม่มีการปรับ = แดง 12/18, มี = 18/18 |
| LP-004 — native client version | KEPT | `default.js` upstream เพิ่มแค่ `applyNousAttribution`; บล็อก `clientUserAgent` อยู่ครบ |
| LP-006 — Gemini schema annotations | KEPT | `eb373017` แก้ลำดับ functionResponse คนละเรื่อง; `isPropertyMap` upstream 0 hit |
| LP-008 / LP-009 / LP-010 / LP-011 / LP-012 | KEPT | `pricing.js`, `tests/vitest.config.js`, script backfill ไม่ถูกแตะ |
| LP-013 — Muse Spark tool depth | KEPT | conflict import ใน `opencode-zen.js` (รวม 2 import); `capToolSchemasDepth` ครบทั้ง opencode / opencode-go / opencode-zen / muse |
| **LP-016** — Claude body บนเส้น forced-SSE | **UPSTREAM_FIXED → REMOVED** (`65cadf53`) | `1d4335d4` = ตัวแปลงเดียวกัน (`translator/concerns/claudeMessage.js`, ใช้ schema constant) + เรียกทั้งกิ่ง Responses SSE และ Chat SSE เหมือนแพตช์ · merge ใช้ import ของ upstream แล้ว `65cadf53` ลบการเรียกซ้ำ (no-op รอบสอง) และ `claudeMessageBody.js` · เทส `claude-forced-sse-nonstream` (ของ LP-016) **เขียวบนโค้ด upstream** |
| LP-017 / LP-029 / LP-030 | KEPT | `chatCore.js` upstream เปลี่ยนแค่ข้อความ headroom + proxy options |
| LP-018 / LP-019 / LP-027 / LP-028 / LP-036 | KEPT | `muse.js` ไม่ถูกแตะ; upstream ยังไม่มี row muse-spark ใน thinkingLevels |
| LP-021 / LP-022 | KEPT | `c8644368` ไม่แตะ `isUnsignedThinking` / `stripThinkingForSignatureRetry`; บล็อก retry ใน `chatCore.js` ครบ |
| LP-023 / LP-024 / LP-031 / LP-033 / LP-035 / LP-038 | KEPT | ไฟล์ของแพตช์ไม่ถูกแตะ (`stream.js`, `streamingHandler`, `streamToJsonConverter`, `streamHandler`, `usage/page.js`, `usageTracking.js`) · LP-024 เรียกตัวแปลงของ upstream แทน (พฤติกรรมเท่าเดิม) |
| LP-025 — Codex `strict` | KEPT | `codex.js` ไม่ถูกแตะ (upstream ยังปล่อย strict ว่างเมื่อ client ไม่ระบุ) |
| LP-026 — placeholder `reason` | KEPT | `gemini.js` upstream ยัง `required = ["reason"]` (บรรทัด 421, 433) |
| LP-032 — Sessions | KEPT | `schema.js` ไม่ถูกแตะ, `SCHEMA_VERSION` = 2 ทั้งสองฝั่ง (per-key token quota `2aa9307f` ถูก revert ใน `6ed88685` ก่อนออก tag) |
| LP-034 | KEPT (นอก repo) | — |
| LP-037 | KEPT | `passthroughThinking.js` ไม่ถูกแตะ; call ใน `chatCore.js` ครบ |
| **LP-039** — Haiku 5.x adaptive | KEPT (resolve conflict + ปรับเทส upstream) | `f5f88039` เพิ่ม `*claude*haiku-5*` เป็น **budget** และเทสของ `c8644368` คาดว่า haiku-5-5 นอก opencode-go เป็น budget — แต่ comment ของ upstream เองยืนยันว่า Haiku 5.5 ตอบ 400 กับ `thinking.type.enabled` (บน OpenCode Go) และ LP-039 probe Anthropic ตรงแล้ว (2026-10-08) · resolve: row เป็น `claude-adaptive` + `pdf: true` ของ upstream; regex `ADAPTIVE_THINKING_UNSUPPORTED` upstream ยัง `/haiku/i`; ราคา haiku-5 upstream 0 hit · เทส 2 ไฟล์ย้าย guard budget ไปที่ Haiku 4.5 |
| **LP-040** — Gemini 4 Argon บน Antigravity | **MODIFIED (CASE C)** | `29fc880e` ลง `ag/gemini-4-argon-high` + caps `*gemini-4*` (ค่าเท่ากับของ LP-040 ทุกช่อง) + levels low/medium/high + clamp `minimal`; `cff2b1d9` bump UA IDE เป็น 2.22.0 · **probe live 2026-10-19 (token ของ connection, ไม่พิมพ์):** `fetchAvailableModels` UA IDE 2.11.0 = 26 โมเดล, IDE 2.22.0 = 26 โมเดล (ไม่มี Argon ทั้งคู่), UA CLI 1.3.5 = 29 (มี Argon 3 ระดับ) · `generateContent gemini-4-argon-high`: IDE 2.11.0/2.22.0 → **404**, CLI → **200** `modelVersion=gemini-4-argon` → คง UA CLI + `-medium`/`-low`/alias + ราคา (upstream ไม่มีราคา Argon); ทิ้ง caps row `*gemini-4-argon*` ใช้ของ upstream |
| LP-041 — `response.incomplete` | KEPT | upstream `response.incomplete` 0 hit · ⚠️ upstream `8f4e3800` (combo fallback เมื่อ 200 แต่ไม่มีเนื้อหา) ถือ `length`/`max_tokens` เป็นการจบปกติ → คำตอบที่ LP-041 แปลงแล้ว**ไม่**ทำให้ combo ข้ามไปโมเดลถัดไป (ก่อน LP-041 status `in_progress` จะทำให้ข้าม) — สอดคล้องกับเจตนาเดิมของ LP-041 ที่ให้ client เห็น `length` |

### ข้อสังเกตที่ไม่ได้แก้ (นอกขอบเขต upgrade)

- `prepareClaudeRequest` (เส้นแปลง format เช่น client OpenAI → `cc/`): `c8644368` เพิ่ม `if (!String(block.thinking ?? "").trim()) continue;` ให้ทั้ง `thinking` **และ `redacted_thinking`** — `redacted_thinking` ไม่มีฟิลด์ `thinking` จึงถูกทิ้งเสมอ และ block ว่างที่ signed ก็ถูกทิ้ง · LP-003 ไม่ครอบเส้นนี้ (passthrough เท่านั้น) และเส้นนี้ก็ทิ้ง signature ที่ไม่ผ่าน `isValidClaudeSignature` อยู่แล้ว จึงไม่แก้ในรอบนี้ — ถ้าเจอ 400 "must start with a thinking block" จาก client ที่ไม่ใช่ Claude Code ให้ดูจุดนี้ก่อน
- Codex image: `7878f53b` เปลี่ยน `CODEX_IMAGES_MAIN_MODEL` `gpt-5.5` → `gpt-5.6-sol` = ต้นเหตุที่ `cx/gpt-image-2.5` / `cx/gpt-5.5-image` ตอบ 400 ทุกครั้ง (ข้อเสนอ LP-042 เดิม) → **ไม่ต้องทำ LP-042 ส่วนนี้แล้ว** (ต้องยืนยัน live หลัง deploy) · ที่ยังเหลือ: `gpt-6.1-sol-image` ไม่มีใน registry (ผู้ใช้เพิ่มเป็น custom model) และไม่มีราคา (cost = $0)
- `cc/` (Claude Account 2) refresh token หมดอายุตั้งแต่ 2026-10-17 → ต้อง login ใหม่ (ดูตารางสถานะ) — ทำให้ probe เส้น `cc/` live ไม่ได้ในรอบนี้

### Validation (2026-10-19)

- **Full suite (เทียบราย assertion กับ master ก่อน merge = ผลรอบ LP-041):** master 3,714 tests / 101 failed → HEAD `65cadf53` **3,927 tests / 3,739 passed / 89 failed, pass→fail 0, เทสใหม่แดง 0** (fail→pass 10 จาก upstream; 23 เทสถูก upstream ลบ/เปลี่ยนชื่อ เช่น gpt-5.5, opencode fingerprint)
- **ระหว่างทาง (ก่อนแก้):** merge ดิบมี pass→fail 10 (LP-003 ทั้งหมด) + เทสใหม่แดง 3 (LP-039) — แก้ตามตารางด้านบน · `golden-url-header` minimax-code แดงเฉพาะรอบที่ 2 ขึ้นไปเหมือน v0.5.99 (snapshot ที่ vitest เขียนมี `randomUUID`; ลบ snapshot แล้วรัน = 150/150; ไม่ได้ commit)
- **Patch regression tests:** 25 ไฟล์ 310 tests → 307 ผ่าน; แดง 3 = ของเดิมบน master ทั้งหมด (`thinking-unified` GLM-5.2 reasoning_effort, `codex-gpt6-lite` gpt-6.1-sol caps, `translator-helpers-edge` haiku hoist)
- **Baselines:** `verify-providers` (94 providers byte-for-byte) / `verify-alias` / `verify-oauth-urls` **เท่ากับ upstream v0.5.104 เปล่า** (worktree แยก)
- **ESLint:** ไฟล์ที่ resolve/แก้ ผ่าน (warning เดิม `import/no-anonymous-default-export` ใน registry) · `git diff --check` ผ่าน · **Build:** `npm run build` ผ่าน (รวม standalone assets)
- **Versions:** root + CLI = **0.5.104** (merge พามา); upstream ไม่เพิ่ม dependency

### Deploy + live verification (2026-10-19)

- ก่อนหยุด: ดู `server.log` ว่าไม่มี request ค้าง (client `next-server` ที่รัน combo `9-content-scoring` จบ request สุดท้าย 07:36:30) · ตรวจ tarball ก่อนติดตั้ง: มี UA CLI ของ LP-040, `response.incomplete` ของ LP-041, step-6 ของ LP-003 (`!(g&&!u(a))` ใน chunk ที่ compile แล้ว), UA IDE 2.22.0, `gpt-5.6-sol` ของ image
- `npm install --global ./9router-0.5.104.tgz` → `launchctl kickstart` → `/api/health` = `{"ok":true}`, banner `🚀 9router v0.5.104` · DB ไม่มี migrate ใหม่ (`SCHEMA_VERSION` 2 เท่าเดิม)
- **Live probe (ผ่าน gateway จริง, non-stream):**
  - `ag/gemini-3.8-flash` 200 (UA IDE 2.22.0 ใหม่ของ upstream) · `ag/gemini-4-argon-high` / `-medium` / `ag/gemini-4-argon` 200 `model=gemini-4-argon` · `/v1/messages` `ag/gemini-4-argon-high` → `message` `end_turn` (LP-040)
  - `cx/gpt-6.1-sol` client Claude `stream:false` → `type: message`, `end_turn` (เส้น forced-SSE ของ upstream `1d4335d4` ที่มาแทน LP-016) · client OpenAI → `chat.completion`
  - `muse/muse-spark-1.3-contributor` ปกติ `stop` "PONG" · `max_tokens: 64` → OpenAI `length` / Claude `max_tokens` + usage 64 (LP-041)
  - **image:** `cx/gpt-image-2.5` → **200 + PNG 1.42 MB** (ก่อนหน้านี้ 400 ทุกครั้ง — upstream `7878f53b` แก้แล้ว) · combo `image-default` → 200 + PNG, usage บันทึก `codex/gpt-6.1-sol-image`
  - `usageHistory` บันทึกครบทุก probe (12 แถว); ไม่มี warn `no pricing` ใน log แต่ cost ของ image = 0 (ยังไม่มีราคา `gpt-image-2.5` / `gpt-6.1-sol-image`)
- **เส้น `cc/` (หลังผู้ใช้ login ใหม่, 2026-10-19 07:44–07:47) — Claude Code จริง (`claude -p --settings ~/.claude/settings.json.9router`):**
  - tool loop `cc/claude-opus-5-5` (โจทย์ให้คิดก่อนเรียก Bash): ดัก request ผ่าน proxy ในเครื่อง (ไม่เก็บ credential) → request ที่ 2 มี assistant turn = `[thinking "" (0 ตัวอักษร) + signature, tool_use]` = เคสของ LP-003 → **200** (`FMT: claude (passthrough)`, ตอบถูก)
  - replay request นั้นผ่าน gateway: **A** ตามที่ดักได้ → 200, cache ↻258,162 · **B** ตัด thinking ว่างออก (= พฤติกรรม upstream `c8644368`) → **200 เช่นกัน** (cache ↻236,633 +21,531 เพราะ prefix ต่างจากที่ A cache ไว้) → **แก้ข้อสรุปเดิม:** การทิ้งของ upstream ไม่ทำให้ Anthropic ตอบ 400; ที่คง LP-003 ไว้เพื่อให้ประวัติถึง Anthropic ตรงตามที่ Claude Code ส่งเอง (signature เก็บ reasoning ที่เข้ารหัส) · **C** เพิ่ม thinking ที่ `signature: ""` → 200, cache ↻258,162 เท่ากับ A = LP-021 ตัด block ออกก่อนส่ง ✅ · **D** เปลี่ยน thinking เป็น signature ปลอม → 200 โดยไม่มี log `invalid thinking signature, retrying` = Anthropic ไม่ได้ปฏิเสธ จึง**ไม่ได้ทดสอบเส้น retry ของ LP-022** (ต่างจาก 2026-10-03 ที่ signature ของ kimi ได้ 400)
  - LP-037: `cc/claude-opus-5-5(high)` → `THINK:high` (Claude Code ส่ง xhigh มา) ✅ · LP-039: `cc/claude-haiku-5-5(high)` → `THINK:high` (ไม่ใช่ `25k`) ✅, `cc/claude-haiku-5-5` → `THINK:xhigh` (adaptive ของ client คงอยู่) ✅
  - โค้ดที่ติดตั้ง (`65cadf53`) ต่างจาก HEAD แค่ comment ของ LP-003 ที่แก้ตามผล B (ไม่ต้อง build ใหม่)

### Security notes ของ upstream v0.5.104 (ตรวจโดย deep-reasoner, read-only; spot-check บรรทัดหลักแล้ว)

- **ไม่มี HIGH** — Nous OAuth (`165f9b90`) เป็น device-code flow host hardcode, token ไม่ถูกคืน/ log · OpenCode free tier แค่**แทน** key `oc_sk_*` ด้วย `Bearer public` ไม่เปลี่ยนปลายทาง · `/v1/models` เพิ่มแค่ id คงที่หลัง gate เดิม · prune custom model ใช้ `LIKE` แบบ parameter · Cursor DashboardService / auto-ping schedule ใช้ URL คงที่ ไม่มี SSRF
- **MEDIUM — Cursor AgentService ข้าม strict proxy:** `open-sse/executors/cursor.js:267` (`if (proxyOptions?.vercelRelayUrl) return false;`) ทำให้ pool แบบ relay ที่ strict ไม่ fail-closed → `http2.connect` ตรง (IP จริงหลุด); ChatService h2 (`:1033-1035`) ไม่ดู `strictProxy`; `proxyFetch.js:355-371` bypass host ก่อน guard strict · **เครื่องนี้ไม่โดน:** ไม่มี connection `cursor` และ `proxyPools` = 0 แถว
- **MEDIUM (เฉพาะ `requireLogin=false`) — Hermes:** STT ใหม่ (`d6431f8b`) เขียน `audio.model` / `baseUrl` ลง YAML โดยไม่ escape (`hermesYaml.js:200,238-239`), ใช้ข้อความผู้ใช้เป็น replacement ของ `String.replace` (`$&`/`$'` ขยายได้, `:205,221,225,241`); ของเดิม (role RegExp `:22`, CR/LF ใน `.env` `:117-121`) ยังไม่แก้ — POST ข้ามไซต์ชี้ `stt.openai.base_url` ไปเครื่องอื่นได้ (เสียง + `OPENAI_API_KEY` หลุด) · **เครื่องนี้ไม่โดน:** `requireLogin` ไม่ได้ตั้ง = ค่า default `true` (`settingsRepo.js:26`)
- **LOW:** `/api/usage/stats` / `/api/usage/stream` ใช้ API key เต็มเป็น key ของ object `byApiKey` (`usageRepo.js:662`, rollup `:525/:534`) — `apiKeyMasked` จึงไม่ได้ปิดอะไร (ต้องผ่าน dashboard auth) · auto-ping (`quotaAutoPing.js:102-110`) hardcode `strictProxy:false` · token refresh (`chatCore.js:461`) ไม่ส่ง `proxyOptions` (น่าจะเก่ากว่ารอบนี้)
- ไม่ได้แก้ในรอบนี้ (นอกขอบเขต upgrade) — ผู้สมัครเป็น LP แยก: (1) Cursor fail-closed (ลบ `:267` + `proxyIntentFailed` ใน `execute()`) (2) Hermes validate model/URL/role + function replacement + ปฏิเสธ CR/LF + ตรวจ Origin ที่ `/api/cli-tools` POST (3) key bucket ของ usage stats เป็น hash/id

## ตรวจ Local Patches เมื่ออัปเดตเป็น v0.5.99 — 2026-10-15

Upstream: `upstream/master` = commit `ce4460ef` "# v0.5.99 (2026-10-08)" (29 commits, 163 files เทียบกับ `v0.5.95`) — **upstream ไม่ได้สร้าง tag `v0.5.99`** (tag ล่าสุดยังเป็น `v0.5.95`) จึงอ้างด้วย commit
Merge commit ของ fork: `3353e5fe` (ทำบน branch `upgrade/v0.5.99` แล้ว fast-forward `master`) — ใช้ merge ตามแบบรอบก่อน ไม่ rebase เพราะประวัติที่ push แล้วมี merge commit
ตรวจ implementation จริงของ upstream ทุกตัว + probe runtime ไม่ได้ตัดสินจาก changelog/ชื่อ commit

### ไฟล์ที่ upstream แตะทับแพตช์ (16 ไฟล์ที่ทั้งสองฝั่งแก้)

| ไฟล์ | upstream commit ใน v0.5.95..v0.5.99 | ผลต่อแพตช์ |
|---|---|---|
| `open-sse/executors/codex.js` | `0dd4d6be` (preserve explicit tool strict flags) | **conflict** — บรรทัดเดียวกับ LP-025 |
| `tests/unit/codex-tool-normalization.test.js` | `0dd4d6be` | auto-merge แต่ **assertion ขัดกับ LP-025** (unspecified → ไม่มี `strict`) |
| `open-sse/handlers/chatCore.js` | `b00ba1aa` (muse: transport ตาม targetFormat + ขยายกิ่ง forced-SSE ให้ Responses) | auto-merge แต่**ซ้อนทับเชิง logic** กับ LP-017 / LP-029 / LP-030 |
| `open-sse/translator/concerns/thinkingUnified.js` | `b00ba1aa` (format `openai-responses` ซ้อน `reasoning.effort` ให้ muse) | auto-merge — ซ้อนทับ LP-018 (export `resolveFormat` ของ LP-037 ยังอยู่) |
| `open-sse/providers/capabilities.js` | `a07ed95b` (row `claude-opus-5-5*` แบบ always-thinking), `0f7f6e72`/`c61ee37d` (GLM-5.2/5.3 pattern 1M, ปิด thinking ไม่ได้), MiniMax Code | auto-merge — เปลี่ยนผลของ LP-037 กับ Opus 5.5 (ดูด้านล่าง) |
| `open-sse/providers/pricing.js` | `a07ed95b` (row Claude 5.5 `-high/-medium/-low/-thinking`) | auto-merge คนละบล็อกกับ LP-008/009/039 |
| `open-sse/providers/thinkingLevels.js` | `63de82b8` (codebuddy-cn), `85bc33ce` (minimax-code) | auto-merge คนละบล็อกกับ LP-019/LP-027 |
| `open-sse/translator/formats/gemini.js` | `09f6d395` (`ensureObjectType` ไม่ลงไปใน map `properties`), `625df74d`, `6e4f82db` | auto-merge คนละฟังก์ชันกับ LP-006/LP-026 |
| `open-sse/utils/usageTracking.js`, `chatCore/requestDetail.js` | `46627249` (Ollama `prompt_eval_cached_count`) | auto-merge คนละกิ่งกับ LP-038 / LP-032 |
| `open-sse/executors/default.js`, `antigravity.js`, `index.js` | `85bc33ce` (minimaxHeaders), antigravity `parseError`, executor bedrock/minimax-code | auto-merge คนละบล็อกกับ LP-004 / LP-026 / ลงทะเบียน `MuseExecutor` |
| `src/lib/db/schema.js` | `d8c585fb` (per-key access: `apiKeys.accessRestricted/accessAllow`) | auto-merge — **ทั้งสองฝั่ง bump `SCHEMA_VERSION` 1→2 บรรทัดเดียวกัน** ดู ⚠️ ด้านล่าง |
| `CHANGELOG.md`, `tests/__baseline__/providers-baseline.json` | release notes / snapshot | auto-merge |

### ผลประเมินรายแพตช์

| Patch | ผล | หลักฐานที่ตรวจจริงใน v0.5.99 |
|---|---|---|
| Patch 1 — strip effort suffix ใน capabilities | KEPT | upstream แก้ pattern GLM-5.2/5.3 200k→1M (`0f7f6e72`) = ชั้นที่ 2 ของ root cause แต่ยังไม่ strip suffix (`replace(/\(` 0 hit) probe: **34/53** canonical model ได้ caps ต่างกันเมื่อมี `(high)` ถ้าไม่มีแพตช์ เช่น `claude-opus-5-5(high)` → `thinkingCanDisable:true` (ผิด), `glm-5.2(high)` → maxOutput 128000 แทน 131072 |
| Patch 2 — Combo `[1m]` | REDUNDANT สำหรับ chat path (คงเดิม) | `stripModelContextMarker` ยังอยู่ใน `chat.js`; `tts.js` / `imageGeneration.js` ยัง 0 hit |
| LP-003 / LP-021 / LP-022 — Claude thinking | KEPT | upstream ไม่แตะ `translator/formats/claude.js`; บล็อก retry ของ LP-022 ใน `chatCore.js` รอดทั้งก้อน |
| LP-004 — native client version | KEPT | `default.js` ของ upstream เพิ่มแค่ `minimaxHeaders` ยังไม่อ่าน `user-agent` ของ client |
| LP-006 — Gemini schema annotations | KEPT | `09f6d395` แก้ `ensureObjectType` (property ชื่อ `properties`) คนละเรื่อง; `isPropertyMap` ยัง 0 hit |
| LP-008 / LP-009 / LP-010 / LP-011 / LP-012 | KEPT | pricing upstream เพิ่มแค่ row Claude 5.5; ไม่มี glob gpt-6 / strip suffix / warn / `DATA_DIR` / backfill |
| LP-013 / LP-036 / LP-028 — `MuseExecutor` | KEPT | upstream ไม่มี executor ของ muse |
| LP-016 / LP-023 / LP-024 / LP-031 / LP-033 / LP-035 | KEPT | upstream ไม่แตะไฟล์ของแพตช์ (`sseToJsonHandler`, `stream.js`, `nonStreamingHandler`, `streamToJsonConverter`, `usage/page.js`, `streamHandler`) |
| **LP-017** — transport ตาม targetFormat | **MODIFIED (CASE C)** | `b00ba1aa` เลือก `modelTargetTransport` เมื่อ `supportedFormats` ไม่มี format ของ client = เคส muse เดิม probe ทุก provider × model × client format (**3,756** ชุด) ต่างจาก upstream เหลือ **2**: `xiaomi-tokenplan/mimo-v2.5-pro-claude` จาก client Responses/Gemini (ไม่มี transport ของ client, targetFormat `claude` ≠ default `openai` → upstream ส่ง body Claude ไป URL default) โค้ดไม่เปลี่ยน (fallback ทำงานเฉพาะเมื่อ `useTransport` เป็น null) ปรับ comment ให้ตรงขอบเขตใหม่ |
| **LP-018** — `reasoning_effort` → `reasoning.effort` | KEPT (ซ้อนทับบางส่วน) | `b00ba1aa` ซ้อน effort ให้ muse ตอน `applyThinking` แล้ว ส่วนใน `MuseExecutor` ยัง idempotent และครอบ body ที่ไม่ผ่าน `applyThinking` (passthrough Responses) — executor ต้องคงไว้อยู่แล้วเพราะ LP-028/LP-036/LP-013 |
| **LP-019** — muse-spark levels ถึง `max` | KEPT + ปรับเทส upstream | upstream ไม่มี row muse-spark จึง clamp `max`→`xhigh` และเทสใหม่ `muse-responses-wire` assert แบบนั้น — ขัดกับหลักฐาน LP-019 (Meta ตอบ `Supported values: [minimal … max]` + live 200 ด้วย `effort:"max"`) → เปลี่ยน assertion เป็น "keeps max" |
| **LP-020** — `forceStream` ให้ muse | **UPSTREAM_FIXED → REMOVED** (`06c1bbdb`, 2026-10-15) | `b00ba1aa` ส่ง client non-stream บน upstream Responses เข้า `handleForcedSSEToJson` โดยไม่ต้อง `forceStream` — ตอนตรวจ merge (เทส 37/37 ผ่านเมื่อปิด) ยังไม่ได้ยืนยัน live จึงตั้ง NEEDS_REVIEW ไว้ก่อน; ยืนยัน live แล้วตามหัวข้อ LP-020 ด้านล่าง → ถอดออก |
| LP-025 — Codex `strict` | **MODIFIED (CASE C)** | `0dd4d6be` เก็บ `strict` ที่ client ระบุมาแล้ว → delta เหลือบรรทัดเดียว: ไม่ระบุ → `false` (upstream ปล่อยว่าง ซึ่งคือเคสที่ทำให้ codex เติม optional ครบ) เทส upstream ปรับ assertion ตัวที่ 5 เป็น `false` |
| LP-026 — placeholder `reason` | KEPT | `gemini.js` upstream ยัง `required: ["reason"]` (บรรทัด 415–432); `antigravity.js` upstream เพิ่มแค่ `parseError` |
| LP-027 | KEPT | thinkingLevels upstream เปลี่ยนแค่ codebuddy-cn / minimax-code |
| LP-029 | KEPT | กิ่งของ upstream คืน null เมื่อ body ไม่ใช่ SSE แล้วตกต่อด้วย `stream=true` (provider forceStream) → ห่อ JSON เป็น SSE เหมือนเดิมถ้าไม่มีแพตช์ หมายเหตุ: เพราะ upstream ขยายเงื่อนไข LP-029 จึงครอบ provider Responses ที่ไม่ forceStream ด้วย (client ที่ไม่ได้ขอ stream ได้ JSON — ตรงเจตนาของ upstream) |
| **LP-030** | **MODIFIED (CASE C)** | กิ่งของ upstream ครอบ client OpenAI/Claude/Responses ที่ไม่ stream แล้ว เหลือเฉพาะ source ตระกูล Gemini (`clientRequestedStreaming` ถูกบังคับ true แม้ `stream=false`) ซึ่ง `handleForcedSSEToJson` รองรับ (`sseToJsonHandler.js:280`) โค้ดไม่เปลี่ยน ปรับ comment |
| LP-032 — Sessions | KEPT + ⚠️ schema | ดูหัวข้อ `SCHEMA_VERSION` ด้านล่าง |
| LP-034 | KEPT (นอก repo) | plist / rotate script ไม่ถูกแตะโดยการติดตั้ง |
| **LP-037** — suffix effort ใน passthrough | KEPT + ปรับเทส | `a07ed95b` เพิ่ม row `claude-opus-5-5` แบบ `thinkingCanDisable:false` (always-thinking เหมือน Fable 5.1) → `applyThinking` ส่งแค่ `output_config.effort` ไม่ส่ง `thinking` — ตรงกับเส้น translate ของ upstream (`claude-opus-5-5.test.js`) แพตช์ยังทำงาน (`(high)` → effort high) เทส adaptive-switch ย้ายไปใช้ `claude-opus-5`, เทส e2e Opus 5.5 คาด `thinking` undefined |
| LP-038 / LP-039 | KEPT | Ollama cached อยู่คนละกิ่ง; upstream ไม่มี `haiku-5` ใน capabilities/pricing (0 hit) |

### ⚠️ `SCHEMA_VERSION` ชนกัน (LP-032 vs per-key access ของ upstream)

ทั้ง LP-032 (`sessionId` ใน `usageHistory`) และ upstream `d8c585fb` (`apiKeys.accessRestricted`, `accessAllow`) bump `SCHEMA_VERSION` 1→2 — git รวมเป็นบรรทัดเดียว
DB ที่ใช้งานจริงมี `backupSchemaVersion = 2` อยู่แล้วจาก LP-032 → ตอน boot ครั้งแรกบน v0.5.99 คอลัมน์ใหม่ของ `apiKeys` ถูกเพิ่มแบบ additive ตามปกติ
แต่ **จะไม่มี pre-schema backup อัตโนมัติ** (`migrate.js:233-240` เทียบแค่เลขเวอร์ชัน) → ต้องสำรอง SQLite เองก่อนติดตั้ง (ขั้นตอน install ทำอยู่แล้ว)
ไม่ bump เป็น 3 ใน fork เพราะจะชนกับเลขของ upstream รอบถัดไปอีก — **รอบหน้าถ้า upstream bump เป็น 3 ให้เช็คว่าเลขของ DB จริงไม่นำหน้า**

### Validation (2026-10-15)

- **Full suite (เทียบราย assertion กับ master ก่อน merge):** master 3,289 tests / 100 failed → หลัง merge **3,694 tests / 3,492 passed / 103 failed**
  **ไม่มี regression จากแพตช์หรือ merge** — ที่เพิ่มแดง 3 รายการ:
  - `combo-caps-resolver` "falls back to the pattern default without a resolver" — แดงเหมือนกันบน worktree **upstream v0.5.99 เปล่า** (เทสค้างของ upstream: `0f7f6e72` เปลี่ยน pattern GLM เป็น 1M แต่เทสยังคาด 200k)
  - `golden-url-header` minimax-code / minimax-code-global — แดง**เฉพาะรอบที่ 2** ขึ้นไป: upstream เลิก track snapshot ไฟล์นี้ (`2203cd8f`) และ `minimaxHeaders` ใส่ `X-Mavis-Session-Id` เป็น `randomUUID()` → รอบแรกเขียน snapshot ใหม่ รอบถัดไป UUID ไม่ตรง; รันสดหลังลบ snapshot ที่ vitest เขียนไว้ = 148/148 (ไม่ได้ commit ไฟล์ snapshot)
- **ระหว่างทาง (ก่อนแก้):** merge ดิบมี pass→fail 5 (LP-037 ×4 + combo-caps) และเทสใหม่แดง 1 (muse max) — แก้ตามตารางด้านบนแล้ว
- **Patch regression tests:** 25 ไฟล์ 309 tests → 306 ผ่าน; แดง 3 = ของเดิมบน master ทั้งหมด (`thinking-unified` GLM-5.2 reasoning_effort, `codex-gpt6-lite` gpt-6.1-sol caps, `translator-helpers-edge` haiku hoist)
- **Baselines:** ผล `verify-providers` / `verify-alias` **เท่ากับ upstream v0.5.99 เปล่าทุกตัวอักษร** (snapshot ค้างของ upstream: `codex.headers` 0.155→0.159, `kimi.transports` +openai-responses จาก `3125ac2b`, alias idToAlias/modelKeys) — แพตช์ไม่เพิ่ม diff; OAuth URLs ✅
- **ESLint:** ไฟล์แพตช์ + ไฟล์ที่ resolve ผ่าน · **Build:** `npm run build` ผ่านที่ 0.5.99 (รวม postbuild)
- **Versions:** root + CLI = **0.5.99** (merge พามา); dependency ใหม่ `enquirer`, optional `@aws-sdk/credential-providers` (`package-lock.json` ถูก gitignore — ต้อง `npm install` หลัง pull)

### Deploy + live verification (2026-10-15)

- ติดตั้ง `9router-0.5.99.tgz` จาก `9b61ee41` (v0.5.99 + LP-040) → `launchctl kickstart` → `/api/health` = `{"ok":true}`, banner `🚀 9router v0.5.99`
- **DB migrate ตอนเปิด DB ครั้งแรก (lazy):** `_meta.appVersion` 0.5.95 → 0.5.99, `apiKeys` ได้คอลัมน์ `accessRestricted` / `accessAllow`, `backupSchemaVersion` คง 2
  → **ไม่มี pre-schema backup อัตโนมัติ** ตามที่คาดไว้ — backup ที่ใช้ได้คือ `/tmp/9router-before-v0599-20261015/data.sqlite` ที่สำรองเองก่อนติดตั้ง
- **Live probe (ผ่าน gateway จริง):**
  - `ag/gemini-3.8-flash` 200 (UA แบบ IDE เดิม) · `ag/gemini-4-argon-high` 200 `model=gemini-4-argon` reasoning 135 · `ag/gemini-4-argon` 200 · `/v1/messages` stream `ag/gemini-4-argon-high` ครบ `message_start`→thinking→text→`message_stop` (LP-040)
  - `cc/claude-opus-5-5(high)` passthrough (UA Claude Code) → 200, content `thinking,text`, log `THINK:high` — **LP-037 ยืนยัน: Opus 5.5 ยังคิดแม้ไม่ส่ง `thinking` switch**; `cc/claude-haiku-5-5` 200
  - `muse/muse-spark-1.3-contributor` non-stream: client OpenAI → `chat.completion` "OK", client Claude → `message` "OK" (LP-020 ยังเปิดอยู่ ไม่ได้ทดสอบการถอด)
  - `usageHistory` บันทึกครบทุก probe ที่สำเร็จ (cost > 0 รวม Argon; ไม่มี warn `no pricing`)
- ⚠️ **บทเรียนการ probe Claude:** request ที่ใส่ UA `claude-cli/…` แต่**ไม่มี system prompt ของ Claude Code** จะถูก passthrough ตรงๆ แล้ว Anthropic ตอบ
  **429 `rate_limit_error` "Error"** (ปลอมเป็น rate limit — ยิงตรงด้วย token เดียวกัน + system prompt ได้ 200, quota 5h ใช้ไป 4%) → ไม่ใช่ regression
  ของ 9Router ตอน probe เส้น `cc/` ให้ใส่ `system: "You are Claude Code, Anthropic's official CLI for Claude."` เสมอ

### Security notes ของ upstream v0.5.99 (ตรวจโดย deep-reasoner, read-only)

- ไม่มี HIGH — per-key access control (`d8c585fb`) **fail-closed** (allow list เสีย → deny ทั้งหมด, DB error → 500) ตรวจก่อนดึง credential ทุก route `/v1` ที่มี model; `[1m]` ถูก strip ก่อนตรวจ; ชื่อมี `(high)` / ตัวพิมพ์ต่าง → deny
- **MEDIUM (เฉพาะเมื่อ `requireLogin=false`):** `src/app/api/cli-tools/hermes-settings/hermesYaml.js:24-31,117-121` เขียน `model`/`baseUrl`/`role`/`apiKey` ลง YAML และ `~/.hermes/.env` โดยไม่ escape (`role` ถูกใช้สร้าง RegExp ด้วย) → ถ้าปิด login, POST ข้ามไซต์ฉีดตัวแปร env หรือชี้ `baseUrl` ไปเครื่องคนอื่นได้ (cookie เป็น SameSite=Lax จึงกันได้เมื่อเปิด login)
- LOW: request ที่ไม่มี key ถือว่าไม่จำกัด (loopback ไม่ต้องมี key ถ้า `requireApiKey=false`) — key ที่จำกัดสิทธิ์จึงมีผลกับ remote/tunnel เท่านั้น; `GET /v1/videos/{id}` ไม่ผ่าน per-key check; Netlify relay เป็น open proxy แบบเดียวกับ relay Vercel/Cloudflare/Deno เดิม (token ของ Netlify ไม่ถูกเก็บ/log/คืนให้ client)
- AWS (Bedrock SSO/profile) และ Hermes profile path traversal: ไม่พบปัญหา
- ไม่ได้แก้ในรอบนี้ (นอกขอบเขต upgrade) — ผู้สมัครเป็น LP แยก: ปฏิเสธ CR/LF/quote ใน `apiKey`/`model`/`baseUrl` และจำกัด `role` เป็น `^[A-Za-z0-9_]+$`

## ตรวจ Local Patches เมื่ออัปเดตเป็น v0.5.95 — 2026-10-02

Upstream: tag `v0.5.95`, commit `a99cf57239ff778b61e434c2786009d5ed1c412c` (41 commits, 137 files เทียบกับ `v0.5.91`)
Merge commit ของ fork: `c3deacad` (ทำบน branch `upgrade/v0.5.95` ใน worktree แยก แล้ว fast-forward `master`) — ใช้ merge ตามแบบรอบ v0.5.86/v0.5.91
เพราะประวัติ fork มี merge commit อยู่แล้ว การ rebase จะต้องเขียนประวัติที่ push ไปแล้วใหม่; ตรวจ implementation จริงของ upstream ทุกตัว ไม่ได้ตัดสินจาก changelog

### ไฟล์ที่ upstream แตะทับแพตช์

| ไฟล์ | upstream commit ใน v0.5.91..v0.5.95 | ผลต่อแพตช์ |
|---|---|---|
| `open-sse/providers/pricing.js` | `92c7bdd5` (GPT-6 Sol/Luna pricing), `dec820b9` (gpt-6.1-sol), Muse/Sonnet 5.5 rows | **conflict** — บล็อก gpt-5.6 / gpt-6 |
| `open-sse/providers/capabilities.js` | `89ffac5a` (GPT-6/5.4+ context windows, `refine()` catalog overlay ที่ step 2) | **conflict** — บรรทัด canonical lookup ของ Patch 1 |
| `open-sse/providers/registry/codex.js`, `tests/unit/codex-gpt6-lite.test.js` | `ca6e8407` (CLI identity 0.159.0), `dec820b9` | **conflict** — เหลือแค่ comment/รูปแบบเทส ค่าเท่ากัน |
| `open-sse/config/grokCli.js` (+7) | `6b9dc54d` | auto-merge — เนื้อหาเท่ากับ backport `c85dc41e` ทุกไฟล์ (`git diff v0.5.95 -- open-sse/config/grokCli.js` ว่าง) |
| `open-sse/executors/default.js`, `translator/formats/{claude,gemini}.js` | `5e9bd464`, `75834e96`, `ccd0677d`, `08b21fea`, `4f274c7f`, `aafe3002` | auto-merge คนละบล็อกกับ LP-003/LP-004/LP-006 |

### ผลประเมินรายแพตช์

| Patch | ผล | หลักฐานที่ตรวจจริงใน v0.5.95 |
|---|---|---|
| Patch 1 — GLM-5.2 suffix lookup | **MODIFIED** | upstream ยังไม่ strip suffix (`replace(/\(` ใน `capabilities.js` = 0 hit) แต่ step 2 เปลี่ยนเป็น `refine(caps, provider, model)` → resolve ให้ lookup ที่ strip แล้วผ่าน `refine()` ด้วย (ส่ง `lookupModel` ให้ catalog) runtime: ctx = 1000000 ทั้ง `glm-5.2` และ `glm-5.2(high)` |
| Patch 2 — Combo `[1m]` | REDUNDANT สำหรับ chat path (คงเดิม) | `stripModelContextMarker` ยังอยู่ `chat.js:55`; `tts.js:48` / `imageGeneration.js:50` ยังไม่ strip |
| LP-003 — native thinking | KEPT | upstream ยัง `isValidClaudeSignature(block.signature)` + `unshift(buildThinkingPlaceholder(...))` (`claude.js:285,300,619,640`) ส่วนแก้ prefill/Sonnet 5.x ของ upstream ไม่ได้แตะเรื่องนี้ |
| LP-004 — native client version | KEPT | v0.5.95 `default.js` ไม่อ่าน `rawHeaders["user-agent"]` เลย (0 hit) |
| LP-005 | UPSTREAM_FIXED (คงเดิม) | — |
| LP-006 — Gemini schema | KEPT | upstream `aafe3002` เพิ่ม `errorMessage` เข้า keyword list แต่ยังไม่มี `isPropertyMap` (0 hit) → property ชื่อ `errorMessage`/`title`/`format` ยังโดนลบถ้าไม่มีแพตช์ |
| LP-007 — gpt-6 rates | **UPSTREAM_FIXED** | `92c7bdd5`/`dec820b9`: astra 10/1/50, sol 2/0.20/10, 6.1-sol 2/0.10/10, luna 0.10/0.01/0.50 — ตรงหน้า pricing ทางการ (ตรวจ 2026-10-02) ใช้ฝั่ง upstream |
| LP-008 — effort suffix pricing | KEPT | upstream ยังไม่มี glob `gpt-6*` และไม่ strip suffix → `gpt-6-astra-high` = 10/1/50 เพราะแพตช์; tier `gpt-5.3-codex-high` ยังเท่าเดิม (8/4/32) |
| LP-009 — gpt-5.6 sol/terra/luna | **MODIFIED** | upstream ใส่ sol 5/0.50/30, terra 2.50/0.25/15, luna 1/0.10/6 ซึ่ง**ไม่ตรง**หน้าทางการ (sol 4/0.40/20, terra 2/0.20/12, luna 0.20/0.02/1.20) → เก็บเรตเรา แต่แก้ `cache_creation` ทั้ง MODEL_PRICING และ pattern `gpt-5.6-*-*` เป็นราคา cache write ทางการ (5.00 / 2.50 / 0.25 = 1.25x input) ตามแบบที่ upstream ใช้กับ gpt-6 |
| LP-010 / LP-011 / LP-012 | KEPT | upstream ไม่มี warn (`no pricing` 0 hit), `tests/vitest.config.js` ไม่มี `DATA_DIR` (`57c04f00` แค่ลบเทสที่เขียน DB จริงบางไฟล์ ไม่ได้กันทั้ง suite), ไม่มีสคริปต์ backfill |
| LP-013 — Muse Spark depth | KEPT + note | ยังใช้กับ opencode/opencode-go/opencode-zen ครบ; **ใหม่:** upstream เพิ่ม provider `muse` (Meta Model API ตรง, `28809807`) ซึ่ง**ไม่ผ่าน**ตัวจำกัดความลึกนี้ — ถ้าเริ่มใช้ provider นั้นและเจอ error ความลึก schema ให้ขยาย LP-013 |
| LP-014 — Codex identity + gpt-6.1-sol | **UPSTREAM_FIXED** | `ca6e8407` ตั้ง `CODEX_CLI_VERSION = "0.159.0"`, `dec820b9` เพิ่ม gpt-6.1-sol (model + pricing เท่ากับของเรา) → resolve ใช้ไฟล์ upstream; ไม่มีโค้ด LP-014 เหลือเป็น delta |
| LP-015 — Grok CLI 1.0.44 | **UPSTREAM_FIXED (ปิด)** | `6b9dc54d` อยู่ใน v0.5.95 แล้ว merge พามาเหมือนกันทุกไฟล์ ไม่มี delta เหลือ |
| LP-016 — Claude non-stream on forced-stream | KEPT | upstream `sseToJsonHandler.js` ไม่มีกิ่ง `FORMATS.CLAUDE` (0 hit); #3682/#3199/#3462 ยัง OPEN |
| Bug A — empty-schema `reason` | NEEDS_REVIEW (ไม่เปลี่ยน) | ยังคืน `properties.reason` + `required:["reason"]` |

### Validation (2026-10-02)

- **Full suite (เทียบราย assertion กับ master ก่อน merge):** master 103 failed, หลัง merge 106 failed จาก 3,208 tests
  **ไม่มี regression จากแพตช์หรือ merge** — 3 รายการที่เพิ่มแดงพิสูจน์ด้วย worktree ของ **tag `v0.5.95` เปล่า** ว่าแดงเหมือนกันเป๊ะ (3 failed / 32 passed):
  `cline-free-tier-models` (paid twin pricing), `codex-gpt6-lite` (gpt-6.1-sol capabilities), `codex-refresh-token` (`getRefreshLeadMs` 600000 vs 432000000)
- **Patch regression tests:** `claude-client-version`, `claude-forced-sse-nonstream`, `claude-native-thinking`, `muse-spark-tool-schema-depth`,
  `pricing-effort-suffix`, `capabilities` → **6 ไฟล์ 70 tests ผ่านทั้งหมด**
- **Baselines:** aliases (122 tokens) ✅, OAuth URLs ✅, providers ❌ `codex.headers` 0.155.0 → 0.159.0 (snapshot ค้างเดิม ไม่ใช่ regression)
- **ESLint:** `pricing.js`, `capabilities.js`, `handlers/chatCore/` ผ่าน
- **Versions:** root + CLI = **0.5.95** (merge พามา); CLI เพิ่ม dependency `confbox`
- **Install:** สำรอง global + SQLite ที่ `/tmp/9router-before-v0595-20261002/` (0700/0600) → `npm run cli:pack` → `npm install --global ./9router-0.5.95.tgz`
  → ปิดตัวเดิม → `launchctl kickstart`; รอบนี้รันจาก LaunchAgent (`cli.js --tray --skip-update`, listener PID 24644) `/api/health` = `{"ok":true}`
- **Live probe (`POST /v1/messages`, ทั้ง `stream:false` และ `true`):** `gcli/grok-4.7`, `cx/gpt-6.1-sol`, `cx/gpt-6-astra-low`, combo `9-deep-reasoner` (→ grok-4.7-xhigh)
  ได้ `"type":"message"` + SSE ครบ `message_start`→`message_stop`; `usageHistory` บันทึก cost > 0 ทุกแถว (LP-008 ทำงาน)
  combo `9-fast-worker` (→ antigravity) stream ปกติ แต่ non-stream ได้ chat.completion → ดู **Bug D**

## ตรวจ Local Patches เมื่ออัปเดตเป็น v0.5.91 — 2026-09-28

Upstream: tag `v0.5.91`, commit `f01fb909e37189008080632ddaf404f096345cde` (38 commits, 123 files เทียบกับ `v0.5.86`)
Merge commit ของ fork: `302e119d`; ตรวจ implementation จริงของ upstream ทุกตัว ไม่ได้ตัดสินจาก changelog

ก่อนอัปเดตต้องเพิ่ม remote `upstream` กลับ — git config ของ checkout นี้เหลือแค่ `origin` (`gftdon/9router`)
และ ref `upstream/master` ที่ค้างอยู่ชี้ v0.5.45 ซึ่งเก่ากว่าความจริงมาก:

```bash
git remote add upstream https://github.com/decolua/9router.git
git fetch upstream --tags
```

### ไฟล์ที่ upstream แตะทับแพตช์

| ไฟล์ | upstream commit ใน v0.5.86..v0.5.91 | ผลต่อแพตช์ |
|---|---|---|
| `open-sse/executors/default.js` | `dc198dff` (merge client anthropic-beta + rate-limit headers), `6aea3875` (forward `x-claude-code-session-id`) | **conflict** — resolve แบบ semantic |
| `open-sse/providers/capabilities.js` | `fdcba3e1` (เลิก cache catalog source), `37a6b7e0` (`resolveCaps` ใน `aggregateComboCapabilities`) | auto-merge คนละบล็อกกับ Patch 1 |
| `open-sse/translator/formats/gemini.js` | `30464bc2` (guard terminal model turn ใน `normalizeGeminiContents`) | auto-merge คนละบล็อกกับ LP-006 |
| `open-sse/providers/shared.js` | `dc198dff` (เพิ่ม `mergeAnthropicBeta`) | ไม่กระทบ (LP-005 UPSTREAM_FIXED อยู่แล้ว) |
| `src/sse/services/model.js`, `open-sse/translator/formats/claude.js` | — (upstream ไม่แตะ) | Patch 2 / LP-003 รอดโดยไม่ต้อง rebase |

### ผลประเมินรายแพตช์

| Patch | ผล | หลักฐานที่ตรวจจริงใน v0.5.91 |
|---|---|---|
| Patch 1 — GLM-5.2 suffix lookup | KEPT | `getCapabilitiesForModel` ของ upstream ยังไม่ strip suffix เลย (grep `replace(/\(` ใน `capabilities.js` = 0 hit) — `glm-5.2(high)` ยังตกไป pattern tier ถ้าไม่มีแพตช์ ยืนยัน runtime: ctx = 1000000 ทั้ง `glm-5.2` และ `glm-5.2(high)` |
| Patch 2 — Combo `[1m]` | **REDUNDANT สำหรับ chat path** (เก็บไว้) | แก้คำตัดสินของรอบ v0.5.86: upstream **มี** `stripModelContextMarker` ที่ `src/sse/handlers/chat.js:55` และ strip `[1m]` ใส่ `body.model` **ก่อน** เรียก `getComboModels` ที่บรรทัด 97/172 — และมีมาแล้วตั้งแต่ v0.5.86 (`open-sse/utils/modelMarkers.js` ไม่เปลี่ยนเลยระหว่าง v0.5.86→v0.5.91) รอบก่อนตรวจแค่ `src/sse/services/model.js` จึงสรุปว่า KEPT ผิด ส่วนที่แพตช์ยังคุ้มอยู่คือ `getComboModels` อีก 2 call site ที่ไม่ strip: `src/sse/handlers/tts.js:48` และ `src/sse/handlers/imageGeneration.js:50` (ในทางปฏิบัติ client ไม่ส่ง `[1m]` มาทาง TTS/image) ยังไม่ลบเพราะการลบเป็นการเปลี่ยน behavior ที่ไม่จำเป็นต่อการอัปเกรด — **ผู้สมัครถอดออกใน commit แยก** |
| LP-003 — native thinking | KEPT | `normalizeClaudePassthrough` ของ upstream ยังใช้ `isValidClaudeSignature(block.signature)` ทิ้ง block และยัง `unshift(buildThinkingPlaceholder("claude"))` (v0.5.91 `claude.js:272,287`) ทั้งไฟล์ไม่ถูกแตะระหว่าง v0.5.86→v0.5.91 |
| LP-004 — native client version | KEPT (rebased) | v0.5.91 `default.js` ไม่มีการอ่าน `rawHeaders["user-agent"]` เลย (grep เจอเฉพาะ `anthropic-beta` และ UA คงที่ของ kiro) ยังทับ UA ด้วย `CLAUDE_CLI_VERSION` คงที่เหมือนเดิม `84035760` แก้แค่ test fixture/baseline ไม่ใช่ตัว logic |
| LP-005 — dashboard version | UPSTREAM_FIXED (คงเดิม) | `open-sse/providers/shared.js:25` = `CLAUDE_CLI_VERSION = "2.1.280"` ยังตรงตาม fix `cbffeb97` ไม่มี implementation ของ LP-005 เหลือใน fork เก็บเฉพาะ regression coverage |
| LP-006 — Gemini schema | KEPT | v0.5.91 `gemini.js` ไม่มีคำว่า `errorMessage` เลย (0 hit) และ `removeUnsupportedKeywords` ยังไม่มีพารามิเตอร์ `isPropertyMap` → ยังลบ property ที่ชื่อตรงกับ keyword ยืนยัน runtime: property ชื่อ `errorMessage` รอด และ annotation `errorMessage` ถูก strip |
| Bug A — empty-schema `reason` | NEEDS_REVIEW (ไม่เปลี่ยน) | `cleanJSONSchemaForAntigravity({type:"object",properties:{}})` ยังคืน `properties.reason` + `required:["reason"]` (v0.5.91 `gemini.js:401,406,413,418`) ยังเป็นประเด็นค้าง ไม่ได้เกิดจากรอบนี้ ยืนยันระดับ schema transformation เท่านั้น ไม่ได้ยิง live Gemini tool-call |

### Conflict ที่ resolve และเหตุผล

**`open-sse/executors/default.js`** — upstream เขียนบล็อก Anthropic-Beta ทับตำแหน่งที่ LP-004 hoist ตัวแปร `isClaudeUpstream` ออกมา
resolve โดยเก็บ **ทั้งสองฝั่ง**: ใช้ logic ใหม่ของ upstream ครบ (`mergeAnthropicBeta(selectAnthropicBeta(model, body), clientBeta)`,
สาขา `provider === "anthropic"`, และการเติม `x-claude-code-session-id` จาก `metadata.user_id` สำหรับ token `sk-ant-oat`)
แต่ให้เงื่อนไขอ่านจาก `isClaudeUpstream` ที่ LP-004 ต้องใช้ต่อ — `model && isClaudeUpstream` เทียบเท่าเงื่อนไขเดิมของ upstream แบบตรงตัว
ไม่ได้เลือก ours/theirs แบบ blind และ `git diff v0.5.91` เหลือเฉพาะ 2 hunk ของ LP-004 เท่านั้น

**`tests/unit/claude-cloaking.test.js`** — ทั้งสองฝั่ง assert `cc_version=2.1.280` เหมือนกัน ต่างแค่ escape จุดใน regex
เก็บฝั่ง fork ที่ escape ถูก (`2\.1\.280`) เพราะเข้มกว่าและความหมายเท่ากัน

### Validation (2026-09-28)

- **Full suite:** ก่อน merge 2,616 passed / 93 failed (71 ไฟล์แดง), หลัง merge **2,764 passed / 97 failed** (73 ไฟล์แดง) จาก 2,920 tests
  upstream เพิ่มเทสใหม่ 152 รายการ เทียบผลราย assertion (ไม่ใช่ raw count) แล้ว **ไม่มี regression จากแพตช์หรือ merge**
- **เทสที่เปลี่ยนจากเขียวเป็นแดง 4 รายการ = ข้อบกพร่องของ upstream ไม่ใช่ของ merge** — `unit/image-generation.test.js`
  (`gpt-5.5-image`, `gpt-5.6-sol-image`, `gpt-5.6-terra-image`, `gpt-5.6-luna-image`) พิสูจน์โดยรัน worktree ของ **tag `v0.5.91` เปล่า**
  ได้ผลแดง 4 รายการเดียวกันเป๊ะ (4 failed / 17 passed) สาเหตุ: `95600db1` ขยับ `CODEX_CLI_VERSION` เป็น `0.155.0`
  ใน `open-sse/providers/registry/codex.js:5` และอัปเดต `unit/codex-gpt6-lite.test.js` แล้ว แต่ลืม `unit/image-generation.test.js:354`
  ที่ยัง assert `version: "0.154.0"` → เป็น fixture ค้าง ไม่ใช่บั๊กของ product
- **Patch regression tests:** `local-patch-routing`, `claude-native-thinking`, `claude-client-version`,
  `gemini-schema-clean-errormessage`, `claude-cloaking` → **5 ไฟล์ 44 tests ผ่านทั้งหมด**
- **Baselines:** aliases (117 tokens) ✅ byte-for-byte, OAuth URLs ✅ byte-for-byte,
  providers ❌ 1 field diff = `codex.headers` `0.154.0` → `0.155.0` + เพิ่ม `version` header
  ซึ่งเป็น**ผลที่ upstream ตั้งใจใน `95600db1`** แต่ upstream ไม่ได้ refresh `tests/__baseline__/providers-baseline.json`
  (รากเดียวกับเทส 4 รายการข้างบน) **ยังไม่ refresh snapshot ในรอบนี้** เพราะเป็นการแก้นอกขอบเขต upgrade — ค้างไว้เป็น commit แยก
- **ESLint:** ไฟล์แพตช์และไฟล์ที่ resolve conflict ผ่านทั้งหมด
- **Build:** `npm run build` ผ่านที่เวอร์ชัน 0.5.91 รวมขั้น `postbuild` copy standalone assets
- **Versions:** root manifest และ CLI manifest = **0.5.91** ตรงกับ upstream ทั้งคู่ (merge พามาเอง ไม่ต้อง bump มือ)
- **`git diff --check`** เตือน blank line at EOF 2 จุด (`.github/workflows/tray-binaries.yml:176`,
  `src/app/(dashboard)/dashboard/cli-tools/components/codexConfig.js:86`) ทั้งคู่เป็นไฟล์ของ upstream ที่ไม่มี local delta
  (`git diff v0.5.91` ว่าง) และเตือนเหมือนกันบน tag เปล่า
- **ยังไม่ได้ทำในรอบนี้:** ไม่ได้ `npm run cli:pack`, ไม่ได้ติดตั้ง global, ไม่ได้รีสตาร์ต LaunchAgent และไม่ได้ยิง live probe
  (`/api/health`, Add Model test, native Claude Code / Combo probe) — การยืนยันระดับ deployment ของ v0.5.91 จึง **ยังไม่มี**
  ต่างจากรอบ v0.5.86 ที่บันทึกผลติดตั้งจริงไว้

## ตรวจ Local Patches เมื่ออัปเดตเป็น v0.5.86 — 2026-09-24

Upstream: tag `v0.5.86`, commit `39e36d3d0c849e0e01dfeacddf111edf892448fc`. เทียบ implementation จริงกับ fork v0.5.82 (`a4e9bff3`); ตัวที่ติดตั้งก่อนอัปเดตคือ v0.5.81 พร้อมแพตช์ LP-003–LP-005

| Patch | ผล | หลักฐานและการปรับ |
|---|---|---|
| Patch 1 — GLM-5.2 | MODIFIED | `5c217d34` เพิ่ม canonical GLM-5.2 1M / 131072 แล้ว จึงลบ provider override เดิมที่ทับ maxOutput เป็น 128000 แต่เก็บ suffix lookup เพราะ upstream ยังอ่าน `glm-5.2(high)` ไม่ตรง exact entry |
| Patch 2 — Combo `[1m]` | KEPT | `src/sse/services/model.js` ของ upstream ยัง lookup Combo ด้วยชื่อเต็มรวม suffix |
| LP-003 — native thinking | KEPT | upstream ยังตรวจ signature แบบเดิมและแทรก placeholder; การแก้ refusal ใน `0f488c70` เป็นฝั่ง response จึงไม่แทนแพตช์นี้ |
| LP-004 — native client version | KEPT | upstream ยังใช้ static User-Agent ใน executor โดยไม่ส่งค่าจริงจาก native client |
| LP-005 — dashboard version | UPSTREAM_FIXED | `cbffeb97` เปลี่ยน `CLAUDE_CLI_VERSION` เป็น 2.1.280 และเพิ่ม Opus 5.5; ใช้ไฟล์ `shared.js` ของ upstream โดยตรง เก็บ regression tests ไว้ |
| LP-006 — Gemini schema | KEPT | upstream ยังไม่ strip `errorMessage` / `errorMessages` และยังลบชื่อ property ที่ตรงกับ keyword; เพิ่มทะเบียนให้แพตช์ `c31f4070` ที่ตกหล่น |
| Bug A — empty-schema `reason` | NEEDS_REVIEW | upstream ยังแทรก required `reason` ใน schema ว่างเหมือนเดิม เป็นประเด็นค้างเดิม ไม่ได้เกิดจากการอัปเดตครั้งนี้ |

Regression coverage เพิ่มการรักษา thinking และ native version ของ Opus 5.5 รวมถึง Combo `[1m]` → GLM `(high)` → capability aggregation ใหม่ ส่วน provider snapshot ปรับเฉพาะค่า Claude User-Agent ให้ตรง 2.1.280 ที่ upstream เปลี่ยนแล้ว

**ผลตรวจ source:** 39 test files ผ่าน 500 tests และชุด `DefaultExecutor.buildHeaders` ผ่านอีก 17 tests (ข้าม 3 proxy-transport tests ที่อยู่นอกขอบเขตนี้); ESLint สำหรับไฟล์แพตช์/เทสที่แก้ผ่าน และ baseline checks ของ providers (83), aliases (117) และ OAuth URLs ผ่าน ไม่ได้อ้างว่าทั้ง test suite ผ่านทั้งหมด ยืนยัน Bug A ด้วย schema ว่างแล้วว่ายังได้ `properties.reason` และ `required: ["reason"]`

### Build / install / live verification (2026-09-24)

- รวม upstream และแพตช์ใน merge commit `a24a17ff`; root manifest, CLI manifest และแพ็กเกจ global เป็น **0.5.86** ตรงกัน
- `npm run cli:pack` ผ่าน ได้ `9router-0.5.86.tgz` (15,247,433 bytes); SHA-256 `90b13a080170334c0af8cd63a6e82e6f9e9728981f4e73a791babdbb09b6c1df`; build ID `egj0Qlh6HIzPwE91jYWc2`
- ตรวจ executor ในแพ็กเกจจริง: native User-Agent ยังคงเวอร์ชันที่ส่งมา และกรณีไม่มี native identity ใช้ `claude-cli/2.1.280 (external, sdk-cli)`
- สำรองแพ็กเกจเดิมและ SQLite snapshot ที่ `/tmp/9router-before-v0586-20260924/` (directory mode 0700, database mode 0600) ก่อนติดตั้ง global และรีสตาร์ต LaunchAgent เดิม โดยไม่แก้ plist
- เริ่มแรกตัวนับรายงานงานค้าง 2 กลุ่ม รวม 15 requests จึงรอก่อน ผู้ใช้ยืนยันว่าพักงานและให้ดำเนินการแล้ว จึงรีสตาร์ตตามการยืนยันนั้น ไม่ได้อ้างว่าตัวนับลดเป็นศูนย์ก่อนรีสตาร์ต
- Runtime เปลี่ยน listener PID 3657 → 4571 ณ เวลาติดตั้ง; `/api/health` คืน `{"ok":true}` หลังเริ่มและหลัง live probes; server JavaScript ทั้ง **503 ไฟล์** ใน global ตรงกับแพ็กเกจที่ build
- Combo ทั้ง 7 รายการ (ชื่อและ model list) เหมือนเดิมก่อน/หลังติดตั้งและหลัง live probes; provider connection count ยังคง 9 รายการ ไฟล์งานเดิมของผู้ใช้ 5 ไฟล์ใน checkout มี SHA-256 เดิมและไม่ถูกรวมใน commit นี้
- **Add Model:** `POST /api/models/test` ด้วย `cc/claude-opus-5-5` คืน `{"ok":true,"latencyMs":2777,"error":null,"status":200}`
- **Native Claude Code 2.1.281:** direct `cc/claude-opus-5-5` ผ่านสองครั้งติดต่อกัน โดยแต่ละครั้งใช้ `Read` ต่อเนื่อง 2 calls และอ่าน marker จากไฟล์ที่สองได้; response model เป็น `claude-opus-5-5`
- **Combo จริง:** `9-orchestrator[1m]` ผ่าน native CLI และ `Read` 2 calls; response model เป็น `claude-opus-5-5` จึงไม่ได้สำเร็จจาก Kimi fallback
- **ข้อจำกัด:** native probe ครั้งแรกคืน synthetic error ก่อนเริ่ม tool แต่ตัวบันทึกในครั้งนั้นไม่ได้เก็บข้อความสาเหตุ จึงยังสรุปสาเหตุไม่ได้; direct probes ที่ตรวจซ้ำสองครั้งและ Combo probe ผ่าน ผลนี้ไม่ยืนยันว่าปัญหา refusal เป็นครั้งคราวทุกแบบหายแล้ว

Local evidence: `/tmp/9router-v0586-tests.json`, `/tmp/9router-v0586-build-20260924.log`, `/tmp/9router-v0586-deployment-receipt.json`, `/tmp/9router-v0586-native-probe-result.json`, `/tmp/9router-v0586-combo-probe-result.json` (เป็นไฟล์ชั่วคราว; ผลสำคัญบันทึกไว้ข้างต้นแล้ว)

## ประวัติการแก้ Claude สำหรับ v0.5.82

| เส้นทาง | Patch | พฤติกรรมที่ต้องรักษาไว้ |
|---|---|---|
| Claude Code native → Claude | LP-003 | เก็บ thinking / redacted-thinking และ opaque signature เดิม ไม่แทรก signed placeholder |
| Claude Code native → Claude | LP-004 | ส่ง User-Agent และเวอร์ชันจริงจาก client รวมถึงเมื่อ client อัปเดตในอนาคต |
| Add Model/Test และคำขอที่ผ่านการแปลงรูปแบบ | LP-005 | ใช้ค่าเริ่มต้น 2.1.280 ให้ตรงกันทั้ง User-Agent และ billing attribution |

LP-004 อย่างเดียวไม่ครอบคลุม Add Model เพราะคำขอนี้ไม่มี User-Agent ของ Claude Code ต้องรักษา LP-005 ด้วย ผลทดสอบ `cc/claude-opus-5-5` ผ่าน API เดียวกับปุ่ม Test ได้ HTTP 200 / `ok: true` และผู้ใช้ยืนยันว่าใช้งานได้แล้วเมื่อ 2026-09-23

เวอร์ชันซอร์สและ CLI manifest สำหรับการบันทึกรอบนี้คือ **v0.5.82** ส่วนหลักฐาน build, hash และ live validation ด้านล่างเป็นแพ็กเกจ **v0.5.81 ที่ใส่แพตช์แล้ว** ซึ่งติดตั้งและทดสอบก่อนขยับหมายเลขเวอร์ชัน

## วิธี build + install ไป global ใหม่ (ใช้ร่วมกันทุก patch หลัง re-apply)

รันจาก repository root; `cli:pack` รวมขั้น build อยู่แล้ว และวาง `.tgz` ไว้ที่ root ของ repository:

```bash
npm run cli:pack
router_version=$(node -p "require('./cli/package.json').version")
# สำรอง global install ตรวจว่าไม่มีคำขอค้าง แล้วปิด 9Router
npm install --global "./9router-${router_version}.tgz"
# เปิด 9Router ใหม่
curl --fail http://127.0.0.1:20128/api/health
```

สำรอง global install ก่อนเปลี่ยนแพ็กเกจ และตรวจว่าตัวที่รันอยู่มาจากแพ็กเกจใหม่ จากนั้นทดสอบเส้นทางที่เกิดปัญหาจริง สำหรับ LP-005 ให้ใช้ Add Model → `claude-opus-5-5` → Test (หรือ POST `/api/models/test` ด้วย `{"model":"cc/claude-opus-5-5"}` โดยใช้ dashboard/CLI authentication) ต้องได้ `ok: true` และ `status: 200`; การทดสอบโมเดลอื่นผ่าน Combo ไม่ยืนยันผลของเส้นทางนี้

---

## Patch 1: GLM-5.2 contextWindow ผิดทำให้ autocompact thrash เร็วผิดปกติ

**Commit:** `b55f405e` · **ไฟล์ที่แก้:** `open-sse/providers/capabilities.js` · **วันที่:** 2026-07-30

**v0.5.86:** ACTIVE / MODIFIED — เก็บเฉพาะ suffix lookup; provider override ด้านล่างเป็นประวัติและไม่ต้อง re-apply เพราะ upstream มี canonical GLM-5.2 1M / 131072 แล้ว ทดสอบด้วย `tests/unit/local-patch-routing.test.js`

**v0.5.91:** ACTIVE / KEPT — upstream ยังไม่ strip suffix; ยืนยัน runtime `glm-5.2(high)` → ctx 1000000

### อาการ (Bug B)

Claude Code sub-agent ที่ route ผ่าน `glm/glm-5.2(high)` ตายด้วย:
```
Autocompact is thrashing: the context refilled to the limit within 3 turns of the previous compact
```
ทั้งที่ model รองรับ 1M context และใช้ไปแค่ ~117K tokens

### หลักฐานจาก log (request logs: `app/logs/`)

Context จริงที่ GLM เห็น (fresh + cache) ก่อนตาย:

```
79,101 → 93,592 → 96,558 → 97,852 → 116,582 → 117,876 tok
                          ^^^^^^^^  ^^^^^^^^
                          +19K      +39K fresh ในเทิร์นเดียว ← จุด thrash
```

ตัวการ: อ่านไฟล์ใหญ่ (เช่น `task-2-brief.md` 55 KB) เข้ามาในเทิร์นเดียว → context เติมกลับเร็วกว่า compact ตัดทิ้ง → thrash 3 รอบ → agent ถูกฆ่า

### Root cause (2 ชั้น)

**ชั้นที่ 1 — ทำไม compact เร็วผิดปกติ:**

`getCapabilitiesForModel('glm','glm-5.2')` คืน `contextWindow: 200000` ทั้งที่ GLM-5.2 จริง = 1M เพราะ:
- **ไม่มี `glm` provider block** ใน `PROVIDER_CAPABILITIES` → ตกไป pattern fallback `*glm-5*` ที่ประกาศ 200K
- **combo model id มี suffix** เช่น `glm-5.2(high)` ซึ่งไม่ match entry ใดเลย → ตก pattern tier เสมอ

Claude Code อ่าน `contextWindow` จาก `/api/models` หรือ `/v1/models/info` ไปคำนวณ autocompact:
```
ตั้ง AUTO_COMPACT_WINDOW=1M, compact ที่ 50% → ควร compact ที่ 500K
แต่ถ้าได้ window=200K → headroom = 200K − 128K(output) = 72K เท่านั้น
→ context 117K เกิน → thrash/compact เร็วผิดปกติ
```

**ชั้นที่ 2 — ทำไม context เติมเร็ว:** tool_result ยักษ์ (อ่านไฟล์ใหญ่) ผ่าน router โดยไม่ถูกจำกัด (นี่เป็นพฤติกรรมที่ตั้งใจ ไม่แก้ — ข้อมูลต้องใช้จริง)

### วิธีแก้ (2 จุดใน `open-sse/providers/capabilities.js`)

**จุดที่ 1 — เพิ่ม `glm` provider block** (ก่อน `"poolside"`):
```js
// Zhipu z.ai direct (provider alias "glm"). GLM-5.2 is 1M context / 128K output.
// Must override the `*glm-5*` pattern fallback (200K) which understates it.
"glm": {
  "glm-5.2": { reasoning: true, thinkingFormat: "zai", contextWindow: 1000000, maxOutput: 128000 },
},
```

**จุดที่ 2 — strip reasoning-effort suffix ใน `getCapabilitiesForModel`** (หลัง `const baseModel = ...`):
```js
// Strip reasoning-effort suffix used in combos: "glm-5.2(high)" -> "glm-5.2".
const stripSuffix = (m) => (typeof m === "string" ? m.replace(/\([^)]*\)\s*$/, "").trim() : m);
const lookupModel = stripSuffix(model);
const lookupBase = stripSuffix(baseModel);
```
แล้วเพิ่ม lookup ด้วย `lookupModel`/`lookupBase` ก่อน existing `model`/`baseModel` ในทั้ง provider/exact tiers

### ผลยืนยัน (ก่อน → หลัง)

| route | ก่อน | หลัง |
|---|---|---|
| `glm/glm-5.2` | ctx=200000 ❌ | ctx=1000000 ✅ |
| `glm/glm-5.2(high)` | ctx=200000 ❌ | ctx=1000000 ✅ |
| `codebuddy-cn`/`nvidia` | คงเดิม | คงเดิม ✅ (ไม่กระทบ provider อื่น) |

### วิธีเช็คว่า patch ยังอยู่หลังอัปเดต

```bash
node --input-type=module -e "
import { getCapabilitiesForModel } from './open-sse/providers/capabilities.js';
const c = getCapabilitiesForModel('glm','glm-5.2(high)');
console.log(c.contextWindow === 1000000 ? 'PATCH OK' : 'PATCH LOST — re-apply');
"
```

### วิธี build + install ไป global ใหม่ (หลัง re-apply)

ดูขั้นตอนรวมที่หัวเอกสาร — เช็คเฉพาะของ patch นี้:
```bash
grep -o '"glm-5.2":{reasoning:!0,thinkingFormat:"zai",contextWindow:1e6' \
  ~/.local/lib/node_modules/9router/app/.next-cli-build/server/chunks/*.js
```

---

## Patch 2: combo ที่มี `[1m]` suffix ไม่ resolve ทำให้ sub-agent ไม่ได้ 1M window

**Commit:** `0bb6cc65` · **ไฟล์ที่แก้:** `src/sse/services/model.js` · **วันที่:** 2026-07-30

**v0.5.91:** ACTIVE แต่ **ซ้ำกับ upstream ใน chat path** — `src/sse/handlers/chat.js:55` เรียก `stripModelContextMarker`
ตัด `[1m]` ใส่ `body.model` ก่อนถึง `getComboModels` (บรรทัด 97/172) มาตั้งแต่ v0.5.86 ดังนั้นอาการเดิม
(`9-fast-worker[1m]` → `model_not_found`) upstream ครอบคลุมแล้ว ที่แพตช์ยังกันอยู่คือ `getComboModels` อีก 2 call site
ที่ไม่ strip เอง: `src/sse/handlers/tts.js:48`, `src/sse/handlers/imageGeneration.js:50`
เก็บไว้ก่อนเพราะถอดออกเป็นการเปลี่ยน behavior ที่ไม่จำเป็นต่อ upgrade — ควรตัดสินใจถอดใน commit แยก

### อาการ

Sub-agent (ใช้ combo `9-fast-worker`) thrash ที่ ~117K ทั้งที่แก้ GLM caps แล้ว (Patch 1) และ route ไป GLM-5.2 (1M)

### Root cause

Claude Code เลือก context window จาก **model id** ไม่ใช่ capabilities ที่ router ส่ง:
- ใส่ `[1m]` ต่อท้าย id → ได้ 1M window (`9-orchestrator[1m]` ของ main session ใช้วิธีนี้)
- sub-agent ใช้ `9-fast-worker` (ไม่มี `[1m]`) → default 200K → thrash ที่ 117K

แต่ตอนลองใส่ `[1m]` ให้ combo ดันเจอว่า **`9-fast-worker[1m]` ไม่ resolve** — `getComboByName` match ตรง ๆ เลยไม่เจอ combo ชื่อนี้ → fall through ไป openai provider → `model_not_found`

### วิธีแก้ (`getComboModels` ใน `src/sse/services/model.js`)

Strip `[1m]` ออกก่อน lookup combo:
```js
const comboName = modelStr.replace(/\[\s*1m\s*\]\s*$/i, "");
const combo = await getComboByName(comboName);
```
`[1m]` เป็น client-side bookkeeping ไม่ใช่ส่วนของ combo name

### วิธีใช้ (ฝั่ง client) — **การตั้งค่าที่ถูกต้อง**

**1. เพิ่ม `CLAUDE_CODE_MAX_CONTEXT_TOKENS` ใน `~/.claude/settings.json` ⭐ (ตัวแก้จริง):**
```json
"CLAUDE_CODE_MAX_CONTEXT_TOKENS": "1000000"
```
> นี่คือ **ต้นเหตุที่ thrash ไม่หาย** — Claude Code ไม่รู้จัก `9-fast-worker` (gateway combo id) เลย hardcode window = 200K และ `AUTO_COMPACT_WINDOW=1M` ถูก clamp เหลือ 200K → `200K × 50% = 100K` = thrash threshold ที่เห็นพอดี
> `CLAUDE_CODE_MAX_CONTEXT_TOKENS` (ตั้งแต่ Claude Code v2.1.193) บอกขนาด window ของ model ที่ไม่รู้จัก → เปลี่ยนเป็น `min(1M,1M) × 50% ≈ 500K`
> อ้างอิง: GitHub issue anthropics/claude-code#68522, #46416 + docs code.claude.com/docs/en/env-vars

**2. ตั้ง tier default ใน `~/.claude/settings.json`** (ใส่ `[1m]` ได้ เพราะ env นี้รองรับ suffix บน pinned model):
```json
"ANTHROPIC_DEFAULT_SONNET_MODEL": "9-fast-worker"
```

**3. ตั้ง frontmatter ใน `~/.claude/agents/<agent>.md`** — **ใส่ bare name เท่านั้น ห้ามใส่ `[1m]`:**
```yaml
model: 9-fast-worker
```

> ⚠️ **จุดที่เคยพลาด / ข้อห้าม:**
> - **`[1m]` ใส่ใน agents/*.md frontmatter ไม่ได้** — frontmatter `model:` รับแค่ alias (`sonnet`/`opus`/`haiku`/`fable`), full claude id (`claude-opus-5`), หรือ `inherit` เท่านั้น ใส่ `9-fast-worker[1m]` แล้ว Claude Code resolve ไม่ได้ → fallback ไป default teammate model (`claude-opus-5[1m]`) ซึ่ง router route ไม่ได้ → error "There's an issue with the selected model" (เจอจริงตอน spawn teammate)
> - **`CLAUDE_CODE_MAX_CONTEXT_TOKENS` คือตัวให้ 1M window จริง** สำหรับ gateway combo id — `[1m]` ใน env เป็นแค่ทางเลือกเสริม ไม่จำเป็นถ้ามี MAX_CONTEXT_TOKENS แล้ว
> - **1M window มาจาก MAX_CONTEXT_TOKENS ไม่ใช่ `[1m]`** — ดังนั้น frontmatter ใช้ bare name ได้ปลอดภัย ไม่ต้อง `[1m]`

### ผลยืนยัน end-to-end (หลังติดตั้ง)

```
settings: ANTHROPIC_DEFAULT_SONNET_MODEL = "9-fast-worker[1m]"
ส่ง model: "9-fast-worker[1m]" → ตอบ model: "glm-5.2" (ไม่ใช่ model_not_found)
→ sub-agent ได้ 1M window + route เข้า combo ถูก
```

### วิธีเช็คว่า patch ยังอยู่

```bash
grep -q 's\*1m' ~/.local/lib/node_modules/9router/app/.next-cli-build/server/chunks/*.js \
  && echo "PATCH OK" || echo "PATCH LOST — re-apply"
# หรือยิงเทส: model "9-fast-worker[1m]" ต้องตอบ ไม่ใช่ model_not_found
```

---

## LP-003: Preserve native Claude thinking blocks

**Status:** ACTIVE · **Commit:** `b35cdcac` · **Date:** 2026-09-21

**v0.5.104 audit:** MODIFIED — upstream `c8644368` ทิ้ง thinking ที่ข้อความว่างใน `normalizeClaudePassthrough` step 6 (ซึ่งรวม block ว่าง + signature ของ Opus 5.5 / Fable 5.1 ที่ LP-003 ตั้งใจคง) → ปรับใน merge `c416e08f`: `normalizeClaudePassthrough(body, model, provider)` คง block ว่างที่มี signature เมื่อ provider = `claude`/`anthropic` · ปลายทางอื่นทิ้งตาม upstream · หลักฐานว่า Anthropic รับ: session `3c3adff9` 372/372 ok พร้อม block แบบนี้ 280 อัน (ดูหัวข้อ v0.5.104) · เทส `claude-native-thinking` +3 · **หมายเหตุ:** replay request จริงแบบตัด block ออกก็ได้ 200 เช่นกัน — แพตช์นี้คือความตรงต่อต้นฉบับ (เหมือนยิงตรง) ไม่ใช่กัน error; ถ้าอยากลด local diff ในอนาคต ถอดส่วนนี้ได้โดยไม่พัง

**v0.5.91 audit:** KEPT — `claude.js` ไม่ถูกแตะระหว่าง v0.5.86→v0.5.91 และ upstream ยังทิ้ง block ตาม `isValidClaudeSignature` แล้ว `unshift` placeholder (`claude.js:272,287`)

**Scope:** Claude Code native passthrough, including a single-model Combo routed to Claude.

**Root cause:** `normalizeClaudePassthrough` used an E/R-only signature heuristic. Real Opus 5 responses in the affected sessions carried `CAIS...` signatures, which the router discarded. With manual thinking enabled it inserted a hardcoded signed placeholder; with adaptive thinking it dropped the blocks. `redacted_thinking` blocks were also discarded because their opaque payload is in `data`, not `signature`.

This behavior is present in upstream snapshot `23ae82d8` (v0.5.81), not introduced by a local patch. No upstream issue/PR has been filed for LP-003.

**Change:** Native passthrough now retains all existing thinking and redacted-thinking blocks in order without parsing/replacing their signatures, including empty thinking text. It no longer fabricates a thinking block for tool-only history. Existing foreign server-tool-id cleanup remains in place. Signature authenticity, including mixed-provider history, is validated by Anthropic; this patch does not override refusals. Non-native translation paths are outside this patch.

**Files:**
- `open-sse/translator/formats/claude.js`
- `tests/unit/claude-native-thinking.test.js`

**Validation:**
- Eight regression cases through Combo → `handleChatCore` → executor failed before the fix and passed afterward (Opus 5, Fable 5, Fable 5.1; manual/adaptive/disabled thinking; redacted blocks; no fabricated signature).
- Targeted suite: 45/45 passed; ESLint and `git diff --check` passed.
- Four additional failures were reproduced on the pre-patch source: system-message hoisting expectation, an obsolete expected-failure for tool-result images, gotScraping routing expectation, and empty Read pages response-delta expectation.
- The actual Opus signature from an affected transcript is preserved in both manual and adaptive modes after the fix. Private signatures are not committed as fixtures.
- `npm run cli:pack` passed; the packaged normalizer was checked directly and preserves opaque/redacted blocks.
- Installed the local v0.5.81 package and restarted after confirming no active requests. `/api/health` returned `{"ok":true}`; the installed chunk hash matches the tested package and its normalizer preserves opaque/redacted blocks.
- Package SHA-256: `7b2c7bcfe9150c438c8fa3fae1897c3ad3852c61238eb921df4b9707d1b76740`.
- Pre-install application backup: `/tmp/9router-before-LP003-20260921/9router` (temporary local rollback copy; provider data and Combo settings remain in `~/.9router`).
- Live post-install Claude Code probe through `9-orchestrator` → `claude-opus-5`: two sequential Read calls and a final answer, three distinct model responses, exit 0, no refusal. Used the normal settings/hooks with built-in tools restricted to Read.
- Fable 5.1 live probes (normal and minimal context) were blocked by upstream HTTP 429, surfaced by the router as 503. No live Fable success is claimed; its request-preservation regression cases passed locally.

**Acceptance limit:** Fixes a demonstrated protocol corruption. The intermittent `[reasoning_extraction]` refusal was not reproduced by the earlier minimal live probes, so this patch alone is not evidence that every refusal is resolved.

**Upstream upgrades:** Preserve this patch until the native passthrough path keeps opaque thinking/redacted blocks unmodified and no longer inserts synthetic signed placeholders. Do not decide from release notes alone.

Reference: https://platform.claude.com/docs/en/about-claude/models/extended-thinking-models

---

## LP-004: Preserve the actual Claude Code client version

**Status:** ACTIVE · **Commit:** `ac47e8b7` · **Date:** 2026-09-23

**v0.5.91 audit:** KEPT (rebased ผ่าน conflict) — v0.5.91 `default.js` ไม่อ่าน `rawHeaders["user-agent"]` เลย ยังทับ UA ด้วย `CLAUDE_CLI_VERSION` คงที่ แพตช์ถูก rebase ให้ใช้ `isClaudeUpstream` ร่วมกับ logic `mergeAnthropicBeta` + session-id ใหม่ของ upstream

**Scope:** Incoming Claude Code requests routed to the `claude` provider or a Claude model on an `anthropic-compatible-*` provider.

**Symptom:** Upstream reports `claude_code_version_too_old`, naming 2.1.258 and requiring 2.1.280, even though the installed Claude Code is already 2.1.280. Restarting the router does not update the compiled header default.

**Root cause:** `DefaultExecutor.buildHeaders` overwrote the incoming User-Agent with the provider's static `CLAUDE_CLI_VERSION` (2.1.258). This behavior is present in upstream snapshot `23ae82d8` (v0.5.81), not introduced by LP-003. No upstream issue/PR has been filed for LP-004.

**Change:** Preserve the incoming Claude Code User-Agent, including its actual version, for Claude upstreams. An older client continues to identify as older; a future client does not require another pinned-version update. Keep provider authentication, non-Claude routes, and non-Claude-client defaults unchanged. The existing native path preserves the client's billing attribution block. This patch does not change upstream model/version eligibility checks or refusals.

**Files:**
- `open-sse/executors/default.js`
- `tests/unit/claude-client-version.test.js`

**Validation:**
- Five regression cases failed before the fix, including Combo → `handleChatCore` → real executor → mocked fetch for Opus 5 and Fable 5.1, demonstrating 2.1.280 being replaced by 2.1.258.
- All nine new cases passed after the fix; 54/54 targeted tests passed including LP-003, plus 17/17 existing executor header cases. The unrelated proxy transport cases were excluded; one has a previously confirmed baseline failure.
- ESLint, `git diff --check`, and `npm run cli:pack` passed.
- The packaged and installed executors both preserve the supplied client version. Installed executor chunk SHA-256 matches the tested build: `4f5eae3f7e4cbf4c129e25034e92f90a96f265f011c8c7ed6d2fe892a3287096`.
- Package SHA-256: `eb3eadb467d52cd97e98209d8ccc78cedaa9afb32166112d49495a70fc6ba4d9`.
- Installed local v0.5.81 and restarted after checking zero active requests; `/api/health` returned `{"ok":true}`, with a new listener process.
- Pre-install backup: `/tmp/9router-before-LP004-20260923/9router` (temporary local rollback copy).
- Live post-install Claude Code 2.1.280 probe through `9-orchestrator` completed successfully, with three distinct Opus 5 responses and a final answer containing both package versions. No Kimi fallback was observed.
- Fable 5.1 returned an upstream `[cyber]` refusal in the minimal probe both before and after installation. No Fable completion success is claimed; this is distinct from the minimum-version HTTP 400.

**Acceptance limit:** The reported minimum-version HTTP 400 did not reproduce in the minimal pre-install CLI probes. The user later clarified that it occurred in the dashboard Add Model test for Opus 5.5; LP-005 reproduces and fixes that separate path. Header corruption was reproduced deterministically and corrected by LP-004; successful Opus 5 CLI calls alone do not validate dashboard probes or Opus 5.5.

**Upstream upgrades:** Retain until the upstream executor preserves the actual incoming Claude Code version. Merely increasing `CLAUDE_CLI_VERSION` leaves the next client update vulnerable to the same mismatch.

---

## LP-005: Opus 5.5 in the dashboard Add Model test

**Status:** UPSTREAM_FIXED · **Original commit:** `83bda598` · **Date:** 2026-09-23 · **Fixed upstream:** `cbffeb97` (included in v0.5.86)

**v0.5.91 audit:** UPSTREAM_FIXED ยังเป็นจริง — `shared.js:25` = `CLAUDE_CLI_VERSION = "2.1.280"`

**Scope:** Dashboard Add Model/Test and other translated requests without an incoming Claude Code identity. Complements LP-004, which only forwards an existing native client User-Agent.

**Root cause:** `AddCustomModelModal` calls `/api/models/test`; `pingModelByKind` then sends an OpenAI-format request to internal chat completions without a Claude Code User-Agent. Both the provider's default User-Agent and the generated billing attribution therefore used the static `CLAUDE_CLI_VERSION = "2.1.258"`. Opus 5.5 rejects this version and requires 2.1.280. Restarting does not update a compiled constant. The default comes from upstream snapshot `23ae82d8`, not a local patch. LP-004's earlier Opus 5 CLI probe did not cover this dashboard path or Opus 5.5.

**Change:** Update the shared compatibility default to 2.1.280 so the generated User-Agent and billing attribution agree. Native Claude Code requests still retain their actual version, including older clients. The default remains a maintained compatibility value and may need updating when upstream requirements change; this patch does not infer it from a locally installed executable.

**Files:**
- `open-sse/providers/shared.js`
- `tests/unit/claude-client-version.test.js`
- `tests/unit/claude-cloaking.test.js`
- `tests/unit/claude-header-forwarding.test.js`

**Validation:**
- Before the fix, an authenticated POST to the actual `/api/models/test` endpoint with `{"model":"cc/claude-opus-5-5"}` reproduced the exact HTTP 400 `claude_code_version_too_old`, reporting 2.1.258 and requiring 2.1.280.
- A regression test using the dashboard's OpenAI-format request through `handleChatCore`, translation and the real executor failed on both the outbound User-Agent and billing version before the fix. It passes after the change.
- 66/66 targeted tests plus 17/17 existing executor header cases passed (83 total). Tests cover model probing, native version forwarding and LP-003 thinking preservation. Unrelated proxy transport cases were excluded, as in LP-004.
- ESLint, `git diff --check`, and `npm run cli:pack` passed. Packaging required sandbox escalation to access the existing npm cache; no cache ownership changes were made.
- The compiled package was checked directly: default User-Agent and billing version are 2.1.280; a native 2.1.100 User-Agent remains unchanged.
- Installed and restarted after confirming zero active requests. `/api/health` returned `{"ok":true}`; all installed server chunks match the tested build, ID `UL94RM1fRuEoRY3XL_4Z5`.
- Package SHA-256: `7960811fe1397de0598cf7876cfd29acc6c3da0010940f27a75453293828b2c0`.
- Pre-install backup: `/tmp/9router-before-LP005-20260923/9router` (temporary local rollback copy).
- The identical post-install Add Model test returned `{"ok":true,"latencyMs":2449,"error":null,"status":200}` for `cc/claude-opus-5-5`. This is a direct model probe, not a Combo fallback.
- User acceptance on 2026-09-23: confirmed the Add Model operation now works after installing LP-005.

**Upstream tracking:** Fixed by `cbffeb97`: the shared default is 2.1.280, used by both generated headers and billing attribution. As of v0.5.86, `open-sse/providers/shared.js` matches upstream and no separate LP-005 implementation remains. Keep its regression coverage and preserve LP-004's native passthrough separately.

---

## LP-006: Gemini tool-schema annotations (registered retrospectively)

**Status:** ACTIVE · **Commit:** `c31f4070` · **Implemented:** 2026-09-20 · **Registered:** 2026-09-24

**v0.5.91 audit:** KEPT — v0.5.91 `gemini.js` ไม่มี `errorMessage` (0 hit) และ `removeUnsupportedKeywords` ยังไม่มี `isPropertyMap`

**Root cause:** Gemini/Antigravity reject schema annotations such as `errorMessage` and `errorMessages`. The old recursive cleaner also treated keys under `properties` as schema keywords, deleting legitimate parameters named `errorMessage`, `title`, or `format`.

**Change:** Strip unsupported annotations recursively while preserving actual property names. Applies to the shared Gemini schema cleaner; provider credentials and prompts are unchanged.

**Files:** `open-sse/translator/formats/gemini.js`, `tests/unit/gemini-schema-clean-errormessage.test.js`.

**v0.5.86 audit:** KEPT. Neither fix exists in upstream `39e36d3d`. Four existing regression tests pass, including OpenAI tool → Gemini function declarations. No upstream issue/PR has been filed for this local patch.

---

## LP-007 / LP-008 / LP-009: ยอด cost ของ gpt-6 (และ gpt-5.6 sol/luna/terra) ไม่ขึ้น

**Status:** ACTIVE · **Commits:** `1df544ca`, `99ec5852`, `b6298d96` (+ test `5c34ee8f`) · **Implemented:** 2026-09-28

> **v0.5.95 (2026-10-02):** LP-007 → UPSTREAM_FIXED (`92c7bdd5` เรต gpt-6 ตรงทางการแล้ว); LP-008 KEPT; LP-009 MODIFIED — upstream ใส่เรต gpt-5.6 sol/terra/luna ผิด จึงเก็บเรตเรา และแก้ `cache_creation` เป็นราคา cache write ทางการ (1.25x input: 5.00 / 2.50 / 0.25) ดูตารางรอบ v0.5.95 ด้านบน

**อาการ:** แดชบอร์ด Usage by Model แสดง `gpt-6-astra-medium` / `gpt-6-sol-high` เป็น `$0.00` ทุกคอลัมน์ ทั้งที่ token บันทึกครบ — รวม 16,723 request คิดเงินหายไป ~$2,784

**Root cause:** `getPricingForModel()` คืน `null` แล้ว `usageRepo.calculateCost` เก็บ `cost = 0` ลง DB แบบเงียบๆ เหตุเพราะ
1. `MODEL_PRICING` มี key เดียวของทั้งตระกูล คือ `"gpt-6-astra"` (ไม่มี `gpt-6-sol` / `gpt-6-luna` เลย) และ `PATTERN_PRICING` หยุดที่ `gpt-5.6-*` ไม่มี glob `gpt-6*`
2. suffix `-low/-medium/-high/-xhigh` เป็น **client-facing id** — `open-sse/executors/codex.js` ตัดทิ้งเฉพาะตอนยิง upstream แต่ usage record เก็บ id เต็ม → lookup ไม่เจอ
3. `gpt-5.6-sol-high` ตก wildcard `gpt-5.6-*` (2.50/15) แทนเรต sol จริง → คิดเงินต่ำไปครึ่งหนึ่งมาตลอด

**หลักฐานชี้ขาด:** วันเดียวกัน provider เดียวกัน ต่างแค่ suffix — `2026-09-09` `gpt-6-astra` 629 req = $106.81 แต่ `gpt-6-astra-high` 218 req = $0.00

**Change:**
- LP-007 — เรตตระกูล gpt-6 ตาม <https://developers.openai.com/api/docs/pricing>: astra 10/1/50, sol 2/0.20/10, luna 0.10/0.01/0.50 ($/1M in/cached/out) **ของเดิม astra 5/30 ก็ผิด**
- LP-008 — เพิ่ม step 5 ใน `getPricingForModel()`: ถ้าไม่เจอเลย ให้ตัด `-<level>` หรือ `(level)` ท้ายแล้ว resolve ใหม่ (effort เปลี่ยนจำนวน token ไม่ใช่เรตต่อ token) **วางท้ายสุดโดยเจตนา** — ยิงเฉพาะเคสที่เดิมคืน null จึงไม่แตะ tier `*-codex-high`/`*-codex-low` ที่แมตช์ pattern ไปก่อน แก้ `k3(max)` ของ kimi ให้ด้วย
- LP-009 — เพิ่ม pattern `gpt-5.6-sol-*` / `-terra-*` / `-luna-*` เหนือ `gpt-5.6-*` และแก้เรตฐาน sol 4/0.40/20, terra 2/0.20/12, luna 0.20/0.02/1.20 (รวม `PROVIDER_PRICING.tokenrouter["openai/gpt-5.6-sol"]`)

**Files:** `open-sse/providers/pricing.js`, `tests/unit/pricing-effort-suffix.test.js`

**⚠️ เช็คตอน upgrade รอบหน้า:**
- ถ้า upstream เพิ่ม glob `gpt-6*` เข้า `PATTERN_PRICING` → **LP-008 จะถูกบายพาส** เพราะ pattern แมตช์ที่ step 4 ก่อน step 5 ต้องตรวจว่า `gpt-6-astra-high` ยังได้เรต astra (10/50) ไม่ใช่เรตรวม
- ถ้า upstream แก้ `getPricingForModel` ให้ strip suffix เอง → LP-008 = `UPSTREAM_FIXED` (แต่ต้องดูว่า upstream วางไว้ก่อนหรือหลัง pattern — ถ้าวางก่อน `*-codex-high` จะ regress)
- LP-007/LP-009 เป็น **ตัวเลขที่ upstream เป็นคนใส่** → conflict ทุกครั้งที่ upstream แตะ pricing **ห้ามเชื่อ changelog** ให้ diff กับหน้า pricing ทางการจริงทุกรอบ
- รัน `npx vitest run unit/pricing-effort-suffix.test.js` เป็น gate — เทสมีทั้งฝั่ง "ต้องแก้" และ "ห้าม regress"

---

## LP-010: ไม่มี pricing entry แล้วเงียบ

**Status:** ACTIVE · **Commit:** `d09abdcb` · **Implemented:** 2026-09-28

**Root cause:** `calculateCost()` ใช้ `if (!pricing) return 0;` เฉยๆ → model ที่ไม่มีเรต หน้าตาเหมือน model ฟรีเป๊ะ นี่คือเหตุผลที่ LP-007 ซ่อนอยู่ได้หลายสัปดาห์โดยไม่มีอะไรเตือน

**Change:** warn หนึ่งครั้งต่อ `provider|model` ต่อ process (dedupe ด้วย `Set`) log แค่ชื่อ provider/model ไม่มี apiKey หรือ token

**Files:** `src/lib/db/repos/usageRepo.js`

**เช็คตอน upgrade:** เป็นบล็อกเล็กใน `calculateCost` ถ้า upstream เขียนฟังก์ชันนี้ใหม่ให้ re-apply — แต่ถ้า upstream มี logging ของตัวเองแล้วให้ถือเป็น `UPSTREAM_FIXED`

---

## LP-011: เทสเขียนทับ DB จริงของ gateway ⚠️

**Status:** ACTIVE · **Commit:** `594fcba0` · **Implemented:** 2026-09-28

**อาการที่ผู้ใช้เจอ:** provider **Zed** โผล่ในแดชบอร์ดพร้อม "1 Connected" ทั้งที่ลบไปแล้ว — และเคยเกิดมาก่อนหน้านี้ด้วย

**Root cause:** `src/lib/dataDir.js` fallback ไป `~/.9router` เมื่อไม่ได้ตั้ง `DATA_DIR` → เทสไฟล์ไหนที่แตะ db layer โดยไม่ isolate ตัวเอง **จะเขียนลง DB ของ gateway ที่รันอยู่จริง** แค่รัน `npx vitest run` ตามที่ CLAUDE.md เขียนไว้ ก็ได้
- `tests/unit/zed-native-auth.test.js` → connection `zed` ปลอม 2 แถว (`accessToken: "decrypted-token-xy…"`)
- `tests/unit/provider-priority-insert-cost.test.js` → `openai-compatible-*` fixture ~143 แถว

`zed-native-auth.test.js:2` **เขียน comment ไว้แล้ว** ว่า `RUN WITH AN ISOLATED DB: DATA_DIR=$(mktemp -d) …` แต่ไม่มีอะไรบังคับ

**Change:** ตั้ง `test.env.DATA_DIR` เป็น `mkdtempSync()` ต่อหนึ่งรอบรันใน `tests/vitest.config.js` → ไม่ต้องพึ่งวินัยรายไฟล์อีก ไฟล์ที่ตั้ง `DATA_DIR` เองยัง override ได้ตามเดิม

**ล้างข้อมูลที่ปนเปื้อนแล้ว (2026-09-28):** ลบ 145 แถวจาก `providerConnections` (`createdAt >= 2026-09-28T10:40:21` และ provider เป็น `zed` หรือ `openai-compatible-%`) เหลือ connection จริง 9 แถว
สำรองก่อนลบไว้ที่ `~/.9router/db/backups/data.sqlite.pre-fixture-cleanup-20260928-174351`
ตรวจแล้วว่าตารางอื่นไม่โดน — `usageHistory`, `providerNodes`, `apiKeys`, `combos`, `proxyPools` สะอาด

**Files:** `tests/vitest.config.js`

**⚠️ เช็คตอน upgrade — สำคัญที่สุดในไฟล์นี้:** ถ้า upstream เขียน `tests/vitest.config.js` ทับแล้ว `env.DATA_DIR` หาย **การรันเทสครั้งถัดไปจะเขียน DB จริงอีก** วิธีตรวจเร็ว:

```bash
sqlite3 ~/.9router/db/data.sqlite "SELECT COUNT(*) FROM providerConnections;"   # ก่อนรันเทส
cd tests && npx vitest run unit/zed-native-auth.test.js unit/provider-priority-insert-cost.test.js
sqlite3 ~/.9router/db/data.sqlite "SELECT COUNT(*) FROM providerConnections;"   # ต้องเท่าเดิม
```

---

## LP-012: สคริปต์ backfill ยอด cost ย้อนหลัง

**Status:** ACTIVE · **Commit:** `cc176d22` · **Implemented:** 2026-09-28

**เหตุผล:** cost ถูกคำนวณ **ตอนเขียน** (`usageRepo.saveRequestUsage`) แล้วเก็บลงคอลัมน์ `usageHistory.cost` พร้อม pre-aggregate ลง `usageDaily.data` ฝั่งอ่านแค่ `SUM()` ไม่คำนวณใหม่ → LP-007/008/009 มีผลกับ request ใหม่เท่านั้น ยอดเก่าต้อง backfill แยก

**Change:** `scripts/backfill-usage-cost.mjs` — dry-run เป็น default, `--apply` ถึงเขียนจริง คำนวณ delta ต่อแถวแล้วบวกกลับเข้า **ครบทั้ง 6 ช่อง cost** ของ `usageDaily` (`cost`, `byProvider`, `byModel`, `byAccount`, `byApiKey`, `byEndpoint`) ใน transaction เดียวแบบ `BEGIN IMMEDIATE` (กัน server ที่รันอยู่แทรก write ระหว่าง read→write ของ day blob แล้วโดนทับหาย)

import resolver + สูตรคิดเงินจาก `open-sse/providers/pricing.js` **ห้ามเขียนสูตรซ้ำ** และต่อ SQLite ตรงๆ เพราะสาย `src/lib/db/driver.js` ใช้ alias `@/` ที่ node เปล่ารันไม่ได้

`getLocalDateKey` ย้ายออกมาเป็น `src/lib/db/helpers/dateKey.js` เพื่อให้ write path กับสคริปต์แบ่งวันเหมือนกันเป๊ะ (เป็น **local time ไม่ใช่ UTC** — ถ้า copy แล้ว drift จะทำให้วันเดียวแตกเป็นสอง key)

**Files:** `scripts/backfill-usage-cost.mjs`, `src/lib/db/helpers/dateKey.js`, `src/lib/db/repos/usageRepo.js`

**วิธีใช้:** ต้องหยุด server ก่อน (in-memory ring จะค้างของเก่า) และสำรอง DB
```bash
node scripts/backfill-usage-cost.mjs                      # dry-run
node scripts/backfill-usage-cost.mjs --apply
node scripts/backfill-usage-cost.mjs --provider kimi --model 'k3%' --zero-only
```

**เช็คตอน upgrade:** ถ้า `aggregateEntryToDay` ของ upstream เพิ่ม/เปลี่ยน bucket ต้องแก้ `bucketKeys()` ในสคริปต์ให้ตรงกัน ไม่งั้น backfill จะทำให้ยอดรวมกับยอดย่อยไม่ตรง

---

## LP-013: Muse Spark ปฏิเสธ tool schema ที่ซ้อนลึกเกิน 10 ชั้น

**Status:** ACTIVE · **Commit:** `ba910b94` · **Implemented:** 2026-09-29

**อาการ:** sub-agent `fast-worker` (combo `9-fast-worker` → `ocg/muse-spark-1.3-contributor(max)`) ล้มทันทีด้วย `400 JSON schema exceeds the maximum nesting depth of 10 levels` (`param: parameters`) เมื่อ client ส่ง MCP tool ที่ schema ลึก (เช่น Vercel `update_firewall_config`, `create_sandboxes_*`) — request ทั้งก้อนพังทุก account

**Root cause:** backend ของ Muse Spark จำกัดความลึกของ tool `parameters` ไว้ 10 ชั้น ส่วน 9router ส่ง schema ไปตามเดิมโดยไม่ตรวจ วัดจริง (2026-09-29) ได้กฎการนับดังนี้: 1 ชั้น = node ที่มี `properties`/`items` (นับ root ด้วย), `anyOf`/`oneOf`/`allOf` และ `additionalProperties` ไม่นับ, `$ref` ภายในถูก resolve ก่อนนับ, leaf `{type:"object"}` ที่ไม่มี `properties` ผ่าน

**Change:** `open-sse/utils/museSparkToolSchema.js` (`capToolSchemasDepth`) — ถ้า schema ลึกเกิน จะ inline `$ref` ภายใน, ตัด `$defs`/`definitions` และยุบ node ที่เกินชั้นที่ 10 ให้เหลือ leaf ที่ยังเก็บ `type`/`description` (ต่อท้ายด้วย "nested fields omitted") ส่วน `$ref` ที่วนกลับหาตัวเองจะถูกยุบที่รอบที่สอง ถ้า schema ไม่เกิน limit จะคืน reference เดิมโดยไม่แตะเลย
เรียกเฉพาะเมื่อ `isMuseSparkModel(model)` ใน executor ทั้ง 3 ตัวที่เสิร์ฟ Muse (`opencode-go`, `opencode-zen`, `opencode` free) **model อื่นไม่ถูกแตะ**

**Files:** `open-sse/utils/museSparkToolSchema.js`, `open-sse/executors/opencode-go.js`, `open-sse/executors/opencode-zen.js`, `open-sse/executors/opencode.js`, `tests/unit/muse-spark-tool-schema-depth.test.js`

**Validation:** unit 8/8 ผ่าน, full suite ไม่มีเทสใหม่ที่ fail (เทียบกับรันแบบ stash: fail 97 เท่าเดิม — `verify-no-regression.mjs` baseline ใช้ไม่ได้ ชื่อเทสออกมาเป็น `undefined`); live กับ upstream: schema ดิบ (object 14 ชั้น, array+anyOf 13 ชั้น, `$defs` 14 ชั้น, `$ref` วนตัวเอง) ได้ 400 ทั้งหมด → หลัง cap ได้ 200 ทั้งหมด

**Install (2026-09-29):** `npm run cli:pack` → `npm install --global ./9router-0.5.91.tgz` (สำรองตัวเก่าที่ `/tmp/9router-global-backup-0.5.91-20260929-155525.tgz`) แล้วเปิดใหม่ผ่าน `launchctl kickstart gui/$(id -u)/com.9router.autostart` → `/api/health` = `{"ok":true}`; schema ดิบ 4 แบบข้างบนผ่าน gateway ได้ 200 ทั้งหมด และ sub-agent `fast-worker` กลับมารันได้ (ก่อนแก้ 400 ทันที)

**เช็คตอน upgrade:** ถ้า upstream เพิ่ม depth/schema sanitizer ของ Muse Spark เอง หรือ Muse ขยาย limit ให้ประเมินว่า patch นี้ยังจำเป็นไหม; ถ้า upstream แยก `normalizeResponsesTools` ออกเป็น helper ร่วม ต้องย้ายการเรียก `capToolSchemasDepth` ตามไปด้วย

---

## LP-014: Codex ปฏิเสธ gpt-6.1-sol เพราะ CLI identity เก่า

**Status:** UPSTREAM_FIXED (v0.5.95: `ca6e8407` identity 0.159.0, `dec820b9` gpt-6.1-sol — ตอน merge ใช้ไฟล์ upstream) · **Commits:** `7fd7ee12` (version bump), `d48c12c8` (model + pricing + test) · **Implemented:** 2026-09-30

**อาการ:** เพิ่ม custom model `gpt-6.1-sol` ในแดชบอร์ดแล้วกด Test ได้
`HTTP 400: {"detail":"The 'gpt-6.1-sol' model is not supported when using Codex with a ChatGPT account."}`
ทั้งที่บัญชีเดียวกันใช้โมเดลนี้ใน ChatGPT/Codex ได้ปกติ

**Root cause:** ข้อความนี้มาจาก backend ของ OpenAI **ไม่ใช่โค้ดเรา** (grep `not supported when using Codex` ในรีโป = 0 hit)
OpenAI gate สิทธิ์ใช้โมเดลด้วย **client identity ที่ 9Router ส่งเอง** — `version` และ `User-Agent: codex_cli_rs/<ver>`
จาก `CODEX_CLI_VERSION` ใน `open-sse/providers/registry/codex.js` ซึ่งยังเป็น `0.155.0`
`gpt-6.1-sol` (ออก 2026-09-29) ต้องการ **≥ 0.159.0** — 0.157.0/0.158.0 ก็ถูกปฏิเสธ

> ⚠️ **ไม่เกี่ยวกับ codex CLI ที่ติดตั้งในเครื่อง** 9Router ส่ง header พวกนี้เอง ไม่ได้เรียก binary ตัวนั้น
> (ตอนตรวจ เครื่องมี `codex-cli 0.156.1` อยู่ แต่ไม่มีผลต่อเส้นทางนี้) — comment เดิมในโค้ดที่เขียนว่า
> "Bump when the installed codex CLI is upgraded" ทำให้เข้าใจผิด จึงแก้ comment ไปด้วย

**Upstream:** [decolua/9router#4471](https://github.com/decolua/9router/issues/4471) — **OPEN** ยังไม่แก้
ตรวจ `upstream/master` แล้วยังเป็น `0.155.0` และไม่มี `gpt-6.1-sol` (tag ล่าสุดยังเป็น v0.5.91 = ที่เราอยู่) → CASE A

**Change:**
- `CODEX_CLI_VERSION`: `0.155.0` → `0.159.0` (single source ของทั้ง `version`, `User-Agent`, `cliVersion`)
- เพิ่ม `{ id: "gpt-6.1-sol", name: "GPT 6.1 Sol", responsesLite: true, thinkingLevels: GPT_6_LITE_THINKING_LEVELS }` ให้เป็น model ในตัว ไม่ต้องเพิ่มเป็น custom model
  (`responsesLite` ตามรุ่นก่อนหน้า `gpt-6-sol` — มีผลต่อ header `x-openai-internal-codex-responses-lite`, `instructions`, `reasoning.summary`/`context`)
- pricing `"gpt-6.1-sol"`: 2.00 / cached 0.10 / 10.00 ต่อ 1M (<https://developers.openai.com/api/docs/pricing>)
  ระดับ `-low/-medium/-high/-xhigh/-max` ไม่ต้องใส่แยก เพราะ LP-008 ตัด suffix ให้แล้ว
- caps + thinking levels ไม่ต้องแตะ: pattern `*gpt-6*` ใน `capabilities.js:297` และ `thinkingLevels.js:40` ครอบอยู่แล้ว (ตรวจ runtime: ctx 272000, reasoning true, levels low→max)

**Files:** `open-sse/providers/registry/codex.js`, `open-sse/providers/pricing.js`, `tests/unit/codex-gpt6-lite.test.js`

**เทส:** `unit/codex-gpt6-lite.test.js` เดิม pin literal `"0.155.0"` ไว้ → เปลี่ยนให้อ่านจาก registry
(ซึ่งเป็น single source ที่เทสนี้ควรตรวจจริงๆ) และเพิ่มเคสใหม่ยืนยันว่า version ที่ประกาศ **ห้ามต่ำกว่า 0.159.0**
กัน revert แล้ว gpt-6.1-sol พังเงียบๆ — 9/9 ผ่าน

**Validation (2026-09-30):** `unit/codex-gpt6-lite.test.js` 9/9 ผ่าน; runtime ตรวจ caps/levels ของ `gpt-6.1-sol` ตรงกับ `gpt-6-sol`

**Install (2026-09-30):** สำรอง global ที่ `~/.9router/db/backups/global-9router-pre-lp014-20260930-085646.tar.gz` →
`npm run cli:pack` → ตรวจ tarball ว่ามี `0.159.0` + `gpt-6.1-sol` และไม่เหลือ `0.155.0` → `npm install --global ./9router-0.5.91.tgz` →
เปิดใหม่ด้วย `launchctl kickstart -k gui/$(id -u)/com.9router.autostart` → `/api/health` = 200
**ยืนยันปลายทาง:** `POST /v1/chat/completions` ด้วย `cx/gpt-6.1-sol` ได้ **HTTP 200** (เดิม 400) และบันทึก
cost = `$0.00504200` (prompt 2496 × $2/1M + completion 5 × $10/1M) ตรงกับเรตทางการ

**⚠️ เช็คตอน upgrade รอบหน้า:**
- ถ้า upstream bump `CODEX_CLI_VERSION` เป็น ≥ 0.159.0 เอง → LP-014 ส่วน version = `UPSTREAM_FIXED`
  แต่ถ้า bump ไปค่าที่ **ต่ำกว่า** floor ของโมเดลที่ใช้อยู่ ต้องคง local patch ไว้ (เทส floor จะจับให้)
- ถ้า upstream เพิ่ม `gpt-6.1-sol` เอง ให้ลบ entry ซ้ำในของเรา แต่**ตรวจ `responsesLite` กับเรตราคาว่าตรงกัน**ก่อน
- โมเดลใหม่ของ Codex มักมี version floor ของตัวเอง — อาการเหมือนกันเป๊ะ (HTTP 400 `not supported ... ChatGPT account`)
  วิธีแก้คือ bump ค่าคงที่ตัวนี้ ไม่ใช่ไปอัปเดต codex CLI ในเครื่อง
- `tests/__baseline__/providers-baseline.json` pin `User-Agent` ไว้ที่ `0.154.0` ซึ่ง **stale มาตั้งแต่ก่อนแพตช์นี้**
  (upstream เองก็ 0.155.0 แล้ว) `verify-providers.mjs` จึงแดงอยู่ก่อนหน้าแล้ว ไม่ใช่ regression ของ LP-014
  ถ้าจะให้ gate นี้เขียว ต้อง re-snapshot ด้วย `tests/__baseline__/snapshot-providers.mjs` แยกต่างหาก

---

## LP-015: Grok CLI ผ่าน 9Router ได้ HTTP 426 เพราะ CLI identity เก่า (backport จาก upstream)

> **v0.5.95 (2026-10-02):** ปิดแล้ว — `6b9dc54d` มากับ merge `c3deacad` ไม่มี delta เหลือ

**Status:** UPSTREAM_FIXED (backport) · **Commit:** `c85dc41e` (cherry-pick `-x` ของ upstream `6b9dc54d`) · **Applied:** 2026-10-01

**อาการ:** เรียก `gcli/grok-4.7-xhigh` / `gcli/grok-4.7` (รวมถึงตัวแรกของ combo `9-deep-reasoner`) แล้ว fail ทุกครั้ง
`HTTP 426: Your Grok CLI version (0.2.99) is outdated. Please update to version 1.0.13 or later via 'grok update'`
ใน `usageHistory` ไม่มีแถว `grok-cli` เลยสักแถว เพราะไม่เคยมี request สำเร็จ; connection เองปกติ (token ยังไม่หมดอายุ, `lastError: null`)

**Root cause:** `cli-chat-proxy.grok.com` เริ่มปฏิเสธ client ที่ต่ำกว่า 1.0.13 แต่ 9Router ส่ง identity เองจาก
`GROK_CLI_VERSION = "0.2.99"` ใน `open-sse/config/grokCli.js` (ใช้ใน `x-grok-client-version` และ `User-Agent: grok-shell/<ver>`)
เหมือน LP-014 — **ไม่เกี่ยวกับ grok CLI ที่ติดตั้งในเครื่อง** และรีสตาร์ตเฉยๆ ไม่หาย เพราะเป็นค่าคงที่ที่ compile ไว้

**Upstream:** แก้แล้วใน `6b9dc54d` (2026-10-01) — `GROK_CLI_VERSION` → `1.0.44` → CASE B
แต่ fork ตามหลัง `upstream/master` อยู่ 41 commits จึงเลือก cherry-pick commit เดียวแทน full upgrade (ตามที่ผู้ใช้ตัดสินใจ)

**Files (จาก upstream ทั้งหมด ไม่มีโค้ดเขียนเอง):** `open-sse/config/grokCli.js`, `open-sse/providers/registry/grok-cli.js`,
`src/app/api/providers/[id]/test/testUtils.js`, `src/lib/oauth/providers/grok-cli.js`, `tests/__baseline__/providers-baseline.json`,
`tests/unit/grok-cli-{executor,models,usage}.test.js` — cherry-pick ไม่มี conflict

**Validation (2026-10-01):** `unit/grok-cli-{executor,models,usage}.test.js` 40/40 ผ่าน; `verify-providers.mjs` ส่วน grok-cli ตรงแล้ว
(ยังแดงที่ `codex.headers` ซึ่งเป็นของเดิมตามหมายเหตุใน LP-014 ไม่ใช่ regression)

**Install (2026-10-01):** สำรอง global + SQLite ที่ `/tmp/9router-before-grok426-20261001/` (mode 0700/0600) →
`npm run cli:pack` → ตรวจ tarball ว่ามี `1.0.44` → `npm install --global ./9router-0.5.91.tgz` → ปิดตัวเดิม (รันมือจาก ttys006) →
`launchctl kickstart` → `/api/health` = `{"ok":true}`
⚠️ รีสตาร์ตขณะมี traffic (12 connection) ตามที่ผู้ใช้สั่ง — request ค้างของ session อื่นถูกตัด; terminal ttys006 เปิดตัวเองซ้ำและกลายเป็นตัวที่รันอยู่ (listener PID 10202)
**ยืนยันปลายทาง:** `POST /v1/messages` ด้วย `gcli/grok-4.7-xhigh` และ `gcli/grok-4.7` ได้ **HTTP 200** (เดิม 426) ตอบ `"OK"`;
streaming ได้ Anthropic SSE ครบ (`message_start` → `message_stop`); `usageHistory` มีแถว `grok-cli | ok` แถวแรก

**⚠️ เช็คตอน upgrade รอบหน้า:**
- `6b9dc54d` อยู่ใน upstream แล้ว → ตอน rebase **ให้ drop `c85dc41e`** (git จะเห็นเป็น patch ซ้ำหรือว่าง) ไม่ต้อง re-apply
- ถ้าเจอ 426 อีก วิธีแก้คือ bump `GROK_CLI_VERSION` (ดูเวอร์ชันล่าสุดด้วย `npm view @xai-official/grok version`; ตอนตรวจ = 1.0.46) ไม่ใช่อัปเดต grok CLI ในเครื่อง

## LP-016: `/v1/messages` + `stream:false` บน provider ที่บังคับ stream คืน body รูปแบบ OpenAI (เดิม Bug C)

**Status:** UPSTREAM_FIXED → REMOVED (`65cadf53`, 2026-10-19) · **Commit:** `8f7c6cde` · **Applied:** 2026-10-01 · **Upstream fix:** `1d4335d4` "fix(translator): return Claude messages for forced SSE JSON responses (#4789)" ใน v0.5.104 — ย้าย `openAICompletionToClaudeMessage` ไป `translator/concerns/claudeMessage.js` และเรียกทั้งกิ่ง Responses SSE และ Chat SSE เหมือนแพตช์นี้ · เทส `claude-forced-sse-nonstream.test.js` ของแพตช์ยังเก็บไว้ (เขียวบนโค้ด upstream) · เดิม: decolua/9router#3682, #3199, #3462 → CASE A

**อาการ:** client รูปแบบ Claude (`POST /v1/messages`, `stream:false`) ที่วิ่งไป provider ซึ่งบังคับ stream ฝั่ง upstream
(`grok-cli`, `codex` — executor ตั้ง `body.stream = true`) ได้ `{"object":"chat.completion","choices":[...]}` แทน `{"type":"message","content":[...]}`
→ Anthropic SDK / client non-stream parse ไม่ได้ (Claude Code ไม่โดนเพราะ stream เสมอ); provider ที่ไม่บังคับ stream (เช่น `cc/*`) ปกติ

**Root cause:** เส้น forced-stream ไม่ผ่าน `translateNonStreamingResponse` แต่ไปที่ `handleForcedSSEToJson` (`sseToJsonHandler.js`)
ซึ่งประกอบ SSE กลับเป็น chat.completion แล้วแปลงต่อเฉพาะกรณี `sourceFormat === OPENAI_RESPONSES` — ไม่มีกิ่งสำหรับ `FORMATS.CLAUDE`
จึงคืน chat.completion ดิบให้ client Claude ทั้งทาง Responses SSE (grok-cli/codex) และ chat SSE

**วิธีแก้:**
- ย้าย `openAICompletionToClaudeMessage` (+ `parseToolArguments`) จาก `nonStreamingHandler.js` ไปไฟล์ใหม่ `chatCore/claudeMessageBody.js`
  (แยกไฟล์เพราะ `nonStreamingHandler` import จาก `sseToJsonHandler` อยู่แล้ว — import กลับจะวน) พฤติกรรมเดิมไม่เปลี่ยน
- `sseToJsonHandler.js`: ทั้งกิ่ง Responses และกิ่ง chat SSE ถ้า `sourceFormat === FORMATS.CLAUDE` ให้แปลงด้วย `openAICompletionToClaudeMessage`
  (text / thinking / `tool_use`, `stop_reason` จาก `fromOpenAIFinish`, `usage.input_tokens/output_tokens`); client OpenAI/Responses ได้เหมือนเดิม

**Validation (2026-10-01):** เทสใหม่ `tests/unit/claude-forced-sse-nonstream.test.js` 4/4 (text, function_call→tool_use, OpenAI client ยังได้ chat.completion,
chat SSE tool call→tool_use); เทสที่เกี่ยวข้อง 52/52; full suite fail 97 เท่าเดิมก่อน/หลัง (ไม่มี regression ใหม่); eslint สะอาด

**Install (2026-10-01):** สำรอง global + SQLite ที่ `/tmp/9router-before-lp016-20261001/` (mode 0700/0600) → `npm run cli:pack` →
`npm install --global ./9router-0.5.91.tgz` → ปิดตัวเดิม → `launchctl kickstart`; terminal ttys006 เปิดตัวเองซ้ำอีกครั้ง (listener PID 59215 นิ่ง)
**ยืนยันปลายทาง:** `POST /v1/messages` `stream:false` — `gcli/grok-4.7` และ `cx/gpt-6-astra-low` ได้ `"type":"message"`, `content:[{type:"text",text:"OK"}]`,
`stop_reason:"end_turn"`, usage ครบ; streaming ทั้งสองตัวยังได้ Anthropic SSE ครบ (`message_start` → `message_stop`)

**⚠️ เช็คตอน upgrade รอบหน้า:**
- ดูว่า upstream ปิด #3682/#3199/#3462 หรือเพิ่มกิ่ง `FORMATS.CLAUDE` ใน `handleForcedSSEToJson` แล้วหรือยัง — ถ้าแก้ครบ → UPSTREAM_FIXED, drop `8f7c6cde`
- ถ้า upstream ย้าย/แก้ `openAICompletionToClaudeMessage` ใน `nonStreamingHandler.js` ให้ resolve โดยคง helper ไว้ที่เดียว (ไม่ duplicate)
- รัน `npx vitest run unit/claude-forced-sse-nonstream.test.js` ทุกครั้ง
- ยังไม่ได้แก้ (นอก scope): `antigravity` ตอบ SSE กลับมาแม้ client ส่ง `stream:false`

## LP-017 / LP-018 / LP-019 / LP-020: combo `9-fast-worker` ใช้ `muse/muse-spark-1.3-contributor(max)` แล้ว HTTP 400 (provider `muse` ตรงของ Meta)

**Status:** ACTIVE — v0.5.99: LP-017 MODIFIED, LP-018/LP-019 KEPT, LP-020 **UPSTREAM_FIXED → REMOVED** (`06c1bbdb`, 2026-10-15 — ดู "LP-020 ถอดออก" ด้านล่าง) · **Commits:** `010d2460` (LP-017), `f2d5bba4` (LP-018), `d0da91c0` (LP-013 ขยาย), `db547565` (LP-019), `b528c903` (LP-020), test `dc84b0ab` · **Implemented:** 2026-10-02
**Upstream:** provider `muse` เพิ่งมาใน v0.5.95 (`28809807`); `upstream/master` = v0.5.95 ไม่มี commit แก้, ไม่มี issue ที่ตรง → CASE A

**อาการ:** ใส่ `muse/muse-spark-1.3-contributor(max)` เป็นตัวแรกของ `9-fast-worker` แล้วทุก request ได้
`[400] unknown parameter 'input'` แล้ว combo ตกไป `ag/gemini-3.8-flash-high` เงียบๆ (request ที่ fail ไม่ถูกบันทึกใน `usageHistory`)
เป็นทุก effort (none/low/high/xhigh/max) และทั้ง client แบบ Claude และ OpenAI — ใช้ได้เฉพาะ client แบบ Responses ที่ไม่ใส่ effort

**Root cause — 5 ชั้นซ้อนกัน (แยก commit ตามสาเหตุ):**
1. **LP-017 (URL ผิด):** model ของ muse ประกาศ `supportedFormats: ["openai-responses"]` client Claude/OpenAI จึงไม่ได้ใช้ transport ตาม sourceFormat
   (`useTransport = null`) `chatCore.js` แปลง body เป็น Responses ตาม `modelTargetFormat` แต่ไม่ได้เลือก transport ตาม format นั้น →
   executor ใช้ `baseUrl` default = `/v1/chat/completions` → body `input` ไปลงผิด endpoint
   **แก้:** ถ้า `targetFormat !== defaultFormat` ให้ใช้ `resolveTransport(provider, targetFormat)` กรณี format ตรงกับ default เดิม (ocg kimi/glm, MiniMax) ไม่เปลี่ยน
   — จงใจจำกัดแค่นี้เพราะ executor ใช้ `rt.headers` แทน `config.headers` เมื่อมี runtimeTransport
2. **LP-018 (ฟิลด์ effort ผิด):** pipeline ใส่ `reasoning_effort` top-level เสมอ (แม้ client ส่ง `reasoning.effort` มาถูก) แต่ Meta /v1/responses
   ตอบ `unknown parameter 'reasoning_effort'` — opencode-go/zen มี normalization นี้ให้ Muse อยู่แล้ว แต่ `muse` ใช้ DefaultExecutor
   **แก้:** `open-sse/executors/muse.js` (`MuseExecutor`) ย้ายเป็น `reasoning: { effort, summary: "auto" }` เฉพาะ body ที่มี `input` (Responses) ลงทะเบียนใน `executors/index.js`
   (`hasSpecializedExecutor` ไม่มี caller ใน repo — ไม่มีผลข้างเคียง)
3. **LP-013 ขยาย (schema ลึก):** หลังแก้ 1+2 ยิงตรง Meta ยังได้ `JSON schema exceeds the maximum nesting depth of 10 levels` เมื่อมี tool ซ้อนลึก
   เพราะ cap ของ LP-013 อยู่แค่ใน executor ของ opencode **แก้:** เรียก `capToolSchemasDepth` เดิมใน `MuseExecutor`
4. **LP-019 (max ถูกตัดเป็น xhigh):** muse-spark ไม่มี entry ใน `thinkingLevels.js` จึงได้ชุด openai (`none…xhigh`) → `(max)` ถูก clamp เป็น `xhigh`
   และอาจส่ง `none` ซึ่ง Meta ปฏิเสธ (`Supported values: [minimal, low, medium, high, xhigh, max]` — probe ตรง 2026-10-02)
   **แก้:** เพิ่ม `{ provider: "muse", pattern: "muse-spark*", levels: [minimal…max] }` จำกัดเฉพาะ `muse`
   ⚠️ **opencode-go ไม่ได้แก้:** `ocg/…(max)` ยังถูก clamp เป็น `xhigh` เหมือนเดิม (ยังไม่ได้ทดสอบว่า opencode ส่ง `max` ผ่านไปได้)
5. **LP-020 (non-stream ได้คำตอบว่าง):** พบหลัง deploy รอบแรกจาก request log — translator Responses ใส่ `stream: true` เสมอ
   (`openaiToOpenAIResponsesRequest`) Meta จึงตอบ SSE แม้ client ส่ง `stream:false`; muse ไม่ได้ประกาศ `forceStream` → `handleNonStreamingResponse`
   ส่ง SSE ให้ `parseSSEToOpenAIResponse` (parser ของ chat) ซึ่งไม่รู้จัก event ของ Responses → `chat.completion` ที่ `content: ""`
   และไม่แปลงเป็น Anthropic message ให้ client Claude **แก้:** `forceStream: true` ใน `transport` ของ muse เหมือน codex/grok-cli →
   ใช้ `handleForcedSSEToJson` (มี LP-016 แปลงเป็น `message` ให้ client Claude อยู่แล้ว)
   ⚠️ provider-level: ถ้ามี passthrough model ที่ไปทาง `/chat/completions` ก็จะถูก force stream ด้วย (handleForcedSSEToJson รองรับ chat SSE)

**Validation (2026-10-02):** `tests/unit/muse-direct-responses.test.js` 10/10 (รวม non-stream ของ LP-020; ตอนแรก 8/8) (URL ทั้ง client Claude/OpenAI, effort field, schema depth, levels + `(max)` → `max`,
opencode-go levels ไม่เปลี่ยน) — เทส URL แดงเมื่อไม่มี LP-017; เทส routing ที่เกี่ยวข้อง (minimax, opencode-go/zen, xiaomi-mimo) ผ่าน
(`force-stream-config` แดง 2 = ของเดิมตั้งแต่ v0.5.95); full suite 106 failed **เท่าเดิมทุก assertion** เทียบ merge v0.5.95; eslint ผ่าน
**หมายเหตุเทส:** fixture แบบ Claude ที่เป็น string content ก็เป็น OpenAI ที่ถูกต้องด้วย detectFormat จึงเดาเป็น openai — ต้องส่ง `sourceFormatOverride: "claude"`
แบบที่ route `/v1/messages` จริงทำ (`dc84b0ab`) มิฉะนั้นเทสจะผ่านโดยไม่ได้ทดสอบเส้น Claude จริง
**ยืนยันกับ Meta จริง (ก่อน deploy):** ให้โค้ดที่แก้สร้าง wire body จาก request แบบ Claude Code (`(max)`, stream, tool `Bash` + tool ซ้อน 13 ชั้น)
แล้วยิงตรง `https://api.meta.ai/v1/responses` ด้วย token ของ connection → **HTTP 200**, `effort: "max"`, เรียก tool `Bash`, จบ `response.completed`

**⚠️ เช็คตอน upgrade รอบหน้า:**
- ถ้า upstream แก้ `chatCore.js` ให้เลือก transport ตาม targetFormat เอง → LP-017 = UPSTREAM_FIXED (ดูเงื่อนไข headers ด้วย)
- ถ้า upstream เพิ่ม executor ของ `muse` เอง → รวม LP-018/LP-013 เข้ากับของ upstream ห้ามมี 2 ตัว
- ถ้า upstream เพิ่ม levels ของ muse-spark → LP-019 เทียบกับค่าที่ Meta รับจริงก่อนทิ้ง
- รัน `npx vitest run unit/muse-direct-responses.test.js` เป็น gate
- ถ้า upstream ประกาศ `forceStream` ให้ muse หรือทำให้ non-stream path อ่าน Responses SSE ได้ → LP-020 = UPSTREAM_FIXED

**LP-020 ถอดออก (2026-10-15, `06c1bbdb`):** A/B live กับ `api.meta.ai` ด้วย chatCore + `MuseExecutor` จริง (สลับ `PROVIDERS.muse.forceStream` ในหน่วยความจำ, DB ของเทสแยก)
9 แบบ: client OpenAI (`stream:false` / ไม่ส่ง / `Accept: application/json` / `stream:true`), Claude (`stream:false` / `true` / tool call non-stream),
Responses (`stream:false` / `true`) → เปิดกับปิดได้รูปแบบ + เนื้อหาเท่ากันทุกแบบ (tool call ได้ `tool_use get_weather` ทั้งคู่); ต่างแค่ `Accept: text/event-stream`
ที่ไม่ส่งเมื่อปิด — Meta ยังตอบ SSE เพราะ translator ตั้ง `stream:true`; client Responses `stream:false` ได้ JSON ทั้งคู่ (ผ่าน LP-029 / non-stream handler)
full suite เท่าเดิมทุก assertion (3,703 / 3,503 passed / 101 failed); เทส LP-020 ใน `muse-direct-responses` ยังเก็บไว้ (ตอนนี้ทดสอบเส้นทางของ upstream)
**ข้อสังเกต:** ระหว่าง A/B มี `chat.completion` ว่าง (`finish_reason: in_progress`) 3 ใน ~30 ครั้ง เกิดทั้งเปิดและปิด `forceStream` → ไม่เกี่ยวกับ LP-020 — แก้แล้วเป็น LP-041 (`response.incomplete`)

**Install (2026-10-02):** สำรอง global + SQLite ที่ `/tmp/9router-before-lp017-20261002/` (0700/0600) → `npm run cli:pack` → `npm install --global ./9router-0.5.95.tgz`
→ ปิด launcher ก่อนแล้วค่อยปิด server (รอบก่อนๆ ที่ "terminal เปิดซ้ำเอง" เกิดจากปิด server ลูกก่อน แล้ว `tryRestart` ของ launcher ปลุกตัวใหม่)
→ เปิดใหม่ตามที่ผู้ใช้สั่ง `ENABLE_REQUEST_LOGS=true 9router --tray --skip-update` (nohup, log ไป `/tmp/9router.log`) — deploy 2 รอบ
(รอบแรก LP-017..LP-019 เจอ LP-020 จาก request log, รอบสอง +LP-020) listener 54426 / launcher 54323 `/api/health` = `{"ok":true}`
⚠️ ตัวนี้**ไม่ได้**รันจาก LaunchAgent; request log อยู่ที่ `~/.local/lib/node_modules/9router/app/logs/` (หายเมื่อ reinstall) และ
`1_req_client.json` เก็บ header ของ client ทั้งหมดรวม `x-api-key` / `x-9r-peer-token` แบบ plaintext — ปิด `ENABLE_REQUEST_LOGS` เมื่อดีบักเสร็จ แล้วลบโฟลเดอร์ logs

**Live probe หลัง deploy (ผ่าน 9Router จริง):** `muse/muse-spark-1.3-contributor(max)` และ combo `9-fast-worker` (→ muse ตัวแรก) —
Claude non-stream ได้ `type:"message"` ทั้งข้อความ (`end_turn`) และ `tool_use:Bash`; OpenAI non-stream ได้ `chat.completion` มีข้อความ;
Claude stream + tool ได้ SSE ครบ `message_start`→`message_stop` พร้อม `tool_use` Bash; `usageHistory` บันทึก `muse … ok` cost > 0 ทุกแถว;
request log ยืนยัน wire = `https://api.meta.ai/v1/responses`, `reasoning: {effort: "max", summary: "auto"}`, ไม่มี `reasoning_effort`

**Push (2026-10-02):** `origin/master` (`gftdon/9router`) `d3053f85..2b5bcbac` — 8 commits (LP-017..LP-020 + test `dc84b0ab` + docs) push ปกติ ไม่ force

## LP-021: Claude 400 `Invalid signature in thinking block` ใน session ของ combo ที่เคยตกไปโมเดลอื่น

**Status:** ACTIVE (deploy + ยืนยัน live 2026-10-03) · **Commit:** `2735ef3a` · **Implemented:** 2026-10-02 · **ต่อยอดจาก:** LP-003 (`b35cdcac`)

**พบจาก:** ตรวจ request log หลังเปิด `ENABLE_REQUEST_LOGS` (20:50–21:40, 116 request) — error จริงครั้งเดียว 21:03:41
combo `9-orchestrator` → `cc/claude-opus-5-5(medium)` ได้ `400 invalid_request_error: messages.3.content.0: Invalid \`signature\` in \`thinking\` block`
(session 185 messages; Claude Code ส่งซ้ำ 1 วินาทีต่อมาแล้วผ่าน → เสีย 1 รอบ แต่เกิดซ้ำได้ทุก session แบบเดียวกัน)

**Root cause:** `9-orchestrator` = claude → kimi → gpt-6-astra; เทิร์นที่ kimi/gpt ตอบถูก Claude Code เก็บเป็น thinking block ที่ `signature: ""`
(ใน session นั้นมี 13 block ทั้งหมดเป็น signature ว่าง ที่ messages 3…169) LP-003 เลิกทิ้ง thinking block ทั้งหมดและ "ปล่อยให้ Anthropic ตรวจเอง"
เพื่อไม่ให้ prefix heuristic ทิ้ง signature แบบใหม่ (`CAIS…`) → block ที่ signature ว่างจึงหลุดไป Anthropic ด้วย

**วิธีแก้:** `normalizeClaudePassthrough` step 5 ทิ้งเพิ่มเฉพาะ `thinking` ที่ไม่มี `signature` หรือเป็น `""` และ `redacted_thinking` ที่ไม่มี `data`
(`isUnsignedThinking`) — signature ที่มีค่าใดๆ ยังส่งต่อแบบ opaque ตาม LP-003 ไม่ใช้ prefix heuristic
turn ที่ว่างหลังทิ้งจะถูกขั้นถัดไปของ upstream ลบทั้ง message เหมือนกรณี foreign `server_tool_use`
(ลองใส่ guard "ไม่ให้ turn ว่าง" ในรอบแรกแล้วชน `claude-foreign-server-tool-use` test ของ upstream จึงเอาออก)

**Validation (2026-10-02):** `claude-native-thinking` 12/12 (เพิ่ม 2: ทิ้ง unsigned/คง opaque ตามลำดับ, turn ว่างถูกลบ) — เทสใหม่แดงเมื่อไม่มี fix;
`claude-foreign-server-tool-use` ผ่าน; full suite 106 failed เท่าเดิมทุก assertion; eslint ผ่าน
**Replay request จริง (21:03:41) ผ่านโค้ดใหม่:** thinking block 13 → 0, ไม่มี assistant turn ว่าง, ไม่มี block ไหนอยู่ใน assistant turn ล่าสุด (index 183)

**Install (2026-10-02 23:5x):** สำรอง global (ไม่รวม `app/logs`) + SQLite ที่ `/tmp/9router-before-lp021-20261002/` → `npm install --global ./9router-0.5.95.tgz`
→ ปิด launcher แล้ว server (ตัด 6 connection) → ลบ request log เก่า 820 MB / 459 โฟลเดอร์ (npm install แทนที่โฟลเดอร์ package จึงหายไปด้วย; สำรองใน `/tmp` ไม่มีสำเนา log)
→ ผู้ใช้เปิดใหม่เองที่ ttys006 ด้วย `ENABLE_REQUEST_LOGS=true 9router` (00:00 2026-10-03)

**Live test (2026-10-03):** ขอ thinking จริงจาก `cc/claude-opus-5-5` (ได้ signature 816 ตัวอักษร) แล้วส่งประวัติผสม: thinking `signature:""` (จำลองเทิร์น kimi) + thinking ที่ signed จริง
- **ด้วย UA ของ Claude Code** (`claude-cli/2.1.287`, เส้น passthrough ของ LP-003): request log `4_req_target.json` ยืนยัน wire = `str | text | str | thinking+text | str`
  → block ที่ signature ว่างถูกทิ้ง, signature จริงถูกส่งต่อ **byte-for-byte** — แต่ Anthropic ตอบ **429 `rate_limit_error` ("Error")** ทุกครั้ง (00:02–00:07)
  **สาเหตุของ 429 (แก้ข้อสรุปเดิมที่ว่าเป็น rate limit ของบัญชี — ผิด):** เป็นวิธีทดสอบ ไม่ใช่ LP-021 และไม่ใช่โควตา —
  curl ปลอม UA `claude-cli/…` ทำให้ 9Router มองเป็น Claude Code native passthrough (`isNativePassthrough` ดูแค่ client tool จาก UA) จึง**ไม่ cloak**
  แต่ body ของ curl ไม่มีสิ่งที่ Claude Code จริงส่ง: `system` ที่มี `x-anthropic-billing-header`, `metadata.user_id`, header `x-claude-code-session-id`
  → Anthropic ปฏิเสธ OAuth request ที่ไม่ระบุตัวเป็น Claude Code ด้วย 429 "Error" ทุกขนาด (แม้ `max_tokens: 50` ไม่มี thinking)
  ส่วน request UA curl ที่ผ่าน 200 ถูก cloak ครบ (billing header + metadata + session id) ใน `4_req_target.json`
  ทดสอบ "curl ก็ 429" ช่วง 00:03 ไม่มี log เพราะถูก `modelLock` ของ 9Router ตีกลับก่อนถึง Anthropic
  ผลกระทบต่อ Claude Code จริง: ไม่มี (ส่ง billing header/metadata เอง; claude ผ่าน `9-orchestrator` 37 request ok ในช่วง log 20:50–21:40)
- **ยืนยันด้วย Claude Code จริง (2.1.287, 00:14):** session ใน `/tmp/lp021-cc` เทิร์น 1 `kimi/kimi-k3(max)` → resume เทิร์น 2 `cc/claude-opus-5-5` = 200 ("400")
  แต่ Claude Code **ตัด thinking ของโมเดลอื่นทิ้งเองเมื่อเปลี่ยนชื่อ model** (client body เทิร์น 2 ไม่มี thinking) จึงยังไม่โดน LP-021 —
  bug จริงเกิดเฉพาะเมื่อชื่อ model คงเดิม (combo `9-orchestrator`) แต่ fallback ไปตอบด้วยโมเดลอื่น
  จึง replay request จริงของเทิร์น 2 (header + billing header + metadata ของ Claude Code ครบ) ผ่าน 9Router โดยใส่ thinking ใน assistant turn:
  | variant | ผล |
  |---|---|
  | A: ไม่แก้ (control) | 200, ตอบ "400", `message_stop` |
  | B: thinking `signature: ""` (กรณี 21:03) | **200** — LP-021 ทิ้ง block แล้ว Anthropic รับ ✅ |
  | C: thinking ที่มี signature จริงของ kimi (4,340 ตัวอักษร, ไม่ว่าง) | **400 `Invalid signature in thinking block`** ❌ → LP-022 |

- **ด้วย UA อื่น (curl):** HTTP 200 ตอบถูก ("400") แต่เส้นนี้ 9Router ตัด thinking ของเทิร์นก่อนทิ้งทั้งหมดอยู่แล้ว (พฤติกรรม upstream สำหรับ client ที่ไม่ใช่ Claude Code) จึงไม่ได้ทดสอบ LP-021 จริง
- ⚠️ ทุกครั้งที่ 429, 9Router ตั้ง `modelLock_claude-opus-5-5` ใหม่ (~2 วินาทีถึงนาที) → หยุดยิงทดสอบซ้ำเพื่อไม่ให้ session อื่นโดน lock ต่อ
- **ค้าง:** ยิง request แบบ Claude Code ซ้ำเมื่อ rate limit หาย แล้วต้องได้ 200; หรือดูจาก log ว่า session ยาวของ `9-orchestrator` ไม่เจอ 400 `Invalid signature` อีก

**⚠️ เช็คตอน upgrade รอบหน้า:**
- ถ้า upstream แก้ step 5 ของ `normalizeClaudePassthrough` (กลับไปใช้ `isValidClaudeSignature` หรือ placeholder) ให้ทบทวน LP-003 + LP-021 พร้อมกัน
- ข้อจำกัด: ถ้า assistant turn **ล่าสุด** ของ tool loop มีแต่ thinking ที่ signature ว่าง แล้วเปิด thinking อยู่ Anthropic อาจตอบว่าต้องมี thinking block แทน — ยังไม่เจอใน log

## LP-022: thinking ที่มี signature ของโมเดลอื่น (ไม่ว่าง) ทำให้ Claude 400 — retry โดยตัด thinking

**Status:** ACTIVE · **Commits:** `5c96c99e` (deploy + ยืนยัน live 2026-10-03), `4e8d2f28` (ปรับเงื่อนไขปิด thinking — deploy + ยืนยัน live 2026-10-03) · **Implemented:** 2026-10-03 · **เดิม:** Bug E · **ต่อยอด:** LP-003, LP-021

**อาการ:** combo ชื่อเดิม (เช่น `9-orchestrator` = claude → kimi → …) fallback ไป kimi; kimi ส่ง thinking พร้อม signature ของตัวเอง (ไม่ว่าง) Claude Code เก็บไว้
→ เทิร์นต่อมากลับไป Claude → 400 `Invalid \`signature\` in \`thinking\` block` (replay variant C ใน LP-021) LP-021 ทิ้งได้แค่ signature ว่าง
และ LP-003 ห้ามเดารูปแบบ signature (เคยทิ้ง signature แบบใหม่ของ Claude ผิด)

**วิธีแก้ (ทางเลือก 1 ที่ผู้ใช้เลือก):** ใน `chatCore.js` ถ้า target เป็น Claude และได้ 400 ที่ข้อความตรง `Invalid \`signature\` in \`thinking\` block` เท่านั้น
→ `stripThinkingForSignatureRetry` (`claude.js`) ตัด thinking/redacted_thinking ทุกอันออกจาก assistant turn แล้ว `executor.execute` ซ้ำ **1 ครั้ง**
- ถ้า assistant turn **ล่าสุด** เสีย thinking ไป **และจบด้วย `tool_use` (tool loop ที่ยังเปิดอยู่)** → ปิด `thinking` สำหรับ retry นั้น
  (`4e8d2f28`: เดิม `5c96c99e` ปิดทุกครั้งที่ turn ล่าสุดเสีย thinking แม้จบด้วยข้อความ — เห็นจาก request log ตอนยืนยัน live ว่าปิดโดยไม่จำเป็น) และเอา `context_management.edits` ชนิด `clear_thinking*` ออกด้วย
  (API บังคับให้ turn นั้นขึ้นต้นด้วย thinking ถ้าเปิด thinking; clear_thinking ใช้ไม่ได้ถ้าปิด thinking) — ราคาที่จ่าย: เทิร์นนั้นตอบโดยไม่มี extended thinking
- 400 อื่นไม่ retry; retry ล้มก็คืน error เดิมตามปกติ
- เทส source-scan ของ upstream `opencode-go-session` (`executor.execute({...})` ต้องมี 2 จุด) ปรับเป็น 3 — เจตนาเดิมคือทุก call ต้องส่ง `providerSessionId: sessionSeed` + `clientTool` ซึ่ง call ใหม่ส่งครบ

**Validation (2026-10-03):** `claude-native-thinking` 15/15 (+3: retry ตัด thinking, tool loop ปิด thinking + ตัด clear_thinking, 400 อื่นไม่ retry) — 2 เทส retry แดงเมื่อไม่มี fix;
`opencode-go-session`, `claude-foreign-server-tool-use` ผ่าน; full suite 106 failed เท่าก่อนแก้ทุก assertion (หลังปรับเทส source-scan); eslint ผ่าน
**Install + live (2026-10-03 00:2x):** สำรองที่ `/tmp/9router-before-lp022-20261003/` (ไม่รวม logs) → ติดตั้ง build `5c96c99e` → ปิด launcher/server → ลบ request logs
→ ผู้ใช้เปิดใหม่ที่ ttys006 (`ENABLE_REQUEST_LOGS=true`) → replay request จริงของ Claude Code (`/tmp/lp021-cc`): **A 200, B 200, C 200** (ตอบ "400", `message_stop`)
C: request log `4_req_target.json` = assistant `text` ไม่มี thinking (retry ทำงาน) แต่ `thinking` ถูกปิดทั้งที่ turn ล่าสุดจบด้วยข้อความ → แก้ใน `4e8d2f28`
(full suite 106 เท่าเดิม; เทสเพิ่ม assertion ว่า turn ข้อความยังเปิด thinking + คง `clear_thinking`)
**Deploy `4e8d2f28` (2026-10-03 00:3x):** สำรองที่ `/tmp/9router-before-lp022b-20261003/` (ไม่รวม logs) → ปิด launcher/server ที่ ttys006 (ไม่มี connection ค้าง)
→ ติดตั้ง (request logs เดิมหายไปกับการแทนที่โฟลเดอร์ package) → เปิดใหม่ `ENABLE_REQUEST_LOGS=true 9router --tray --skip-update` แบบ nohup (log `/tmp/9router.log`, **ไม่ได้**รันใน ttys006)
→ replay **A 200, B 200, C 200**; request log ของ C: assistant `text` ไม่มี thinking block และ `thinking: {type: "adaptive"}` **ยังเปิดอยู่** ✅

**⚠️ เช็คตอน upgrade รอบหน้า:** เทียบกับวิธีที่ upstream จัดการ signature ต่างโมเดล; ถ้า upstream เพิ่ม `executor.execute` จุดใหม่ เทส source-scan จะต้องนับใหม่

---

## LP-023: stream Claude→Claude ส่งชื่อ tool ที่ถูก cloak (`calc_ide`) กลับไปให้ client

**Status:** ACTIVE / MODIFIED (v0.5.116) · **Commit:** `0a8e550c` (ปรับใน merge `41393f64`) · **Implemented:** 2026-10-03 · **Upstream:** v0.5.95 ยังไม่แก้ · v0.5.116 `95c9d03e` (#4986) แก้บางส่วน → CASE C
**v0.5.116 audit (2026-11-08):** upstream ส่ง `toolNameMap` เข้า `createPassthroughStreamWithLogger` และเรียก `restoreToolNames` เองแล้ว (ชื่อที่ cloak ไว้ใน map ถูกคืน) · ที่ upstream ยังไม่ทำ: ตัด `_ide` ของชื่อที่**ไม่อยู่ใน map** (เทส "strips the suffix when the map misses the name" แดงบน upstream เปล่า, อีก 2 ข้อผ่าน) → `stream.js` เหลือแค่ `decloakStreamChunk(parsed, toolNameMap)` ต่อจากบล็อก restore ของ upstream เมื่อ map ไม่ว่าง · ตัด import `restoreToolNames` ที่ซ้ำจาก auto-merge

**อาการ (เจอจากทดสอบสลับโมเดลทุกตัวใน combo 2026-10-03):** client รูปแบบ Claude ที่**ไม่ใช่** Claude Code ตัวจริง (curl, tool อื่น) เรียก `cc/...` ด้วย OAuth token แบบ `stream:true` พร้อม tools
→ ได้ `tool_use.name = "calc_ide"` แทน `"calc"`; ส่ง history กลับไปก็ถูก cloak ซ้ำเป็น `calc_ide_ide` (โมเดลบอกเองว่า "เรียกผิดชื่อเป็น calc_ide_ide") — `stream:false` ปกติ
Claude Code ตัวจริง**ไม่โดน** เพราะเข้า native passthrough ที่ไม่ cloak tool

**Root cause:** `translateRequest` cloak ชื่อ tool (`cloakToolsOnOAuth` + `sk-ant-oat`) แม้ source = target = claude
แต่ `buildTransformStream` (`streamingHandler.js`) เลือก `createPassthroughStreamWithLogger` เมื่อไม่ต้อง translate ซึ่ง**ไม่ได้รับ `toolNameMap` และไม่เรียก `translateResponse()`**
→ ทางถอดชื่อที่ upstream ใส่ไว้ใน same-format branch ของ `translateResponse` (`decloakStreamChunk`, #4342) ไม่เคยทำงานบน stream จริง
(เทส upstream `claude-claude-stream-decloak` เรียก `translateResponse` ตรงๆ จึงไม่จับ)

**วิธีแก้:** ส่ง `toolNameMap` เข้า passthrough stream (พารามิเตอร์ท้ายของ `createPassthroughStreamWithLogger`) และเมื่อ map ไม่ว่าง
ใช้ `restoreToolNames(decloakStreamChunk(...))` กับแต่ละ SSE event ตัวเดียวกับ same-format branch — ไม่มี map (native passthrough) = ไม่แตะ จึงไม่ตัด `_ide` ของ tool จริงของผู้ใช้

**Validation (2026-10-03):** เทสใหม่ `tests/unit/claude-passthrough-stream-decloak.test.js` 3 ข้อ (ส่ง SSE ผ่าน stream จริง) — 2 ข้อแดงเมื่อไม่มี fix;
full suite เทียบรายข้อกับก่อนแก้: ไม่มี fail ใหม่ (102 → 100 = 2 ข้อของ LP-023)
**Deploy + live (2026-10-03 00:5x):** สำรองที่ `/tmp/9router-before-lp023-20261003/` (ไม่รวม logs) → ลบ request logs เก่า → ปิด launcher/server (เดิมรันที่ ttys006)
→ ติดตั้ง → เปิด `ENABLE_REQUEST_LOGS=true 9router --tray --skip-update` แบบ nohup (`/tmp/9router.log`)
→ chain สลับทุกโมเดล 10 เทิร์น + chain combo 7 เทิร์น (stream, tool + thinking): ทุกเทิร์น 200, `cc/` คืน `calc` ✅;
request log: `4_req_target` ยังเป็น `calc_ide` (cloak ทำงานตามเดิม) แต่ `7_res_client` ไม่มี `calc_ide` เลย; Claude Code จริง (`9-orchestrator` + Read) ปกติ

**⚠️ เช็คตอน upgrade รอบหน้า:** ถ้า upstream ส่ง `toolNameMap` เข้า passthrough stream หรือเปลี่ยนให้ same-format ไปทาง translate stream → ประเมินเป็น UPSTREAM_FIXED

---

## LP-024: non-stream คืน chat.completion ให้ client Claude/Responses เมื่อ target เป็น Gemini/Antigravity/Claude/Ollama (เดิม Bug D)

**Status:** ACTIVE · **Commit:** `a5027546` · **Implemented:** 2026-10-03 · **Upstream:** ยังไม่แก้ (v0.5.95) — CASE A · **ต่อยอด:** LP-016 (คนละเส้นทาง)

**อาการ:** `POST /v1/messages` + `stream:false` (หรือ SDK ที่ส่ง `Accept: application/json`) ไป `ag/…` หรือ combo ที่ตกไป ag (`9-haiku-level`, `9-browser-task`, `9-content-scoring`, `9-fast-worker`)
→ ได้ `{"object":"chat.completion","choices":[…],"usage":{}}` — ไม่มี `content`/`stop_reason`, tool call อยู่ใน `choices[].message.tool_calls`, `usage` ถูก `filterUsageForFormat(…, claude)` กรองจนว่าง
ไม่กระทบ Claude Code (ใช้ stream) และไม่กระทบสถิติ dashboard (`extractUsageFromResponse` อ่าน body ดิบ)

**Root cause:** `translateNonStreamingResponse` (`nonStreamingHandler.js`) แปลง target → OpenAI แล้ว `return` ทันทีในทุก branch ของ Gemini/Antigravity/Vertex, Claude และ Ollama
ขา OpenAI → client มีแค่กรณี target = OpenAI (Responses / Claude) — request log: `5_res_provider` = Gemini JSON, `7_res_client` = chat.completion

**วิธีแก้:** ย้ายตัวแปลงเดิมเป็น `translateProviderBodyToOpenAI` แล้ว `translateNonStreamingResponse` แปลงต่อเมื่อ target ≠ OpenAI, target ≠ source และผลมี `choices`:
client Claude → `openAICompletionToClaudeMessage` (ตัวเดียวกับ LP-016), client Responses → `openAICompletionToResponses` — client OpenAI เหมือนเดิม
(thinking ของ Gemini กลายเป็น thinking block ไม่มี signature → ถ้าส่งกลับไป Claude ภายหลัง LP-021 ทิ้งให้)

**Validation (2026-10-03):** เทสใหม่ `tests/unit/nonstream-client-format.test.js` 6 ข้อ (ag ข้อความ, ag functionCall + thought, gemini → Responses, ollama → Claude, client OpenAI ไม่เปลี่ยน, ผ่าน `handleNonStreamingResponse` ได้ usage ไม่ว่าง) — 5 ข้อแดงเมื่อไม่มี fix;
full suite เทียบรายข้อ: ไม่มี fail ใหม่
**Deploy + live (2026-10-03 01:2x):** สำรองที่ `/tmp/9router-before-lp024-025-20261003/` (ไม่รวม logs) → ปิด launcher/server (nohup) → ติดตั้ง build `a5027546` (logs เดิมหายไปกับการแทนที่โฟลเดอร์)
→ เปิด `ENABLE_REQUEST_LOGS=true 9router --tray --skip-update` แบบ nohup → `ag/gemini-3.8-flash-high`, `9-haiku-level`, `9-browser-task` non-stream ได้ `type:"message"` + `stop_reason`;
ag + tool ได้ `tool_use` + `stop_reason:"tool_use"`; client `/v1/responses` non-stream ได้ `object:"response"` + `usage`; matrix ทุกโมเดล stream/non-stream 200
(หมายเหตุ: ไม่ใส่ `stream` และไม่ส่ง `Accept: application/json` → upstream ถือเป็น stream (`body.stream !== false`) — SDK จริงส่ง Accept จึงได้ JSON; ไม่ใช่บั๊ก)

**⚠️ เช็คตอน upgrade รอบหน้า:** ถ้า upstream เพิ่มขา OpenAI → client ใน `translateNonStreamingResponse` เอง → UPSTREAM_FIXED

---

## LP-025: Codex ใส่ optional argument ของ tool ครบทุกตัว (Agent `model`/`isolation:"worktree"`, Read `offset/limit` …)

**Status:** ACTIVE / MODIFIED (v0.5.99) · **Commit:** `35f6bbe9` (deploy พร้อม LP-024 ใน build `a5027546`) · **Implemented:** 2026-10-03 · **Upstream:** แก้บางส่วนใน `0dd4d6be` (v0.5.99: เก็บ `strict` ที่ client ระบุ แต่ไม่ตั้ง default) → delta เหลือ "ไม่ระบุ → `false`"
(LP-024 จองไว้ให้ Bug D)

**อาการ (ทดสอบ `9-orchestrator` ที่ย้าย `cx/gpt-6.1-sol-high` ขึ้นเป็นตัวแรก 2026-10-03):** ทุก tool call ของ codex ใส่ optional ครบ
- Agent: `model:"sonnet"/"opus"/"haiku"`, `isolation:"worktree"`, `mode:"default"`, `team_name:""` — `model` ทับ model ที่ agent definition พินไว้ (เทสหนึ่งส่ง `haiku` ให้ fast-worker) และขัด CLAUDE.md; `worktree` ทำให้งานที่แก้ไฟล์ไปอยู่ใน worktree แยก
- Read `offset:0, limit:2000`; Grep `glob:""`, `-B:0`, `-A:0`; playwright `regex:""` — Claude ในเทิร์นเดียวกันส่งแค่ field ที่จำเป็น

**Root cause:** `normalizeCodexTools` (`open-sse/executors/codex.js`) ประกอบ function tool ใหม่โดยไม่มี `strict` (และ request ที่มาจาก Claude ก็ไม่มี `strict` อยู่แล้ว)
→ Codex backend ทำ constrained decoding แบบ strict เมื่อไม่ระบุ → โมเดลต้องเติมทุก key
**ยืนยันด้วยการยิง request ที่ log ไว้ตรงไป `chatgpt.com/backend-api/codex/responses` (tool Agent ของ Claude Code, 3 ครั้งต่อแบบ):**
ไม่มี `strict` → optional 7/7 ทุกครั้ง · `strict:false` → มีแค่ `subagent_type` ทุกครั้ง · `strict:true` → 400 `'required' … including every key in properties`
(ยิงผ่าน `/v1/responses` พร้อม `strict:false` ก็ไม่ช่วย เพราะ executor ตัดทิ้ง)

**วิธีแก้:** ใน `normalizeCodexTools` เก็บค่า `strict` ที่ client ส่งมา (ทั้ง flat และ `function.strict`) ถ้าไม่มีให้ใส่ `strict:false` แบบเดียวกับที่ Codex CLI ส่ง
— namespace/custom/hosted tool ไม่แตะ

**Validation (2026-10-03):** `codex-tool-normalization` +2 เทส (default false, คงค่าที่ client ระบุ) — แดงเมื่อไม่มี fix;
`codex-gpt6-lite` เทส web_search เทียบ shape tool แบบตรงตัว → เพิ่ม `strict:false` ในค่าที่คาด (เจตนาเดิมคือ web_search ยังอยู่);
full suite เทียบรายข้อ: ไม่มี fail ใหม่ (`lists gpt-6.1-sol with Codex capabilities` แดงอยู่ก่อนแล้ว — contextWindow 1,050,000 vs 272,000)

**Live (2026-10-03 01:2x, build `a5027546`):** Claude Code จริง `9-orchestrator` (cx-sol นำ) สั่ง fast-worker + deep-reasoner:
Agent ส่งแค่ `description`, `subagent_type`, `name` (ไม่มี `model`/`isolation`/`mode`/`team_name`), Read ส่งแค่ `file_path` (ใส่ `offset/limit` เฉพาะตอนต้องการจริง),
`4_req_target` ทุก request มี `strict:false`; คำตอบ subagent ถูก (chatCore มี `.js` 5 ไฟล์); ไม่มี worktree ค้าง

**⚠️ เช็คตอน upgrade รอบหน้า:** ถ้า upstream เริ่มส่ง `strict` เองใน codex executor หรือ translator → เทียบแล้วประเมิน UPSTREAM_FIXED

---

## LP-026: Gemini/Antigravity ส่ง `reason` ให้ tool ที่ไม่มี parameter → Claude Code `InputValidationError` (เดิม Bug A)

**Status:** ACTIVE · **Commit:** `09c1e5a9` · **Implemented:** 2026-10-03 · **Upstream:** ยังไม่แก้ (v0.5.95; placeholder มาจาก `e3e3e235` "fill empty tool schemas after $ref strip") — CASE A

**อาการ (ยืนยันก่อนแก้ 2026-10-03):** Claude Code จริง `--model 9-haiku-level` (ตอบโดย `gemini-3.8-flash`) สั่งเรียก `TaskList` →
6/7 ครั้งได้ `TaskList {"reason": "ตรวจสอบรายการงาน…"}` → `InputValidationError: TaskList failed … An unexpected parameter \`reason\` was provided`;
ยิง API ตรงด้วย tool schema ว่าง (`TaskList`, `Ping`): ag/`9-haiku-level` ใส่ `reason` ทั้ง stream/non-stream; grok/codex ส่ง `{}` ปกติ
กระทบ tool ไม่มี parameter (`TaskList`, `EnterPlanMode`, `CronList` …) เฉพาะเส้นทาง Gemini/Antigravity/Vertex — combo `9-haiku-level`, `9-browser-task`, ตอน `9-fast-worker`/`9-content-scoring` ตกไป ag

**Root cause:** `cleanJSONSchemaForAntigravity` → `addPlaceholders` เติม `properties.reason` + `required:["reason"]` ให้ object schema ที่ว่าง (Vertex/Antigravity ไม่รับ properties ว่าง)
→ โมเดลเห็นว่า required จึงส่งมาแทบทุกครั้ง และฝั่ง response ไม่มีใครตัดออก

**วิธีแก้:**
- placeholder ย้ายไป `translator/concerns/schemaPlaceholder.js` และ**ไม่ใส่ `required`** (ยังคง property ไว้ให้ Gemini รับ schema) — ทั้งใน cleaner และ fallback ของ `AntigravityExecutor`
- ตัด `reason` ออกจาก argument ของ functionCall ที่แปลงกลับ **เฉพาะตำแหน่งที่ schema เดิมของ client ไม่มี properties** (จุดเดียวกับที่ cleaner เติม; รองรับ object ซ้อน/`items`)
  — stream: `gemini-to-openai.js` อ่าน `state.clientToolSchemas` (สร้างจาก `body.tools` ใน `createSSEStream`); non-stream: `translateNonStreamingResponse(…, clientToolSchemas)`
- tool ที่มี `reason` เป็น parameter จริง หรือ tool ที่ไม่รู้จัก → ไม่แตะ

**Validation (2026-10-03):** `tests/unit/gemini-schema-placeholder-strip.test.js` 5 ข้อ (cleaner ไม่ required, strip เฉพาะ schema ว่าง/ซ้อน, non-stream, stream, tool ไม่รู้จัก) — 3 ข้อที่แตะ wiring แดงเมื่อไม่มี fix;
full suite เทียบรายข้อ: ไม่มี fail ใหม่ (pass +5); eslint ผ่าน
**Deploy + live (2026-10-03 01:5x):** สำรองที่ `/tmp/9router-before-lp026-20261003/` → ปิด server ที่ผู้ใช้เปิดใน ttys006 (ไม่มี request logs) → ติดตั้ง build `09c1e5a9`
→ เปิด `9router --tray --skip-update` แบบ nohup (logs ปิด) → API: ag/`9-haiku-level` stream+non-stream ได้ `TaskList {}`, `Ping {}`, `Note {"reason":"test"}` (reason จริงยังอยู่);
Claude Code จริง `9-haiku-level` เรียก `TaskList` 3/3 ได้ `{}` → `No tasks found` ไม่มี error

**⚠️ เช็คตอน upgrade รอบหน้า:** ถ้า upstream เปลี่ยน placeholder (ชื่อ/required) หรือเพิ่มการ strip เอง → เทียบ `addPlaceholders` แล้วประเมิน UPSTREAM_FIXED

---

## LP-027: `ocg/muse-spark…(max)` ถูกตัดเหลือ xhigh

**Status:** ACTIVE · **Commit:** `d58788ff` · **Implemented:** 2026-10-03 · **ต่อยอด:** LP-019 (ตัวเดียวกันบน provider `muse` ตรง)

**Root cause:** `getThinkingLevels("opencode-go", "muse-spark-…")` ไม่ตรงกฎ `{ provider: "muse", pattern: "muse-spark*" }` ของ LP-019 จึงตกไปใช้ค่ากลาง `openai`
(`none…xhigh` ไม่มี `max`) → `thinkingUnified.js` clamp `(max)` เป็น `xhigh` ก่อนส่งออก

**Probe ตรง `https://opencode.ai/zen/go/v1/responses` (2026-10-03, header `x-opencode-session` + UA `opencode/1.18.31` แบบ executor):**
`xhigh` 2/2 completed · `max` 3/5 completed (echo `"effort":"max"`, ตอบถูก, 3–41 s), 2/5 = 503 `service_overloaded` (ชั่วคราว; request ที่ไม่ใส่ effort ก็เคยได้ 504)
· `bogus` → 400 `expected one of none, minimal, low, medium, high, xhigh, max` · `none` → 400 `'none' is not supported for model 'muse-spark-1.3-contributor'`

**วิธีแก้:** เพิ่ม `{ provider: "opencode-go", pattern: "muse-spark*", levels: ["minimal", "low", "medium", "high", "xhigh", "max"] }`

**Validation:** `muse-direct-responses` — เทสของ LP-019 ที่ยืนยันว่า opencode-go "unchanged" เปลี่ยนเป็นชุด minimal…max + เทส wire ใหม่ `ocg (max)` → `/zen/go/v1/responses` `reasoning.effort:"max"`
(2 ข้อแดงเมื่อไม่มี fix); full suite เทียบรายข้อ: ไม่มี fail ใหม่
**Deploy + live (2026-10-03 02:0x):** สำรองที่ `/tmp/9router-before-lp027-20261003/` → ปิด server ที่ผู้ใช้เปิดใน ttys006 → ติดตั้ง build `d58788ff` → nohup (logs ปิด)
→ `/v1/responses` stream `ocg/muse-spark-1.3-contributor(max)`: `response.completed` echo `reasoning:{effort:"max"}` ✅; `/v1/messages` `(max)` และ `(xhigh)` 200 ตอบถูก

**⚠️ เช็คตอน upgrade รอบหน้า:** ถ้า upstream เพิ่มระดับ muse-spark ของ opencode-go เอง → UPSTREAM_FIXED

---

## LP-028 / LP-029 / LP-030: client `/v1/responses` (Codex CLI / Responses SDK) บน muse และ ocg

**Status:** ACTIVE — v0.5.99: LP-028/LP-029 KEPT, LP-030 MODIFIED (เหลือ source ตระกูล Gemini) · **Commits:** `df7999a5` (LP-028), `6a389c60` (LP-029), `cb1a19d1` (LP-030) · **Implemented:** 2026-10-03 · พบตอนยืนยัน LP-027
ไม่กระทบ Claude Code (`/v1/messages`) — เฉพาะ client ที่ใช้ `/v1/responses`

**LP-028 — `muse/…(effort)` → 400 `unknown parameter \`reasoning_effort\``:** `MuseExecutor` (LP-018) ย้าย `reasoning_effort` → `reasoning.effort` เฉพาะเมื่อ `input` เป็น array
แต่ Responses API รับ `input` เป็น string ได้ → ข้ามไป → Meta 400 · **แก้:** เงื่อนไขเป็น "มี `input`" · เทส: Responses client `input` string + `(max)` → `reasoning.effort:"max"`

**LP-029 — `muse/…` non-stream ได้ JSON แต่ content-type เป็น SSE:** body รูปแบบเดียวกับ upstream (Responses → Responses) ไม่ผ่าน translator จึงคง `stream:false`
→ Meta ตอบ JSON → `handleForcedSSEToJson` คืน null (ไม่ใช่ SSE) → chatCore ตกไปทาง streaming (เพราะ `forceStream` ทำให้ `stream=true`) แล้วห่อ JSON ด้วย header SSE
**แก้:** ถ้า forced-SSE handler ไม่รับ ให้ใช้ `handleNonStreamingResponse` · เทส: upstream JSON → client ได้ `application/json` `object:"response"`

**LP-030 — `ocg/` model ที่รับเฉพาะ Responses (muse-spark, gpt-6-luna, grok-4.x) non-stream ได้ chat.completion ว่าง:** `OpenCodeGoExecutor` บังคับ `stream:true` ไป upstream
→ ได้ Responses SSE → `handleNonStreamingResponse` ใช้ parser SSE ของ chat อ่านไม่ออก → ว่าง (ทั้ง client Responses, Claude และ OpenAI)
**แก้:** ใน chatCore ถ้า `!stream` + upstream เป็น SSE + `providerResponseFormat === openai-responses` → `handleForcedSSEToJson` (มีตัวแปลง Responses SSE → ทุก client format อยู่แล้ว)
· เทสใหม่ `tests/unit/opencode-go-responses-nonstream.test.js` 3 ข้อ (Responses/Claude/OpenAI client) — แดงทั้ง 3 เมื่อไม่มี fix

**Validation (2026-10-03):** full suite เทียบรายข้อ: ไม่มี fail ใหม่ (pass +5); eslint ผ่าน
**Deploy + live (2026-10-03 02:2x):** สำรองที่ `/tmp/9router-before-lp028-030-20261003/` → ติดตั้ง build `cb1a19d1` → nohup (logs ปิด) → `/v1/responses`:
`muse/…(max)` non-stream `application/json` `object:"response"` echo `effort:"max"` ✅ / stream ✅; `muse/…` non-stream JSON ✅; `ocg/muse-spark…(max)` non-stream ได้ข้อความ ✅ / stream echo `max` ✅;
`cx/gpt-6.1-sol-high` ปกติ; `/v1/messages` ของ `ocg/` และ `muse/` stream + non-stream 200 ตอบถูก
`ocg/gpt-6-luna` บางครั้งยังว่าง — **ไม่ใช่ปัญหาของ patch นี้:** ยิงตรง OpenCode Go 3/6 ครั้งได้ HTTP 200 แล้ว `event: error` `rate_limit_exceeded` (Azure westus3) ทันทีหลัง `response.created` → แก้ฝั่งเราใน LP-031

**⚠️ เช็คตอน upgrade รอบหน้า:** ถ้า upstream แก้ทาง forceStream/Responses non-stream ใน chatCore เอง → เทียบแล้วประเมินทีละตัว

---

## LP-031: error กลาง stream ของ Responses upstream → client non-stream ได้ 200 ว่าง

**Status:** ACTIVE · **Commit:** `baedc557` · **Implemented:** 2026-10-03 · ต่อจากข้อสังเกตตอนยืนยัน LP-030

**อาการ:** `ocg/gpt-6-luna` แบบ non-stream บางครั้งได้ HTTP 200 `status:"in_progress"` `output:[]` usage 0
**Root cause:** OpenCode Go ตอบ HTTP 200 แล้วส่ง `event: error` `{"type":"too_many_requests","code":"rate_limit_exceeded",…}` (Azure token rate limit) ทันทีหลัง `response.created`
`convertResponsesStreamToJson` ไม่รู้จัก event `error` (และทิ้ง `response.error` ของ `response.failed`) → `handleForcedSSEToJson` ตอบ success → chat.js ไม่เรียก `markAccountUnavailable` → combo ไม่ fallback
**แก้:** converter เก็บ error จาก `error` / `response.failed` (status `failed` + `error`); handler คืน `createErrorResult` — status จาก `error.status` ถ้ามี (400–599),
`rate_limit` / `too_many_requests` → 429, อื่นๆ → 502 · ใช้กับทุก client format (Responses/Claude/OpenAI) และทุก provider ที่ผ่าน Responses SSE→JSON (codex, muse, grok, ocg)
**ขอบเขต:** เฉพาะ client non-stream — client ที่ stream ยังได้ event error ตามที่ upstream ส่ง (ไม่ได้แตะ)

**Tests:** `tests/unit/opencode-go-responses-nonstream.test.js` +2 (rate-limit `error` → 429 ทั้ง 3 client format; `response.failed` → 502) — แดงทั้ง 2 เมื่อไม่มี fix
**Validation (2026-10-03):** full suite เทียบรายข้อ: ไม่มี fail ใหม่ (100 fail เท่าเดิม, pass +2); eslint ผ่าน
**Deploy + live (2026-10-03 02:18):** สำรองที่ `/tmp/9router-before-lp031-20261003/` → ติดตั้ง build `baedc557` → nohup (logs ปิด) → `/v1/responses` `ocg/gpt-6-luna` 6 ครั้ง:
3 ครั้งแรก 200 `completed` ตอบถูก; ครั้งที่ 4 upstream rate limit → ได้ error (account loop ล็อก `modelLock_gpt-6-luna` 2 วิ backoff 1 → client ได้ 503 "all accounts unavailable");
ครั้ง 5–6 ได้ 503 ระหว่าง cooldown — ไม่มี 200 ว่างอีก

**⚠️ เช็คตอน upgrade รอบหน้า:** ถ้า upstream เพิ่มการจัดการ `error` event ใน `streamToJsonConverter.js` / `sseToJsonHandler.js` เอง → เทียบแล้วตัด patch

---

## LP-032: Session-aware usage — แท็บ Usage › Sessions

**Status:** ACTIVE · **Commit:** `79698992` · **Implemented:** 2026-10-03 · ฟีเจอร์ (ไม่ใช่ bug fix) ตามที่ผู้ใช้ขอ

**เหตุผล:** อยากดูว่า session หนึ่ง (Claude Code main agent + subagent) ใช้ token in/out/cache, ค่าใช้จ่ายแยกตาม model, เวลาที่แต่ละ model ใช้ และเวลารวมของ session เท่าไหร่
ข้อมูลมีเกือบครบอยู่แล้วใน `usageHistory` ขาดแค่ Session ID — และ `extractClientSessionId` (`open-sse/utils/sessionManager.js`) อ่าน session ของ client ได้อยู่แล้ว (ใช้ทำ prompt-cache / สี log) แต่ไม่เคยถูกบันทึก

**แก้:**
- `sessionManager.js` export `extractClientSessionId` — ใช้**เฉพาะ id ที่ client ส่งมา** (`claude:<uuid>` จาก `x-claude-code-session-id` / `metadata.user_id`, Antigravity, `x-session-id`, Codex `prompt_cache_key`/`session_id` ฯลฯ) ไม่ใช้ synthetic fallback (assistant-text hash / per-connection) เพราะจะสร้าง session ปลอม
- `chatCore.js` คำนวณ `usageSessionId` ครั้งเดียว + ใส่ `usageSessionId`, `clientTool` ลง `sharedCtx` → handler ทั้ง 3 (`nonStreaming`, `streaming`, `sseToJson`) ส่ง `sessionId`, `clientTool`, `latency` เข้า `saveUsageStats`
- `usageRepo.saveRequestUsage` เขียนคอลัมน์ใหม่ `usageHistory.sessionId` + `meta` = `{latencyMs, ttftMs, clientTool}` (เดิม `{}` ทุกแถว) — dedup query ไม่เปลี่ยน
- `schema.js`: `sessionId TEXT` + `idx_uh_session(sessionId, timestamp)` (additive ผ่าน `syncSchemaFromTables`) · `SCHEMA_VERSION` 1 → 2 (ได้ backup อัตโนมัติ 1 ครั้งก่อนเพิ่มคอลัมน์)
- ไฟล์ใหม่: `src/lib/usage/sessionUsage.js` (`listSessions` / `getSessionBreakdown`), `src/app/api/usage/sessions/route.js`, `usage/components/SessionsTab.js` + tab entry ใน `usage/page.js`
- เวลาเริ่ม session = `min(timestamp − latencyMs)` เพราะ row ถูก stamp ตอน request **จบ** · "Model time" = ผลรวม latency (ซ้อนกันได้ถ้า subagent รันขนาน จึงอาจเกิน duration)
- ไม่แตะ `requestDetails` / แท็บ Details เลย (`usageHistory` ไม่มีเพดาน 1000 แถว → session ยาวก็ครบ)

**ความปลอดภัย:** `/api/usage/sessions` ไม่อยู่ใน `PUBLIC_API_PATHS` → `dashboardGuard` บังคับ login (ทดสอบแล้วได้ 401 ตอนไม่ login) · คืนเฉพาะยอดรวม ไม่มี prompt/response · SQL แบบ parameterized · `sessionId` cap 256 ตัว, `pageSize` 1–100, วันที่ต้อง parse ได้ · session id เป็นตัวระบุ ไม่ใช่ credential

**ข้อจำกัด:** แถวเก่าก่อน LP-032 มี `sessionId = NULL` → ไม่แสดงในแท็บ (ไม่ backfill) · request ที่ client ไม่ส่ง session id ก็ไม่แสดง (ยังอยู่ใน Overview/Details ตามเดิม)

**Tests:** `tests/unit/usage-session.test.js` 10 ข้อ — `extractClientSessionId` (header, `metadata.user_id` ทั้ง 2 รูปแบบ, ไม่มี id → null) + การรวมยอดต่อ session/ต่อ model, เวลาเริ่ม/wall-clock, กรองช่วงวันที่, ไม่รวมแถว NULL — รันทั้ง driver default (better-sqlite3) และ **sql.js** (ยืนยันว่า `json_extract` ใช้ได้)
**Validation (2026-10-03):** full suite เทียบรายข้อกับรันแบบ stash: ไม่มี fail ใหม่ (100 fail เท่าเดิม, pass +10) · eslint ผ่าน · `npm run build` ผ่าน
**E2E (2026-10-03):** build นี้รันแยกที่ port 20199 + `DATA_DIR` ว่างใน tmp (ไม่แตะ DB จริง) ต่อ upstream เป็น `anthropic-compatible` → gateway จริง `:20128` (ไม่ copy OAuth token)
→ `claude -p` main `9-haiku-level` สั่ง subagent `9-fast-worker` → 3 rows ได้ `claude:1a90c1c6-…` **id เดียวกันทั้ง main และ subagent** · แท็บ Sessions แสดง 1 session / 3 requests / 2 models / duration 10.9s / model time 11.1s, Detail แยก 2 model + Total ตรงกับ DB
(cost เป็น $0 ในการทดสอบนี้เพราะชื่อ combo บน instance ทดสอบไม่มีราคา — ค่า cost มาจาก `calculateCost` เดิมตอนบันทึก)
**Install (2026-10-03 11:13):** สำรอง global + SQLite (`.backup`, integrity ok, 228,322 rows ใน `usageHistory`) ที่ `/tmp/9router-before-lp032-20261003/` (0700/0600) → `npm run cli:pack` (ตรวจ tarball ว่ามี `idx_uh_session`, `usageSessionId`, `/api/usage/sessions`) →
ตรวจว่าไม่มี connection ค้าง → ปิดตัวเดิม (SIGTERM, ไม่ respawn) → `npm install --global ./9router-0.5.95.tgz` → **ยังไม่ start (ผู้ใช้ start เอง)**
ตอน start ครั้งแรก: `syncSchemaFromTables` จะเพิ่มคอลัมน์ `sessionId` + index และ `SCHEMA_VERSION` 2 จะทำ backup อัตโนมัติ 1 ครั้งก่อน
ยืนยันหลัง start: `curl --fail http://127.0.0.1:20128/api/health` → ใช้ Claude Code ผ่าน gateway สักครู่ → แท็บ Usage › Sessions ต้องขึ้น session `claude:<uuid>` ที่มี cost > 0
Rollback: `npm install --global` ทับด้วยของใน backup (แตก `global-9router.tgz` กลับไปที่ `~/.local/lib/node_modules/`) — คอลัมน์ที่เพิ่มไม่ต้องลบ (upstream ไม่อ่าน)

**⚠️ เช็คตอน upgrade รอบหน้า:** ไฟล์ upstream ที่แตะ (แก้ 1–3 บรรทัด/ไฟล์): `chatCore.js` (churn สูงสุด), handler ทั้ง 3, `requestDetail.js` (`saveUsageStats`), `usageRepo.js` (INSERT), `schema.js`, `sessionManager.js` (export), `usage/page.js` (tab)
ถ้า conflict: ให้ upstream ชนะแล้วใส่การส่ง `sessionId/clientTool/latency` กลับ · ถ้า upstream `SCHEMA_VERSION` ขยับเอง ให้ใช้ค่าที่สูงกว่า +1 · ถ้า upstream ทำ session tracking เองให้เทียบแล้วพิจารณา UPSTREAM_FIXED
ตรวจเร็วหลัง upgrade: `cd tests && npx vitest run unit/usage-session.test.js`
**ค้าง:** ขนาด `usageHistory` โตไม่มีเพดาน → ดู "TODO (ต่อจาก LP-032)" ในหัวข้อ Patch ที่ยังไม่ได้แก้
**ปรับ UI (`a4a1c08e`, 2026-10-03):** Drawer Session Details กว้าง 75% ของจอ (`width="full"` + `sm:max-w-[75vw]`; มือถือเต็มจอ) — วัดจริง 1500px→1125px, 1920px→1440px, 390px→390px · แก้เฉพาะ `SessionsTab.js` (deploy 2026-10-03 11:34)
**จำกัดช่วงข้อมูลที่รวมยอด (`4d4150ce`, 2026-10-03):** `usageHistory` ไม่มีการลบข้อมูลเก่า (upstream ไม่มี retention) → query รวมยอดเดิม GROUP BY ทั้งตารางทุกครั้งที่เปิดหน้า
วัดบนสำเนา DB ที่ใส่ sessionId ทุกแถว (228K แถว/11 สัปดาห์): 0.28 วิ → คาดราว 3 วิ/query ที่ 1 ปี (หน้า list รัน 2 query)
แก้: `sessionUsage.js` หา session ที่มี request ในช่วงวันที่ผ่าน `idx_uh_ts` ก่อน (`sessionId IN (subquery)`) แล้วรวมยอดเฉพาะ session เหล่านั้น — ยังนับเต็มทั้ง session ·
`SessionsTab.js` ตั้งค่าเริ่มต้น Start Date = 30 วันล่าสุด (ปุ่มเปลี่ยนเป็น "Reset to last 30 days"; ลบ Start Date เองเพื่อดูทั้งหมด)
ความหมายเปลี่ยนเล็กน้อย: session ที่คร่อมช่วงแต่**ไม่มี request อยู่ในช่วงเลย** ไม่ถูกนับแล้ว (ตรงกับ comment เดิม "any of its requests falls inside the range")
Tests +1 (×2 driver) — แดงกับโค้ดเดิม · eslint + build ผ่าน · query plan: `idx_uh_ts` (subquery) + covering `idx_uh_session` · deploy 2026-10-03 20:22 พร้อม LP-034

---

## LP-033: แท็บ Usage (Overview/Details/Sessions) กดไม่ได้ เมื่อโหลดหน้าด้วย `?tab=`

**Status:** ACTIVE · **Commit:** `f356ce30` · **Implemented:** 2026-10-03 · พบหลัง deploy LP-032 (ผู้ใช้กด Overview/Sessions แล้วไม่เกิดอะไร)

**อาการ:** เปิด `/dashboard/usage?tab=details` ตรงๆ (refresh / bookmark / วาง URL) → กดแท็บไหนก็ไม่เปลี่ยน · ถ้าเข้าจาก sidebar หรือ `/dashboard/usage` ที่ไม่มี query จะกดได้ปกติ
**Root cause:** หน้า usage เป็น static prerender (`○`) — เมื่อ hard-load พร้อม `?tab=` แล้วเรียก `router.push` ไป pathname เดิมแต่ query ต่าง Next ไม่ยิง navigation เลย (ไม่มี RSC request, URL ไม่เปลี่ยน; hydrate ปกติ, onClick มี)
**ไม่ใช่ regression จาก LP-032:** รัน build ก่อน LP-032 (จาก backup `/tmp/9router-before-lp032-20261003/`) ได้อาการเดียวกันเป๊ะ → เป็นพฤติกรรม upstream
**แก้:** `usage/page.js` `handleTabChange` ใช้ `window.history.pushState` แทน `router.push` (Next sync `useSearchParams` กับ History API) — ถอด `useRouter` ที่ไม่ใช้แล้ว
**Validation (2026-10-03):** headless Chromium: hard-load 4 แบบ (`/dashboard/usage`, `?tab=details|sessions|overview`) × กด Sessions→Overview→Details→Sessions + ปุ่ม Back → ผ่านทั้งหมด (ก่อนแก้ 3/4 แบบค้าง) · eslint + build ผ่าน

**Deploy (2026-10-03 11:34):** สำรองที่ `/tmp/9router-before-lp033-20261003/` (global + SQLite, integrity ok) → `cli:pack` (ตรวจ tarball มี `history.pushState` + `max-w-[75vw]`) → รอ connection ค้าง = 0 → ปิดตัวเดิม → `npm install --global` → `launchctl kickstart gui/$(id -u)/com.9router.autostart`
→ `/api/health` 200, instance เดียว, `/api/usage/sessions` ไม่ login = 401 · หลัง restart มี row ใหม่ของ Claude Code ที่มี `sessionId` + cost เข้ามาทันที (LP-032 live: 2 sessions / 12 rows ตอนตรวจ)

**⚠️ เช็คตอน upgrade รอบหน้า:** ถ้า upstream แก้ `usage/page.js` (เช่นเปลี่ยนเป็น dynamic หรือ Link) ให้ทดสอบ hard-load `?tab=details` แล้วกดแท็บ — ถ้าใช้ได้โดยไม่มี patch → UPSTREAM_FIXED

---

## LP-034: server console log ของ gateway ที่รันจริงหายหมด → เปิด `--log` ใน LaunchAgent + หมุน log

**Status:** ACTIVE · **Commit:** — (ตั้งค่าเครื่อง นอก repo ไม่มีโค้ด 9router เปลี่ยน) · **Implemented:** 2026-10-03 · **Type:** ops/config

**อาการ:** fast-worker ใน session MaeModAI (`claude:00ca4929…`) ใช้ `muse/muse-spark-1.3-contributor(max)` แล้วเจอ "Failed to convert streaming response to JSON" → combo ตกไป `ag/gemini-3.8-flash-high` (10:32 UTC) และ `glm/glm-5.3(max)` (10:44 UTC)
แต่หาสาเหตุจริงไม่ได้ เพราะไม่มี log ที่ไหนเก็บ error นี้ไว้เลย
**Root cause (ของการไม่มี log):**
- `cli.js` spawn server ด้วย `stdio: showLog ? "inherit" : ["ignore","ignore","pipe"]` (`cli/cli.js` ~บรรทัด 630) → ไม่ใส่ `--log` = stdout ถูกทิ้ง, stderr เก็บแค่ใน memory (`crashLog`)
- `/tmp/9router.log` ที่ plist ชี้ไว้จึงมีแค่ banner ของ launcher, `/tmp/9router.error.log` ว่าง
- `requestDetails` บันทึกเฉพาะเมื่อเปิด observability (`requestDetailsRepo.js:145`) และ catch ของ SSE→JSON (`sseToJsonHandler.js:309/390`) มีแค่ `console.error` ไม่ได้ `saveRequestDetail`
- `usageHistory` เก็บเฉพาะ request ที่สำเร็จ
**แก้ (ไม่แตะโค้ด):**
- `~/Library/LaunchAgents/com.9router.autostart.plist`: เพิ่ม `--log` ใน `ProgramArguments`; `StandardOutPath` → `~/.9router/logs/server.log`, `StandardErrorPath` → `~/.9router/logs/server.error.log` (เดิม `/tmp/…` หายตอนรีบูต)
- `~/.9router/bin/rotate-logs.sh` + LaunchAgent `com.9router.logrotate` (ทุก 3600 วิ): ไฟล์เกิน 50 MB → gzip เป็น `.1.gz` เก็บ 5 ชุด แล้ว truncate ไฟล์เดิม
  ใช้ copy-truncate เพราะ launchd เปิดไฟล์ค้างไว้แบบ append — ถ้า rename ไฟล์ launchd จะเขียนต่อลงไฟล์เก่า
- สำรอง plist เดิม: `~/.9router/com.9router.autostart.plist.bak-20261003`
**Validation (2026-10-03):** `plutil -lint` ผ่านทั้ง 2 plist · ทดสอบสคริปต์ใน sandbox ด้วย writer แบบ `>>` ที่เปิดไฟล์ค้าง: หมุนแล้วไม่มีบรรทัดหาย ไม่มี null byte, writer เขียนต่อหลัง truncate ได้ · `com.9router.logrotate` โหลดแล้ว (run interval 3600) · gateway ตัวที่รันอยู่ไม่ถูกแตะ (pid เดิม)
**ยังไม่ apply กับ gateway ที่รันอยู่** — launchd อ่าน plist ใหม่เฉพาะตอนโหลด job ใหม่ (`kickstart` อย่างเดียวไม่พอ) และการ reload จะตัด request ที่วิ่งอยู่ → ผู้ใช้ขอให้รองานค้างเสร็จก่อน:
```bash
launchctl bootout gui/$(id -u)/com.9router.autostart; sleep 2; launchctl bootstrap gui/$(id -u) ~/Library/LaunchAgents/com.9router.autostart.plist
```
ยืนยันหลัง reload: `launchctl print gui/$(id -u)/com.9router.autostart | grep "stdout path"` ต้องเป็น `~/.9router/logs/server.log` และ `tail -f ~/.9router/logs/server.log` ต้องเห็นบรรทัด request
**Apply + live (2026-10-03 20:22):** รองานค้างเสร็จตามที่ผู้ใช้สั่ง → `cli:pack` (`4766c640`) → สำรองที่ `/tmp/9router-before-lp034-20261003/` (global + SQLite, integrity ok, 229,010 rows)
→ ไม่มี Claude Code ต่อค้าง (เหลือแท็บ dashboard + dev server ai-business-os-fable) → `bootout` (ทั้ง 2 process ออก, port ว่าง) → `npm install --global` → `bootstrap`
→ `/api/health` 200, instance เดียว, `/api/usage/sessions` ไม่ login = 401 · `launchctl print`: args มี `--log`, stdout = `~/.9router/logs/server.log`
→ ยิง `9-haiku-level` 1 ครั้ง: log มีบรรทัด `[COMBO] Trying model 1/3` / `succeeded` / `DONE 1993ms` และ usage row มี `sessionId` + latency
Rollback: `cp ~/.9router/com.9router.autostart.plist.bak-20261003 ~/Library/LaunchAgents/com.9router.autostart.plist` แล้ว bootout/bootstrap · ถอดตัวหมุน log: `launchctl bootout gui/$(id -u)/com.9router.logrotate` + ลบ plist/สคริปต์

**ความปลอดภัย:** log อยู่ใน home ของผู้ใช้ (ไม่ใช่ `/tmp` ที่ทุก user อ่านได้) · console log ของ server เป็นบรรทัดสรุป request/error — ไม่ใช่ request log เต็ม (`ENABLE_REQUEST_LOGS` ยังปิด ไม่มี `x-api-key`)
แต่บรรทัด request มีอีเมลบัญชี upstream (`ACC:…`) และข้อความ error จาก upstream อาจมีเนื้อหาบางส่วนของ prompt → อย่าแชร์ไฟล์ log ทั้งไฟล์ออกไปข้างนอก

**⚠️ เช็คตอน upgrade / เปลี่ยนเครื่อง:**
- **เมนู tray "Enable Auto-start"** (`cli/src/cli/tray/autostart.js` `enableMacOS`) **เขียน plist ใหม่ทับ** — กลับเป็น `--tray --skip-update` + log `/tmp` → ถ้ากด Disable/Enable Auto-start ต้องใส่ LP-034 กลับ
- ถ้า upstream เปลี่ยนชื่อ/ความหมายของ `--log` ใน `cli.js` หรือเพิ่ม log file ของตัวเอง → เทียบแล้วพิจารณา UPSTREAM_FIXED (ถอด `--log` + ตัวหมุน log)
- การอัปเดต npm global (`npm install --global ./9router-*.tgz`) ไม่แตะ plist — ไม่ต้องทำอะไร

---

## LP-035: stream stall timeout ไม่บอกว่า upstream ส่งมาถึงไหนก่อนเงียบ

**Status:** ACTIVE · **Commit:** `63a96737` · **Implemented:** 2026-10-04 · ต่อจาก LP-034 (log ใหม่เห็น error แล้วแต่ไม่มีรายละเอียด)

**อาการ:** 2026-10-03 21:53:50 fast-worker ใน session MaeModAI (`claude:00ca4929…`) → `muse/muse-spark-1.3-contributor(max)` ได้ HTTP 200 แล้วเงียบ → log มีแค่
`✗ ERROR: stream stall timeout · muse/… · 384312ms` + stack ของ timer (ไม่บอกอะไร) — muse ไม่ส่ง error มาเลย จึงไม่มี body ให้ดู
(งานไม่เสีย: request ที่ค้างเป็นตัวที่ยิงขนาน — fast-worker ส่ง DONE ไปแล้ว 21:47:44) · น่าจะเป็นอาการเดียวกับ "Failed to convert streaming response to JSON" ที่เจอก่อนหน้า (upstream เงียบกลาง stream)
**Root cause (ของการไม่มีรายละเอียด):** `pipeWithDisconnect` (`streamHandler.js:211`) มีบรรทัด `STALL TIMEOUT … | chunks | bytes | sinceLast` อยู่แล้ว แต่ส่งผ่าน `dbg()` ซึ่งทำงานเฉพาะ `NODE_ENV !== "production"` (`debugLog.js:3`) → gateway จริงไม่พิมพ์
**แก้:** เปลี่ยนเฉพาะบรรทัดนั้นเป็น `console.warn` รูปแบบเดียวกับ log อื่น + เพิ่ม `dur` → ไปลง `~/.9router/logs/server.error.log` (stderr, LP-034):
`[HH:MM:SS] ⚠️  [STREAM] STALL TIMEOUT 360000ms | chunks=N | bytes=N | sinceLast=Nms | dur=Nms`
อ่านคู่กับบรรทัด `✗ ERROR: stream stall timeout · <provider>/<model>` ที่เวลาเดียวกันใน `server.log` · `dbg` อื่นในไฟล์ไม่แตะ
ไม่ได้เปลี่ยนเวลา timeout (`STREAM_STALL_TIMEOUT_MS` = 360 วิ เดิม)

**Tests:** `tests/unit/responses-abort-terminal.test.js` +1 (stall ผ่าน `pipeWithDisconnect` 50ms → `console.warn` มี `chunks=1 | bytes=10 | sinceLast | dur`) — แดงกับโค้ดเดิม
**Validation (2026-10-04):** full suite เทียบรายข้อกับ HEAD เดิม: ไม่มี fail ใหม่ (100 fail เท่าเดิม, pass +1) · eslint ผ่าน
**Deploy:** 2026-10-04 13:33 พร้อม LP-036 (bootout → `npm install --global ./9router-0.5.95.tgz` → bootstrap, `/api/health` ok) — ยังไม่เจอ stall จริงหลัง deploy ให้ดูบรรทัดนี้ใน `server.log` รอบหน้า

**⚠️ เช็คตอน upgrade รอบหน้า:** ถ้า upstream เปลี่ยน log ของ stall ใน `pipeWithDisconnect` ให้พิมพ์ใน production เอง → UPSTREAM_FIXED

---

## LP-036: Muse Spark cache ต่ำ (~52%) เพราะไม่ได้ส่ง `prompt_cache_key`

**Status:** ACTIVE · **Commit:** `26267bb5` · **Implemented:** 2026-10-04 · พบจากแท็บ Sessions (LP-032)

**อาการ:** session MaeModAI `claude:00ca4929…` — `muse-spark-1.3-contributor(max)` 630 requests: input 177.8M, cached 93.0M (**52%**) ขณะที่ปกติควร 90%+
แยกราย request แล้วเป็นสองขั้ว: 261 ครั้ง ≥90%, 82 ครั้ง 50–90%, **287 ครั้ง = 0 พอดี** สลับกันไปมา (บัญชี muse มีบัญชีเดียว → ไม่ใช่การสลับบัญชี)
request ที่ cache 0 ใช้เวลานานกว่า (13–20 วิ เทียบ 5–8 วิ) และเสียเงินเต็มราคา input
**Root cause:** Muse (Meta Model API, `/v1/responses`) กระจาย request ไปหลาย cache node ถ้าไม่มี `prompt_cache_key` ช่วยปักให้ไปที่เดิม
`CodexExecutor` ใส่ `prompt_cache_key` ให้เอง (`codex.js:478`) แต่ `MuseExecutor` ไม่ได้ใส่ · billing header ของ Claude Code (`cch=` ที่เปลี่ยนทุก request) ถูกตัดอยู่แล้ว (`claude-to-openai.js:10`) จึงไม่ใช่สาเหตุ
**พิสูจน์ (2026-10-04, ผ่าน gateway จริง):** prompt เดิม ~12.4K token ยิง 8 ครั้งติดกัน → **ไม่มี key: cached 1/8** · **มี key: cached 7/8** (ครั้งแรกเป็นการเขียน cache)
**แก้:** `MuseExecutor.transformRequest` ใส่ `prompt_cache_key = resolveSessionId({ headers: credentials.rawHeaders, body, connectionId, scope: "muse" })` เมื่อ client ไม่ได้ส่งมาเอง
(Claude Code → `claude:<uuid>` จาก `x-claude-code-session-id`; ไม่มี session → key คงที่ต่อ connection) — วิธีเดียวกับ Codex
**ความปลอดภัย:** key คือ session UUID แบบสุ่มของ Claude Code (Codex ส่งแบบเดียวกันอยู่แล้ว) ไม่ใช่ credential และไม่มีข้อมูลส่วนตัว

**Tests:** `tests/unit/muse-direct-responses.test.js` +3 (key จาก session ของ Claude Code / เก็บ key ที่ client ส่งเอง / fallback คงที่ต่อ connection) — 2 ข้อแดงกับโค้ดเดิม
**Validation (2026-10-04):** full suite เทียบรายข้อ: ไม่มี fail ใหม่ (100 fail เท่าเดิม, pass +3) · eslint ผ่าน
**Deploy:** 2026-10-04 13:33 พร้อม LP-035 · **ยืนยัน live:** ยิง `/v1/messages` (system ~10.4K token) ซ้ำ 4 ครั้งด้วย `x-claude-code-session-id` เดียวกัน → ครั้งแรก cached 0 (สร้าง cache), ครั้งที่ 2–4 cached 10,353/10,424 (99%) ทุกครั้ง · ที่ยังต้องดู: session Claude Code จริงที่ใช้ muse ใน Sessions › Detail ควร ≥ ~90%

**⚠️ เช็คตอน upgrade รอบหน้า:** ถ้า upstream ใส่ `prompt_cache_key` ให้ muse (หรือ DefaultExecutor) เอง → UPSTREAM_FIXED · provider อื่นที่เป็น Responses แต่ไม่ใช่ Codex อาจมีปัญหาเดียวกัน (ยังไม่ได้วัด)

---

## LP-037: suffix effort ใน combo (`cc/claude-opus-5-5(high)`) ไม่มีผลกับ request แบบ passthrough

**Status:** ACTIVE / KEPT (v0.5.99 — Opus 5.5 ไม่ได้ `thinking` switch แล้ว ส่ง effort อย่างเดียวตาม upstream `a07ed95b`) · **Commit:** `1271470a` · **Implemented:** 2026-10-04 · พบจากการเทียบ native vs 9router (`analysis/x-importdup-native-vs-9router.html`)

**อาการ:** ตั้ง combo `9-orchestrator` = `cc/claude-opus-5-5(high)` แต่ log ขึ้น `THINK:32k` ทุก request — 2026-10-04 ทั้งวัน `claude/*` 447/447 request เป็น `32k` ไม่ว่า combo จะตั้ง `(high)` หรือ `(medium)`
ขณะที่ provider ที่ต้องแปลง format ได้ตาม combo ครบ (muse `(max)` → max, codex `(high)` → high, glm `(max)` → max)
ผล: เทียบกับ native ไม่ได้ตรง — native ส่ง `effort: high` ทุก call ส่วนฝั่ง 9router ส่ง budget 32k (แต่ละ call ช้ากว่า 1.6–1.7 เท่า)
**Root cause:** `chatCore.js` — ถ้า `isNativePassthrough(clientTool, provider)` (Claude Code → `claude`/`anthropic`/`anthropic-compatible-*`, gemini-cli → gemini-cli, antigravity → antigravity, codex → codex)
จะไม่เรียก `translateRequest` เลย จึงไม่เคยถึง `applyThinking` — มีแค่ `stripThinkingSuffix` ตัด `(high)` ออกจากชื่อโมเดล · codex มีโค้ดใส่ `reasoning.effort` เองอยู่แล้ว ที่เหลือไม่มี
ค่า 32k มาจาก Claude Code เอง: ชื่อโมเดลแบบ gateway (`9-orchestrator`) ไม่ถูกจำเป็น Opus 5.5 จึงส่ง `thinking.budget_tokens` แบบเก่าแทน adaptive + effort
**แก้:** `applyPassthroughSuffixThinking()` (ไฟล์ใหม่ `open-sse/translator/concerns/passthroughThinking.js`) เรียกจาก passthrough ใน chatCore ก่อน `normalizeClaudePassthrough`
- มี suffix เท่านั้นถึงทำ (ไม่มี suffix → body ไม่ถูกแตะ คง lossless) · ใช้ `applyThinking` ตัวเดียวกับ path ที่แปลง format (capability-driven: Opus/Sonnet 5.5 → `thinking: adaptive` + `output_config.effort`, Fable → effort อย่างเดียว, Haiku 4.5 → budget, `(none)` → disabled, xhigh clamp ตาม levels ของโมเดล)
- เก็บ field อื่นใน `output_config` ของ client (เช่น `format`) และ `thinking.display` ไว้ (`applyThinking` ลบ `output_config` ทั้งก้อน)
- โมเดลแบบ budget: ปรับ `max_tokens > budget_tokens` แบบเดียวกับ `prepareClaudeRequest` (passthrough ไม่ผ่านตรงนั้น)
- Gemini envelope (gemini-cli / antigravity): เขียน `request.generationConfig.thinkingConfig` โดย copy object ซ้อนก่อน เพื่อไม่ให้ body ต้นฉบับถูกแก้ (combo fallback ใช้ body เดิมต่อ)
- format ที่ wire รับไม่ได้ (โมเดล Claude บน antigravity envelope) → ข้าม ไม่แตะ · codex คงโค้ดเดิม
- แตะไฟล์ upstream น้อยที่สุด: `chatCore.js` +6 บรรทัด, `thinkingUnified.js` เติม `export` ให้ `resolveFormat`
**ผลข้างเคียงที่ตั้งใจ:** suffix ใน combo ชนะค่าที่ client ส่ง (เหมือน path ที่แปลง format) · บรรทัด log `THINK:` จะเปลี่ยนจาก `32k` เป็นระดับ เช่น `high`

**Tests:** `tests/unit/passthrough-suffix-thinking.test.js` +13 (Claude wire: high/medium/none/xhigh clamp/Fable/Haiku budget/เก็บ output_config+display/ไม่มี suffix · anthropic + anthropic-compatible · gemini-cli envelope + ไม่แก้ body ต้นฉบับ · ข้าม Claude บน antigravity · ข้าม wire อื่น · ผ่าน chatCore จริง 2 ข้อ) — ข้อ chatCore แดงกับโค้ดเดิม
**Validation (2026-10-04):** full suite เทียบรายข้อกับโค้ดก่อนแก้: ไม่มี fail ใหม่ (100 fail เท่าเดิม, 3,263 → 3,276 tests) · eslint ผ่าน · (`verify-no-regression.mjs` อ่าน JSON ของ vitest 4 ไม่ได้ — ชื่อไฟล์เป็น `undefined` — จึงเทียบด้วยการรัน suite สองรอบแทน)
**Deploy:** 2026-10-04 21:57 (bootout → `npm install --global ./9router-0.5.95.tgz` → bootstrap, health ok) · ยืนยันใน log จริงด้วย request แบบ Claude Code (`thinking` budget 31999): `cc/claude-opus-5-5(high)` → `THINK:high`, ส่วน `cc/claude-opus-5-5` (ไม่มี suffix) ยังเป็น `THINK:32k` ตามเดิม · request ทดสอบด้วย curl (ไม่มี system prompt/tools ของ Claude Code) โดน upstream ตอบ 429 `rate_limit_error` "Error" ทั้งแบบมีและไม่มี suffix — เป็นที่รูปแบบ request ทดสอบ (บัญชี OAuth ปฏิเสธ request ที่ไม่ใช่ Claude Code) ไม่ใช่ rate limit และไม่เกี่ยวกับ patch · ยืนยันด้วย Claude Code จริง (`claude -p --settings ~/.claude/settings.json.9router --model 9-orchestrator`) 22:01: `9-orchestrator → claude/claude-opus-5-5(high) · passthrough · THINK:high` → DONE 200 บัญชีเดียวกัน

**⚠️ เช็คตอน upgrade รอบหน้า:** ถ้า upstream ใส่ suffix thinking ใน passthrough เอง (ดู block `if (passthrough)` ใน `chatCore.js`) → UPSTREAM_FIXED · ถ้า upstream เปลี่ยนชื่อ/signature ของ `resolveFormat`/`applyThinking` ต้องปรับ `passthroughThinking.js`

---

## LP-038: Kimi cache ดูเหลือ ~50% ใน Usage › Sessions เพราะ usage ของ stream ถูกนับ cache ซ้ำ

**Status:** ACTIVE · **Commit:** `c9dedf5e` · **Implemented:** 2026-10-05 · พบจากแท็บ Sessions (LP-032)

**อาการ:** session MaeModAI `claude:a7f469f7…`: `kimi-k3(max)` 75 requests ได้ input 21.1M, cached 10.5M (**50% ทุก request**) cost $35.49
ขณะที่ session `claude:8ceceb1a…` ซึ่งเริ่มพร้อมกัน ใช้ combo และบัญชีเดียวกัน ได้ cached 98%, cost $4.69 · เป็นทั้ง session หรือไม่เป็นเลย (a7f469f7 = 78/78, 8ceceb1a = 1/83)
พบครั้งแรก 2026-10-03 (session `eafe640b…` 40/40)
**ไม่ใช่ cache หลุดจริง:** transcript ของ Claude Code ได้ `input_tokens=3116, cache_read=90368` (= 93,484, cache 97%) แต่ DB บันทึก `prompt=183,852` = 3,116 + 90,368 × 2
cost ใน dashboard เป็นค่าประมาณของ 9router เอง บัญชีนี้เป็น Kimi Code OAuth (subscription) ไม่ได้คิดเงินตาม token
**Root cause:** Kimi (`api.kimi.com/coding/v1/messages`) บาง session ส่ง `message_start` เป็น `{input: prompt ทั้งก้อน, cache_read: 0}` แล้วค่อยส่งค่าที่แยกแล้วใน `message_delta` `{input: 112, cache_read: 5120}`
(น่าจะเป็นเพราะ Kimi ผูก session ไว้กับ backend ตัวหนึ่ง ข้อนี้อนุมานจากข้อมูล ยืนยันไม่ได้)
`mergeUsage` (`stream.js` ใช้ทุก chunk) เอาค่ามากสุดทีละ field จึงได้ input จาก start และ cache จาก delta → `canonicalizeUsage` บวก cache เข้า prompt อีกรอบ
ฝั่ง client ถูกต้องเพราะ Claude Code ใช้ค่าจาก delta · `claude-to-openai.js` ใช้ค่าจาก delta อยู่แล้ว (ไม่โดน)
**พิสูจน์ (2026-10-05, ผ่าน gateway จริง):** prompt ~5.2K token ยิง 2 ครั้งต่อ session ด้วย session ID สุ่ม 8 อัน → 2/8 session ได้ start `in=5232 cr=0` / delta `in=112 cr=5120` → DB บันทึก `prompt=10,352` (ซ้ำ) ส่วนอีก 6 session ถูกต้อง
**แก้:** `extractUsage` ของ `message_delta` ใส่ `prompt_tokens` เฉพาะเมื่อมี `input_tokens` (เดิมใส่ 0) และติด marker แบบ non-enumerable (Symbol)
→ `mergeUsage` ให้ delta ที่มี marker **ทับ** `prompt_tokens` / `cache_read_input_tokens` / `cache_creation_input_tokens` ที่ delta ส่งมา; field อื่นยัง max-merge เหมือนเดิม
delta ที่ไม่มี cache field (Anthropic แบบเดิม) ยังเก็บ cache จาก start ไว้ · marker ไม่ติดไปกับ object ที่บันทึก (spread/entries ไม่เห็น)
**ความปลอดภัย:** แก้เฉพาะการนับ token ไม่แตะ request/header/credential

**Tests:** `tests/unit/cached-token-usage.test.js` +2 (start ไม่มี cache + delta แยก cache → prompt 5232 / cached 5120 — แดงกับโค้ดเดิม (ได้ 5232 เป็น input) · delta ที่ไม่มี cache field ยังเก็บ cache จาก start)
**Validation (2026-10-05):** full suite เทียบรายข้อกับโค้ดก่อนแก้: ไม่มี fail ใหม่ (100 fail เท่าเดิม, 3,276 → 3,278 tests) · eslint ผ่าน
**Deploy:** 2026-10-05 15:39 (bootout → สำรอง `/tmp/9router-before-lp038-20261005/` → `npm run cli:pack` → `npm install --global ./9router-0.5.95.tgz` → bootstrap, health ok)
**ยืนยัน live:** ยิง probe เดิมอีก 8 session ได้ start ไม่มี cache 2 session (`d8a19cfa`, `aa4a900f`) → DB บันทึก `prompt=5232, cached=5120` ถูกต้อง (ก่อนแก้ได้ 10,352)
**ข้อมูลย้อนหลัง:** ยังไม่ได้แก้ rows เก่า (ตั้งแต่ 2026-10-03) ยังบันทึก prompt/cost เกินจริง · ใช้เกณฑ์คร่าวๆ แล้วเข้าข่ายราว 16,640 kimi rows แต่ปนกับ cache hit บางส่วนที่เป็นของจริง จึงต้องเลือก rows ให้แม่นก่อน backfill

**⚠️ เช็คตอน upgrade รอบหน้า:** ถ้า upstream เปลี่ยน `mergeUsage`/`extractUsage` ให้ delta ทับค่า input/cache เอง → UPSTREAM_FIXED · ถ้า upstream เปลี่ยนเป็น overwrite ทั้งก้อน ต้องเช็คว่า Anthropic delta ที่ไม่มี cache field ยังเก็บ cache จาก start ไว้

---

## LP-039: Haiku 5.5 ได้ `budget_tokens` แทน effort — combo `cc/claude-haiku-5-5(high)` ขึ้น `THINK:25k` (+ ราคา Haiku 5.5)

**Status:** ACTIVE · **Commit:** `3848a5e2` (thinking/effort) + `eb2ce4e5` (ราคา) · **Implemented:** 2026-10-08 · พบตอนทดสอบ combo `9-haiku-level`
**v0.5.116 audit (2026-11-08):** MODIFIED — upstream `0ad0a722` (#5183) แทน regex `ADAPTIVE_THINKING_UNSUPPORTED` ด้วย `isAdaptiveThinkingUnsupported(model)` (Haiku ≥5 รับเฉพาะ adaptive, 3.x/4.x และ "haiku" ไม่มีเลข downgrade) = เจตนาเดียวกับแพตช์ → conflict resolve ใช้ฟังก์ชันของ upstream (ส่วน passthrough UPSTREAM_FIXED) · caps row `*claude*haiku-5*` upstream ยัง `claude-budget` → คง `claude-adaptive` (probe: `claude-haiku-5-5(high)` upstream = budget, merged = adaptive) + ราคา Haiku 5.5 (upstream 0 hit)
**v0.5.104 audit:** KEPT — upstream `f5f88039` เพิ่ม `*claude*haiku-5*` เป็น `claude-budget` (conflict) และ `c8644368` ให้ adaptive เฉพาะ opencode-go (เทสคาดว่า provider อื่นเป็น budget) · regex `ADAPTIVE_THINKING_UNSUPPORTED` upstream ยัง `/haiku/i`, ไม่มีราคา haiku-5 → resolve คง adaptive (+ `pdf: true`), ย้าย guard budget ในเทส upstream ไปที่ Haiku 4.5

### ส่วนที่ 1 — thinking/effort (`3848a5e2`)

**อาการ:** combo `9-haiku-level` = `cc/claude-haiku-5-5(high)` แต่ log ขึ้น `THINK:25k` ขณะที่ `9-fast-worker` (`cc/claude-sonnet-5-5(high)`) ขึ้น `THINK:high`
ไม่ว่า client จะส่งอะไรมาก็ได้ผลเดียวกัน: curl ที่ส่ง `thinking: adaptive` + `output_config.effort: high` มาเองก็ยังออกเป็น budget 24576 (ค่า `THINK:` ใน log อ่านจาก body ที่แปลงแล้ว = ค่าที่ส่งขึ้นไปจริง)
**Root cause:** กฎของ Haiku เขียนไว้ตอนยังมีแค่ Haiku 4.5 (รับได้แค่ `budget_tokens`; effort error) — มีอยู่ 2 จุด:
- `open-sse/providers/capabilities.js` — `*claude*haiku*` → `thinkingFormat: "claude-budget"` ทุกรุ่น → `(high)` กลายเป็น `budget_tokens: 24576` (`LEVEL_TO_BUDGET.high`) ทั้ง path ที่แปลง format และ passthrough (LP-037 ใช้ตารางเดียวกัน)
- `open-sse/translator/formats/claude.js` — `ADAPTIVE_THINKING_UNSUPPORTED = /haiku/i` → `normalizeClaudePassthrough` เปลี่ยน adaptive เป็น `budget_tokens: 10000` และลบ `output_config.effort` ทิ้ง
**พิสูจน์ว่า Haiku 5.5 รองรับ (2026-10-08, ยิงตรง `api.anthropic.com` ด้วย OAuth ของ Account 2 ไม่ผ่าน gateway):**
`adaptive` + effort `low`/`high`/`xhigh`/`max` ผ่านทั้งหมด (`max` คิด 257 token, ระดับอื่น ~55 กับโจทย์ง่าย) · effort อย่างเดียวไม่ใส่ `thinking` ก็ผ่านและคิด · ไม่ใส่อะไรเลยก็คิด (thinking เปิดเป็นค่าเริ่มต้น)
`budget_tokens` ยังรับ · `thinking: disabled` รับ (ไม่เหมือน Sonnet/Opus 5.5 ที่ตอบ 400) · effort `bogus` → 400 `Input should be 'low', 'medium', 'high', 'xhigh' or 'max'` = API ตรวจค่า effort จริง ไม่ได้เมิน
**แก้:**
- `capabilities.js` เพิ่มแถว `*claude*haiku-5*` → `claude-adaptive` ไว้**ก่อน**แถว `*claude*haiku*` เดิม (pattern match ตามลำดับ) · ระดับ effort ได้ `budgetX` (มี `xhigh`/`max`) จาก `thinkingLevels.js` เอง ไม่ต้องแก้
- `claude.js` regex → `/haiku(?![-.]?5)/i` จับเฉพาะ Haiku ก่อน 5 (`claude-haiku-4-5`, `claude-haiku-4.5`, `claude-3-haiku-…`, `claude-4.5-haiku` ยังโดน; `claude-haiku-5-5`/`claude-haiku-5.5` ไม่โดน)
- Haiku 4.5 ยังเป็น budget ตามเดิม
**ความปลอดภัย:** แก้แค่ตาราง capability กับ regex ของ thinking ไม่แตะ request/header/credential · token OAuth ที่ใช้ probe อ่านจาก DB เข้าตัวแปร shell อย่างเดียว ไม่ได้พิมพ์หรือเขียนลงไฟล์

**Tests:** +5 — `tests/translator/thinking-unified.test.js` +2 (Haiku 5.5 → adaptive + effort high · `(xhigh)` ไม่ถูก clamp เป็น high) · `tests/unit/translator-helpers-edge.test.js` +2 (passthrough คง adaptive + effort ของ Haiku 5.5 · Haiku 4.5 ยังลบ effort) · `tests/unit/passthrough-suffix-thinking.test.js` +1 (`claude-haiku-5-5(high)` → `claude-adaptive`) — ข้อ Haiku 5.5 ทั้ง 4 แดงกับโค้ดเดิม
**Validation (2026-10-08):** full suite เทียบรายข้อกับโค้ดก่อนแก้: ไม่มี fail ใหม่ (100 fail เท่าเดิม, 3,278 → 3,283 tests) · eslint ผ่าน
**Deploy:** 2026-10-08 09:26 (สำรอง global + SQLite ที่ `/tmp/9router-before-lp039-20261008/` → `npm run cli:pack` → ตรวจ tarball ว่ามีแถว `haiku-5` + regex ใหม่ → bootout → `npm install --global ./9router-0.5.95.tgz` → bootstrap, health ok)
**ยืนยัน live:** curl `9-haiku-level` → `claude/claude-haiku-5-5(high) · FMT: claude→claude · THINK:high` (ก่อนแก้ `THINK:25k`) · `cc/claude-haiku-4-5-20251001(high)` → `THINK:25k` ตามเดิม
Claude Code จริง (`claude -p --settings ~/.claude/settings.json.9router --model 9-haiku-level`) → `FMT: claude (passthrough) · 50 TOOL · THINK:high` ตอบ `i'm haiku`

### ส่วนที่ 2 — ราคา Haiku 5.5 (`eb2ce4e5`)

**อาการ:** `claude-haiku-5-5` ไม่มีราคาของตัวเอง → ตก glob `claude-haiku-*` (เรท Haiku 4.5 $1/$5) = **แพงเกินจริง 10 เท่า** ใน Usage/Sessions
ชื่อที่ `usageHistory` บันทึกมี suffix (`claude-haiku-5-5(high)`) ซึ่ง glob `claude-haiku-*` จับก่อนถึงขั้นตัด suffix (ขั้น 5 ของ `getPricingForModel`) → ใส่แค่ key ใน `MODEL_PRICING` ไม่พอ ต้องเป็น glob
**ราคา (platform.claude.com/docs/en/about-claude/pricing, ตรวจ 2026-10-08)** — Haiku 5.5 คิดตามความยาว prompt (ตัวเดียวในรุ่น 4.6+ ที่ไม่ได้ราคาเดียวทั้ง 1M):

| prompt | input | output | cache hit | 5m cache write | 1h cache write |
|---|---|---|---|---|---|
| ≤ 100k token | $0.10 | $0.50 | $0.01 | $0.125 | $0.20 |
| > 100k token | $0.50 | $2.50 | $0.05 | $0.625 | $1.00 |

(batch ครึ่งราคา: $0.05/$0.25 และ $0.25/$1.25 — 9router ไม่ได้ใช้ batch)
**แก้:** `open-sse/providers/pricing.js`
- glob `claude-haiku-5-5*` ไว้**ก่อน** `claude-haiku-*` (ครอบทั้ง `claude-haiku-5-5` และแบบมี suffix) พร้อม field ใหม่ `longContext: { threshold: 100000, input, output, cached, reasoning, cache_creation }`
- `calculateCostFromTokens`: ถ้ามี `longContext` และ prompt (แบบรวม cache, `prompt_tokens`) **เกิน** threshold → คิดทั้ง request ด้วยเรทชุดยาว · entry ที่ไม่มี `longContext` ไม่เปลี่ยน
- `cache_creation` ใช้เรท 5m write ($0.125) ตามแบบเดิมของทุกรุ่น Claude ในตาราง (ตารางเก็บเรท cache write ได้ค่าเดียว แม้ `prepareClaudeRequest` จะตั้ง ttl 1h ให้ system — จุดนี้ต่ำกว่าจริงเหมือนรุ่นอื่น)
- ผู้ใช้ `getPricingForModel`/`calculateCostFromTokens` มีแค่ `usageRepo.calculateCost` กับ `scripts/backfill-usage-cost.mjs` · `/api/pricing` ส่งแค่ `PROVIDER_PRICING` (ไม่เห็น glob/`longContext`) · DB ไม่มีราคาที่ผู้ใช้ override (`kv` scope `pricing` = 0 แถว)
**Tests:** `tests/unit/claude-haiku-5-5-pricing.test.js` (ใหม่, 6 ข้อ — 5 ข้อแดงกับโค้ดเดิม): เรทของ `claude-haiku-5-5` / `(high)` / `(max)` · Haiku 4.5 ยังได้ $1/$5 · prompt 100k พอดี = เรทสั้น · prompt 120k (มี cache hit + cache write) = เรทยาวทั้ง request
**Validation (2026-10-08):** full suite เทียบรายข้อกับโค้ดก่อนแก้: ไม่มี fail ใหม่ (100 fail เท่าเดิม, 3,283 → 3,289 tests) · eslint ผ่าน
**Deploy:** 2026-10-08 09:33 (สำรอง `/tmp/9router-before-lp039b-20261008/` → `npm run cli:pack` → ตรวจ tarball มี glob `claude-haiku-5-5*` + `longContext` → bootout → `npm install --global` → bootstrap, health ok)
**ยืนยัน live:** `9-haiku-level` 09:33 → `usageHistory` บันทึก `claude-haiku-5-5(high)` prompt 22 / output 8 = **$0.0000062** (เรทใหม่) · แถวเดียวกันตอน 09:26 ก่อนแก้ = $0.000062 (เรท Haiku 4.5)
**ข้อมูลย้อนหลัง:** ไม่ได้ backfill — มีแถว Haiku 5.5 ก่อนแก้แค่ 4 แถว (วันที่ 2026-10-08 ทั้งหมด) ถ้าต้องการให้ใช้ `scripts/backfill-usage-cost.mjs`
**ข้อสังเกต (ยังไม่แก้ นอก scope):** ปัญหาเดียวกันเกิดกับ Opus/Sonnet 5.5 ที่มี suffix — `claude-sonnet-5-5(high)` ตก glob `claude-sonnet-*` ($3/$15 แทน $2/$10) และ `claude-opus-5-5` ไม่มี key เลย ตก `claude-opus-*` ($5/$25 แทน $4/$20)

**⚠️ เช็คตอน upgrade รอบหน้า:** (ราคา) ถ้า upstream ใส่ราคา Haiku 5.5 เอง ให้เช็คว่าจับชื่อที่มี suffix ได้และมีเรท > 100k ด้วย ถ้าไม่มีเรทแบบขั้น → CASE C เก็บ `longContext` ไว้ · ถ้า upstream เปลี่ยน signature ของ `calculateCostFromTokens` ต้องย้ายการสลับเรทตาม
(thinking/effort) ถ้า upstream เพิ่มแถว Haiku 5 เป็น `claude-adaptive` ใน `PATTERN_CAPABILITIES` **และ** แคบ `ADAPTIVE_THINKING_UNSUPPORTED` ให้ไม่จับ Haiku 5 → UPSTREAM_FIXED (ต้องครบทั้งสองจุด ถ้าแก้จุดเดียว → CASE C เก็บจุดที่เหลือ) · ถ้ามี Haiku รุ่นใหม่กว่า 5 ต้องเช็คว่า regex/pattern ยังครอบคลุม

---

## LP-040: `ag/gemini-4-argon` เพิ่มไม่ได้ (404 `Requested entity was not found.`) ทั้งที่ `agy` CLI ใช้ Gemini 4 Argon ได้

**Status:** ACTIVE / MODIFIED (v0.5.116) · **Commit:** `9b61ee41` (ถอด UA CLI: `8f25c2d6`) · **Implemented:** 2026-10-15 · **Upstream:** v0.5.99 ไม่มี `argon` เลย → CASE A · v0.5.104 `29fc880e` ลง `ag/gemini-4-argon-high` + caps `*gemini-4*` แต่ไม่เปลี่ยน UA → CASE C · v0.5.116 `f172c3c4` UA hub 2.24.0 + `-medium`/`-low` → ส่วน UA UPSTREAM_FIXED
**v0.5.116 audit (2026-11-08):** probe live — `fetchAvailableModels` IDE 2.22.0 = 23 ไม่มี Argon, hub 2.24.0 = 26 มี Argon, CLI 1.3.5 = 26 · `generateContent` Argon 3 ระดับด้วย UA hub → 200 ทั้งหมด (IDE 2.22.0 ยัง 404) → `8f25c2d6` ถอด `ANTIGRAVITY_CLI_USER_AGENT` / `ANTIGRAVITY_CLI_ONLY_MODEL_PREFIXES` และคืน `buildHeaders` แบบ upstream · ที่เหลือของแพตช์: row `gemini-4-argon` (→ `-medium(medium)`) + ราคา `gemini-4-argon*` · เทสเปลี่ยนเป็น "ส่ง Argon ด้วย UA hub เดียวกับทุกโมเดล" + assert ว่าไม่มี `ANTIGRAVITY_CLI_USER_AGENT` · ⚠️ ถ้า Argon กลับมา 404: ดัก UA ใหม่จาก `agy` ตามวิธีด้านล่าง (ค่า UA CLI เดิมอยู่ใน `9b61ee41`)
**v0.5.104 audit (2026-10-19):** probe live ด้วย token ของ connection — UA IDE 2.11.0 และ 2.22.0 (`cff2b1d9`) ได้ 26 โมเดล ไม่มี Argon + `generateContent gemini-4-argon-high` 404 · UA CLI 1.3.5 ได้ 29 + 200 → คง UA CLI, `-medium`/`-low`/alias, ราคา · ทิ้ง caps row `*gemini-4-argon*` (ใช้ `*gemini-4*` ของ upstream ค่าเท่ากัน) · row `-high` ซ้ำกับ upstream ทุกตัวอักษร (เก็บไว้แถวเดียว)
**Deploy:** ติดตั้งพร้อม v0.5.99 (2026-10-15 09:11) ยืนยัน live แล้ว

**อาการ:** Add Model / chat ด้วย `ag/gemini-4-argon` ได้ HTTP 503 ← `[antigravity/gemini-4-argon] [404]: Requested entity was not found.` (+ `modelLock_*` 2 นาที)
ขณะที่ `agy` (Antigravity CLI 1.3.5) บนเครื่องเดียวกันเลือก "Gemini 4 Argon (High)" ได้

**Root cause — 2 ชั้น:**
1. **ชื่อ:** id จริงคือ `gemini-4-argon-low` / `-medium` / `-high` (จาก `agy models`; ไม่มี `gemini-4-argon` เฉยๆ) และ 9Router ไม่มี row ใดใน registry
2. **Google กั้นด้วย User-Agent:** ดัก header ของ `agy` ผ่าน proxy ในเครื่อง (`CLOUD_CODE_URL=http://127.0.0.1:<port> agy models`, token ถูก redact) → UA
   `antigravity/cli/1.3.5 (aidev_client; os_type=darwin; arch=arm64; cl=998863838; auth_method=consumer)`, ไม่มี `X-Client-Name/Version`, `project: "aicode-consumers"`
   ทดสอบทีละตัวแปรด้วย token ของ connection 9Router เอง (บัญชีเดียวกับ `agy` — เทียบอีเมลแล้ว):
   - `fetchAvailableModels`: UA แบบ IDE (`antigravity/ide/2.11.0`) = 26 โมเดล ไม่มี Argon · UA แบบ CLI = 29 โมเดล มี Argon 3 ระดับ · เปลี่ยน `project` ไม่มีผล
   - `generateContent` body แบบ 9Router: UA IDE → **404**, UA CLI → **200** `modelVersion=gemini-4-argon`; `thinkingConfig.thinkingLevel` high/low ใช้ได้ (high มี thought 138 token)

**แก้:**
- `open-sse/providers/shared.js`: `ANTIGRAVITY_CLI_USER_AGENT` (ค่าที่ดักได้) + `ANTIGRAVITY_CLI_ONLY_MODEL_PREFIXES = ["gemini-4-argon"]`
- `AntigravityExecutor.buildHeaders(credentials, stream, _url, model, body)`: ถ้า `body.model || model` ขึ้นต้นด้วย prefix ในรายการ → UA แบบ CLI; โมเดลอื่นใช้ UA แบบ IDE เดิม
  (ไม่เปลี่ยนทั้ง provider เพื่อไม่กระทบ quota bucket / พฤติกรรมของโมเดลที่ใช้อยู่) — `providerOverrides.headers` ของผู้ใช้ยังทับได้ตามเดิม
- registry: `gemini-4-argon-{high,medium,low}` → upstream `gemini-4-argon-<tier>(<tier>)` (ระดับ thinking มาจาก suffix เหมือน 3.8) และ `gemini-4-argon` → `-medium(medium)` ตามแบบ `gemini-3.8-flash`
- capabilities: pattern `*gemini-4-argon*` = gemini-level, ปิด thinking ไม่ได้, ctx 1,048,576 / out 65,536 (ค่าจาก `fetchAvailableModels`)
- pricing: ตาม OpenRouter `google/gemini-4-argon` (2026-10-15) input 2.00 / output 10.00 / cache read 0.10 / reasoning 10.00, cache write 2.50 (1.25x input แบบ row Gemini อื่น)
- **ไม่ได้ทำ:** รายการ quota ใน `open-sse/services/usage/google.js` (ใช้ UA แบบ IDE จึงไม่เห็น Argon อยู่ดี และทำงานเฉพาะ paid tier), MITM, เมนู CLI launcher

**Test:** `tests/unit/antigravity-gemini-4-argon.test.js` 9 tests (registry, map tier→thinking, alias → medium, caps, ราคา, UA CLI เฉพาะ Argon, UA IDE คงเดิมสำหรับ 3.8)
— เขียนก่อนแก้: แดง 8 (ตัวที่ 9 = guard UA IDE เขียวอยู่แล้ว) → เขียว 9/9 · full suite ไม่มี pass→fail (3,703 tests / 3,503 passed / 101 failed = แดงเดิม)

**ความเสี่ยง / ⚠️ เช็คตอน upgrade:**
- เป็นการแสดงตัวเป็น `agy` CLI (9Router แสดงตัวเป็น IDE อยู่แล้ว; registry ติด `deprecated` + `RISK_NOTICE` ของ Antigravity อยู่แล้ว)
- UA มีเลข build `cl=998863838` ของ `agy` 1.3.5 — ถ้า Argon เริ่ม 404 อีก: ดักใหม่ด้วย `CLOUD_CODE_URL=… agy models` แล้วอัปเดต `ANTIGRAVITY_CLI_USER_AGENT`
- ถ้า upstream เพิ่ม Argon เอง → เทียบว่าใช้ UA อะไรก่อนทิ้งแพตช์ (ถ้าใช้ UA แบบ IDE จะ 404 กับบัญชีนี้)
- ถ้า Google เปิด Argon ให้ UA แบบ IDE แล้ว (ทดสอบ `fetchAvailableModels` ด้วย UA IDE เห็น Argon) → ถอด UA override เหลือแค่ registry/caps/ราคา

## LP-041: muse ตอบ 200 แต่ว่าง (`finish_reason: "in_progress"`) เมื่อ reasoning ใช้ `max_output_tokens` หมด

**Status:** ACTIVE · **Commit:** `6c969135` · **Implemented:** 2026-10-15 · **Upstream:** ยังไม่มี (v0.5.99 ไม่รู้จัก `response.incomplete` ที่ไหนเลย) → CASE A
**v0.5.116 audit (2026-11-08):** KEPT — upstream `ca7b5401` เพิ่ม `RESPONSES_STATUS` / `RESPONSES_INCOMPLETE_REASON` (ค่าเดียวกับ `RESPONSES_INCOMPLETE` ของแพตช์ → conflict) แต่ใช้แค่ใน combo `emptyFailover` → schema ใช้ของ upstream, `concerns/finishReason.js` import `RESPONSES_INCOMPLETE_REASON` · ตัวแปลง non-stream / stream / usage ของ upstream ยังไม่รู้จัก `response.incomplete` (เทส LP-041 บน upstream เปล่าแดง 9/9) · ⚠️ บน combo แบบ **stream** คำตอบ `length` ที่ไม่มีข้อความจะถูก `emptyFailover` ข้ามไปโมเดลถัดไป (non-stream ยังคืน `length`) — ดูหัวข้อ v0.5.116
**v0.5.104 audit:** KEPT — `response.incomplete` 0 hit · upstream `8f4e3800` (combo fallback เมื่อ 200 ไม่มีเนื้อหา) นับ `length`/`max_tokens` เป็นการจบปกติ จึงไม่ข้ามโมเดลกับคำตอบที่แพตช์แปลงแล้ว
**Deploy:** ติดตั้ง 2026-10-15 10:30 (พร้อมการถอด LP-020) — ยืนยันผ่าน gateway จริงด้วย `max_tokens: 64` (หมด budget แน่นอน):
OpenAI stream `length` · Claude stream `message_delta stop_reason: max_tokens` → `message_stop` · Claude non-stream `max_tokens` ·
Responses stream `response.incomplete` (ส่งผ่าน) · Responses non-stream `status: incomplete` + `incomplete_details` · usage ลง `usageHistory` ครบ 5/5 (output 64)
· รอบ `max_tokens: 400` ×10 ผ่าน gateway: 1 ครั้งหมด budget → `length` + แถว usage `completionTokens: 400`

**อาการ:** `muse/muse-spark-1.3-contributor` client OpenAI non-stream ได้ HTTP 200, `content: ""`, `finish_reason: "in_progress"` เป็นพักๆ
(พบตอน A/B LP-020 ~3/30) — client Claude ได้ `end_turn` ว่าง, client Responses ได้ `status: "in_progress"`, stream จบด้วย `stop` / `end_turn`
และ**ไม่บันทึก usage** ของ request นั้น → combo/account fallback ไม่รู้ว่ามีปัญหา และยอด token หาย

**Root cause:** stream ของ Meta **ไม่ได้ถูกตัด** (TODO เดิมเข้าใจผิด) — ยิงตรงไป `api.meta.ai` 30 ครั้งที่ `max_output_tokens: 400` ได้ 7 ครั้งที่จบด้วย
`event: response.incomplete` + `incomplete_details.reason: "max_output_tokens"` (stream ครบ 5 event, 2,559 byte เท่ากันทุกครั้ง, usage output 400 = reasoning ทั้งหมด)
คือ reasoning ใช้ budget หมดก่อนมี message — 9Router รู้จักแค่ `response.completed` / `response.done` จึงถือว่ายังไม่จบ:
- `streamToJsonConverter` คง `status: "in_progress"` และทิ้ง usage → `sseToJsonHandler` เอา status ดิบไปเป็น `finish_reason`
- translator `openai-responses` (stream) ไม่ปิด choice ด้วยเหตุผลจริง → `flush` เติม `stop`
- `extractUsage` ไม่อ่าน usage จาก event นี้
แนวคิดเดิมใน TODO "คืน 502" **ผิด** — เป็นการจบปกติแบบหมด budget ซึ่ง OpenAI/Anthropic มีคำตอบมาตรฐานอยู่แล้ว (`length` / `max_tokens`)

**แก้:**
- `schema/finishReasons.js`: `RESPONSES_INCOMPLETE` (`max_output_tokens`, `content_filter`) + re-export ใน `schema/index.js`
- `concerns/finishReason.js` `toOpenAIFinish(reason, "openai-responses")`: `max_output_tokens` → `length`, `content_filter` → `content_filter`, อื่นๆ → `stop`
- `transformer/streamToJsonConverter.js`: `response.incomplete` เป็น terminal → `status: "incomplete"` + เก็บ `incomplete_details` + usage
- `handlers/chatCore/sseToJsonHandler.js`: status `incomplete` → `finish_reason` ผ่าน `toOpenAIFinish` (client Claude ได้ `max_tokens` ผ่านตัวแปลงเดิม; client Responses ได้ object `incomplete` ตรงๆ)
- `translator/response/openai-responses.js`: `response.incomplete` ปิด stream แบบเดียวกับ `completed` แต่ใช้เหตุผลจาก `incomplete_details`
- `utils/usageTracking.js` `extractUsage`: อ่าน usage จาก `response.incomplete` ด้วย
- `responsesStreamHelpers.js` (ชุด terminal ของ stream ที่ไม่มี `[DONE]`) **ไม่ต้องแก้** — มีเทส guard ยืนยันว่าเขียวอยู่แล้ว

**Test:** `tests/unit/responses-incomplete-terminal.test.js` 11 tests (fixture สังเคราะห์ตามรูป event จริงของ Meta, ไม่มี token/prompt_cache_key):
client OpenAI/Claude/Responses × non-stream/stream + usage ถูกบันทึกทั้ง 4 แบบ + guard ไม่มี `[DONE]` — รันกับ source ก่อนแก้: แดง 9 / เขียว 2
(passthrough ไป client Responses stream และ guard ไม่มี `[DONE]` — ทางนี้ส่ง event ดิบอยู่แล้ว) → หลังแก้เขียว 11/11
· full suite เทียบรอบ LP-020: 3,714 tests / 3,514 passed / 101 failed, **0 pass→fail** · eslint ผ่าน

**ยืนยัน live (2026-10-15, chatCore + `MuseExecutor` จริงกับ `api.meta.ai`, `max_tokens: 400`):**
- รอบ 1 (20 ครั้ง ผสม OpenAI/Claude): ปกติ 16 · หมด budget 3 → `finish_reason: "length"` + `completion_tokens: 400` · 1 ครั้งได้ error result
  (body ไม่มี `choices` = ทาง `createErrorResult` เท่านั้น ไม่ใช่ 200 ว่าง; ไม่ได้เก็บ status ไว้ — รอบ 2 ไม่เกิดซ้ำ)
- รอบ 2 (24 ครั้ง OpenAI non-stream): ปกติ 19 · หมด budget 5 → `length` + usage ครบทุกครั้ง · ไม่มี `in_progress` เหลือเลย

**ผลข้างเคียงที่ควรรู้:** client ที่ตั้ง `max_tokens` ต่ำกับ muse ยังได้ content ว่างได้ (Meta ไม่มี message ให้) แต่ตอนนี้ได้ `length` ตามมาตรฐาน
→ client ที่ดี (Claude Code / SDK) จะรู้ว่าต้องเพิ่ม budget ไม่ใช่เข้าใจว่าโมเดลตอบว่าง; ถ้าต้องการให้ fallback ข้าม provider ในเคสนี้ เป็นเรื่องของนโยบาย combo ไม่ใช่ของแพตช์นี้

**⚠️ เช็คตอน upgrade:** grep `response.incomplete` ใน `open-sse/` — ถ้า upstream จัดการเองทั้ง 4 จุด (converter, sseToJson, translator stream, extractUsage)
→ รันเทสนี้บน upstream เปล่า ถ้าเขียว 11/11 = UPSTREAM_FIXED; ถ้าเขียวบางส่วน = CASE C เก็บเฉพาะจุดที่ยังแดง

## LP-043: Grok Web (`gw/grok-video`) ล็อก 480p และรับรูปทำ image-to-video ไม่ได้

**Status:** ACTIVE · **Commits:** `cc49487c` (720p) + `2f30f42d` (image-to-video) · **Implemented:** 2026-11-09 · **Upstream:** ยังไม่มี (v0.5.116 ฝัง `GROK_VIDEO_RESOLUTION = "480p"` และสร้างแค่ `textToVideo`) → CASE A
**Deploy (2026-11-09):** `npm run cli:pack` (33s) — ตรวจ tarball: `IMAGINE_SELF_UPLOAD_FILE_SOURCE` / `imageToVideo` อยู่ใน server chunk, ไม่มี `GROK_VIDEO_RESOLUTION` เดิม
→ หยุด launcher 72124 + server 72148 (ตรวจ PID จาก `launcher.pid` ว่าเป็น `9router/cli.js` / `next-server` ลูกของ launcher — ไม่แตะ `next-server v16.2.10` PID 772 / 2955 ของโปรเจกต์อื่น)
→ `npm install --global ./9router-0.5.116.tgz` (changed 11 packages) → `launchctl kickstart` → `/api/health` ok · gateway ดับ 13:41:27–13:41:35 (~8 วินาที), tray ขึ้น, DB driver `better-sqlite3`
· ⚠️ stream ที่ค้างถูกตัด 1 ตัว: `9-orchestrator` → `cx/gpt-6-astra(xhigh)` เริ่ม 13:41:07 ยังไม่ DONE ตอนหยุด — สคริปต์รอช่วงเงียบดูแค่ "บรรทัด log ล่าสุดเก่ากว่า 20 วินาที"
ซึ่งไม่พอ (stream ที่คิดนานไม่พิมพ์ log ระหว่างทาง) — ครั้งหน้าต้องตรวจว่าไม่มี `▶ POST` ที่ยังไม่มี `DONE` / `✗` ตามมา
**ยืนยัน live ผ่าน gateway จริง (13:41:47–13:42:12):** `POST /v1/videos/generations` ด้วย API key ของ gateway,
body `{ "model": "gw/grok-video", "prompt": …, "image": { "url": <jpg บน upload.wikimedia.org> }, "resolution": "720p" }` → HTTP 200 ใน 25 วินาที,
`x-9router-connection-id` = connection grok-web, log `[GROK-WEB] video generation completed` · ไฟล์ 1056×864 24fps 6.04s + AAC, เฟรมแรกตรงรูปอ้างอิง เฟรมท้ายแมวเงยหน้าตาม prompt

**อาการ:**
- `grok-video` ได้ 480p เสมอแม้บัญชี SuperGrok — executor ฝัง `resolutionName: "480p"` ไม่สน `resolution` ที่ `videoCore` ส่งมาให้อยู่แล้ว
- ส่งรูปไปแล้วถูกทิ้งเงียบๆ ได้วิดีโอจาก text ล้วน — executor สร้างแค่ `mediaGenInput.textToVideo`; และ body แบบ xAI `image: { url }` ถูก `videoCore` กรองทิ้งเพราะรับแค่ string

**ข้อมูลจาก grok.com (2026-11-09, บัญชี SuperGrok):**
- `resolutionName` เป็นค่าที่ client เลือกเอง — ยิง `720p` ได้ HTTP 200, stream ตอบ `resolutionName: "720p"`, `width: 1280`, `height: 720`; ไฟล์จริง 1280×720 H.264 24fps 6.04s + AAC (ffprobe)
- JS bundle ของ grok.com/imagine (`cdn.grok.com/_next/static/chunks/*`): image-to-video =
  `POST /rest/app-chat/upload-file` `{ fileName, fileMimeType, content: <base64>, fileSource: "IMAGINE_SELF_UPLOAD_FILE_SOURCE" }` → `fileMetadataId`
  แล้ว `conversations/new` ด้วย `mediaGenInput.imageToVideo { prompt, inputAssets: [fileMetadataId], aspectRatio?, duration, resolutionName, mode }`
  (server แปลงเป็น `videoGenModelConfig.imageReferences` + `isRootUserUploaded: true`)
- ไม่ส่ง `aspectRatio` ใน `imageToVideo` → grok ใช้สัดส่วนของรูป: รูป 404×720 → วิดีโอ 704×1280, รูป 2370×1927 → 1056×864 (pixel budget ใกล้ 1280×720)
- comment เดิม "video quota ~1 ต่อวัน" ไม่ตรงกับบัญชีนี้ (สร้างได้ 5+ คลิปในวันเดียว) — แก้ comment แล้ว แต่ยังส่ง 1 request ต่อครั้งเหมือนเดิม

**แก้:**
- part 1 `cc49487c` — `resolveVideoResolution()`: ไม่ส่ง = `480p` (บัญชีฟรีใช้ได้เหมือนเดิม), `480p`/`720p` ส่งผ่าน, ค่าอื่น → 400 ก่อนเรียก grok.com · registry `grok-video` params + `resolution`
- part 2 `2f30f42d` — รูป 1 รูปต่อ request:
  - `resolveInputImage()`: `http(s)` URL → `fetchImageAsBase64` เท่านั้น; `data:image/*;base64,` ใช้ตรง; อย่างอื่น / URL ที่ถูกบล็อก / มากกว่า 1 รูป → 400 ก่อนเรียก grok.com
  - `uploadGrokImage()` → `fileMetadataId`; upload ล้มเหลว → throw พร้อม status จริง (ไม่ไปขั้นสร้างวิดีโอ)
  - `buildGrokVideoPayload()` มี `inputAssetId` → `imageToVideo` + `fileAttachments: [id]`, `mode: "custom"`, ไม่ส่ง `aspectRatio` ถ้าไม่มี `size`
  - `grokHeaders()` ใช้ร่วมกันระหว่าง upload กับ turn (แทน header ที่เขียนซ้ำใน loop)
  - `videoCore.executeExecutorDrivenVideo`: `image` / `images[]` รับ object `{ url }` ด้วย (มีผลกับ executor-driven provider ทุกตัว — เดิม object ถูกทิ้ง)
  - registry `grok-video` params + `image`

**Security:**
- ไม่มี fetch ใหม่ที่ไม่ผ่าน guard — URL รูปผ่าน `fetchImageAsBase64` (DNS pin กัน rebinding, บล็อก private/loopback/metadata/CGNAT, `redirect: manual`, ≤10MB, ตรวจ magic bytes) และจำกัดเวลา 10s รวมกับ signal ของ request (`AbortSignal.any`)
- error ฝั่ง input เป็น 400 → `checkFallbackError` ถือเป็น request-scoped ไม่ล็อก connection; upload ได้ 401/403 → ส่ง status จริงให้ระบบ mark connection (คุกกี้หมดอายุ)
- รูปที่อัปโหลดค้างอยู่ในบัญชี grok.com ของเจ้าของคุกกี้ · รูปที่อัปโหลดโดน `MODERATION_RULE_UPLOADED` (เข้มกว่า โดยเฉพาะรูปคนจริง)
- ไม่ได้แก้ (นอกขอบเขต): LOW เดิม — `findGrokVideoUrl` ส่ง Cookie ไป host ของ video URL โดยไม่ตรวจ host ยังอยู่ · `uc-web` `resolveImageBytes` ดึง URL รูปด้วย `fetch` ตรง ไม่มี SSRF guard

**Test:** `tests/unit/grok-web-video.test.js` 11 tests (mock `grokTlsClient` + `fetchImageAsBase64`, ไม่มีคุกกี้จริง): 480p default / 720p / 1080p → 400 /
upload data URI → `imageToVideo` / aspect ตามรูปเว้นแต่มี `size` / URL ผ่าน fetcher ที่มี guard / URL ถูกบล็อก → 400 / `file://` → 400 / 2 รูป → 400 / upload 401 ไม่ไปขั้นสร้าง /
`videoCore` รับ `image: { url }` — รันกับ source ก่อนแก้: แดง 10 / เขียว 1 (480p default) → หลังแก้ 11/11
· เทส video ที่เกี่ยวข้อง 5 ไฟล์ 72/72 · full suite 4,717 tests: 4,570 passed / 48 failed — **ชุด failure เดียวกับ HEAD `1e9b76a7` ทุกตัว (0 pass→fail)**;
`verify-no-regression.mjs` รายงาน 48 เพราะ `known-fails.txt` ไม่รวมเทสที่แดงอยู่เดิมชุดนี้ (17 ไฟล์ เช่น oauth-cursor-auto-import, qoder-proxy-replay, token-refresh-generic) · eslint ผ่าน
· ⚠️ รัน full suite แล้ว vitest เขียน snapshot ใหม่ลง `tests/translator/__snapshots__/golden-url-header.test.js.snap` (chatgpt-web ฯลฯ) — revert ทิ้งแล้ว ไม่อยู่ใน commit

**ยืนยัน live (2026-11-09):**
- probe ตรงกับ grok.com: text-to-video 720p → 1280×720 · image-to-video 720p (รูป 16:9) → 1280×720, SSIM เฟรมแรกเทียบรูป 0.989 · ไม่ส่ง aspect + รูปแนวตั้ง → 704×1280
- โค้ดหลังแก้ (`handleVideoProxyCore` → `GrokWebExecutor` จาก source ใต้ vitest, ไม่ผ่าน gateway ที่รันอยู่): body แบบ xAI
  `{ model: "grok-video", prompt, image: { url: <jpg บน upload.wikimedia.org> }, resolution: "720p" }` → success, 1056×864 6.04s, เฟรมแรกตรงรูป

**วิธีใช้:**
```bash
curl -s http://localhost:20128/v1/videos/generations -H "Authorization: Bearer $KEY" -H "Content-Type: application/json" \
  -d '{"model":"gw/grok-video","prompt":"The woman slowly turns toward the camera and smiles","image":{"url":"https://example.com/person.jpg"},"resolution":"720p"}'
# image รับ "https://…", "data:image/jpeg;base64,…", หรือ { "url": … } · ไม่ใส่ image = text-to-video · ไม่ใส่ resolution = 480p
```

**⚠️ เช็คตอน upgrade:** grep `GROK_VIDEO_RESOLUTION` / `imageToVideo` / `upload-file` ใน `open-sse/executors/grok-web.js` และ `ref?.url` ใน `videoCore.js` —
ถ้า upstream รับ `resolution` + ทำ image-to-video เอง → รันเทสนี้บน upstream เปล่า: เขียว 11/11 = UPSTREAM_FIXED, เขียวบางส่วน = CASE C

## LP-044: Codex `gpt-6.3-astra` ใช้ไม่ได้ (400 `model_not_in_accessible_catalog`) + ไม่มีราคา/caps

**Status:** ACTIVE / **MODIFIED (v0.6.3, CASE C)** · **Commit:** `14cd82a5` (+ resolve ใน merge `33ce2bee`, เทส `469c0da9`) · **Implemented:** 2026-12-12 (รอบ v0.5.131) · **Upstream:** `07f4f3ac` "feat(codex): add GPT 6.3 Astra and bump the Codex identity to 0.177.1" (v0.6.2)

> **v0.6.3 (2026-12-16):** upstream ลง `gpt-6.3-astra` / `[1m]` เป็น `responsesLite` + `GPT_6_LITE_THINKING_LEVELS` (low…max) — ตรงกับ catalog จริงของ Codex (`use_responses_lite: true`, effort ถึง max) ดีกว่าแบบเต็มของเรา · identity `0.177.1` (≥ 0.177.0 ที่ backend ต้องการ) · ราคา id หลักเท่ากับของเรา (+ backfill `gpt-6.2-astra`/`gpt-6.2-sol`) → **ถอด** registry, identity 0.177.3, ราคา id หลัก (ใช้ของ upstream) · **คงไว้:** caps `gpt-6.3-astra` 272K/128K + `[1m]` = `CODEX_EXTENDED_CAPS` 872K (upstream เปล่าได้ 1,050,000 จาก glob ทั้งคู่) และราคา `gpt-6.3-astra[1m]` = `MODEL_PRICING["gpt-6.3-astra"]` (upstream เปล่า = null → $0) · identity ลงจาก 0.177.3 → 0.177.1 (ยังผ่านเกณฑ์ ≥ 0.177.0 ตามที่ upstream ระบุ) ควรยืนยัน live หลังติดตั้ง · `gpt-6.2-sol[1m]` ฯลฯ ก็ยัง $0 บน upstream (นอกขอบเขตแพตช์นี้)

**อาการ:** `cx/gpt-6.3-astra` → `server.log` 2026-12-12 10:17 `✗ ERROR 400` — `"The 'gpt-6.3-astra' model is not supported when using Codex with a ChatGPT account."` (`code: model_not_found`, `subreason: model_not_in_accessible_catalog`) ทั้งสองบัญชี Codex · ถ้าใช้ได้ก็จะถูกคิด **$0** (ไม่มีแถวราคา) และประกาศ context 1.05M (glob `*gpt-6*`) แทน window จริงของ Codex

**Root cause:**
1. Gateway ประกาศตัวเป็น Codex CLI `0.167.1` (`registry/codex.js` `CODEX_CLI_VERSION` → header `version`, `User-Agent`, `client_version` ของ `/models`) — backend เปิด gpt-6.3-astra ให้ client รุ่นใหม่เท่านั้น: `~/.codex/models_cache.json` ของ Codex CLI ที่ติดตั้งจริง (`client_version` 0.177.3, fetch 2026-12-12) มี `gpt-6.3-astra` (priority 1) · แบบเดียวกับที่ upstream bump identity ตอนเปิด gpt-6.1-sol (`ca6e8407`, `aaf9b65f`)
2. ไม่มีแถว registry / caps / ราคา (`gpt-6.2-astra` ของ upstream ก็ไม่มี caps/ราคาเช่นกัน — ไม่ได้แก้ในแพตช์นี้)

**แก้:**
- `CODEX_CLI_VERSION` 0.167.1 → **0.177.3** (= npm `@openai/codex` `latest` 2026-12-11 และ = Codex CLI ในเครื่อง) — กระทบทุก request ของ Codex (chat, image, STT, `/models`) เหมือน bump ครั้งก่อนของ upstream
- registry: `gpt-6.3-astra` + `gpt-6.3-astra[1m]` (`upstreamModelId`) แบบเต็ม (ไม่ใช่ Lite) เหมือน `gpt-6.2-astra` · catalog ของ Codex ต่างจาก 6.2-astra แค่ effort `persistent` เพิ่ม, `input_modalities` มี `audio`, default effort medium — **ไม่ได้เปิด `persistent`/`ultra` และ `audioInput`** (ให้เท่ากับ gpt-6.x ตัวอื่น)
- caps (`PROVIDER_CAPABILITIES.codex`): 272,000 / 128,000 (Codex `context_window`), `[1m]` = `CODEX_EXTENDED_CAPS` (872,000 = `max_context_window`)
- ราคา (developers.openai.com/api/docs/pricing ตรวจ 2026-12-12 — เท่ากับ gpt-6.2-astra): input 8 · cached 0.40 · output 40 · cache write (30m) 10 · **long context (>272K input) ทั้ง request** 16 / 0.80 / 60 / 20 — ใช้ `long_context` ที่ upstream ทำไว้ให้ Haiku 5.5 · แถวเดียวใช้ร่วมกับ `[1m]`; `(high)` / `-high` ได้ราคาเดียวกันผ่าน LP-008

**เทส:** `tests/unit/codex-gpt-6-3-astra.test.js` (6) — registry/upstreamModelId, caps 272K/872K, effort levels, ราคา 4 รูปแบบ id, tier long context, request จริงผ่าน `CodexExecutor` ส่ง `version`/`User-Agent` 0.177.3 และ `model: gpt-6.3-astra` · ปรับ `codex-gpt6-lite` + `providers-baseline.json` เป็น 0.177.3

**ยืนยัน live (2026-12-12 10:48):** `9-orchestrator` → `cx/gpt-6.3-astra(medium)` 6/6 สำเร็จบน identity 0.177.3 และไม่มี log ราคา $0 · **ก่อนติดตั้ง:** การ query catalog ของ backend ด้วย token ของ Codex ถูก classifier ของ auto mode ปฏิเสธ จึงยังไม่ได้พิสูจน์ว่า 0.177.3 พอ/รุ่นต่ำสุดคือเท่าไร → หลังติดตั้งให้ยิง `cx/gpt-6.3-astra` 1 ครั้ง (คาดว่า 200) และดู `cx/gpt-6.1-sol` / `gpt-6.2-sol` ยังปกติ · ถ้ายัง 400 ให้ดู catalog ที่ client_version อื่น

**Re-apply:** ถ้า upstream เพิ่ม gpt-6.3 เอง → เทียบ caps/ราคา/identity แล้วถอด (CASE B/C) · ถ้า upstream bump `CODEX_CLI_VERSION` สูงกว่า 0.177.3 → ใช้ของ upstream

## Patch ที่ยังไม่ได้แก้ (รอตัดสินใจ)

### TODO (ต่อจาก LP-032): ขนาด `usageHistory` โตไม่มีเพดาน — ทบทวนราว ม.ค.–ก.พ. 2027

**สถานะ:** ยังไม่ทำ (ผู้ใช้ขอให้จดไว้ก่อน 2026-10-03) · ทำไปแล้วเฉพาะเรื่อง**ความเร็ว** (`4d4150ce` จำกัดช่วงวันที่ก่อนรวมยอด) — **ขนาด DB ยังไม่ได้แก้**

**ตัวเลขตอนจด (2026-10-03):** `data.sqlite` 144 MB · `usageHistory` 228K แถว (เริ่ม 2026-07-15) · ราว 6,300 แถว/วัน
- upstream เอง: ~460 bytes/แถว (ข้อมูล + index) ≈ 2.9 MB/วัน ≈ 1 GB/ปี — **upstream ไม่มี retention เลย** (ไม่มี `DELETE FROM usageHistory` ที่ไหน)
- ส่วนที่ LP-032 เพิ่ม (`sessionId` + `meta` + `idx_uh_session`): ~155 bytes/แถว ≈ 1 MB/วัน ≈ 370 MB/ปี (+34%)

**ทางเลือกที่ยังไม่ได้ทำ:**
1. **Partial index** — `idx_uh_session` ตอนนี้ 7.5 MB ทั้งที่มีแถวที่มี sessionId แค่หลักร้อย เพราะแถว NULL (ข้อมูลก่อน LP-032) ถูก index ด้วย
   แก้: `CREATE INDEX … ON usageHistory(sessionId, timestamp) WHERE sessionId IS NOT NULL` — ต้องแตะ `src/lib/db/schema.js` (ไฟล์ upstream) + drop index เดิม
   ประโยชน์ลดลงเรื่อยๆ เพราะแถวใหม่มี sessionId เกือบทั้งหมด → คุ้มเฉพาะถ้าอยากคืนพื้นที่ส่วน NULL
2. **Retention** (แก้ที่ต้นเหตุ) — ลบ/ย้ายแถว `usageHistory` เก่ากว่า N เดือน (เช่น 12) ด้วย job แยก
   ⚠️ กระทบของ upstream: แท็บ Overview/Details, `scripts/backfill-usage-cost.mjs` (LP-012) และยอดย้อนหลัง — ต้องเช็คก่อนว่า Overview อ่าน `usageDaily` (ยอดรวมรายวัน) หรือ `usageHistory` ช่วงไหน
   ทางที่ปลอดภัยกว่า: archive ไปไฟล์ SQLite แยกก่อนลบ · ต้อง `VACUUM` หลังลบถึงจะคืนพื้นที่ไฟล์ (ทำตอน gateway หยุด)
3. ถ้า upstream เพิ่ม retention / ลบข้อมูลเก่าเอง → เทียบแล้วปิด TODO นี้

**ตอนกลับมาทำ:** วัดใหม่ก่อน — `du -h ~/.9router/db/data.sqlite` และ `sqlite3 -readonly ~/.9router/db/data.sqlite "select name, sum(pgsize)/1048576.0 from dbstat group by name order by 2 desc limit 8;"`
ความเร็วแท็บ Sessions ไม่ต้องห่วงแล้ว (คงที่ ~0.2 วิ ตามช่วง 30 วัน) — เรื่องนี้เป็นเรื่องพื้นที่ดิสก์อย่างเดียว

### ~~TODO: muse ตอบว่าง (`finish_reason: in_progress`) เป็นพักๆ~~ — ปิดแล้ว → LP-041 (`6c969135`, 2026-10-15)

- เดิมจดว่า "stream ของ Meta จบก่อน `response.completed`" และเสนอให้คืน 502 — **ทั้งสองข้อผิด**: stream ครบ แต่จบด้วย `response.incomplete`
  (`max_output_tokens`) เพราะ reasoning ใช้ budget หมด → แก้เป็น `finish_reason: "length"` + บันทึก usage (ดู LP-041)

### TODO: muse `(max)` เงียบเกิน 5 นาที → `UND_ERR_BODY_TIMEOUT` → fast-worker ล้ม — รอทดสอบหลัง LP-036

**สถานะ:** ยังไม่แก้ (ผู้ใช้ขอรอทดสอบงานรอบใหม่หลัง deploy LP-035/036 ก่อน, 2026-10-04) · พบจาก session MaeModAI `77a9dc57` (9router) เทียบ MaeModAI-3 (native)
ข้อมูลวิเคราะห์: `node scripts/local/session-analysis/collect.mjs` → `analysis/compare-2026-10-04-native-vs-9router.md` (native 1h00m vs 9router 3h33m แล้วหยุดกลางทาง)

**ต้นเหตุจริงของ "Failed to convert streaming response to JSON":** `server.error.log` บรรทัด `[ChatCore] Responses API SSE→JSON failed: TypeError: terminated` → `cause: BodyTimeoutError` (`UND_ERR_BODY_TIMEOUT`)
= undici `bodyTimeout` default 300s (9router ไม่ได้ตั้งเอง) ตัดเมื่อ upstream ไม่ส่ง byte เลย 5 นาที
1. muse `(max)` คิดนาน: output เฉลี่ย 4.8K token/call สูงสุด 24K (14/71 call > 10K) บาง call เงียบ > 5 นาที
2. stream ฝั่ง Claude Code ล้ม → Claude Code ยิงซ้ำแบบ non-stream → 9router ต้องรอ (`handleForcedSSEToJson`) → body timeout 300s → 502 → lock account 30s → fallback glm
3. Claude Code timeout เองด้วย → subagent จบด้วย "Request timed out (server_error)" (fast-worker "Implement media core" ตาย 2 ครั้ง 11:53, 12:54)
- ป้าย `STREAM` ใน log คือขา 9router→muse (forceStream) ไม่ใช่ของ client — request non-stream ของ client ก็ขึ้น `STREAM` (ดู `ttftMs` ว่างใน `usageHistory.meta` แทน)

**ทางเลือก (ยังไม่ได้ทำ):**
1. ลด effort muse ใน combo `9-fast-worker` จาก `(max)` → `(high)`/`(medium)` — แก้ตรงจุด ไม่แตะโค้ด (แนะนำ)
2. ตั้ง undici `bodyTimeout` ให้สอดคล้อง `STREAM_STALL_TIMEOUT_MS` (360s) — ลดอาการเท่านั้น turn ยังช้า
3. เปลี่ยนโมเดลแรกของ fast-worker แล้วรันงานเดิมเทียบด้วย `compare.mjs`

**ผลหลัง deploy LP-036 (13:55–14:28 วันเดียวกัน):** muse cache 96.5% (93 req), latency เฉลี่ย 28 วิ (เดิม 84), ไม่มี muse error/fallback → ผู้ใช้เลือก**ไม่แก้ timeout** รอดูว่ารอดไหม (ผู้ใช้: ไม่ควรเกิน 5 นาทีอยู่แล้ว)
**ผลจนจบงาน (06:54–10:46 UTC):** fast-worker บน muse 442 call · cache 98.5% · เฉลี่ย 21 วิ/call (เดิม 271) · ยาวสุด 6m12s แต่สำเร็จ · **0 error / 0 fallback / 0 non-stream retry** → ยังไม่ต้องแก้ timeout; ปิด TODO นี้ได้ถ้ารอบหน้ายังไม่เจอ (สรุป: `analysis/findings-2026-10-04-native-vs-9router.md`)

**ถ้ายังล้มอีก — ด่าน timeout ทั้งหมด (ตรวจ 2026-10-04, Claude Code 2.1.289):**

| ด่าน | ค่าเดิม | ปรับที่ |
|---|---|---|
| Claude Code stream idle (ไม่มี event) → ตกไป non-stream fallback | 300s (ช่วงที่รับ 300–1800s, ต่ำกว่า 300 = 300) | env `CLAUDE_STREAM_IDLE_TIMEOUT_MS` |
| Claude Code request non-stream | 600s | env `API_TIMEOUT_MS` |
| 9router undici `bodyTimeout` (global fetch, ไม่มี dispatcher ถ้าไม่ใช้ proxy) | 300s | ต้องแก้โค้ด (`setGlobalDispatcher`/Agent ใน `open-sse/utils/proxyFetch.js`) |
| 9router stall watchdog (`pipeWithDisconnect`) | 360s | env `STREAM_STALL_TIMEOUT_MS` (plist) |

- pattern ใน log: muse START (stream) → ~6 นาทีต่อมา START ซ้ำ จำนวน MSG เท่าเดิม (= Claude Code idle 300s แล้วยิง non-stream) → FAIL 70–90 วิหลัง START ที่สอง → glm (`JSON`) — 11:36/11:41, 12:15/12:21, 12:42/12:48, 13:23/13:29
- **ยังไม่เข้าใจ:** FAIL ที่ 70–90 วิไม่ตรงกับ bodyTimeout 300s — log ไม่มี request id ให้จับคู่ error กับ request
- ค่าที่เสนอไว้ (ถ้าจะแก้): 9router undici + stall 900s < `CLAUDE_STREAM_IDLE_TIMEOUT_MS=960000` < `API_TIMEOUT_MS=1500000` (9router ตัดก่อนเพื่อ fallback glm ใน request เดียว) · call ยาวสุดที่สำเร็จ 7m47s

**ตอนกลับมาดู:** รันงานเดิมผ่าน 9router หลัง LP-036 → `collect.mjs` + `compare.mjs` เทียบกับ run 2026-10-04; ดู `grep -a "STALL TIMEOUT\|SSE→JSON failed" ~/.9router/logs/server*.log` (LP-035 บอก chunks/bytes ก่อนเงียบ)

### Bug A → แก้แล้วเป็น LP-026 (ดูหัวข้อ LP-026 ด้านบน) — บันทึกเดิม:

#### Bug A: `reason` injection ใน tool schema ว่าง (gemini/antigravity path)

**สถานะ:** NEEDS_REVIEW — ประเด็นเดิมที่ยังไม่ได้แก้ · **ไฟล์:** `open-sse/translator/formats/gemini.js`, `cleanJSONSchemaForAntigravity()`

**ตรวจซ้ำ v0.5.91 (2026-09-28):** ยังเหมือนเดิมทุกอย่าง — `cleanJSONSchemaForAntigravity({type:"object",properties:{}})` คืน `properties.reason` + `required:["reason"]` (`gemini.js:401,406,413,418`) upstream ไม่แก้ในรอบนี้

**ตรวจซ้ำ v0.5.86 (2026-09-24):** การเรียก cleaner ด้วย `{type: "object", properties: {}}` ยังได้ `properties.reason` และ `required: ["reason"]`; ยืนยันได้ในระดับ schema transformation รอบนี้ ไม่ได้รัน live Gemini tool-call เพื่อยืนยัน error ฝั่ง Claude Code ซ้ำ ควรแยกแก้และทดสอบ empty-tool round-trip ก่อนปิดประเด็น

- `cleanJSONSchemaForAntigravity` ฝัง `reason` เป็น **required** field ลง tool ที่ schema ว่าง (เช่น `TaskList`)
- model เห็น schema บอก `reason` required → ส่ง `{"reason":"..."}` กลับมา
- ฝั่ง response (`openai-to-claude.js`) ไม่ strip → Claude Code ตีตก `InputValidationError: unexpected parameter 'reason'`

**ทางแก้ที่เลือกไว้:** ตัด `obj.required = ["reason"]` (ทำให้เป็น optional) หรือ strip `reason` ตอน response
**หมายเหตุ:** upstream v0.5.45 ขยาย injection ให้ครอบคลุม schema ว่าง `{}` มากขึ้น (commit `e3e3e235`) — bug ยังอยู่และกว้างขึ้น

### Bug C: grok-cli non-stream บน `/v1/messages` คืน body รูปแบบ OpenAI

**สถานะ:** แก้แล้ว 2026-10-01 → ย้ายไปเป็น **LP-016** (commit `8f7c6cde`) ดูรายละเอียดด้านบน

### Bug E → แก้แล้วเป็น LP-022 (ดูหัวข้อ LP-022 ด้านบน)

### Bug D → แก้แล้วเป็น LP-024 (ดูหัวข้อ LP-024 ด้านบน) — บันทึกเดิม:

#### Bug D: antigravity non-stream บน `/v1/messages` คืน body รูปแบบ OpenAI

**สถานะ:** NEEDS_REVIEW — พบระหว่าง live probe หลังอัปเดต v0.5.95 (2026-10-02), ยังไม่ได้วิเคราะห์ root cause (นอกขอบเขต upgrade)

- `POST /v1/messages` + `ag/gemini-3.8-flash` (หรือ combo `9-fast-worker` ที่ตกไป antigravity) + `stream:false` → `content-type: application/json`
  แต่ body เป็น `{"object":"chat.completion","choices":[...]}` แทน `{"type":"message",...}` — อาการเดียวกับ Bug C/LP-016 แต่คนละเส้นทาง (ไม่ใช่ `handleForcedSSEToJson` ของ grok/codex)
- stream ปกติ → **ไม่กระทบ Claude Code**; กระทบเฉพาะ client non-stream
- ยังไม่ได้เทียบกับ v0.5.91 / upstream เปล่า — ตรวจก่อนแก้ (อาจเป็น CASE A); ดู LP-016 เป็นแนวทาง (`openAICompletionToClaudeMessage`)
