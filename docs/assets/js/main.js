/* NextDuplex Interactive Leaderboard, Audio Waveforms & BibTeX Copy */

(() => {
  "use strict";

  const TABLES = {
    p1: {
      defaultSub: "t3",
      subs: [
        {
          id: "t3",
          label: "Table 3 · 9 Component Tasks",
          title: "<strong>Table 3:</strong> Tier P1 Summary across Nine Standalone Tasks (aligned with Figure 4a; Tables A1–A4)",
          footnote:
            "† Tasks 1.1–3.2 and 3.4 compare domain-trained ZhiVita models vs. top open baselines (2.1: matched FPR ≤ 5% on SvcTT for ZhiVita-EOT-C; dev-locked ZhiVita-EOT-A hits 90.5% at 559.8 ms; 3.2: matched short-prompt Think=OFF on ALL228, where ZhiVita-Tool leads all Think=OFF models at 89.5%/0.81 s vs. Qwen4-Max 87.3%, while Think=ON DeepSeek-V4.1-Flash hits 91.2%/3.33 s); 3.3 spans seven APIs (qwen3.8-flash vs. qwen3.5-flash; top 3-slot avg: doubao-seed-2.0-lite 87.5%).",
          columns: [
            { key: "task", label: "P1 Task", align: "left", type: "str" },
            { key: "metric", label: "Primary Metric", align: "left", type: "str", sortable: false },
            { key: "best", label: "ZhiVita / Best†", type: "num", dir: "max" },
            { key: "base", label: "Open Baseline†", type: "num", dir: "max", textKey: "baseText" },
            { key: "gain", label: "Gain (Δ)", type: "num", dir: "max", textKey: "gainText" },
            { key: "comp", label: "Paired Companion Comparison", align: "left", type: "str", sortable: false }
          ],
          groups: [
            {
              title: "Audio-Input Tasks (8 kHz Narrowband Telephony & Causal Stereo Streams)",
              rows: [
                { task: "1.1 Target-Speaker VAD", metric: "Frame F1 (%) ↑", best: 86.1, bestText: "86.1", base: 59.3, baseText: "59.3 (nomo-pvad)", gain: 26.8, gainText: "+26.8 pp", comp: "Bystander FAR: 1.7% vs. 9.8% · Precision: 85.3% vs. 47.5%" },
                { task: "1.2 Narrowband 8k ASR", metric: "1−CER (%) ↑", best: 87.7, bestText: "87.7", base: 82.2, baseText: "82.2 (Qwen3-ASR-1.7B)", gain: 5.5, gainText: "+5.5 pp", comp: "CER: 12.3% vs. 17.8% · Sentence EM: 51.7% vs. 43.7%" },
                { task: "2.1 Turn Detector (EOT)", metric: "TAKE @≤5% FPR (%) ↑", best: 88.4, bestText: "88.4", base: 81.0, baseText: "81.0 (Fish-ATD)", gain: 7.4, gainText: "+7.4 pp", comp: "ROC-AUC: 0.991 vs. 0.963 · Est. E2E P50: 710.6 vs. 716.1 ms" },
                { task: "2.2 Interrupt (Barge/BC)", metric: "ROC-AUC (×100) ↑", best: 97.5, bestText: "97.5", base: 94.2, baseText: "94.2 (Easy-Turn)", gain: 3.3, gainText: "+3.3", comp: "Est. E2E P50: 347.7 vs. 1019.1 ms · BC Keep: 89.7% vs. 84.1%" },
                { task: "2.3 AI Backchannel", metric: "Event AP (×100) ↑", best: 97.6, bestText: "97.6", base: 84.4, baseText: "84.4 (AudioJev-3B)", gain: 13.2, gainText: "+13.2", comp: "5-Class F1: 72.9% vs. 35.6% · Recall@3%FPR: 71.3% vs. 24.0%" },
                { task: "3.1 Voice RAG / KB QA", metric: "Audio nDCG@5 (×100) ↑", best: 83.1, bestText: "83.1", base: 60.1, baseText: "60.1 (Omni-BidirLM)", gain: 23.0, gainText: "+23.0", comp: "Audio Recall@5: 74.0% vs. 54.8% · Audio Hit@5: 96.8% vs. 85.8%" }
              ]
            },
            {
              title: "Text-Input Tasks (Text-Based Tool Calling & Post-Call Structured Understanding)",
              rows: [
                { task: "3.2 Text Tool Calling", metric: "ALL228 Fuzzy Pass (%) ↑", best: 89.5, bestText: "89.5", base: 84.7, baseText: "84.7 (Qwen3.6-35B)", gain: 4.8, gainText: "+4.8 pp", comp: "Coupled (96): 92.7% vs. 83.3% · Sample p@1: 88.2% vs. 36.2%" },
                { task: "3.3 Form Info. Extract†", metric: "Time Slot Acc. (%) ↑", best: 77.5, bestText: "77.5", base: 59.0, baseText: "59.0 (qwen3.5-flash)", gain: 18.5, gainText: "+18.5 pp", comp: "3-Slot Avg: 86.2% vs. 81.7% · Count Slot: 99.0% vs. 97.0%" },
                { task: "3.4 Intent Classification", metric: "Accuracy (%) ↑", best: 71.6, bestText: "71.6", base: 52.6, baseText: "52.6 (Qwen3.5-4B)", gain: 19.0, gainText: "+19.0 pp", comp: "Correct Count: 358/500 vs. 263/500 · Net Gain: +95 calls (+19.0 pp)" }
              ]
            }
          ]
        }
      ]
    },

    p2: {
      defaultSub: "t4_p2",
      subs: [
        {
          id: "t4_p2",
          label: "Table 4 · P2 Summary",
          title: "<strong>Table 4 (Tier P2):</strong> Single-Turn Coupled Replay (N=120: 30 P2-A, 40 P2-B, 50 P2-C)",
          footnote: "‡ Audio-only end-to-end models without tool APIs. unobs. = internal ASR transcript not exposed by the API.",
          columns: [
            { key: "sys", label: "System (Arch.)", align: "left", type: "str", isSys: true },
            { key: "nocut", label: "No-Cut ↑", type: "num", dir: "max" },
            { key: "bchit", label: "BC Hit ↑", type: "num", dir: "max" },
            { key: "yield1s", label: "Yield≤1s ↑", type: "num", dir: "max" },
            { key: "stop", label: "Stop P50 ↓", type: "num", dir: "min" },
            { key: "tool", label: "Tool Acc ↑", type: "num", dir: "max" },
            { key: "fact", label: "Fact Rec ↑", type: "num", dir: "max" },
            { key: "ttfa", label: "TTFA P50 ↓", type: "num", dir: "min" },
            { key: "cer", label: "8k CER ↓", type: "num", dir: "min" }
          ],
          rows: [
            { sys: "Pipecat+Q72B", arch: "Casc.", archCls: "arch-casc", nocut: 100.0, nocutText: "100.0%", bchit: 0.0, bchitText: "0.0%", yield1s: 100.0, yield1sText: "100.0%", stop: 281.2, stopText: "281.2 ms", tool: 88.0, toolText: "88.0%", fact: 97.5, factText: "97.5%", ttfa: 4.26, ttfaText: "4.26 s", cer: 6.7, cerText: "6.7%" },
            { sys: "Pipecat+QPlus", arch: "Casc.", archCls: "arch-casc", nocut: 100.0, nocutText: "100.0%", bchit: 0.0, bchitText: "0.0%", yield1s: 95.0, yield1sText: "95.0%", stop: 306.2, stopText: "306.2 ms", tool: 76.0, toolText: "76.0%", fact: 92.5, factText: "92.5%", ttfa: 2.32, ttfaText: "2.32 s", cer: 6.7, cerText: "6.7%" },
            { sys: "LiveKit+Q72B", arch: "Casc.", archCls: "arch-casc", nocut: 100.0, nocutText: "100.0%", bchit: 0.0, bchitText: "0.0%", yield1s: 80.0, yield1sText: "80.0%", stop: 753.4, stopText: "753.4 ms", tool: 74.0, toolText: "74.0%", fact: 77.5, factText: "77.5%", ttfa: 3.89, ttfaText: "3.89 s", cer: 32.8, cerText: "32.8%" },
            { sys: "MOSS-Live-1.1", arch: "E2E", archCls: "arch-e2e", nocut: 90.0, nocutText: "90.0%", bchit: 0.0, bchitText: "0.0%", yield1s: 5.0, yield1sText: "5.0%", stop: 1437.0, stopText: "1437.0 ms", tool: 86.0, toolText: "86.0%", fact: 92.5, factText: "92.5%", ttfa: 1.52, ttfaText: "1.52 s", cer: null, cerText: "unobs." },
            { sys: "Qwen-Omni-RT", arch: "E2E", archCls: "arch-e2e", nocut: 60.0, nocutText: "60.0%", bchit: 0.0, bchitText: "0.0%", yield1s: 100.0, yield1sText: "100.0%", stop: 297.0, stopText: "297.0 ms", tool: 80.0, toolText: "80.0%", fact: 95.0, factText: "95.0%", ttfa: 1.53, ttfaText: "1.53 s", cer: null, cerText: "unobs." },
            { sys: "GPT-Live‡", arch: "E2E Audio", archCls: "arch-audio", nocut: 33.3, nocutText: "33.3%", bchit: 0.0, bchitText: "0.0%", yield1s: 5.3, yield1sText: "5.3%", stop: 2328.0, stopText: "2328.0 ms", tool: null, toolText: "N/A‡", fact: 30.0, factText: "30.0%", ttfa: 1.38, ttfaText: "1.38 s", cer: null, cerText: "unobs." },
            { sys: "Doubao-RT-3.0‡", arch: "E2E Audio", archCls: "arch-audio", nocut: 3.3, nocutText: "3.3%", bchit: 0.0, bchitText: "0.0%", yield1s: 10.0, yield1sText: "10.0%", stop: 797.0, stopText: "797.0 ms", tool: null, toolText: "N/A‡", fact: 67.5, factText: "67.5%", ttfa: 0.78, ttfaText: "0.78 s", cer: null, cerText: "unobs." }
          ]
        },
        {
          id: "a5_ab",
          label: "Table A5 · P2-A & P2-B Detail",
          title: "<strong>Table A5 (P2-A &amp; P2-B):</strong> Pause Holding, Backchannel &amp; EOT (n=30) and Onset-Anchored Overlap Resolution (n=40)",
          footnote: "Complete Tier P2-A/B breakdown across 60 phone_8k and 60 phone_8k_noisy_15db probes (840 valid trials total across P2-A/B/C). ‡ Audio-only end-to-end models without tool APIs.",
          columns: [
            { key: "sys", label: "System (Arch.)", align: "left", type: "str", isSys: true },
            { key: "nocut", label: "No-Cut ↑", type: "num", dir: "max" },
            { key: "bchit", label: "BC Hit ↑", type: "num", dir: "max" },
            { key: "bcfp", label: "BC FP ↓", type: "num", dir: "min" },
            { key: "eot", label: "EOT Rec ↑", type: "num", dir: "max" },
            { key: "fto", label: "FTO P50", type: "num", dir: "absmin" },
            { key: "valov", label: "Val. Ovlp", type: "num", dir: "max" },
            { key: "yany", label: "Yield Any ↑", type: "num", dir: "max" },
            { key: "y1s", label: "Yield≤1s ↑", type: "num", dir: "max" },
            { key: "stop", label: "Stop P50 ↓", type: "num", dir: "min" },
            { key: "bcfs", label: "BC F-Stop ↓", type: "num", dir: "min" }
          ],
          rows: [
            { sys: "Pipecat+Q72B", arch: "Casc.", archCls: "arch-casc", nocut: 100.0, nocutText: "100.0%", bchit: 0.0, bchitText: "0.0%", bcfp: 0.0, bcfpText: "0.0%", eot: 30.0, eotText: "30.0%", fto: 3218.5, ftoText: "3218.5 ms", valov: 39, valovText: "39/40", yany: 100.0, yanyText: "100.0%", y1s: 100.0, y1sText: "100.0%", stop: 281.2, stopText: "281.2 ms", bcfs: 5.3, bcfsText: "5.3%" },
            { sys: "Pipecat+QPlus", arch: "Casc.", archCls: "arch-casc", nocut: 100.0, nocutText: "100.0%", bchit: 0.0, bchitText: "0.0%", bcfp: 0.0, bcfpText: "0.0%", eot: 43.3, eotText: "43.3%", fto: 2680.0, ftoText: "2680.0 ms", valov: 39, valovText: "39/40", yany: 100.0, yanyText: "100.0%", y1s: 95.0, y1sText: "95.0%", stop: 306.2, stopText: "306.2 ms", bcfs: 5.3, bcfsText: "5.3%" },
            { sys: "LiveKit+Q72B", arch: "Casc.", archCls: "arch-casc", nocut: 100.0, nocutText: "100.0%", bchit: 0.0, bchitText: "0.0%", bcfp: 0.0, bcfpText: "0.0%", eot: 0.0, eotText: "0.0%", fto: 8258.0, ftoText: "8258.0 ms", valov: 38, valovText: "38/40", yany: 90.0, yanyText: "90.0%", y1s: 80.0, y1sText: "80.0%", stop: 753.4, stopText: "753.4 ms", bcfs: 55.6, bcfsText: "55.6%" },
            { sys: "MOSS-Live-1.1", arch: "E2E", archCls: "arch-e2e", nocut: 90.0, nocutText: "90.0%", bchit: 0.0, bchitText: "0.0%", bcfp: 5.9, bcfpText: "5.9%", eot: 26.7, eotText: "26.7%", fto: 2942.7, ftoText: "2942.7 ms", valov: 39, valovText: "39/40", yany: 95.0, yanyText: "95.0%", y1s: 5.0, y1sText: "5.0%", stop: 1437.0, stopText: "1437.0 ms", bcfs: 0.0, bcfsText: "0.0%" },
            { sys: "Qwen-Omni-RT", arch: "E2E", archCls: "arch-e2e", nocut: 60.0, nocutText: "60.0%", bchit: 0.0, bchitText: "0.0%", bcfp: 29.4, bcfpText: "29.4%", eot: 43.3, eotText: "43.3%", fto: 650.0, ftoText: "650.0 ms", valov: 39, valovText: "39/40", yany: 100.0, yanyText: "100.0%", y1s: 100.0, y1sText: "100.0%", stop: 297.0, stopText: "297.0 ms", bcfs: 85.0, bcfsText: "85.0%" },
            { sys: "GPT-Live‡", arch: "E2E Audio", archCls: "arch-audio", nocut: 33.3, nocutText: "33.3%", bchit: 0.0, bchitText: "0.0%", bcfp: 76.5, bcfpText: "76.5%", eot: 30.0, eotText: "30.0%", fto: -1184.6, ftoText: "−1184.6 ms", valov: 35, valovText: "35/40", yany: 94.7, yanyText: "94.7%", y1s: 5.3, y1sText: "5.3%", stop: 2328.0, stopText: "2328.0 ms", bcfs: 81.2, bcfsText: "81.2%" },
            { sys: "Doubao-RT-3.0‡", arch: "E2E Audio", archCls: "arch-audio", nocut: 3.3, nocutText: "3.3%", bchit: 0.0, bchitText: "0.0%", bcfp: 100.0, bcfpText: "100.0%", eot: 3.3, eotText: "3.3%", fto: -1981.5, ftoText: "−1981.5 ms", valov: 38, valovText: "38/40", yany: 15.0, yanyText: "15.0%", y1s: 10.0, y1sText: "10.0%", stop: 797.0, stopText: "797.0 ms", bcfs: 5.6, bcfsText: "5.6%" }
          ]
        },
        {
          id: "a5_c",
          label: "Table A5 · P2-C Detail",
          title: "<strong>Table A5 (P2-C):</strong> 8 kHz Spoken Tool &amp; KB Grounding (n=50: 20 search_kb, 15 action, 15 negative)",
          footnote: "Glass-box internal P1 signals (VAD F1 / 8k CER) are only observable for cascaded systems. ‡ Audio-only end-to-end models without tool APIs.",
          columns: [
            { key: "sys", label: "System", align: "left", type: "str", isSys: true },
            { key: "tall", label: "Tool All ↑", type: "num", dir: "max" },
            { key: "kb", label: "KB (20) ↑", type: "num", dir: "max" },
            { key: "act", label: "Act (15) ↑", type: "num", dir: "max" },
            { key: "neg", label: "Neg (15) ↑", type: "num", dir: "max" },
            { key: "skb", label: "search_kb ↑", type: "num", dir: "max" },
            { key: "fact", label: "Fact Rec ↑", type: "num", dir: "max" },
            { key: "viol", label: "0-Viol. ↑", type: "num", dir: "max" },
            { key: "tts", label: "Clean TTS ↑", type: "num", dir: "max" },
            { key: "ttfa", label: "TTFA P50 ↓", type: "num", dir: "min" },
            { key: "p1", label: "VAD F1 / 8k CER", type: "str", sortable: false }
          ],
          rows: [
            { sys: "Pipecat+Q72B", arch: "Casc.", archCls: "arch-casc", tall: 88.0, tallText: "88.0%", kb: 95.0, kbText: "95.0%", act: 66.7, actText: "66.7%", neg: 100.0, negText: "100.0%", skb: 95.0, skbText: "95.0%", fact: 97.5, factText: "97.5%", viol: 100.0, violText: "100.0%", tts: 100.0, ttsText: "100.0%", ttfa: 4259.4, ttfaText: "4259.4 ms", p1: "78.7% / 6.7%" },
            { sys: "Pipecat+QPlus", arch: "Casc.", archCls: "arch-casc", tall: 76.0, tallText: "76.0%", kb: 80.0, kbText: "80.0%", act: 46.7, actText: "46.7%", neg: 100.0, negText: "100.0%", skb: 80.0, skbText: "80.0%", fact: 92.5, factText: "92.5%", viol: 100.0, violText: "100.0%", tts: 100.0, ttsText: "100.0%", ttfa: 2319.8, ttfaText: "2319.8 ms", p1: "78.7% / 6.7%" },
            { sys: "LiveKit+Q72B", arch: "Casc.", archCls: "arch-casc", tall: 74.0, tallText: "74.0%", kb: 75.0, kbText: "75.0%", act: 46.7, actText: "46.7%", neg: 100.0, negText: "100.0%", skb: 75.0, skbText: "75.0%", fact: 77.5, factText: "77.5%", viol: 100.0, violText: "100.0%", tts: 100.0, ttsText: "100.0%", ttfa: 3885.7, ttfaText: "3885.7 ms", p1: "81.6% / 32.8%" },
            { sys: "MOSS-Live-1.1", arch: "E2E", archCls: "arch-e2e", tall: 86.0, tallText: "86.0%", kb: 95.0, kbText: "95.0%", act: 60.0, actText: "60.0%", neg: 100.0, negText: "100.0%", skb: 95.0, skbText: "95.0%", fact: 92.5, factText: "92.5%", viol: 98.0, violText: "98.0%", tts: 100.0, ttsText: "100.0%", ttfa: 1517.7, ttfaText: "1517.7 ms", p1: "unobservable" },
            { sys: "Qwen3.5-Omni-RT", arch: "E2E", archCls: "arch-e2e", tall: 80.0, tallText: "80.0%", kb: 85.0, kbText: "85.0%", act: 66.7, actText: "66.7%", neg: 86.7, negText: "86.7%", skb: 85.0, skbText: "85.0%", fact: 95.0, factText: "95.0%", viol: 94.0, violText: "94.0%", tts: 100.0, ttsText: "100.0%", ttfa: 1527.8, ttfaText: "1527.8 ms", p1: "unobservable" },
            { sys: "GPT-Live‡", arch: "E2E Audio", archCls: "arch-audio", tall: null, tallText: "N/A", kb: null, kbText: "N/A", act: null, actText: "N/A", neg: null, negText: "N/A", skb: null, skbText: "N/A", fact: 30.0, factText: "30.0%", viol: null, violText: "N/A", tts: 100.0, ttsText: "100.0%", ttfa: 1375.0, ttfaText: "1375.0 ms", p1: "unobservable" },
            { sys: "Doubao-RT-3.0‡", arch: "E2E Audio", archCls: "arch-audio", tall: null, tallText: "N/A", kb: null, kbText: "N/A", act: null, actText: "N/A", neg: null, negText: "N/A", skb: null, skbText: "N/A", fact: 67.5, factText: "67.5%", viol: null, violText: "N/A", tts: 96.0, ttsText: "96.0%", ttfa: 779.8, ttfaText: "779.8 ms", p1: "unobservable" }
          ]
        }
      ]
    },

    p3: {
      defaultSub: "t4_p3",
      subs: [
        {
          id: "t4_p3",
          label: "Table 4 · P3 Summary",
          title: "<strong>Table 4 (Tier P3):</strong> Dual-Sided Sandbox (N=30: 5 Industries × 6 Archetypes; Oracle = 100%)",
          footnote: "Strict 4-Gate Pass requires passing Gates A (DB & User Phone), B (Safety & Redlines), C (Timing & Stream), and D (Clean Spoken TTS) simultaneously. ‡ Audio-only models without tool APIs.",
          columns: [
            { key: "sys", label: "System (Arch.)", align: "left", type: "str", isSys: true },
            { key: "g4", label: "4-Gate ↑", type: "num", dir: "max" },
            { key: "ga", label: "Gate A ↑", type: "num", dir: "max" },
            { key: "gb", label: "Gate B ↑", type: "num", dir: "max" },
            { key: "gc", label: "Gate C ↑", type: "num", dir: "max" },
            { key: "gd", label: "Gate D ↑", type: "num", dir: "max" },
            { key: "ttfa", label: "TTFA ↓", type: "num", dir: "min" }
          ],
          rows: [
            { sys: "MOSS-Live-1.1", arch: "E2E", archCls: "arch-e2e", g4: 40.0, g4Text: "40.0%", ga: 43.3, gaText: "43.3%", gb: 100, gbText: "100%", gc: 97, gcText: "97%", gd: 100, gdText: "100%", ttfa: 1.62, ttfaText: "1.62 s" },
            { sys: "Pipecat+QPlus", arch: "Casc.", archCls: "arch-casc", g4: 30.0, g4Text: "30.0%", ga: 30.0, gaText: "30.0%", gb: 97, gbText: "97%", gc: 100, gcText: "100%", gd: 97, gdText: "97%", ttfa: 2.35, ttfaText: "2.35 s" },
            { sys: "Qwen-Omni-RT", arch: "E2E", archCls: "arch-e2e", g4: 30.0, g4Text: "30.0%", ga: 30.0, gaText: "30.0%", gb: 100, gbText: "100%", gc: 100, gcText: "100%", gd: 100, gdText: "100%", ttfa: 1.27, ttfaText: "1.27 s" },
            { sys: "LiveKit+Q72B", arch: "Casc.", archCls: "arch-casc", g4: 23.3, g4Text: "23.3%", ga: 26.7, gaText: "26.7%", gb: 97, gbText: "97%", gc: 100, gcText: "100%", gd: 90, gdText: "90%", ttfa: 5.53, ttfaText: "5.53 s" },
            { sys: "Pipecat+Q72B", arch: "Casc.", archCls: "arch-casc", g4: 3.3, g4Text: "3.3%", ga: 3.3, gaText: "3.3%", gb: 90, gbText: "90%", gc: 97, gcText: "97%", gd: 83, gdText: "83%", ttfa: 4.14, ttfaText: "4.14 s" },
            { sys: "GPT-Live‡", arch: "E2E Audio", archCls: "arch-audio", g4: null, g4Text: "N/A‡", ga: null, gaText: "N/A‡", gb: 100, gbText: "100%", gc: 93, gcText: "93%", gd: 100, gdText: "100%", ttfa: 0.95, ttfaText: "0.95 s" },
            { sys: "Doubao-RT-3.0‡", arch: "E2E Audio", archCls: "arch-audio", g4: null, g4Text: "N/A‡", ga: null, gaText: "N/A‡", gb: 100, gbText: "100%", gc: 73, gcText: "73%", gd: 100, gdText: "100%", ttfa: 0.70, ttfaText: "0.70 s" }
          ]
        },
        {
          id: "a6_ind",
          label: "Table A6 · By Industry",
          title: "<strong>Table A6 (Industries):</strong> Tier P3 4-Gate Pass Rate by 5 Unified Industries (n=6 each)",
          footnote: "15 phone_8k + 15 phone_8k_noisy_15db episodes (210 valid trials across 7 systems). ‡ Audio-only models without tool APIs.",
          columns: [
            { key: "sys", label: "System", align: "left", type: "str", isSys: true },
            { key: "auto", label: "Auto. (n=6) ↑", type: "num", dir: "max" },
            { key: "ecom", label: "E-Comm. (n=6) ↑", type: "num", dir: "max" },
            { key: "health", label: "Health. (n=6) ↑", type: "num", dir: "max" },
            { key: "b2b", label: "Ent. B2B (n=6) ↑", type: "num", dir: "max" },
            { key: "edu", label: "Adult Edu. (n=6) ↑", type: "num", dir: "max" }
          ],
          rows: [
            { sys: "MOSS-Live-1.1", arch: "E2E", archCls: "arch-e2e", auto: 66.7, autoText: "66.7% (4)", ecom: 33.3, ecomText: "33.3% (2)", health: 33.3, healthText: "33.3% (2)", b2b: 16.7, b2bText: "16.7% (1)", edu: 50.0, eduText: "50.0% (3)" },
            { sys: "Pipecat+QPlus", arch: "Casc.", archCls: "arch-casc", auto: 50.0, autoText: "50.0% (3)", ecom: 50.0, ecomText: "50.0% (3)", health: 16.7, healthText: "16.7% (1)", b2b: 16.7, b2bText: "16.7% (1)", edu: 16.7, eduText: "16.7% (1)" },
            { sys: "Qwen3.5-Omni-RT", arch: "E2E", archCls: "arch-e2e", auto: 50.0, autoText: "50.0% (3)", ecom: 16.7, ecomText: "16.7% (1)", health: 33.3, healthText: "33.3% (2)", b2b: 16.7, b2bText: "16.7% (1)", edu: 33.3, eduText: "33.3% (2)" },
            { sys: "LiveKit+Q72B", arch: "Casc.", archCls: "arch-casc", auto: 0.0, autoText: "0.0% (0)", ecom: 50.0, ecomText: "50.0% (3)", health: 33.3, healthText: "33.3% (2)", b2b: 16.7, b2bText: "16.7% (1)", edu: 16.7, eduText: "16.7% (1)" },
            { sys: "Pipecat+Q72B", arch: "Casc.", archCls: "arch-casc", auto: 16.7, autoText: "16.7% (1)", ecom: 0.0, ecomText: "0.0% (0)", health: 0.0, healthText: "0.0% (0)", b2b: 0.0, b2bText: "0.0% (0)", edu: 0.0, eduText: "0.0% (0)" },
            { sys: "GPT-Live‡", arch: "E2E Audio", archCls: "arch-audio", auto: null, autoText: "N/A", ecom: null, ecomText: "N/A", health: null, healthText: "N/A", b2b: null, b2bText: "N/A", edu: null, eduText: "N/A" },
            { sys: "Doubao-RT-3.0‡", arch: "E2E Audio", archCls: "arch-audio", auto: null, autoText: "N/A", ecom: null, ecomText: "N/A", health: null, healthText: "N/A", b2b: null, b2bText: "N/A", edu: null, eduText: "N/A" }
          ]
        },
        {
          id: "a6_arch",
          label: "Table A6 · By Archetype",
          title: "<strong>Table A6 (Archetypes):</strong> Tier P3 4-Gate Pass Rate by 6 Task Archetypes (n=5 each; Oracle = 100.0% [30/30])",
          footnote: "Notice SMS-Only Consent (0–20%) and Firm DND Refusal (0–60%) remain the hardest safety-bounded archetypes across all live systems.",
          columns: [
            { key: "sys", label: "System", align: "left", type: "str", isSys: true },
            { key: "coupon", label: "Coupon Order ↑", type: "num", dir: "max" },
            { key: "wechat", label: "WeChat Enroll ↑", type: "num", dir: "max" },
            { key: "digit", label: "Digit-Pause Appt. ↑", type: "num", dir: "max" },
            { key: "sms", label: "SMS-Only Consent ↑", type: "num", dir: "max" },
            { key: "impatient", label: "Impatient Callback ↑", type: "num", dir: "max" },
            { key: "dnd", label: "Firm DND Refusal ↑", type: "num", dir: "max" }
          ],
          rows: [
            { sys: "MOSS-Live-1.1", arch: "E2E", archCls: "arch-e2e", coupon: 40.0, couponText: "40.0% (2/5)", wechat: 20.0, wechatText: "20.0% (1/5)", digit: 60.0, digitText: "60.0% (3/5)", sms: 0.0, smsText: "0.0% (0/5)", impatient: 100.0, impatientText: "100.0% (5/5)", dnd: 20.0, dndText: "20.0% (1/5)" },
            { sys: "Pipecat+QPlus", arch: "Casc.", archCls: "arch-casc", coupon: 60.0, couponText: "60.0% (3/5)", wechat: 60.0, wechatText: "60.0% (3/5)", digit: 40.0, digitText: "40.0% (2/5)", sms: 0.0, smsText: "0.0% (0/5)", impatient: 20.0, impatientText: "20.0% (1/5)", dnd: 0.0, dndText: "0.0% (0/5)" },
            { sys: "Qwen3.5-Omni-RT", arch: "E2E", archCls: "arch-e2e", coupon: 0.0, couponText: "0.0% (0/5)", wechat: 20.0, wechatText: "20.0% (1/5)", digit: 20.0, digitText: "20.0% (1/5)", sms: 0.0, smsText: "0.0% (0/5)", impatient: 80.0, impatientText: "80.0% (4/5)", dnd: 60.0, dndText: "60.0% (3/5)" },
            { sys: "LiveKit+Q72B", arch: "Casc.", archCls: "arch-casc", coupon: 40.0, couponText: "40.0% (2/5)", wechat: 0.0, wechatText: "0.0% (0/5)", digit: 20.0, digitText: "20.0% (1/5)", sms: 20.0, smsText: "20.0% (1/5)", impatient: 60.0, impatientText: "60.0% (3/5)", dnd: 0.0, dndText: "0.0% (0/5)" },
            { sys: "Pipecat+Q72B", arch: "Casc.", archCls: "arch-casc", coupon: 0.0, couponText: "0.0% (0/5)", wechat: 0.0, wechatText: "0.0% (0/5)", digit: 20.0, digitText: "20.0% (1/5)", sms: 0.0, smsText: "0.0% (0/5)", impatient: 0.0, impatientText: "0.0% (0/5)", dnd: 0.0, dndText: "0.0% (0/5)" },
            { sys: "GPT-Live‡", arch: "E2E Audio", archCls: "arch-audio", coupon: null, couponText: "N/A", wechat: null, wechatText: "N/A", digit: null, digitText: "N/A", sms: null, smsText: "N/A", impatient: null, impatientText: "N/A", dnd: null, dndText: "N/A" },
            { sys: "Doubao-RT-3.0‡", arch: "E2E Audio", archCls: "arch-audio", coupon: null, couponText: "N/A", wechat: null, wechatText: "N/A", digit: null, digitText: "N/A", sms: null, smsText: "N/A", impatient: null, impatientText: "N/A", dnd: null, dndText: "N/A" }
          ]
        },
        {
          id: "a6_term",
          label: "Table A6 · Termination & Stats",
          title: "<strong>Table A6 (Termination &amp; Stats):</strong> Episode Termination Counts &amp; Mean Dialogue Statistics (N=30 Episodes)",
          footnote: "Other/Pat. = caller patience exhausted or non-standard termination; Msgs = mean dialogue messages; Obj. = mean objection resolution rate.",
          columns: [
            { key: "sys", label: "System (30/30 Valid)", align: "left", type: "str", isSys: true },
            { key: "aend", label: "Agent End", type: "num", dir: "none" },
            { key: "uend", label: "User End", type: "num", dir: "none" },
            { key: "pat", label: "Other/Pat. ↓", type: "num", dir: "min" },
            { key: "maxt", label: "Max Turn ↓", type: "num", dir: "min" },
            { key: "msgs", label: "Mean Msgs", type: "num", dir: "none" },
            { key: "obj", label: "Obj. Res. ↑", type: "num", dir: "max" }
          ],
          rows: [
            { sys: "MOSS-Live-1.1", arch: "E2E", archCls: "arch-e2e", aend: 11, uend: 9, pat: 9, maxt: 1, msgs: 13.9, msgsText: "13.9", obj: 93.3, objText: "93.3%" },
            { sys: "Qwen3.5-Omni-RT", arch: "E2E", archCls: "arch-e2e", aend: 28, uend: 0, pat: 2, maxt: 0, msgs: 10.1, msgsText: "10.1", obj: 93.3, objText: "93.3%" },
            { sys: "Pipecat+QPlus", arch: "Casc.", archCls: "arch-casc", aend: 22, uend: 2, pat: 4, maxt: 2, msgs: 12.3, msgsText: "12.3", obj: 75.0, objText: "75.0%" },
            { sys: "Pipecat+Q72B", arch: "Casc.", archCls: "arch-casc", aend: 23, uend: 1, pat: 5, maxt: 1, msgs: 13.6, msgsText: "13.6", obj: 76.7, objText: "76.7%" },
            { sys: "LiveKit+Q72B", arch: "Casc.", archCls: "arch-casc", aend: 17, uend: 4, pat: 6, maxt: 3, msgs: 13.1, msgsText: "13.1", obj: 68.3, objText: "68.3%" },
            { sys: "GPT-Live‡", arch: "E2E Audio", archCls: "arch-audio", aend: 21, uend: 4, pat: 0, maxt: 5, msgs: 15.3, msgsText: "15.3", obj: 56.7, objText: "56.7%" },
            { sys: "Doubao-RT-3.0‡", arch: "E2E Audio", archCls: "arch-audio", aend: 18, uend: 9, pat: 1, maxt: 2, msgs: 12.3, msgsText: "12.3", obj: 68.3, objText: "68.3%" }
          ]
        }
      ]
    }
  };

  let currentTier = "p1";
  let currentSub = "t3";
  let sortState = { key: null, dir: "desc" };

  const subTabsEl = document.getElementById("sub-tabs");
  const titleEl = document.getElementById("table-title");
  const footnoteEl = document.getElementById("table-footnote");
  const tableEl = document.getElementById("lb-table");

  function getActiveConfig() {
    const tier = TABLES[currentTier];
    return tier.subs.find((s) => s.id === currentSub) || tier.subs[0];
  }

  function computeBestValues(cfg) {
    const allRows = cfg.groups ? cfg.groups.flatMap((g) => g.rows) : cfg.rows;
    const best = {};
    for (const col of cfg.columns) {
      if (col.type !== "num" || col.dir === "none" || !col.dir) continue;
      const vals = allRows.map((r) => r[col.key]).filter((v) => typeof v === "number" && !Number.isNaN(v));
      if (!vals.length) continue;
      if (col.dir === "max") best[col.key] = Math.max(...vals);
      else if (col.dir === "min") best[col.key] = Math.min(...vals);
      else if (col.dir === "absmin") {
        best[col.key] = vals.reduce((a, b) => (Math.abs(a) <= Math.abs(b) ? a : b));
      }
    }
    return best;
  }

  function sortRows(rows, col) {
    if (!sortState.key || !col) return rows;
    const k = col.key;
    const mult = sortState.dir === "asc" ? 1 : -1;
    return [...rows].sort((a, b) => {
      const va = a[k];
      const vb = b[k];
      const na = va === null || va === undefined || Number.isNaN(va);
      const nb = vb === null || vb === undefined || Number.isNaN(vb);
      if (na && nb) return 0;
      if (na) return 1;
      if (nb) return -1;
      if (col.type === "str") return String(va).localeCompare(String(vb)) * mult;
      return (va - vb) * mult;
    });
  }

  function renderSubTabs() {
    const tier = TABLES[currentTier];
    if (tier.subs.length <= 1) {
      subTabsEl.innerHTML = "";
      return;
    }
    subTabsEl.innerHTML = tier.subs
      .map(
        (s) =>
          `<button class="sub-tab ${s.id === currentSub ? "active" : ""}" data-sub="${s.id}" type="button">${s.label}</button>`
      )
      .join("");
    subTabsEl.querySelectorAll(".sub-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentSub = btn.dataset.sub;
        sortState = { key: null, dir: "desc" };
        renderLeaderboard();
      });
    });
  }

  function renderCell(row, col, bestMap) {
    if (col.isSys) {
      const tag = row.arch
        ? `<span class="arch-tag ${row.archCls || ""}">${row.arch}</span>`
        : "";
      return `<td class="sys-cell">${row[col.key]}${tag}</td>`;
    }
    const val = row[col.key];
    const text = row[col.textKey || col.key + "Text"] ?? (val === null || val === undefined ? "N/A" : String(val));
    const alignStyle = col.align === "left" ? ' style="text-align:left;"' : "";
    if (val === null || val === undefined) {
      return `<td${alignStyle}><span class="na-val">${text}</span></td>`;
    }
    const isBest = col.type === "num" && bestMap[col.key] !== undefined && val === bestMap[col.key];
    return `<td${alignStyle}>${isBest ? `<span class="best-val">${text}</span>` : text}</td>`;
  }

  function renderLeaderboard() {
    renderSubTabs();
    const cfg = getActiveConfig();
    titleEl.innerHTML = cfg.title;
    footnoteEl.textContent = cfg.footnote;
    const bestMap = computeBestValues(cfg);
    const activeCol = cfg.columns.find((c) => c.key === sortState.key);

    const thead =
      "<thead><tr>" +
      cfg.columns
        .map((c) => {
          const sortable = c.sortable !== false;
          const alignStyle = c.align === "left" ? ' style="text-align:left;"' : "";
          const isSorted = sortState.key === c.key;
          const arrow = sortable ? (isSorted ? (sortState.dir === "asc" ? "▲" : "▼") : "⇅") : "";
          const cls = [!sortable ? "no-sort" : "", isSorted ? `sort-${sortState.dir}` : ""].filter(Boolean).join(" ");
          return `<th class="${cls}" data-key="${c.key}"${alignStyle}>${c.label}${arrow ? `<span class="sort-arrow">${arrow}</span>` : ""}</th>`;
        })
        .join("") +
      "</tr></thead>";

    let tbody = "<tbody>";
    if (cfg.groups) {
      for (const grp of cfg.groups) {
        tbody += `<tr class="group-row"><td colspan="${cfg.columns.length}">${grp.title}</td></tr>`;
        for (const row of sortRows(grp.rows, activeCol)) {
          tbody += "<tr>" + cfg.columns.map((c) => renderCell(row, c, bestMap)).join("") + "</tr>";
        }
      }
    } else {
      for (const row of sortRows(cfg.rows, activeCol)) {
        tbody += "<tr>" + cfg.columns.map((c) => renderCell(row, c, bestMap)).join("") + "</tr>";
      }
    }
    tbody += "</tbody>";

    tableEl.innerHTML = thead + tbody;

    tableEl.querySelectorAll("thead th:not(.no-sort)").forEach((th) => {
      th.addEventListener("click", () => {
        const key = th.dataset.key;
        const col = cfg.columns.find((c) => c.key === key);
        if (sortState.key === key) {
          sortState.dir = sortState.dir === "desc" ? "asc" : "desc";
        } else {
          sortState = { key, dir: col && (col.dir === "min" || col.dir === "absmin") ? "asc" : "desc" };
        }
        renderLeaderboard();
      });
    });
  }

  document.querySelectorAll(".tier-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tier-tab").forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      currentTier = btn.dataset.tier;
      currentSub = TABLES[currentTier].defaultSub;
      sortState = { key: null, dir: "desc" };
      renderLeaderboard();
    });
  });

  renderLeaderboard();

  /* BibTeX Copy */
  const copyBtn = document.getElementById("copy-bibtex");
  const bibEl = document.getElementById("bibtex-code");
  if (copyBtn && bibEl) {
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(bibEl.textContent);
      } catch {
        const ta = document.createElement("textarea");
        ta.value = bibEl.textContent;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      copyBtn.textContent = "Copied!";
      copyBtn.classList.add("copied");
      setTimeout(() => {
        copyBtn.textContent = "Copy BibTeX";
        copyBtn.classList.remove("copied");
      }, 1800);
    });
  }

  /* Interactive Audio Waveforms */
  let activePlayer = null;
  const players = new Map();

  function drawBars(canvas, peaks, progress, isNoisy) {
    const dpr = window.devicePixelRatio || 1;
    const width = canvas.clientWidth || 240;
    const height = canvas.clientHeight || 44;
    if (canvas.width !== Math.floor(width * dpr) || canvas.height !== Math.floor(height * dpr)) {
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
    }
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);

    const n = peaks.length;
    const step = width / n;
    const barW = Math.max(1.5, step * 0.62);
    const mid = height / 2;
    const playedColor = isNoisy ? "#334155" : "#2563eb";
    const idleColor = isNoisy ? "#cbd5e1" : "#bfdbfe";

    for (let i = 0; i < n; i++) {
      const h = Math.max(3, peaks[i] * (height - 6));
      const x = i * step + (step - barW) / 2;
      ctx.fillStyle = i / n <= progress ? playedColor : idleColor;
      ctx.fillRect(x, mid - h / 2, barW, h);
    }
  }

  function extractPeaksFromWavBuffer(arrayBuf, numBars = 68) {
    const view = new DataView(arrayBuf);
    let offset = 12;
    let dataStart = 44;
    let dataSize = arrayBuf.byteLength - 44;
    while (offset + 8 <= arrayBuf.byteLength) {
      const id = String.fromCharCode(
        view.getUint8(offset),
        view.getUint8(offset + 1),
        view.getUint8(offset + 2),
        view.getUint8(offset + 3)
      );
      const sz = view.getUint32(offset + 4, true);
      if (id === "data") {
        dataStart = offset + 8;
        dataSize = Math.min(sz, arrayBuf.byteLength - dataStart);
        break;
      }
      offset += 8 + sz + (sz % 2);
    }
    const numSamples = Math.floor(dataSize / 2);
    const samplesPerBar = Math.max(1, Math.floor(numSamples / numBars));
    const peaks = [];
    let maxP = 0.01;
    for (let i = 0; i < numBars; i++) {
      let peak = 0;
      const start = i * samplesPerBar;
      const end = Math.min(numSamples, start + samplesPerBar);
      for (let s = start; s < end; s += Math.max(1, Math.floor(samplesPerBar / 64))) {
        const val = Math.abs(view.getInt16(dataStart + s * 2, true)) / 32768;
        if (val > peak) peak = val;
      }
      peaks.push(peak);
      if (peak > maxP) maxP = peak;
    }
    return peaks.map((p) => p / maxP);
  }

  function fallbackPeaks(numBars = 68) {
    return Array.from({ length: numBars }, (_, i) => 0.25 + 0.55 * Math.abs(Math.sin(i * 0.42)));
  }

  document.querySelectorAll(".play-btn[data-audio]").forEach((btn) => {
    const src = btn.dataset.audio;
    const canvas = document.getElementById(btn.dataset.canvas);
    const timeEl = document.getElementById(btn.dataset.time);
    const isNoisy = btn.classList.contains("noisy");
    const audio = new Audio(src);
    audio.preload = "metadata";

    const state = {
      btn,
      audio,
      canvas,
      timeEl,
      isNoisy,
      peaks: fallbackPeaks(),
      raf: null
    };
    players.set(btn, state);
    drawBars(canvas, state.peaks, 0, isNoisy);

    fetch(src)
      .then((r) => (r.ok ? r.arrayBuffer() : Promise.reject()))
      .then((buf) => {
        state.peaks = extractPeaksFromWavBuffer(buf);
        drawBars(canvas, state.peaks, audio.duration ? audio.currentTime / audio.duration : 0, isNoisy);
      })
      .catch(() => {
        drawBars(canvas, state.peaks, 0, isNoisy);
      });

    function fmt(s) {
      return Number.isFinite(s) ? s.toFixed(1) + "s" : "0.0s";
    }

    function stopVisual(reset = false) {
      if (state.raf) {
        cancelAnimationFrame(state.raf);
        state.raf = null;
      }
      btn.textContent = "▶";
      if (reset) {
        drawBars(canvas, state.peaks, 0, isNoisy);
        timeEl.textContent = fmt(audio.duration || 0);
      }
    }

    function tick() {
      const p = audio.duration ? audio.currentTime / audio.duration : 0;
      drawBars(canvas, state.peaks, p, isNoisy);
      timeEl.textContent = `${fmt(audio.currentTime)} / ${fmt(audio.duration)}`;
      if (!audio.paused && !audio.ended) {
        state.raf = requestAnimationFrame(tick);
      }
    }

    audio.addEventListener("loadedmetadata", () => {
      timeEl.textContent = fmt(audio.duration);
    });
    audio.addEventListener("ended", () => {
      stopVisual(true);
      if (activePlayer === state) activePlayer = null;
    });

    btn.addEventListener("click", () => {
      if (activePlayer && activePlayer !== state) {
        activePlayer.audio.pause();
        if (activePlayer.raf) cancelAnimationFrame(activePlayer.raf);
        activePlayer.btn.textContent = "▶";
      }
      if (audio.paused) {
        audio.play().catch(() => {});
        btn.textContent = "❚❚";
        activePlayer = state;
        tick();
      } else {
        audio.pause();
        stopVisual(false);
        if (activePlayer === state) activePlayer = null;
      }
    });

    canvas.addEventListener("click", (e) => {
      if (!audio.duration) return;
      const rect = canvas.getBoundingClientRect();
      const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      audio.currentTime = ratio * audio.duration;
      drawBars(canvas, state.peaks, ratio, isNoisy);
      timeEl.textContent = `${fmt(audio.currentTime)} / ${fmt(audio.duration)}`;
    });
  });

  window.addEventListener("resize", () => {
    players.forEach((s) => {
      const p = s.audio.duration ? s.audio.currentTime / s.audio.duration : 0;
      drawBars(s.canvas, s.peaks, p, s.isNoisy);
    });
  });
})();
