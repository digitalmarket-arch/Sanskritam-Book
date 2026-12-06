# Verification log

Claim-level audit trail: every checkable claim in shipped lessons, its source, the verdict,
and where it is used. Appended per chapter; review passes (EDITORIAL_GUIDELINES §4) add their
findings here. Never delete rows — supersede them.

Verdicts: ✅ verified · ⚠️ softened/reworded · ❌ rejected (not used) · ⏳ pending Pass C

## Chapter v1.c01 — initial research (2026-07-20)

| Claim | Source | Verdict | Used in |
|---|---|---|---|
| Ṛgveda c. 1500–1200 BCE (consensus) | [REF:jamison2014 p.5] | ✅ | l01 §4 |
| Pāṇini c. 4th c. BCE, estimates vary | [REF:cardona1997] | ✅ (range phrasing) | l01 §4 |
| saṃskṛta = "refined" (सम् + √कृ) | [REF:monierwilliams1899 s.v.] | ✅ | l01 §8 |
| Sanskrit in Eighth Schedule (22 languages) | Constitution of India | ✅ | l01 §5 |
| 2011 census: 24,821 mother-tongue reports | Census of India 2011 | ✅ (phrased softly) | l01 §4 |
| yoga/karma/avatar/guru/mantra are loans; jungle via Hindi; sugar via śarkarā chain | OED etymologies | ✅ | l01 §13 |
| mother/mātṛ etc. are cognates not loans | [REF:mallory2006] | ✅ | l01 §13, l04 §13 |
| BG 10.33 akṣarāṇām akāro 'smi | [REF:bhagavadgita 10.33] | ✅ locus verified | l03 §17 (SYMBOL) |
| Varṇamālā ordering is articulatory | [REF:whitney1889 §19–75] | ✅ | l02 §5 |
| Śikṣā v.13: eight sthānas | [REF:paniniyashiksha 13] | ✅ (TRADITION) | l02 §4 |
| Śikṣā v.3: 63/64 varṇas | [REF:paniniyashiksha 3] | ✅ (TRADITION) | l02 §4 |
| Vowel inventory = 13; अं/अः ayogavāha | [REF:whitney1889 §70–73] | ✅ | l02 §8 |
| Retroflexes cross-linguistic | [REF:masica1991] | ✅ | l02 §5 |
| Devanagari = abugida; inherent अ; mātrā; virāma | [REF:masica1991 ch.6] | ✅ | l02/l03/l04 §15 |
| Brāhmī → Gupta → Nāgarī → Devanagari | [REF:masica1991 ch.6] | ✅ | l02 §4 |
| अ = /ɐ/ (saṃvṛta), course value | STYLE_GUIDE §2.1; [REF:ohala1994] | ✅ (documented decision) | l03 §10 |
| Aṣṭādhyāyī ends अ अ (8.4.68), saṃvṛta doctrine | [REF:ashtadhyayi 8.4.68]; [REF:cardona1997] | ✅ | l03 §4 (TRADITION) |
| a most frequent vowel | [REF:whitney1889 §22] | ⏳ exact § to confirm in Pass C | l03 §5 |
| Hindi final-schwa deletion (source of "dharm") | [REF:ohala1994] | ✅ | l03 §12 |
| आ = /ɑː/; dīrgha = 2 mātrās | [REF:whitney1889 §22]; Śikṣā doctrine | ✅ | l04 §10 |
| कल/काल and तल/ताल attested minimal pairs | [REF:apte1890 s.v.] | ✅ | l04 §13 |
| L4 word list all attested (मम माता लता माला कला कमल तल काल ताल अमल कमला मत) | [REF:apte1890], [REF:monierwilliams1899] | ✅ | l04 §14 |
| mātā ~ mother ~ māter ~ mētēr < PIE *méh₂tēr | [REF:mallory2006] | ✅ | l04 §13 |
| Retrieval practice effect | [REF:roediger2006] | ✅ | all §3/§19 design |
| Spacing effect | [REF:cepeda2006] | ✅ | all §20/§21 design |

## Review-pass findings

### v1.c01 — passes A–D (2026-07-20)

| Pass | Finding | Resolution |
|---|---|---|
| A | `scripts/validate.py` transliteration diff over all 5 lessons: after tightening the pair heuristics (multi-word Devanagari capture; gloss/option-marker exclusion), 0 mismatches. IPA cross-checked cell-by-cell against STYLE_GUIDE §2 — all conform. | validator green |
| A | l02 grid described retroflex as "tongue tip curled behind the teeth" — articulatorily wrong (that region is dental/alveolar). | reworded: "curled back toward the roof of the mouth" |
| A | ʑ (of /d͡ʑ/) missing from the validator's IPA inventory — validator bug, not content. | added to IPA_CHARS |
| B | Hindi sections (§7) of l01–l05 read standalone: native register, agreement correct, terminology matches GLOSSARY. No changes. | pass |
| C | l01 present-day-usage claim cited no reference (flagged by drafting agent). | added REFERENCES key `census2011`; inline [REF:census2011] |
| C | Whitney frequency locus (research-notes open question): exact §22 not verifiable offline. | citations softened to §§19–22 range in l03/l04 + notes; claim stays qualitative |
| C | GLOSSARY listed अयोगवाह first-taught as v1.c02; l02 introduces it. | corrected to v1.c01.l02 |
| C | l03 quoted the banned romanization "Amrit" as a counter-example (denylist hit). | reworded to describe the schwa-dropped form without printing it |
| C | Register audit: SYMBOL content confined to l03 §17 (BG 10.33); Śiva-drum legend TRADITION-labeled (l02 §17); no banned claims in any lesson; quizzes assess FACT only (l05 task D handles registers as content, key included). | pass |
| D | 27-section contract, id↔path, prereq graph, answer-key separation, vocabulary headers: validator green on all 5 lessons. Objectives→exercise/quiz mapping stated explicitly in each lesson's §2 and spot-verified in l03/l05. Production exercises ≥2 in every lesson. | pass |

Status change: v1.c01 lessons 01–05 `draft` → `reviewed` (passes logged above).

## Chapter v1.c02 — research verdicts (2026-07-21)

| Claim | Source | Verdict | Used in |
|---|---|---|---|
| इति/ईति attested minimal pair ("thus"/"calamity") | [REF:apte1890 s.v. ईति] | ✅ | l01 §13 |
| कुल/कूल attested pair ("family"/"bank") | [REF:apte1890] | ✅ | l02 §13 |
| ऋ classical /r̩/; [ɾɪ]/[ɾu] regional reflexes | [REF:whitney1889 §24] | ✅ (respectful-variant framing) | l03 §5, §7 |
| अमृत ~ Greek ámbrotos/ambrosía, PIE *mer- | [REF:mallory2006], [REF:burrow2001] | ✅ | l03 §13 |
| ए ओ always long, pure; ऐ औ diphthongs; sandhyakṣara class | [REF:whitney1889 §§27–29] | ✅ | l04/l05 |
| Modern Hindi ऐ=[ɛː], औ=[ɔː] vs Sanskrit diphthongs | [REF:ohala1994] | ✅ | l04 §7, l05 §7 |
| ॐ = [oːm] phonetically; single ligature U+0950 | [REF:whitney1889 §28] | ✅ FACT layer | l05 §17 |
| a-u-m analysis = Māṇḍūkya framework | [REF:monierwilliams1899 s.v. ओम्]; Māṇḍūkya trad. | ✅ TRADITION layer, attributed | l05 §17 |
| Anusvāra homorganic before stops; visarga /h/ | [REF:whitney1889 §§67–73] | ✅ | l06 §5 |
| अंक/अङ्क orthographic equivalence | [REF:whitney1889 §73] | ✅ (convention framing) | l06 §8 |
| All 42 cumulative words attested | [REF:apte1890], [REF:monierwilliams1899] | ✅ | l07 §14 |

## Review-pass findings — v1.c02 (2026-07-21)

| Pass | Finding | Resolution |
|---|---|---|
| A | Validator over all 7 lessons: 4 pair-capture false positives from syllable-breakdown displays (l01 §15 area, l03 §7/§13, l04 §2, l06 §8 grid) reworded; one Hindi-sentence capture (l03 §7) reworded; final run 0 errors 0 warnings. IPA spot-checked against contract incl. new values /r̩ ɐi̯ ɐu̯ ŋ h/. | green |
| B | Hindi §7 sections read standalone (l03 excerpt verified in depth: ऋ regional-variant framing respectful and accurate; l07 written natively). Terminology matches GLOSSARY; अनुस्वार/विसर्ग/सन्ध्यक्षर added to GLOSSARY with first-taught ids. | pass |
| C | ॐ three-layer treatment verified (FACT cited Whitney §28; TRADITION attributed to Māṇḍūkya with honest dating; SYMBOL never assessed — 0 SYMBOL blocks in any §19). Register audits present in all seven §27s. No banned claims (trap cards quote them only as documented errors, per policy). | pass |
| D | 27-section contract validator-enforced; objectives→assessment mapping present in every §2; ≥2 production exercises per lesson; answer keys separated; cumulative word table cross-checked against the six lessons' §14 tables (exact match). | pass |

Status change: v1.c02 lessons 01–07 `draft` → `reviewed`.

## Chapter v1.c03 — research verdicts (2026-07-30)

| Claim | Source | Verdict | Used in |
|---|---|---|---|
| Manner row (voiceless/asp/voiced/breathy/nasal) uniform across vargas | [REF:whitney1889 §§39–50], [REF:ladefoged2015] | ✅ | l01 §5, all |
| English initial voiceless stops aspirated ("sky" vs "kite") | [REF:ladefoged2015] | ✅ | l01 §5 |
| ज़/फ़/ड़ are Hindi–Perso-Arabic/NIA developments, absent in Sanskrit | [REF:masica1991], [REF:ohala1994] | ✅ | l02/l05/l03 §7,§12 |
| Palatal stop [c] (Pāṇinian description) vs pan-Indic affricate | [REF:cardona1997]; STYLE_GUIDE decision | ✅ HISTORY note | l02 §4 |
| ङ ञ ठ ड ढ ण frequency honesty (initial rarity, internal frequency) | [REF:apte1890] survey | ✅ | l01–l03 §8 |
| खग = ख "sky" + ग bound "going" | [REF:apte1890 s.v. खग] | ✅ FACT | l01 §13 |
| मधु ~ mead ~ méthu (PIE) | [REF:mallory2006] | ✅ | l04 §13 |
| पथ ~ path (PIE kin) — superseded at audit: English *path* is not a regular cognate; पथ's kin are Lat. *pōns*, Gk *póntos* (note added at the 2026-11-10 sweep) | [REF:mallory2006], [REF:oed s.v. path] | ❌ corrected | l05 §13 |
| Pause-form convention for V1 sentences (sandhi deferred to V3) | Whitney (pada-pāṭha style); course decision documented | ✅ FACT-framed | l05 §8, l02 §13 |
| All ch3 words attested (60 entries across l01–l05 lists: 59 words + the ञ letter-entry; count corrected at the 2026-11-10 sweep) | [REF:apte1890], [REF:monierwilliams1899] | ✅ | l06 §14 cumulative |

## Review-pass findings — v1.c03 (2026-07-30)

| Pass | Finding | Resolution |
|---|---|---|
| A | Validator: 2 pair-capture false positives in l05 (manner-label and drill-label parentheses) reworded; final run 0 errors 0 warnings across all six. IPA spot-checked (affricates, retroflexes, dentals, breathy series per contract). | green |
| B | Hindi §7s spot-read (l05 nuqta discipline framing verified respectful and accurate); objective-table Hindi natural. | pass |
| C | Register audit: SYMBOL absent from all quizzes; HISTORY items cited (palatal-stop note, retroflex typology); pause-form convention framed as FACT with honest deferral; no banned claims (nuqta trap cards quote errors as documented errors). | pass |
| D | 27-section contract green; objectives→assessment maps present; ≥2 production exercises each; l06 cumulative table sourced from research-note lists. | pass |

Status change: v1.c03 lessons 01–06 `draft` → `reviewed`.

## Chapter v1.c04 — research verdicts (2026-07-30)

| Claim | Source | Verdict | Used in |
|---|---|---|---|
| antaḥstha vowel-kinship (य~इ र~ऋ ल~ऌ व~उ) | [REF:whitney1889 §§51–58] | ✅ | l01 §4 |
| व = /ʋ/ labiodental approximant | STYLE_GUIDE; [REF:ladefoged2015] | ✅ | l01 §5 |
| श /ɕ/ palatal vs ष /ʂ/ retroflex; Hindi merges them in speech | STYLE_GUIDE; [REF:ohala1994] | ✅ | l02 §5, §7 |
| शत/दश ~ centum/decem (shared PIE descent) | [REF:mallory2006] | ✅ (correct anti-IR-033 framing) | l02 §13 |
| ह /ɦ/ voiced glottal fricative; ūṣman class traditional | [REF:whitney1889 §65] | ✅ FACT+TRADITION split | l03 §4 |
| हिमालय = हिम + आलय; "Himalaya" an English LOAN | [REF:apte1890]; OED | ✅ loan-vs-cognate contrast used | l03 §13 |
| गृह → Hindi घर descent | [REF:masica1991] | ✅ | l03 §8 |
| Inventory completion counts (13+2+33) | [REF:whitney1889 §§19–75] | ✅ | l03 §8, l04 |
| All ch4 words attested (~43 across l01–l03) | [REF:apte1890], [REF:monierwilliams1899] | ✅ | l04 §14 |
| Name-words (राम शिव सीता हरि) register policy: lexical FACT + one TRADITION line | STYLE_GUIDE §4 | ✅ audited | l01–l03 |

## Review-pass findings — v1.c04 (2026-07-30)

| Pass | Finding | Resolution |
|---|---|---|
| A | Validator first run: 0 errors, 0 warnings across all four lessons (the pair-capture conventions have stabilized). IPA spot-checked (/j ɾ l ʋ ɕ ʂ s ɦ/ per contract). | green |
| B | Hindi §7 foci verified (श/ष merger station, व/ब, ह-dropping — respectful framing maintained). | pass |
| C | Register audit: SYMBOL absent from all quizzes; name-word policy applied (lexical senses FACT, devotional significance single TRADITION lines); ह classification handled as FACT+TRADITION pair; loan-vs-cognate distinction correct in both directions (हिमालय loan; शत/दश cognates). | pass |
| D | 27-section contract green; objectives→assessment maps present; ≥2 production exercises per lesson; l04 task keys complete incl. the full ordered varṇamālā. | pass |

Status change: v1.c04 lessons 01–04 `draft` → `reviewed`.

## Chapter v1.c05 — research verdicts (2026-07-31)

| Claim | Source | Verdict | Used in |
|---|---|---|---|
| Virāma silences inherent vowel; word-final bare consonants written with it; हलन्त naming | [REF:whitney1889 §11]; [REF:masica1991 ch.6]; [REF:apte1890 s.v. विराम]; [REF:monierwilliams1899 s.v. हलन्त] | ✅ | l01 §4–5, §15 |
| अहम् ~ Latin *ego* ~ English *I* (PIE first-person pronoun, cognates not loans) | [REF:mallory2006] | ✅ | l01 §13 |
| जगत् connected with √गम् "go" ("the moving one") | [REF:monierwilliams1899 s.v. जगत्] | ✅ (presented as dictionary connection, one line) | l01 §13 |
| अहम् वदामि → अहं वदामि in connected speech (म्→ं sandhi habit) — honest deferral to V3 | [REF:whitney1889 §§213–214 range not verified offline — claim kept § -free as course convention note] | ✅ framing | l01 §6, §19 Q8 |
| Akṣara as script unit; conjunct = reduced non-final + full final carrying vowel | [REF:masica1991 ch.6] | ✅ | l02 §4–5, §15 |
| Brāhmī family attested from Aśokan inscriptions (3rd c. BCE); clusters fused from earliest records | [REF:masica1991 ch.6] | ✅ | l02 §4 HISTORY |
| Unicode: conjunct = C + ् + C (क्ष = क ् ष) | Unicode Standard, Devanagari block (inline attribution; no REF key by design) | ✅ | l02 §5, l03 §5, l04 §15 |
| Frequency honesty: few dozen conjuncts cover most classical text (number-free phrasing) | [REF:masica1991 ch.6]; [REF:apte1890] survey framing | ✅ | l02 §5, l03 §15 |
| नमस्ते = नमः + ते; ḥ→s seam = sandhi (deferred) | [REF:apte1890 s.v. नमस्] | ✅ | l02 §13 |
| सत्य built on सत् + -य | [REF:apte1890 s.v. सत्य] | ✅ one-line morphology | l02 §13 |
| Three conjunct formation patterns (horizontal / vertical stack / irregular fused) | [REF:masica1991 ch.6] | ✅ | l02 §15, l03 §5 |
| क्ष त्र ज्ञ श्र द्ध द्व द्य (+ ह्य ह्म) as learned units; components as stated | [REF:masica1991 ch.6] | ✅ | l03 §5, §15 |
| Chart convention (क्ष त्र ज्ञ appended to varṇamālā) ≠ inventory arithmetic | [REF:masica1991 ch.6] | ✅ | l03 §4 |
| ज्ञ classical /d͡ʑɲ/ per components; [gj]/[dn̪j] regional habits (ऋ-precedent framing) | [REF:whitney1889 §§13, 201] (composition only, located at the 2026-11-10 sweep; no Whitney § covers the regional variants, which stay uncited) | ✅ | l03 §5, §9–10 |
| √ज्ञा ~ know ~ gnōsis (\*ǵneh₃-); द्वि/त्रि ~ two/three; √विद् ~ wit/vidēre (\*weid-) | [REF:mallory2006] | ✅ sibling framing kept | l03 §13 |
| क्षेत्र → Hindi खेत descent | [REF:masica1991] | ✅ | l03 §13 |
| मित्र neuter; Vedic Mitra deity note | [REF:apte1890 s.v. मित्र]; Ṛgveda (TRADITION, named) | ✅ | l03 §13 |
| रेफ as the tradition's proper name for r | [REF:apte1890 s.v. रेफ] | ✅ | l04 §4 |
| Repha superscript from Nāgarī manuscript tradition (modest, undated phrasing) | [REF:masica1991 ch.6] | ✅ | l04 §4 HISTORY |
| Positional r-variants spell one /ɾ/; repha placed rightmost incl. mātrā-post; ट्र caret; रु रू units | [REF:masica1991 ch.6] | ✅ | l04 §5, §8, §15 |
| dharma/karma/mantra genuine English loans; शर्करा → sugar chain | [REF:apte1890]; OED; loan table v1.c01.l01 (verified: शर्करा row present) | ✅ | l04 §13 |
| चक्र ~ wheel ~ kúklos < \*kʷekʷlos | [REF:mallory2006] | ✅ | l04 §13 |
| BU 1.4.14 identifies dharma with truth | [REF:brhadaranyaka 1.4.14] | ✅ TRADITION, locus carried | l04 §17 |
| Avagraha marks elided अ (सोऽहम् = सः + अहम्); candrabindu = nasalized vowel; daṇḍa/double daṇḍa; digits ०–९ | [REF:whitney1889 §§16–17, 73]; [REF:masica1991 ch.6] | ✅ | l05 §8 |
| International digits descend from Indian numerals via Arabic transmission | [REF:ifrah2000] (entry added to REFERENCES.md) | ✅ HISTORY | l05 §8 |
| सोऽहम् as Vedānta/yoga formula | TRADITION register, attributed, texts deferred to V5 | ✅ never assessed | l05 §8 |
| Cumulative arithmetic 157 + 57 = 214 (l01 10 · l02 14 · l03 16+पश्य · l04 17) | in-course ledger (canonical: v1.c04.l04 §14) | ✅ harmonized across l01/l04/l05/chapter.md | l05 §14 |

## Review-pass findings — v1.c05 (2026-07-31)

| Pass | Finding | Resolution |
|---|---|---|
| A | Validator: 0 errors, 0 warnings across all five lessons on first full run (one missing REF anchor — ifrah2000 — added to REFERENCES.md). IPA spot-checked cell-by-cell against STYLE_GUIDE §2 (/st̪/ clusters, /d͡ʑɲ/, geminate /d̪d̪ʱ/, [ɾ] in all three r-guises, nasalized [ɑ̃ː] for ँ). | green |
| B | Hindi §7 foci verified per lesson (l01 हलन्त vs Hindi schwa-deletion contrast; l02 स्कूल/हिन्दी recognition-to-analysis ladder; l03 ग्यान-habit respect framing; l04 शर्मा/वर्मा familiarity; l05 दण्ड/चन्द्रबिन्दु/अंक Hindi assets + अवग्रह warning). Gender/agreement clean. | pass |
| C | Register audit: SYMBOL absent from all quizzes; HISTORY items all cited (Brāhmī, manuscript repha, digits ancestry); TRADITION items attributed and never assessed (हलन्त Pāṇinian term, śānti-pāṭha, Vedic Mitra, BU 1.4.14, सोऽहम्); nuance reject-cards (ज्ञ "must", क्ष "single letter", स् त "changes sound") keyed to wording, respect framing intact. l04 §27's शर्करा flag resolved: the word needs only the repha (श-र्क-रा) — no stacking — readable as claimed. l03 §27's पश्य flag resolved: l02 makes no पश्य claim; l03's retirement stands. | pass |
| D | 27-section contract green; objectives→assessment maps verified (l01's pre-wired §2 map honored exactly by §§14–27 as completed); ≥2 production exercises per lesson; script-law numbering reconciled repo-wide (grid principle un-numbered in c03.l06/c04.l04; series now 1–4 + 5 virāma + 6 conjunct); l05 task keys complete incl. both exam directions and the ceremony components. Drafting note: all five lessons drafted by parallel agents; l01 §§14–27 and all of l05 completed in the main loop after agent session limits; sibling cross-references (ceremony promise, 60-second bar, 12-item exam, Station 0) reconciled by hand. | pass |

Status change: v1.c05 lessons 01–05 `draft` → `reviewed`.

## Chapter v1.c06 — research verdicts (2026-07-31)

| Claim | Source | Verdict | Used in |
|---|---|---|---|
| Homorganic nasal rule; ङ्ग ङ्क ङ्घ ञ्च as vertical stacks; गंगा convenience spelling; anusvāra before sibilant = classical (संस्कृतम्) | [REF:masica1991 ch.6]; recaps v1.c02.l06 | ✅ | l01 §5, §8, §15 |
| पञ्चम as traditional name for a varga's fifth member | [REF:apte1890 s.v. पञ्चम] | ✅ | l01 §4 |
| नागरी → देवनागरी naming history "debated", no single story endorsed | [REF:masica1991 ch.6] | ✅ hedged HISTORY | l01 §4 |
| संस्कृत = sam + kṛta with inserted s | [REF:monierwilliams1899 s.v. saṃskṛta] | ✅ | l01 §13 |
| पञ्च ~ pénte ~ five (\*pénkʷe, cognates) | [REF:mallory2006] | ✅ | l01 §13 |
| नमस्कार = नमः + कार; विद्यालय = विद्या + आलय (standard modern usage, honestly framed) | [REF:apte1890] | ✅ | l01 §13 |
| संवाद = सम् + वाद (√वद्) | [REF:apte1890 s.v. संवाद] | ✅ | l02 §4 |
| Ṛgveda dialogue hymns (two-speaker, no narrator) | [REF:jamison2014 p.5] | ✅ | l02 §4 HISTORY |
| BG calls itself धर्म्यं संवादम् | [REF:bhagavadgita 18.70] — locus verified (अध्येष्यते च य इमं धर्म्यं संवादम् आवयोः) | ✅ TRADITION | l02 §4 |
| Formulaic-chunk pedagogy for मम नाम frame | [REF:nation2013] | ✅ | l02 §5 |
| नामन् ~ nōmen ~ name (cognates) | [REF:monierwilliams1899 s.v. नामन्]; standard PIE set | ✅ | l02 §13 |
| छात्र connected to छत्र "umbrella" | [REF:monierwilliams1899 s.v. छात्र] | ✅ | l02 §13 |
| छात्रा as modern feminine — mentioned, not taught; बालिका classical default | research note §2 Pass C decision | ✅ implemented | l02 §12, §16 |
| √पठ् family (पठति, पठनम्, पाठ → Hindi पाठ; पढ़ना descent) | [REF:monierwilliams1899 s.v. पठ्]; [REF:masica1991] | ✅ | l03 §4, §7 |
| अर्जुन "bright, white, silvery"; name attested from the epics | [REF:monierwilliams1899 s.v. अर्जुन] | ✅ neutral framing, epic bearer deferred | l03 §4 HISTORY |
| गच्छति unattested in any §14 table → passage uses चलति | agent grep, verified | ✅ swap correct | l03 §17 |
| सः half-review via सोऽहम् (v1.c05.l05); सा taught as chunk | in-course ledger | ✅ | l03 §8, §14 |
| विद्या ददाति विनयम् — Hitopadeśa prastāvikā (section-level citation, no verse number claimed) | [REF:hitopadesha] | ✅ | l04 §8 |
| सत्यम् एव जयते = Muṇḍaka 3.1.6; national motto 1950 | [REF:mundaka 3.1.6]; [REF:stateemblem1950] | ✅ HISTORY | l04 §8 |
| सर्वे भवन्तु सुखिनः — no principal Upaniṣad contains it; "traditional, source unrecorded" | negative claim in checkable form | ✅ TRADITION with honesty note | l04 §8, §13 |
| Śloka = 4 pādas × 8 syllables — taught self-verifyingly (learner counts); no meter REF cited (macdonald locator dropped per research note 0.4 fallback) | the verse itself | ✅ | l04 §8, §13 |
| Pausa forms कश्चित्, दुःखभाक् (verse कश्चिद्, दुःखभाग् = sandhi) | course-observable precedent (वाक् v1.c05.l01); no § invented | ✅ | l04 §8, §10 |
| Cumulative arithmetic 214 + 12 + 7 + 4 = 237 | in-course ledger (canonical at l04 §27) | ✅ harmonized (l03 line corrected 232/236 → 233/237) | all four |

## Review-pass findings — v1.c06 (2026-07-31)

| Pass | Finding | Resolution |
|---|---|---|
| A | Validator: 0 errors, 0 warnings on l01–l03 first run; l04 (main-loop authored) had one section-heading mismatch (§7) and one wrapped IPA span — both fixed, full-curriculum run green (31 lessons). IPA spot-checked against STYLE_GUIDE §2 incl. /ŋ ɲ/ stacks, [t͡ɕʰ] in छात्रः, /ʈʰ/ in पठति, the verse transcriptions. | green |
| B | Hindi §7 foci verified per lesson (l01 गंगा/पाँच/panch honesty; l02 तुम-आप ↔ त्वम्-भवान् mapping, नाम two-beat discipline; l03 पढ़ना ← पठति descent, endings honesty; l04 the three texts with source labels + the motto's everyday familiarity). | pass |
| C | Register audit: SYMBOL ×1 total (l01 §17 Gaṅgā — never assessed); HISTORY items all cited (devanāgarī naming hedged, Ṛgveda dialogue hymns, Arjuna name, Muṇḍaka+motto); TRADITION attributed (BG 18.70, the maṅgala verse with unrecorded-source honesty as the register-teaching finale). Fabrication check on cross-references: l01's पञ्च "glimpse" callback VERIFIED against v1.c03.l02 (line 257 says exactly that); l01's spelling-twins attribution corrected Chapter 3 → Chapter 2 (v1.c02.l06) in §3 and §23; Hook adjusted to acknowledge ङ's display cameos (अङ्क in c02.l06, ङ्क preview in c03.l01). l02's Maya quote diffed verbatim against v1.c01.l01 §16. अपि ear-word claim verified (v1.c02.l05 line 166). | pass |
| D | 27-section contract green; objective→assessment maps present in all four; ≥2 production exercises each; ledger chain consistent (226 → 233 → 237); the c04/c05 "consolidated list in v1.c06" promise resolved as the generated word-appendix asset (l04 §23/§27), not an inline table. **Editorial reconciliation executed:** v1.c01.l01 §16's false forward-promise ("Sanskrit self-introductions come in Chapter 2") corrected at source to "later in this volume"; l02 §17's verbatim quote and closing note updated to match; l02 §27 flag marked resolved. Drafting note: l01–l03 agent-drafted (all landed complete despite agent session limits); l04 main-loop authored. | pass |

Status change: v1.c06 lessons 01–04 `draft` → `reviewed`. **Volume 1 review complete.**

## Chapter v2.c01 — research verdicts (2026-08-02)

| Claim | Source | Verdict | Used in |
|---|---|---|---|
| स्वस्ति classical/Vedic attestation (= सु + अस्ति); farewell-blessing use | [REF:monierwilliams1899 s.v. svasti] | ✅ HISTORY/FACT | l01 §4, l04 §13 |
| अञ्जलिः classical word; the gesture = cultural practice (TRADITION, never assessed) | [REF:monierwilliams1899 s.v. añjali] | ✅ registers split correctly | l01 §13, l05 task D |
| भोः classical address particle; भद्रम् ते epic courtesy chunk | [REF:apte1890] | ✅ | l01 |
| गुरवे नमः dative pattern — display only, case system deferred | policy (notes §6) | ✅ implemented; §12 warns against generalizing | l01 §15, §12 |
| kuśala-inquiry as classical etiquette; अपि-initial polite question | [REF:apte1890 s.v. कुशल / s.v. अपि] | ✅ | l02 §4–5, §8 |
| कुशल ← कुश grass etymology — framed as traditional story recorded in dictionaries | [REF:monierwilliams1899 s.v. कुशल] | ✅ TRADITION register, exemplary | l02 §4 |
| कुशली gendered; कुशलिनी display; neuter कुशलम् as the universal answer | [REF:apte1890]; छात्रा precedent | ✅ | l02 §8, §15 |
| suprabhāta word classical (devotional genre), greeting-use modern — both-things-true | [REF:monierwilliams1899 s.v. suprabhāta] | ✅ label showcase | l03 §8, §13 |
| शुभरात्रिः modern calque; शुभप्रभातम् 1.x variant recognized | usage label policy | ✅ | l03 |
| दिन ~ Lith. diena ~ OCS dĭnĭ cognate set; English *day* explicitly NOT cognate | [REF:mallory2006] | ✅ the day-trap avoided in print | l03 §13 |
| मध्याह्नः = मध्य + अह्न; ह्न via components | [REF:apte1890 s.v. मध्याह्न] | ✅ | l03 §8 |
| धन्यवादः attested compound; everyday-thanks use = modern convention; अनुगृहीतोऽस्मि classical display | [REF:monierwilliams1899 s.v. dhanyavāda] | ✅ THE label showcase | l04 §4, §8 |
| कृपया modern please-convention; कृपा classical noun | usage label policy; [REF:apte1890] | ✅ | l04 §8 |
| क्षमस्व classical imperative chunk (whole-word, पश्य precedent) | [REF:apte1890 s.v. क्षम्] | ✅ no paradigm claims | l04 §8 |
| न precedes what it negates; नास्ति = न + अस्ति (नास्तिक/आस्तिक X-ray) | [REF:apte1890 s.v. न / s.v. नास्तिक] | ✅ Whitney § not cited (notes 0.10 flag resolved: cite bare/none) | l04 §13, §15 |
| श्रीमान् classical honorific; पुनः classical adverb; पुनः मिलामः modern formula w/ पुनर्- sandhi preview | [REF:monierwilliams1899]; usage label | ✅ | l04 §8 |
| svastika etymological note kept to one line with modern-history firewall | [REF:monierwilliams1899 s.v. svasti] | ✅ | l04 §13 |
| Cumulative chain 237 → 240 → 243 → 251 → 260 (23 ledger-new; 26 headwords) | in-course ledger | ✅ reconciled (parallel-draft approximations corrected) | all |

## Review-pass findings — v2.c01 (2026-08-02)

| Pass | Finding | Resolution |
|---|---|---|
| A | Validator: l01–l03, l05 clean on landing; l04 (main-loop authored) had one transliteration-pair false positive (निषेध note) — reworded; full run green (36 lessons). IPA spot-checked (/d̪ʱ/ onsets, [kr̩] in कृपया, /ɲd͡ʑ/ in अञ्जलिः, visarga finals). | green |
| B | Hindi §7 foci verified (l01 अंजलि familiarity; l02 "कैसे हो" mapping; l03 सुबह-शाम cycle; l04 धन्यवाद/कृपया labels — the "लेबल ही सीख है" framing; honorific register natural). | pass |
| C | Register audit: the volume's new classical/modern label axis applied per word and consistently across lessons (l04 §15 keystone table = l05 task D source, rows diffed); TRADITION items attributed (añjali practice, kuśa etymology-story, suprabhātam genre, visarga echo); HISTORY cited (svasti Vedic, kuśala-inquiry); SYMBOL ×0; no modern formula presented as classical anywhere (grep-audited for "classical" claims). V1-exam +1-week interval delivered in l01 Station 0 with the three-artifact ceremony as promised by v1.c06.l04. | pass |
| D | 27-section contract green; objective maps present ×5; ≥2 production exercises each; ledger reconciled to canonical chain (l02 ≈249→243, l03 ≈250/258→243/251, l05 ≈270→260, chapter.md updated); l05's parallel-draft integrator flag replaced with the reconciled figures; l04's asset path normalized to volume-2. Drafting note: l01–l03, l05 agent-drafted (landed complete despite session limits); l04 main-loop authored. | pass |

Status change: v2.c01 lessons 01–05 `draft` → `reviewed`.

## Chapter v2.c02 — research verdicts (2026-08-03)

| Claim | Source | Verdict | Used in |
|---|---|---|---|
| Kinship cognate shelf मातृ/पितृ/भ्रातृ/दुहितृ/स्वसृ ~ māter/pater/frāter/thygátēr/soror ~ mother/father/brother/daughter/sister — shared PIE descent, direction-honest | [REF:mallory2006]; [REF:burrow2001] | ✅ THE flagship; f/p correspondence note correct | l02 §5, §13 |
| Jones 1786 "sprung from some common source" address | [REF:mallory2006] | ✅ quote verbatim (Third Anniversary Discourse) | l02 §5 HISTORY |
| Kinship terms attested from Ṛgveda | [REF:jamison2014 p.5]; [REF:burrow2001] | ✅ | l02 §4 |
| वसुधैव कुटुम्बकम् — Hitopadeśa Mitralābha 71 + Pañcatantra Book 5 (the Mahopaniṣad clause withdrawn 2026-11-10: no edition opened, no key) | [REF:hitopadesha mitralābha 71]; [REF:panchatantra tantra 5] | ✅ hedged locus, TRADITION register; re-hedged at the v2.c06 review from "common editions" to the GRETIL numbering (the Nirṇaya Sāgara edition Apte cites has 70) | l02 §4 |
| भगिनी everyday / स्वसा cognate-carrier; Hindi बहन < भगिनी; दुहिता beside पुत्री | [REF:apte1890]; [REF:monierwilliams1899]; [REF:masica1991] | ✅ division-of-labor honesty | l01 |
| एषः/एषा chunks; तस्याः display | [REF:apte1890 s.v. एतद्] | ✅ no paradigm claims | l02 |
| World set s.vv. incl. पृथिवी/पृथ्वी variant; नगर-in-देवनागरी callback | [REF:apte1890]; [REF:monierwilliams1899] | ✅ | l03 |
| Ṛgveda's first word अग्निम् (RV 1.1.1) HISTORY framing | [REF:rigveda 1.1.1]; [REF:jamison2014] | ✅ | l03 §4 |
| पञ्चतत्त्व split: five words FACT / five-element grouping TRADITION (Sāṅkhya-Vaiśeṣika lineages, attributed) | dictionaries + standard doctrine framing | ✅ the register showcase; never quizzed as physics | l03 §5, §15 |
| अग्निः ledger homecoming (ear-word v1.c01 → headword here) ~ Lat. ignis | [REF:mallory2006] | ✅ | l03 §13 |
| च enclitic placement; और→च correction; जगच्च seam preview | [REF:apte1890 s.v. च] | ✅ the 1.x fix delivered | l04 |
| कुत्र completes location kit | [REF:apte1890 s.v. कुत्र] | ✅ | l04 |
| Ledger chain 260 → 267 → 270 → 280 → 282 (22 ledger-new + 1 upgrade) | in-course; chain prescribed in specs and held by agents | ✅ no reconciliation needed (a first) | all |

## Review-pass findings — v2.c02 (2026-08-03)

| Pass | Finding | Resolution |
|---|---|---|
| A | Validator: all five lessons 0 errors 0 warnings (l01–l04 on landing; l05 main-loop authored, clean first run). IPA spot-checks pass (/eːʂ/ pair, /r̩/ onsets, /ɦ/ in दुहिता). | green |
| B | Hindi §7 foci verified (यह-vs-trio in l02/l05; बहन/भाई kinship familiarity; पञ्चतत्त्व discussion register; दिशा/तीर framing in l05). | pass |
| C | Callout audit: HISTORY items cited (Ṛgveda kinship attestation, Jones 1786 verbatim, RV 1.1.1); TRADITION attributed (वसुधैव कुटुम्बकम् with hedged locus + Pañcatantra Book 5 locus (the Mahopaniṣad note withdrawn 2026-11-10); पञ्चतत्त्व doctrine; visarga echo); no derivation arrow anywhere between cognate columns; the और correction framed kindly. l05's nine D-cards diffed against their source lessons — no card overreaches. | pass |
| D | 27-section contract green ×5; objective maps present; ledger chain held by design across parallel drafts (specs now prescribe the chain — process improvement locked in); enclitic wording in l05 §16 (भगिनी अहम् च अत्र) consistent with l04 §15's rule. Drafting note: l01–l04 agent-drafted, l05 main-loop authored (the recurring pattern). | pass |

Status change: v2.c02 lessons 01–05 `draft` → `reviewed`.

## Chapter v2.c03 — research verdicts (2026-08-04)

| Claim | Source | Verdict | Used in |
|---|---|---|---|
| Number stems 1–10 + neuter counting chant as recitation practice; inflection deferred (v4.c05) | [REF:apte1890]; [REF:whitney1889 §§475–489] | ✅ Whitney range verified: §475 cardinals, §§482–485 inflection, §§487–488 ordinals, §489 derivatives — the numerals chapter; lessons keep § citations out and cite bare | l01, l02 |
| Numeral cognate shelf द्वि~duo~two · त्रि~trēs~three · चतुर्~quattuor~four · पञ्च~Gk. pénte~five · षट्~sex~six · सप्त~septem~seven · अष्ट~octō~eight · नव~novem~nine · दश~decem~ten — parallel PIE descendants, no arrows | [REF:mallory2006]; [REF:burrow2001] | ✅ flagship shelf; एक honestly cognate-less in everyday English | l01 §13, l02 §13 |
| THE October fix: month names are Latin counting its own March-first calendar (octō/novem/decem → months 8–10); अष्ट~octō siblings, neither derives from the other | [REF:mallory2006]; [REF:oed] | ✅ 1.x pp.30–31 quotes diffed against the PDF extraction this review: p.30 "Many English words come from these! Tri-angle, Oct-agon, Nov-ember, Dec-ember"; p.31 "दश (10) → December, Decimal" — both now quoted verbatim in l02 (§13, §23) | l02 §13/§23, l05 task D |
| नव homophony: "nine" (stem नवन्) vs "new" (नव) — two words, cognates *nine* and *new* | [REF:monierwilliams1899 s.vv.] | ✅ v1.c04.l01 ledger row honestly split | l02 |
| कति classical interrogative; bare-number answers | [REF:apte1890 s.v. कति] | ✅ no agreement teaching anywhere | l02 |
| Time words classical s.vv.; सप्ताहः = सप्त + अह; मासः upgrade uncounted | [REF:apte1890]; [REF:monierwilliams1899] | ✅; present-day-usage clause re-anchored to [REF:census2011] per the v2.c01 precedent | l03 |
| होरा — loan INTO Sanskrit from Greek hṓra with Hellenistic astronomy (jyotiṣa attestation, no date claimed); English *hour* goes back to the same Greek word via Latin and French — borrowing, not shared descent | [REF:monierwilliams1899 s.v. होरा]; [REF:burrow2001]; [REF:oed s.v. hour] | ✅ the direction showcase reversed; "descend" wording corrected to "go back to" in l03 §13 + l05 card 4 (descend stays reserved for cognacy) | l03 §13, l05 task D |
| Seven-planet week entered Indian usage early centuries CE with Hellenistic astronomy; वासर day-names later classical/medieval; Hindi -वार < -वासर; English day-names carry the same scheme | [REF:monierwilliams1899 s.v. वासर]; [REF:burrow2001]; [REF:masica1991]; [REF:oed s.vv. Sunday, Monday, Saturday] | ✅ hedged dating held chapter-wide (grep-audited — no precise date anywhere); "five thousand-odd years apart" removed from l02 | l04 |
| Compound fronts: रवि and गुरु prior headwords (v1.c04.l01); सोम never a prior headword | repo ledger sweep | ✅ fact base's three-of-seven corrected to two-of-seven throughout l04 | l04 |
| त्रि ledger status: cognate-mentioned only (v1.c01.l01, v1.c05.l03 §13), never a §14 headword | repo ledger sweep | ✅ counted new at l01; fact base §0.1/§1 corrected | l01 |
| Ledger chain 282 → 285 → 290 → 297 → 305 (23 ledger-new; मासः upgrade and कालश्च display uncounted) | prescribed in drafting specs | ✅ held by design across all five parallel drafts; l05's provisional arithmetic firmed at review | all |
| Task D final card set: nine cards incl. the both-directions card "dharma went Sanskrit→English; होरा went Greek→Sanskrit" (card 8, replacing the redundant दश~decem card) per chapter.md's Assessment promise; fact base §5's six-card sketch superseded — recorded here, notes left frozen | fact base §5; chapter.md | ✅ | l05 §18 |
| Arrow-naming convention: cards name an arrow by its ORIGIN — dharma = arrow east, होरा = arrow west ("name the arrow by where it comes from"); geographic travel prose reconciled with explicit clauses | v2.c02.l05 precedent | ✅ stated at first use in l03 §13 and l05 §8; l03 §22–§25 and l05 §24 aligned; l05 §13's label-free travel prose left as compatible | l03, l05 |

## Review-pass findings — v2.c03 (2026-10-20)

| Pass | Finding | Resolution |
|---|---|---|
| A | Adversarially verified review (4 dimensions, 3-skeptic refuter panels; 56 findings confirmed, 7 refuted). Blocker: §17 model line त्वम् एकम् "You are one!" predicated neuter एकम् of masculine त्वम् — rewritten to the counting-only line (माया हसति — एकम्!). Also: plural gloss on singular पुस्तकम् line fixed; voice-over IPA drift [kɑːlɐhɐ]→[kɑːlɐh] (×2); "other nine words"→ten; register-audit total ×7→×8; चतुर् "first bare-consonant headword" claim narrowed to bare र्; l05 §7 Hindi direction wording unified to the origin formulation (पूर्व से/पश्चिम से). Validator green ×5 after fixes. | green |
| B | Policy: bare vocative अर्जुन → nominative address per v2.c01.l04 rule (l01 §16 ×2); सन्ति display pointer corrected ("verbs begin next chapter, and they begin singular" — v2.c04 is singular-only); l03's inline exercise answers moved into §19 <details> with authored keys; STYLE_GUIDE §4 rule 4 extended with the cited-HISTORY carve-out (mirrored in EDITORIAL_GUIDELINES + review checklist) covering l04 Q1/ex-4 and l05 Q9; title seams opened read-only — एकादिपञ्चान्ताः glossed (l01 §8), कालश्च previewed (l03 §7 Hindi + §15 English, display-only ledger row beside षड्/जगच्च). | pass |
| C | Citations: oed key added to REFERENCES.md anchoring the hour chain, the month etymologies and the English day-name parallel; 1.x quotes restored verbatim after a PDF-extraction diff (the "(10)" survives the validator — its IAST check skips digit parentheses); Whitney §§475–489 verified as the numerals chapter, lessons cite bare; modern-spoken-usage clause re-anchored [REF:census2011]; chapter.md's non-verbatim quote converted to a paraphrase without quotation marks; l02 §23's asset chip now renders the verbatim caption. | pass |
| D | Coherence: Station 0 chain reconciled end-to-end (l01 §20 books l02's +1-day chant+cards; l03 §20 books the होरा retell l04 §3 runs; dictation re-takes routed to homework rows); l05 firmed from provisional ≈ arithmetic to the confirmed chain (282→285→290→297→305, §1/§14/§20/§24/§25/§27); task E runs on the learner's l04-§21 grid with the printed cards as stand-ins (§18/§7/§23/§27); card 8 swapped to the promised both-directions card, tallies unchanged (6 FACT + 3 reject); l04's three remaining three-of-seven spots corrected (§20/§24/§25); calendar-card header spec aligned to full वासर forms; Q8 key citation widened to (l04 §8, §13). Drafting note: all five lessons agent-drafted (a first — the exam included); fixes applied by per-file agents off the verified findings. | pass |

Status change: v2.c03 lessons 01–05 `draft` → `reviewed`.

## Chapter v2.c04 — research verdicts (2026-08-06)

| Claim | Source | Verdict | Used in |
|---|---|---|---|
| laṭ (present) parasmaipada singular endings -मि/-सि/-ति mark person inside the verb; the -आमि lengthening stated as observed shape only | [REF:whitney1889] (cited bare); [REF:goldman2019] | ✅ singular only; dual/plural, other tenses and ātmanepada deferred with one forward line | l02 §15 |
| Ten-verb bank forms (गच्छति खादति पिबति पश्यति शृणोति लिखति जानाति + पठति वदति हसति; करोति; अस्मि/असि/अस्ति) and their 1sg/2sg forms | [REF:apte1890]; [REF:monierwilliams1899] s.vv. | ✅ every form re-checked; शृणोति/जानाति/करोति taught whole ("builds its stem differently"), no class numbers or root talk | l01–l05 |
| Cognates: जानाति ~ *know* ~ *gnōsis*; पिबति ~ Latin *bibit*; गच्छति and English *go* NOT related (गच्छति < PIE *gʷem-, kin of *come*/*venio*); लिखति no clean English cognate | [REF:mallory2006] | ✅ direction-honest; the go-card keyed to l01 §13's non-relation FACT (was "no claim anywhere" — corrected) | l01 §13, l05 task D |
| In-course history: the first readable -ति verb is चलति (v1.c03.l02); वदति arrived v1.c04.l01; 1sg readable from वदामि (v1.c05.l01), with अहं संस्कृतं पठामि heard/chanted since v1.c01.l01 | repo grep | ✅ the fact base's "वदति since v1.c03" was wrong and had propagated to chapter.md, l03 §3, l05 hook and l05 card 9 (keyed FACT) — all corrected; card 4 reworded to "reading 1sg forms" | chapter.md, l03, l05, notes |
| Pāṇinian person names (prathama = he, madhyama = you, uttama = I) | TRADITION, attributed to the Pāṇinian tradition | ✅ never assessed | l02 |
| Classical Sanskrit closes quotations with इति | [REF:whitney1889] | ✅ one framing line in l04 so the dash is not taken for Sanskrit punctuation | l04 §15 |
| Ledger chain 305 → 312 → 313 → 316 → 316 (11 ledger-new) | prescribed in drafting specs | ✅ held across all five lessons; l05's provisional notes firmed at review | all |

## Review-pass findings — v2.c04 (2026-10-22)

| Pass | Finding | Resolution |
|---|---|---|
| A | Adversarially verified review (4 dimensions; batch verifiers with a 3-lens majority for blocker/major): 70 confirmed (6 blocker, 34 major, 30 minor), 2 rejected, 1 unverified-minor resolved in the main loop. Blockers: false course history keyed as FACT (l05 card 9; l03 §3 key; chapter.md; fact base); l01's exercise-1 key mismatched to the cards actually dealt. Majors: an uncited 5,000-year figure in l01 §13/§26 (banned claim — removed); the false "ष is कृ's own habit" rationale (शृणोषि carries it too) — re-worded across l03/l04 and the fact base; l05's invented शृ- card (√शृ is a different verb) and virāma-root verb cards realigned to l02's a-final fronts; an untaught future form (गमिष्यामि) removed from an l05 frame; l01 dialogue speaker mix-up; an unsupported Apte idiom citation (अन्नम् करोति) withdrawn. Validator green ×5. | green |
| B | Policy: singular-only held; stem honesty without class numbers or roots; l02 instantiates the grammar-lesson contract (§15 heart, ≥2 production exercises both directions); keys only in §19; l02 now acknowledges v1.c06.l03's earlier person-tail preview. | pass |
| C | Citations: Whitney cited bare throughout; mallory2006 cognate sets confirmed; idiom claim without support withdrawn; no banned claims remain (5,000-year figure removed). | pass |
| D | Coherence: Station 0 chain c03.l05 → l01 → l02 → l03 → l04 → l05 verified item-for-item; l05's pre-sibling pointers audited against the real files and corrected; l04 §21 मम दिनम् homework matches l05 task E; chapter.md table and can-dos match the files. Drafting note: l05 drafted first by agent; l01/l03 landed before a usage-limit stop, l02/l04 completed on resume. | pass |

Status change: v2.c04 lessons 01–05 `draft` → `reviewed`.

## Chapter v2.c05 — research verdicts (2026-10-27)

| Claim | Source | Verdict | Used in |
|---|---|---|---|
| कदा and किमर्थम् complete the question kit — nine askers; किमर्थम् taught whole ("for what purpose") | [REF:apte1890] s.vv. | ✅ | l01 |
| *kʷ- stem: कः ~ *quis* ~ *who* and किम् ~ *quid* ~ *what* are the only three-language word pairs; कदा/कुत्र/कथम् share the stem without word-for-word matches | [REF:mallory2006] | ✅ reconciled at review with v2.c03.l02's कति ~ *quot* [REF:burrow2001], a two-language pair (l01/l05 had said "only two pairs") | l01 §12/§13/§19, l05 §4/§12/§19 |
| Hindi question words carry the same inherited k- stem | [REF:masica1991] | ✅ stem-level only | l01 |
| Present + a time word states a settled near future (श्वः आगच्छामि); ह्यः + present gives no past | [REF:whitney1889 §§777–778] | ✅ narrowed at review: the present has narrative and स्म past uses (named for later), so "cannot state a past" became "cannot make a past with ह्यः" | l01 §8/§12/§15/§22 |
| अवगच्छति classical; अहम् न अवगच्छामि a modern-common classroom phrase | [REF:monierwilliams1899] s.v. ava-gam | ✅ usage label kept | l02 |
| वदतु / ददातु / अस्तु as 3sg imperatives with भवान्; a bare ददातु to the person addressed | [REF:apte1890]; [REF:whitney1889] | ✅ the pronoun-free request labelled "modern spoken convention" at review; the fuller usage keeps भवान् / भवती | l02, l04 §7/§8, l05 §15 |
| भवान् is masculine ("you, sir"); भवती is the feminine, display only | v1.c05.l01 §14 | ✅ l03's "sir/madam" corrected; l05 counts भवान् to a woman as a slip | l03 §14, l05 §13/§22 |
| मह्यम् रोचते "it pleases me": the liked thing is the Sanskrit subject, the liker dative; Hindi मुझे … पसंद है has a dative (experiencer) subject and the liked thing runs the verb's agreement | [REF:apte1890 s.vv. इच्छा, रुचि]; [REF:masica1991] | ✅ l05 had called the Hindi liked thing the subject — aligned with l03 at review | l03, l05 §5/§7/card 9 |
| इच्छति ~ English *ask* (PIE *h₂eys-) | — | ✂ not taught (unverified; fact base 0.8) | — |
| रूप्यकम् is modern Sanskrit for the currency (MW *rūpya* "silver"); English *rupee* is a loan from this family | [REF:monierwilliams1899] s.v. rūpya; [REF:oed] s.v. rupee | ✅ display only, modern label | l04 |
| Ledger chain 308 → 313 → 317 → 321 → 328 → 328 (20 ledger-new) | STYLE_GUIDE §8 | ✅ held across all five lessons | all |

## Review-pass findings — v2.c05 (2026-10-27)

| Pass | Finding | Resolution |
|---|---|---|
| A | Adversarially verified review (4 dimensions; evidence verifier, domain expert and fix skeptic): 31 findings, 27 confirmed (10 major, 17 minor), 4 rejected — each rejected item's substance was covered by a confirmed sibling finding. Majors: l01's overclaim that the present "cannot state a past" (§8/§12/§15/§22; Whitney §§777–778); l03's भवान् "sir/madam"; l04's unlabelled pronoun-free ददातु (§7/§8) and its restatement in l05 §15; l05's Hindi-subject claim tested as FACT (card 9, §5, §7); the *kʷ- "only two pairs" line contradicting v2.c03.l02. Validator green ×5. | green |
| B | Policy: no descriptive adjectives (बहु / अल्पम् / पर्याप्तम् only as fixed answers); no vocatives or plurals; भवती display-only; l04's story line given a fixed quantity word with न; विशेषण glossed in place and added to GLOSSARY. | pass |
| C | Citations: Whitney located (§§777–778) where the new grammar claim rests; masica1991 added beside apte1890 for the Hindi word-family line; l02's repair-rule citation scoped. | pass |
| D | Coherence: Station 0 chain c04.l05 → l01 → … → l05 verified; l05's pointers, role cards and keys audited against the final sibling files; the fact base's भोजनम् object corrected (only the stem has a §14 row). A post-fix verification re-read every changed file against the pre-fix commit: one stale l04 §27 glossary line found and fixed. | pass |

Status change: v2.c05 chapter frame and lessons 01–05 `draft` → `reviewed`.

## Chapter v2.c06 — research verdicts (2026-10-25 → 2026-11-01)

Drafted against the fact base in research/notes/vol2-ch6-stories-word-journeys.md, then
re-verified claim by claim in a deep research pass (2026-11-01): six topic researchers
(crow, lion, Mahābhārata verse, Hitopadeśa and subhāṣita, etymology, forms) checked 159
claims on the web and in the primary texts; every flagged claim was challenged by an
independent skeptic and adjudicated in the main loop. 86 held as written; of 73 flagged,
67 were corrected (219 edits) and 6 kept when the skeptic showed the wording held. The full
record is research/evidence/vol2-ch6-deep-research.json.

| Claim | Source | Verdict | Used in |
|---|---|---|---|
| The Thirsty Crow is an Aesopic fable (Perry 390); no version is known in the Pañcatantra, the Hitopadeśa or the Jātakas; "a Pañcatantra story" is a modern label | [REF:perry1952 no. 390] | ✅ hedged: absence of attestation, not origin — never "it does not come from India" | l01 §4, l05 §4, task D card 5 |
| Its earliest known versions are Greek and Latin of the 1st century CE — a Greek epigram (Anth. Pal. 9.272) and Pliny's report of a raven at a tomb urn (NH 10.125); Avianus (Fabulae 27, c. 400 CE) tells it later as a fable | [REF:rackham1940 10.125]; [REF:perry1952 no. 390] | ✅ corrected at deep research (Avianus had been given as the earliest) | l01 §4 |
| Today it is retold in a state-board Sanskrit reader (UP Class 5, lesson काकस्य उद्यमः) | [REF:piyusham5] | ✅ cited by lesson title; no popularity superlative | l01 §4 |
| The Lion and the Mouse is Aesopic (Perry 150) and also told in an Egyptian Demotic narrative of the 2nd century CE | [REF:perry1952 no. 150]; [REF:lichtheim1980 pp. 156–159] | ✅ | l02 §4, l05 §4 |
| Two Indian cousins: Pūrṇabhadra's Pañcatantra, Book 2 (mice gnaw the ropes tying a herd of elephants) and the Hitopadeśa's Mitralābha frame (a mouse gnaws a net to free birds) | [REF:ryder1925 Book II]; [REF:hitopadesha mitralābha] | ✅ ropes, not nets, in the Pañcatantra; no claim about which came first; the exam accepts either cousin (review) | l02 §4, l05 §3/§4/§19 |
| The 1.x lion text needs five changes: four word choices (स्वपिति, चलति, the future plea, कृन्तति) and one plot gap | 1.x PDF p. 65 | ✅ count reconciled at review (had been "four") | l02 §4/§8 |
| अहिंसा परमो धर्मः stands at Mahābhārata (critical edition) 1.11.12, 3.198.69, 13.116.1, 13.116.25 and 13.117.37, and three more times only in star and appendix passages (2.38.31*374; 13 App. I no. 15, lines 1026 and 1203) | [REF:mahabharata] (BORI e-text, GRETIL) | ✅ appendix lines added at review | l03 §8 |
| "… धर्महिंसा तथैव च" is not in the critical edition at any of those loci — a modern misquotation | [REF:mahabharata] | ✅ stated narrowly (not attested in the edition) | l03 §8/§22, l05 card 6 |
| उद्यमेन हि सिध्यन्ति… is Hitopadeśa prastāvikā 36 (the GRETIL and Nirṇaya Sāgara numberings agree there); it also circulates in the Pañcatantra (textus simplicior, Book 2, with the last line विशन्ति वदने मृगाः) | [REF:hitopadesha prastāvikā 36]; [REF:apte1890 s.v. सिध्] | ✅ the lessons cite only the Hitopadeśa locus and give no Pañcatantra verse number | l03 §8/§22, l05 rung 6 |
| परोपकारः पुण्याय पापाय परपीडनम् is quoted as Vyāsa's teaching in the eighteen Purāṇas; the first line is not traced to any Purāṇa; the second line is spoken by the cat as judge in Pañcatantra Book 3; Sternbach no. 3587 | [REF:sternbach1974 3587]; [REF:panchatantra tantra 3, the cat as judge]; [REF:apte1890 s.v. पर] | ✅ TRADITION framing; story named at review | l03 §8, l04 §3, l05 §4/Q8 |
| वसुधैव कुटुम्बकम् is Hitopadeśa Mitralābha 71 in the GRETIL numbering (70 in the Nirṇaya Sāgara edition Apte cites) | [REF:hitopadesha mitralābha 71] | ✅ re-hedged at review here and in v2.c02.l02 (was "in common editions") | l03 §3, v2.c02.l02 §4 |
| The 1.x "English from Sanskrit" list sorts into four kinds: 15 cognates, 12 Latin/Greek-route words, 1 loan (yoga), 1 false pair (juggle) | [REF:mallory2006]; [REF:oed] s.vv. | ✅ the sorting claim scoped to that list at review | l04 §8/§13 |
| *yoga* is an English loan from योग "yoking, union", not from युग; first recorded in 1785 (Wilkins's Bhagavad Gītā) | [REF:oed] s.v. yoga | ✅ corrected at deep research (had been "around 1820") | l04 §13 |
| *video* is from Latin *vidēre* "to see", cognate with √विद् "know"; *ignite* from Latin *ignīre*; *serpent* through Old French from *serpēns* | [REF:oed]; [REF:mallory2006] | ✅ corrected at deep research (*videō* "I see" → *vidēre*) | l04 §13, l05 card 7 |
| Grimm's Law, with its exception: *t* after *s* or *k* stays *t* (*stand*, *night*) | [REF:mallory2006] | ✅ exception added at deep research | l04 §5 |
| Hindi दाँत, पाँव, साँप are the tadbhava forms of दन्त, पाद, सर्प | Turner's CDIAL via Wiktionary (dossier WJ-42); [REF:masica1991] for the term | ✅ kept as written at review | l04 §7/§22 |
| दूरदर्शनम् is an older compound ("far-seeing; foresight") used in a new sense, "television"; विमानम् a classical word (वि + √मा) in a new sense; संगणकः modern, not called a calque | [REF:monierwilliams1899]; [REF:apte1890] | ✅ corrected at deep research; exercise 6 offers the key's label (review) | l04 §13/§18 |
| A describing word agrees with its noun in gender, number and case (the endings match only within one declension) | [REF:whitney1889] | ✅ l03 §15 corrected at review (had said it "wears the ending of the noun") | l03 §15 |
| Anusvāra before *s* or *h* transcribed as a nasalized vowel throughout, as in Volume 1 | STYLE_GUIDE §2 | ✅ unified at deep research | all |
| Ledger chain 328 → 335 → 346 → 352 → 360 → 360 (32 ledger-new); Volume 2 adds 123; exit 360 | STYLE_GUIDE §8 | ✅ held across all five lessons | all |

## Review-pass findings — v2.c06 (2026-11-01)

| Pass | Finding | Resolution |
|---|---|---|
| A | Adversarially verified review, run after the deep research and informed by its dossier (four dimensions, two parallel workflows; evidence verifier on every finding, domain expert and fix skeptic on blockers and majors): 67 findings, 65 confirmed (1 blocker, 29 major, 35 minor), 2 rejected; merged to 34 distinct issues and 83 fixes, applied mechanically. Accuracy (19): the exam marked the Hitopadeśa cousin wrong; rung 5's "under 40 s" was faster than l01's own timed bar; Station 0 ran a different deck from the one l04 booked; exam pointers in l02/l03 put the lion story on the reading ladder; volume.md still printed the plan (~450 words, 10–16 per lesson, third person only). | green |
| B | Policy (18 confirmed; "for centuries" refuted as an unquantified, true phrase): the l03 §15 blocker (agreement, not "the same ending"); crow retelling beats aligned with l01 §8; conversation moves in Chapter 5's order; superlatives cut from l03 §1, l02 §4, l05 §5 and §7; l04's "any English–Sanskrit pair" and reel claim scoped. | pass |
| C | Citations (12): the Mahābhārata appendix lines; the Pañcatantra story named (the cat as judge); verse 71 in the GRETIL numbering; the वि gloss sourced to Apte and Monier-Williams; roediger2006 cited only for what it shows; the l04 tadbhava flag closed with the record of what was checked; STYLE_GUIDE §8 exits gain 360. | pass |
| D | Coherence (16 confirmed; Volume 3 "is being written next" refuted as house convention): stale drafting notes in every §27 firmed against the files; the fact base's change count; l04 Station 0 quotes l03's booking verbatim; pointer repairs in l05 (§3, §12). | pass |

Post-fix verification: one verifier per changed file (11 files, including volume.md, the
fact base, REFERENCES, STYLE_GUIDE and v2.c02.l02) re-read the applied fixes against the
pre-review commit, re-solved the keys and checked every restatement; each claimed defect
faced a skeptic. Six files were clean; five minor defects survived and were fixed (the l05
§27 list of checked pointers; l04 §7's Hindi restatement of the "every pair" claim; stale
§27 flags in l03 and l04; the fact base's task D clause).

Status change: v2.c06 chapter frame, lessons 01–05 and the Volume 2 frame `draft` →
`reviewed`. **Volume 2 complete.**

## Deep research audit — all shipped content (2026-10-22 → 2026-10-24)

Scope: Volume 1 (31 lessons), Volume 2 Chapters 1–3 (15 lessons), their chapter frames and
research notes, REFERENCES, GLOSSARY, STYLE_GUIDE, EDITORIAL_GUIDELINES, README, ROADMAP,
CHANGELOG and the review checklist. (v2.c04 was reviewed separately, above, and joined only
the ledger reconciliation.)

Method: one expert auditor per lesson (Sanskrit forms and sentences, IAST, IPA against
STYLE_GUIDE §2, facts and dates, cognates and loan directions, citations and locators,
register discipline, every quiz and exercise key re-solved, Hindi, internal consistency,
course-history claims verified by grep), with web search for anything uncertain; nine
chapter-coherence auditors (Station 0 bookings, ledger chain, cross-lesson pointers, exam
alignment, fact base vs lessons); five course-wide sweeps (ledger, cross-references,
references/docs, banned claims and registers, phonetic consistency). Every finding was
re-checked by an evidence verifier; blocker and major findings additionally by an
independent domain expert and a fix skeptic, surviving only on a majority. Fixes were then
applied one agent per file and re-validated.

| Measure | Count |
|---|---|
| Findings confirmed | 1,264 (77 blocker · 510 major · 677 minor) |
| Findings rejected on verification | 109 |
| Fixes applied | 1,068 across 78 files |
| Duplicates resolved by another applied fix | 118 |
| Already fixed upstream when reached | 78 |
| Refused at fix time (false premise shown) | 1 |

Representative blockers and majors (all fixed): model-sentence grammar (सर्वे वदति →
सर्वे वदन्ति; a nominative कमला used as a vocative → कमले); नमस्ते taught as four beats
(→ three, na-ma-ste); the Ṛgveda's oral-only transmission understated ("roughly a
thousand years" → "well over a thousand years"); Sanskrit called Hindi's "direct" ancestor
(→ the ancestor through the Prakrits); visarga-less भो marked as an error although it is the
regular sandhi form in connected text; वार misdescribed as a "worn-down" वासर (वार is
Sanskrit's own day-word; सोमवार is itself Sanskrit); नव "nine" (numeral नवन्) conflated
with नव "new"; the य→[dʒ] habit blamed on English instead of Eastern Indo-Aryan readers and
the Hindi जुग/जोगी pattern; रु not taught as an irregular unit before learners write गुरु;
uncited "five thousand years" figures (banned) removed; a Hindi idiom that meant the opposite
of the English (गर्म सुर → गर्मजोशी भरे सुर); wrong answer keys re-solved; false
"taught at / readable since" course-history claims corrected; broken cross-lesson pointers
repaired; REFERENCES bibliographic details and roadmap/changelog dates corrected against the
sources and the git history.

**Ledger correction — supersedes the chains logged above for v2.c01–v2.c04.** Eight Volume 2
rows had been counted ledger-new although the words were already in the ledger: पिता, नदी,
एक, कति (identical Volume 1 headwords → review rows) and दिनम्, शुभम्, मेघः, कालः (sentence
dress or neuter of Volume 1 headwords → upgrade rows). Corrected exits: v2.c01 258 (was 260),
v2.c02 277 (was 282), v2.c03 297 (was 305), v2.c04 308 (was 316); per-lesson chains in
STYLE_GUIDE §8 terms are 237 → 240 → 243 → 249 → 258 · 258 → 264 → 267 → 275 → 277 ·
277 → 279 → 283 → 289 → 297 · 297 → 304 → 305 → 308 → 308. The counting rule is now written
down (STYLE_GUIDE §8). Volume 1's totals stand as published; its मति/मतिः pair predates the
upgrade rule and is documented there.

Decisions recorded: नव "nine" in v2.c03.l02 stays ledger-new (a distinct word, honestly
split from नव "new"); verb forms continue to count separately (Volume 1 practice), so
पश्यति and असि remain ledger-new in v2.c04.

Status: all 51 lessons validate with 0 errors and 0 warnings; JSON exports regenerated (51).

## Error sweep — all shipped content (2026-11-10)

Scope: everything shipped through 0.12.0 — the 61 lessons of Volumes 1–2, the twelve chapter
frames and two volume frames, the research notes, REFERENCES, GLOSSARY, STYLE_GUIDE,
EDITORIAL_GUIDELINES, README, ROADMAP, CHANGELOG and the website and automation documents.

Method. The October audit (above) read 46 lessons line by line but ran no check of its own
fixes afterwards; v2.c04 and v2.c05 had only their review passes. So this sweep ran:

- full lesson audits of the ten lessons of v2.c04 and v2.c05;
- a chapter-coherence audit of each of the eleven chapters v1.c01–v2.c05 (Station 0
  bookings against the previous lesson's §20, the ledger chain, cross-lesson pointers, exam
  alignment, fact base against lessons, and — above all — earlier corrections applied in one
  place while the old statement survived in a restatement). v2.c06 was reviewed on
  2026-11-01 and joined only the course-wide audits;
- twelve course-wide audits: the word ledger; cross-references; project documents; claims,
  registers, dates and scale; phonetic consistency; facts repeated across lessons; pedagogy
  citations against what the cited studies show; glossary accuracy and coverage; and four
  offline citation audits — every dictionary citation in Volume 1 and v2.c01–c03 read
  against the text of Apte 1890 and Monier-Williams 1899, and every grammar citation
  against Whitney's *Sanskrit Grammar* and the Aṣṭādhyāyī sūtra text.

Every finding was re-checked by an evidence verifier; blocker and major findings also by a
domain expert and a fix skeptic, and they survived only on a majority. Fixes were exact
replacements applied mechanically; where two findings rewrote the same passage, the first
fix was applied and the second was left for the verification pass to judge.

| Measure | Count |
|---|---|
| Findings confirmed | 264 (6 blocker · 114 major · 144 minor) |
| Findings rejected on verification | 39 |
| Fixes applied | 431 across 83 files |
| Fixes already present when reached | 35 |
| Fixes superseded by an overlapping fix (each checked at verification) | 147 |
| Phonetic-contract violations found (IPA, anusvāra policy) | 0 |

Blockers (six findings, four distinct problems, all fixed): v2.c04.l05 still taught in seven places and two answer keys that the
ष of करोषि is "कृ's own habit" (withdrawn on 2026-08-06, because शृणोषि has the same ष);
v2.c04.l04 quiz item 9 keyed "a word's ending shifts with its role" for five -म् words, four
of them neuters that keep -म् as subject; v1.c02.l05 derived all of ए ऐ ओ औ from a+i / a+u
(ऐ and औ are from ā+i / ā+u, Whitney §§27–29); v2.c06.l03 kept "wears the noun's ending"
in five places after its §15 had been corrected to agreement in gender, number and case.

Representative majors (all fixed): dictionary wording printed as quotation that the
dictionaries do not carry (कुशलम् ते as Apte's idiom; a gloss of धन्यवादः attributed to
Monier-Williams; परिवारः "family"; शुभम् अस्तु as a closing formula); citations to Apte
headwords that do not exist (हल् in the grammatical sense, सप्ताह); wrong Whitney sections
(virāma is §11, the vowel signs §10; candrabindu, vowel length and the diphthongs re-located);
a HISTORY callout that had Whitney warning that English t and d are not dental (he describes
the Sanskrit dentals); promises of the gender system, the plural and the feminine polite
forms "later in Volume 2" (they are Volume 3's); false statements about the course's own
history ("the course's first self-authored connected production"; "the learner owns only
पठामि and वदामि"); Station 0 items that did not run what the previous lesson had booked;
learning-science superlatives their citations do not support; unsourced rankings ("the most
famous name in Sanskrit", "the most famous syllable on Earth").

Decisions recorded (binding on later lessons):

- [REF:roediger2006] supports one statement: retrieval practice beats re-reading for
  long-term retention. It is never "the strongest" method.
- [REF:nation2013] supports teaching formulaic chunks whole and analysing them later. It
  does not show that chunks are "learned fastest".
- The Hindi for "pause form" is विराम-रूप (not ठहराव-रूप). The head term for "cognate" is
  सजातीय; सजात and सगोत्र are recorded variants. Both are in GLOSSARY.
- The gender system, the plural and the feminine polite forms belong to Volume 3; no
  Volume 1 or Volume 2 lesson promises them earlier.
- v2.c01 drills 25 headwords (4 · 4 · 8 · 9): नमः in l01 is a review row. The ledger chain
  237 → 240 → 243 → 249 → 258 is unchanged.
- The ष of करोषि and शृणोषि "comes with the whole word; the reason waits" — no lesson ties
  it to the root कृ.
- A dictionary is cited for what its entry says. Glosses in quotation marks are the
  dictionary's own words; an idiom or formula is cited to a dictionary only if the entry
  prints it.

Post-fix verification. The 83 changed files were re-read in 23 groups against the commit
before the sweep: every confirmed finding (343 finding-by-group checks), each changed hunk
in its whole section, and each superseded fix to see whether its problem was resolved all
the same. Each claimed defect was then challenged by a skeptic. 31 defects were claimed; 3
were refuted; the remaining 28 reduced to 23 distinct defects, all fixed. Two were more than
cosmetic: two findings had each appended an item 5 to v1.c03.l06's Station 0 (merged into
one), and v2.c01.l05's chain still counted five headwords for l01 beside the corrected
total of 25. The rest: a stale label ("कृ's ष") beside its corrected explanation, restatements
the fixes had missed (a video caption, a card text, a Pass C flag, three rows of this log),
one over-broad rewording ("everyday verbs are irregular"), a duplicated GLOSSARY row
(आत्मनेपद) and line-wrapping left by the replacements. Six lines that began with "+ " and
so rendered as stray list items — all older than the sweep — were re-wrapped.

Not done in this sweep: the 46 lessons audited in October were not read line by line a
second time; they were covered by the chapter-coherence and course-wide audits above.

Status: all 61 lessons validate with 0 errors and 0 warnings; JSON exports regenerated (61).

## Volume 3 — the volume plan (2026-11-10)

`research/notes/vol3-plan.md` binds the six chapter fact bases of Volume 3. Three independent
syllabus designs (function-first, paradigm-economy, reading-backward) were judged by a
Sanskritist, a pedagogue and a house editor, who all ranked function-first first; the
synthesis took the other two's Chapter 6 texts, form inventories, memory budget and
recognition cards and fixed the 29 errors the judges had found. A completeness critique
found 24 gaps (8 major); the editor decided 14 open questions; and seven independent
reviewers then re-derived the repaired plan block by block, each finding challenged by a
skeptic: 68 confirmed (21 major, 47 minor), 12 rejected. The plan's §7 records all of it.
Corrections with consequences for every later chapter: the middle imperative is built on
the present's endings, not the imperfect's (3.4.90–93); अब्रवीत् is an imperfect, not a
perfect; बहिः ends in s, not r; class-4 middles in -यते (मन्यते, जायते) are not passives;
नमस्ते stays a counted word; the Pañcatantra is cited by tantra and story in learner text.

## Chapter v3.c01 — research verdicts (2026-11-10)

Fact base: research/notes/vol3-ch1-cases-singular.md, written from the plan's §4.1 and
checked before drafting by three lenses (forms, facts, contract) and an evidence verifier:
40 findings confirmed (16 major, 24 minor), 8 rejected.

| Claim | Source checked | Verdict | Lands in |
|---|---|---|---|
| The a-stem singular, masculine and neuter (रामः, देवः, फलम्): -ः/-म्, -म्, -एन, -आय, -आत्, -स्य, -े, the bare stem; the neuter's nominative and accusative are one form | [REF:whitney1889 §327]; [REF:whitney1889 §330], cell by cell | ✅ | all; assembled in l05 §15 |
| The singular cells of कः/किम्, सः/तत्, अहम्, त्वम् that each lesson uses | [REF:whitney1889 §504]; [REF:whitney1889 §495]; [REF:whitney1889 §491] | ✅ | l01–l04 |
| -एन is written -एण when र्, ऋ or ष् stands earlier in the word and nothing between but vowels, ह य व र, the क-row or the प-row; the च-row and श, the ट-row, the त-row, स and ल block it; य does not; a word-final न is never affected | [REF:whitney1889 §189]; [REF:ashtadhyayi 8.4.1]; [REF:ashtadhyayi 8.4.2]; [REF:ashtadhyayi 8.4.37]; counts over the local GRETIL mirror | ✅ taught as an observed spelling in three columns; "the च-row (but not य)" corrected at review (य is not in the च-row); the rule is v4.c02's | l03 |
| रामः is the memorised model; the instrumental is taught as -एन on देवः and रामेण shown as the same ending after र् | plan §7.3, decision 11 | ✅ editor's decision | l03, l05 |
| Case uses taught: accusative of the done-to and of the goal; two accusatives with नयति and पृच्छति; locative of place, of the place reached, and of time; ablative "from"; instrumental of means, and of company with सह; dative of the recipient, with नमः, स्वस्ति and रोचते, and of purpose; genitive of possession, with उपरि and समीपे | [REF:whitney1889 §§267–305]; [REF:apte1890 s.v. नी, कथ्, विना, समीप, क्षिप्] | ✅ ("the locative keeps to place while गच्छति keeps its accusative goal" softened at review: Whitney §304a allows the locative of the goal) | l01–l04 |
| सह takes the instrumental; its position is free | [REF:whitney1889 §1127]; [REF:ashtadhyayi 2.3.19]; counts over the local GRETIL mirror (both orders frequent) | ✅ corrected at review: "सह comes after its partner" is the course's practice order, not a rule | l03 |
| The six kāraka names; the genitive and the vocative are not kārakas | [REF:ashtadhyayi 1.4.24] … [REF:ashtadhyayi 1.4.55]; [REF:ashtadhyayi 2.3.50]; [REF:ashtadhyayi 2.3.47] | ✅ TRADITION, assessed only as "According to Pāṇini"; the sūtras stay in Teacher Notes | l01–l05 |
| Sūtras quoted to the learner: 2.3.16, 2.3.19 (l03); 1.4.14 (l05); 4.1.2 shown once as a picture | the local Aṣṭādhyāyī text | ✅ numbers and texts match | l03, l05 |
| The Laghukaumudī lists the endings in seven triplets and works राम through them case by case; its two-accusative example is ग्राममजां नयति | [REF:laghukaumudi on 4.1.2]; [REF:laghukaumudi on 1.4.51] (GRETIL e-text) | ✅ cited by the sūtra under which the passage stands; the plan's अजां ग्रामं नयति is Apte's wording s.v. नी | l01, l05 Teacher Notes |
| Hindi parallels: को for the definite object and the recipient; से for instrument and source; के साथ for company; में and पर against one locative; को with days; का/के/की agreeing with the thing possessed; के पास; ने in perfective clauses, mainly with transitive verbs; हे | [REF:kachru2006], cited bare; web check at Pass C | ✅ with corrections: company is के साथ, not से; पूछना takes से, not को; ने "mainly with transitive verbs" | l01–l04 |
| Hindi school grammar teaches eight कारक, counting सम्बन्ध and सम्बोधन | [REF:guru1952], cited bare | ✅ printed as attributed TRADITION; assessed only as "According to …" | l04, l05 |
| The serial's source: the frame story of Hitopadeśa 1 (a tree on a river bank where birds roost; a hunter scatters grain and spreads a net) | [REF:hitopadesha mitralābha] (GRETIL e-text, re-found by line) | ✅ corrected at review: two callouts had put the net under the tree; the retelling's departures (one dove first, the mouse's hole beside the tree, the mouse's warning) are stated | l01–l04 §4, §17 |
| Ledger 360 → 367 → 374 → 381 → 387 → 387 (27 ledger-new; upgrade rows ग्रामः, हस्तः, पुत्रः, मित्रम्, अर्थः); the case and role names are glossary terms | STYLE_GUIDE §8 rules 1–15; the Volumes 1–2 vocabulary list | ✅ no double count | all |

## Review-pass findings — v3.c01 (2026-11-10)

| Pass | Finding | Resolution |
|---|---|---|
| A | One accuracy reviewer per lesson (forms re-derived; every exercise, quiz item and Station 0 prompt re-solved; every "owned since" claim and citation checked), each finding through an evidence check, majors also through a domain expert and a fix skeptic: 37 confirmed, 1 rejected. Majors: l01's Station 0 key left अहम् out of the -म् words; l02's model pair used कम् अपि (the indefinite) as a कम्? question; l02's drill said the locative's -े never follows त (प्रभाते); l02's Teacher Note overstated Whitney on the goal of motion; l03 stated the position of सह as a rule; l04 blamed *अहम् पुस्तकम् अस्ति on Hindi word order; l04's possession frame cited the wrong Whitney section; l04's Hindi defined विभक्ति as a kāraka-form; l05's quiz item 6 had two defensible answers. | fixed; pass |
| B | Policy (9 confirmed): the exam needs about 55 minutes in the room, not 45 — now stated; l03 named a different pair of departures from the Hitopadeśa than l02 and l04; गुरवे in an evidence table without its honest line (a u-stem dative); the unlabelled plural पदानि; contradictory forward addresses; audio lines that did not match their drills; a missing paradigm-ledger row. | fixed; pass |
| C | Citations (3 confirmed): the Hitopadeśa callouts (the net is not under the tree); Hindi ने; the kāraka range 1.4.24–1.4.55 in every lesson. | fixed; pass |
| D | Coherence (9 confirmed, 4 rejected): the ṇ blockers stated correctly in four places and in Hindi; GLOSSARY gains the case and role names; the chapter frame says what task D scores; stale drafting notes; a tracker row quoted non-verbatim; homework minutes. | fixed; pass |

Post-fix verification: one verifier per changed file (eight files: the five lessons, the
chapter frame, the fact base and GLOSSARY) re-read the applied fixes against the pre-review
commits, re-solved the keys and checked every restatement; each claimed defect faced a
skeptic. Six files were clean; three minor defects survived and were fixed (two findings
had each added five minutes to l05's homework, so its items summed to 50 against a stated
45; the fact base kept task E's old model sentence; the chapter frame said "25 a-stem
nouns" where l05 scores 25 noun tokens).

Status change: v3.c01 chapter frame and lessons 01–05 `draft` → `reviewed`. The Volume 3
frame stays `draft` until the volume is complete.

## Chapter v3.c02 — research verdicts (2026-11-10)

Fact base: research/notes/vol3-ch2-plural-stems-dual.md, written from the plan's §4.2 and
checked before drafting by three lenses (forms, facts, contract) and an evidence verifier:
39 findings confirmed (3 blocker, 8 major, 28 minor), 1 rejected.

| Claim | Source checked | Verdict | Lands in |
|---|---|---|---|
| Sanskrit has three numbers; the plural begins at three | [REF:whitney1889 §264]; [REF:whitney1889 §265]; [REF:ashtadhyayi 1.4.21]; [REF:ashtadhyayi 1.4.22] | ✅ the plan's §265 for "three numbers" corrected to §264 (§265 is the dual's use); the two sūtras stay in Teacher Notes | l01, l04 |
| T2, the a-stem plural, masculine and neuter (रामाः, फलानि), cell by cell; देवानाम् is the model for the genitive plural and रामाणाम् the same ending after र् | [REF:whitney1889 §329]; [REF:whitney1889 §330]; plan §7.3, decision 11 | ✅ | l01; assembled in l05 §15 |
| The ṇ of रामाणाम्, गुरुणा, गुरूणाम्, हरीणाम्, पितॄणाम्, त्रीणि and the ṣ of रामेषु, अग्निषु, गुरुषु against बालिकासु | [REF:whitney1889 §180]; [REF:whitney1889 §189] | ✅ observed spellings (rules: v4.c02); corrected at review: the triggers are र, ऋ and ष, so हरीणाम् and ऋषीणाम् take ṇ; the ṣ of -एषु depends only on the vowel before it | l01–l05 |
| The verb's 3rd-person plural -अन्ति and सन्ति beside a plural doer | [REF:whitney1889 §§541–553]; plan §1.2 | ✅ a labelled partner here, taught fully in v3.c03.l01; the plan's locator for the a-class present corrected (§§733 ff.) | l01 |
| Agreement: an adjective takes the gender, number and case of its noun; a-adjectives make the feminine in -आ | [REF:whitney1889 §332]; [REF:whitney1889 §368] | ✅ "three stems" reworded at review (two stems, three sets of endings) | l01, l02 |
| Numerals 1–10 in the nominative and accusative by gender: एकः/एका/एकम्; द्वौ/द्वे; त्रयः, त्रीन्, त्रीणि, तिस्रः; चत्वारः, चतुरः, चत्वारि, चतस्रः; 5–10 unchanged | [REF:whitney1889 §482]; [REF:whitney1889 §483] | ✅ the 1.x book's "ततस्रः" corrected in the open to तिस्रः (IR-025); the numerals' oblique cells are printed nowhere in the chapter (v4.c05) — removed from the dual card at review | l01, l02, l04 |
| T3, the ā-stem feminine (बालिका) with सा/ताः; the नदी delta card; the feminine asker as a display | [REF:whitney1889 §363]; [REF:whitney1889 §364]; [REF:whitney1889 §495]; [REF:whitney1889 §504] | ✅ | l02 |
| T4, i- and u-stems (अग्निः, गुरुः): the stem vowel strengthens in the dative, ablative-genitive and vocative singular and the nominative plural; the locative singular is -औ; the feminine delta cells (मत्या, मतीः, धेन्वा, धेनूः; the optional feminine set) | [REF:whitney1889 §§336–339]; [REF:whitney1889 §341] | ✅ | l03 |
| साधु as an adjective has two feminines, साधुः and साध्वी | [REF:apte1890 s.v. साधु] | ✅ corrected at review (the row gave -ध्वी only) | l03 |
| R1: पक्षी, an -इन् stem, recognised in seven cells | [REF:whitney1889 §440]; [REF:apte1890 s.v. पक्षिन्] | ✅ recognition only | l03 |
| The ablative of comparison with श्रेष्ठः | [REF:whitney1889 §292]; [REF:monierwilliams1899 s.v. śreṣṭha] ("abl. or gen."); [REF:apte1890 s.v. श्रेष्ठ] | ✅ the genitive is accepted in keys and never offered as a wrong option | l03 |
| T5, ṛ-stems (पिता, माता; दाता, स्वसा): strong stem -अर्- / -आर्-, the nominative singular in -आ, the genitive singular in -उः | [REF:whitney1889 §§369–373] | ✅ | l04 |
| The dual: three forms for every noun and pronoun; द्वौ/द्वे; उभौ/उभे | [REF:whitney1889 §328]; [REF:whitney1889 §337]; [REF:whitney1889 §364]; [REF:whitney1889 §373]; [REF:apte1890 s.v. उभ] | ✅ a card (nominative-accusative productive, the rest recognised); Whitney gives no paradigm for उभ (his §525c is उभय); corrected at review: the feminine dual बालिके coincides with the vocative singular, not with a locative | l04, l05 |
| Sūtra 1.2.70 पिता मात्रा: पितरौ may stand for mother and father (एकशेष) | [REF:ashtadhyayi 1.2.70]; [REF:ashtadhyayi 1.2.64]; the Kāśikā on 1.2.70 | ✅ TRADITION; the chapter's one sūtra quoted to the learner | l04 |
| नम् takes the accusative or the dative; नमः takes the dative | [REF:apte1890 s.v. नम्]; [REF:ashtadhyayi 2.3.16] | ✅ corrected before drafting: मात्रे नमामि is never marked wrong | l04, l05 |
| R2: a transitive verb's -त participle with its doer in the instrumental (मया कृतम्) | [REF:whitney1889 §952]; [REF:whitney1889 §282]; [REF:ashtadhyayi 2.3.18]; [REF:ashtadhyayi 3.4.70]; [REF:ashtadhyayi 3.4.72] | ✅ corrected twice: before drafting (the card holds for transitive verbs only) and at review (गत is from a verb of motion, whose goal is still a कर्म; क्रुद्धः, पिपासितः, सुप्त from verbs with no object) | l05 |
| The roles map: six kārakas with their usual cases; places where case and job part company (the neuter's one form, नमः + dative, सह + instrumental, the R2 doer); with रोचते the one pleased is a सम्प्रदानम् for Pāṇini | [REF:ashtadhyayi 1.4.24] … [REF:ashtadhyayi 1.4.55]; [REF:ashtadhyayi 1.4.33]; [REF:ashtadhyayi 2.3.1]; [REF:cardona1997] | ✅ TRADITION, assessed only as "According to Pāṇini"; the ranges 1.4.24–1.4.55 and 2.3.1 ff. named by number, 2.3.16 and 2.3.19 recalled from v3.c01.l03, every other number in Teacher Notes | l05 |
| Fillmore proposed "deep cases" in 1968; Kiparsky and Staal (1969) describe Pāṇini's grammar as working through levels, with the kārakas between meaning and the case endings | [REF:fillmore1968]; [REF:kiparskystaal1969] — bibliographic data confirmed on the web (Fillmore pp. 1–88 in most indexes; *Foundations of Language* 5.1, pp. 83–117; the 1988 reprint is Staal's own statement); the description of levels follows standard summaries, the article itself unopened | ✅ HISTORY, both keys cited bare; a parallel only, no claim of influence either way | l05 |
| Hindi parallels: the oblique plural (लड़कों; गुरुओं); adjectives in -ā/-ī/-e against three genders; दो with a plural against the dual; the plural of respect; tatsama nominatives (माता, पिता, दाता) | [REF:kachru2006], cited bare; web check at Pass C | ✅ with corrections: Hindi गुरु does change in the oblique plural; Kachru is cited for Hindi facts only (the Sanskrit nominatives rest on Whitney §373) | l01–l04 |
| The serial's source: Hitopadeśa 1, the frame (a silk-cotton tree on the bank of the Godāvarī where birds roost at night; the hunter's grains and net; the king of the doves warns and is overruled; all are bound) | [REF:hitopadesha mitralābha] (GRETIL e-text, re-found by line) | ✅ "our retelling" on every page; departures listed in l05's Teacher Notes (the hunter's wife, the free dove's warning, the young dove's parents and the king caught last are ours; the river, bank and tree are the text's) — the list corrected at review | l01–l05 §4, §17, §22 |
| The thread verse उद्यमेन हि सिध्यन्ति … (Hitopadeśa, prastāvikā 36) and the count of उक्तं च | [REF:hitopadesha prastāvikā 36]; whole-word counts over the local e-texts: 329 in the Pañcatantra's, 7 in the Hitopadeśa's | ✅ counts given by one method (corrected at review: 8 was a bare-string count) | l05 |
| Ledger 387 → 392 → 399 → 406 → 411 → 411 (24 ledger-new; upgrade rows लोकः, कणः, नेत्रम्, कोमलः); the grammar terms are glossary items; कर्ता is a ledger word from l04 | STYLE_GUIDE §8 rules 1–15; the learner's word list | ✅ no double count | all |
| Volume 2 said numeral gender waits for Volume 4 (v2.c03 lessons 1, 2, 3, 5) | plan D11 and decision 7 | ✅ erratum applied: gender in counting is v3.c02's, the full numeral system v4.c05's (24 lines, two related-lessons notes found at verification, and the ROADMAP's preservation-map row) | v2.c03; ROADMAP |

## Review-pass findings — v3.c02 (2026-11-10)

| Pass | Finding | Resolution |
|---|---|---|
| A | One accuracy reviewer per lesson, each finding through an evidence check, majors also through a domain expert and a fix skeptic: 36 confirmed, 8 rejected (7 of them already fixed by another pass). Blocker: l04 said the feminine dual बालिके looks like a locative singular (it coincides with the vocative singular). Majors: untaught forms used as wrong quiz options (तिस्रः in l01, the i-stem instrumental in l02); l02's and l03's reel lines claimed more than the lessons teach; l03 said Hindi गुरु never changes; l03's rule for the genitive plural would have produced *हरीनाम्; l03 gave the crow story's moral to "the crow and the lion"; l04's listening pair had no locative in its "locative" phrase; l04's key rejected correct answers; l04's dual card printed the numeral's oblique cells; l05 filed गत under verbs with no object; l05's exam-day check applied the ṇ rule to the ṣ of -एषु. | fixed; pass |
| B | Policy and load (10 confirmed, 3 rejected; 5 of the 10 were Pass D's findings again): untaught बह्वी as a quiz option; ते and के labelled a preview in l01 although productive there; exercises of l01 and l04 placed in neither class nor homework; ददातु without भवान्; listening-pair tasks in l02 and l03 with no stated order and no key. | fixed; pass |
| C | Citations (6 confirmed, 1 rejected): l05's record of the serial's departures called the river "ours"; [REF:kachru2006] attached to a statement about the course's Sanskrit; the Sanskrit nominatives of the ṛ-stems cited to a Hindi grammar; the two उक्तं च counts made by different methods; the grains placed at the tree; साधु given one feminine. | fixed; pass |
| D | Coherence (9 confirmed, 1 rejected): the exam's dual card printed the numeral's oblique cells again; its examples printed five of the eight task C sentences; its preparation sat outside both time figures (self-study is now 65 minutes: 20 before the sitting, 45 after); l04's review section missed three of its review_of lessons; the task C key did not say that an extra marked sentence costs nothing; l03's homework did not add up; a Vedic form as a quiz option; "recipient" beside "receiver". | fixed; pass |

After the passes the editor normalised the gender terms in Hindi text (पुल्लिंग, स्त्रीलिंग,
नपुंसकलिंग, लिंग; 28 lines) and added the chapter's terms to GLOSSARY.

Post-fix verification: one verifier per changed file (twelve files: the five lessons, the
fact base, GLOSSARY, the four v2.c03 lessons of the erratum and ROADMAP) re-read the applied
fixes against the pre-review commits, re-solved the keys and checked every restatement; each
claimed defect faced a skeptic (one refuted). GLOSSARY, ROADMAP and two of the v2.c03
lessons were clean. Nineteen minor defects survived and were fixed: a drill that implied
वे is longer in देवेभ्यः than in देवेषु; "mostly" restored where a key cites Monier-Williams
on मित्र; l03's R1 homework named the wrong column of its card, and its genitive-plural rule
had lost "with nothing blocking"; l04's written exercise 2 was assigned to neither class
nor homework; "recipient" in one quiz option of l05, and a Teacher Note that printed a
frame it said the course does not print; two related-lessons notes in v2.c03 that still
filed the numeral machinery under Volume 4 alone; and nine places where the fact base had
not followed a correction made in a lesson.

Status change: v3.c02 chapter frame and lessons 01–05 `draft` → `reviewed`. The Volume 3
frame stays `draft` until the volume is complete.

Decisions recorded with this chapter: an untaught form may not stand even as a wrong option
of a quiz or exercise item; everything a lesson asks of the learner outside class time is
counted in `self_study_minutes`, and §21 adds up to it; in Hindi text the gender terms take
their Hindi spellings; a chapter fact base corrects the plan where research finds it wrong,
and corrections that later chapters need are listed in the plan's §7.6.

## Chapter v3.c03 — research verdicts (2026-11-10)

Fact base: research/notes/vol3-ch3-present-system-verb.md, written from the plan's §4.3 and
checked before drafting by three lenses (forms, facts, contract) and an evidence verifier:
38 findings confirmed (16 major, 22 minor), 4 rejected.

| Claim | Source checked | Verdict | Lands in |
|---|---|---|---|
| A finite verb has nine cells, three persons by three numbers; the tradition counts the persons from the far end (प्रथमः "he", मध्यमः "you", उत्तमः "I") | [REF:whitney1889 §536]; [REF:whitney1889 §541]; [REF:laghukaumudi on 1.4.101] | ✅ TRADITION for the names; corrected at review: the names stand in the Laghukaumudī under 1.4.101, not under 7.3.101, which gives only the recital; Hindi school grammar's उत्तम · मध्यम · अन्य assigned correctly | l01, l05 |
| The present of the a-class in the first family (गच्छामि … गच्छन्ति), with the -आ- before म and व | [REF:whitney1889 §733]; [REF:whitney1889 §735]; [REF:whitney1889 §553] | ✅ every cell re-derived; the plan's locator narrowed (§735 is the a-class example) | l01 |
| Sūtra 7.3.101 अतो दीर्घो यञि | [REF:ashtadhyayi 7.3.101]; [REF:kashika 7.3.101]; [REF:laghukaumudi on 7.3.101] | ✅ number, text and scope; the Kāśikā's counter-examples used for the cells that do not lengthen | l01 |
| अस् and कृ in the four lakāras | [REF:whitney1889 §636]; [REF:whitney1889 §714]; [REF:whitney1889 §566] for कृ's optative | ✅ learned whole, with listed production cells | l01, l03, l04 |
| R4: the athematic verbs' other cells as whole words (शृण्वन्ति, जानन्ति, गृह्णन्ति, स्वपन्ति, ददति; अशृणोत् …; शृणु, जानीहि, गृहाण, देहि) | [REF:whitney1889 §631]; [REF:whitney1889 §632]; [REF:whitney1889 §646]; [REF:whitney1889 §711]; [REF:whitney1889 §722] | ✅ recognition only; अस्वपत् and अस्वपीत् both correct (§631) | l01, l03, l04 |
| The second family (आत्मनेपदम्): लभे … लभन्ते; the dictionary gives each verb's family (Apte: P., A., U.) | [REF:whitney1889 §735]; [REF:whitney1889 §529]; [REF:whitney1889 §530]; [REF:laghukaumudi on 1.4.99]; [REF:laghukaumudi on 1.4.100] | ✅ corrected at review: some verbs take both families, and with some the family changes with a prefix — the course teaches each verb in one | l02 |
| R3: the passive in -यते recognised (उच्यते, दृश्यते, श्रूयते); मन्यते and जायते are class-4 middles | [REF:whitney1889 §768]; [REF:whitney1889 §769]; [REF:whitney1889 §761]; [REF:panchatantra] (Book 4, frame story) | ✅ recognition only; corrected at review: in a passive the done-to stands in the nominative and the doer stays the कर्ता | l02 |
| जयते in सत्यमेव जयते is a middle; the dictionary form is जयति | [REF:mundaka 3.1.6]; [REF:apte1890 s.v. जि] | ✅ no frequency word ("usually") without a count — cut before drafting | l02 |
| The imperfect (लङ्): augment + present stem + secondary endings; the augment stands after a prefix; ऐच्छत् | [REF:whitney1889 §742]; [REF:whitney1889 §585]; [REF:whitney1889 §1087]; [REF:whitney1889 §553] | ✅ | l03 |
| According to Pāṇini, लङ् is the past not of today; पुरा with the imperfect | [REF:ashtadhyayi 3.2.111]; [REF:ashtadhyayi 3.2.122]; [REF:kashika 3.2.122]; [REF:whitney1889 §779] | ✅ TRADITION, framed; homework that asked for "today" in the imperfect corrected before drafting; ह्यः अगच्छम् labelled the course's example at review | l03 |
| The chunks अब्रवीत् (imperfect of ब्रू), उवाच (perfect) and आह | [REF:whitney1889 §632]; [REF:whitney1889 §800]; [REF:whitney1889 §801]; [REF:whitney1889 §821] | ✅ corrected at review: they are taught in the 3rd singular only — the lesson had said they exist in it only | l03 |
| The imperative (लोट्): in the first family five cells are the imperfect's without the augment, and -ति, -न्ति give -तु, -न्तु; in the second family -स्व, -ताम् stand on the present's endings | [REF:whitney1889 §739]; [REF:ashtadhyayi 3.4.85]; [REF:ashtadhyayi 3.4.86]; [REF:kashika 3.4.85] | ✅ corrected before drafting: 3.4.85 does not give the imperative all the imperfect's endings | l04 |
| The optative (विधिलिङ्): the stem's -अ becomes -ए; "should, may, would" | [REF:whitney1889 §738]; [REF:whitney1889 §566]; [REF:whitney1889 §573] | ✅ a card, productive in the 3rd person | l04 |
| Prohibition: मा with the imperative; न with the optative | [REF:whitney1889 §579]; [REF:whitney1889 §580]; [REF:apte1890 s.v. मा] | ✅ Whitney's wording kept ("an ordinary form of prohibition"); the older construction with the augmentless aorist is Volume 4's; मा with the optative is attested and is not offered as a wrong option | l04 |
| भवान् takes the 3rd person | [REF:whitney1889 §456] | ✅ corrected at review (the lesson cited §572, which does not say it) | l04 |
| Hit 1.15 मा प्रयच्छ ईश्वरे धनम् is quoted by the old tiger of the Mitralābha's first story; चरतु भवान् is advice the tiger reports | [REF:hitopadesha mitralābha 15]; the local e-text by line; [REF:whitney1889 §579] | ✅ HISTORY; corrected before drafting (the request was put in the tiger's own mouth) and at review (Whitney quotes one quarter of the verse; "famous" cut) | l04 |
| The ten lakāras; four are the present system's, and the other six are लिट्, लुट्, लृट्, लेट्, लुङ्, लृङ् | [REF:laghukaumudi on 3.4.69] | ✅ corrected before drafting: the benedictive is a use of लिङ्, not one of the six | l05 |
| Hindi parallels: two numbers against three; तू / तुम / आप against the 2nd person and भवान्; ने with the perfective of a transitive verb (सामान्य भूत) against the Sanskrit imperfect; चाहिए against the optative; मत / न against मा; मुझे … अच्छे लगते हैं | [REF:kachru2006], cited bare; [REF:masica1991]; web check at Pass A and C | ✅ with corrections: मैंने फल खाया is सामान्य भूत, not पूर्ण भूत; in the Hindi liking sentence the liker stands in a को-form and the verb agrees with the liked thing (the course's wording since v2.c05) | l01–l04 |
| The serial's source: Hitopadeśa 1 (the king of the doves speaks; the mouse cuts the snares) | [REF:hitopadesha mitralābha] (GRETIL e-text, re-found by line) | ✅ "our retelling"; departures stated in Teacher Notes (the warning is recalled as the free dove's) | l01–l04 §17, §22 |
| Ledger 411 → 418 → 424 → 432 → 439 → 439 (28 ledger-new; upgrade row ऋषिः); the grammar terms are glossary items | STYLE_GUIDE §8 rules 1–15; the learner's word list | ✅ no double count | all |

## Review-pass findings — v3.c03 (2026-11-10)

| Pass | Finding | Resolution |
|---|---|---|
| A | One accuracy reviewer per lesson, each finding through an evidence check, majors also through a domain expert and a fix skeptic: 61 confirmed, 2 rejected. Blocker: l02 said that in Hindi मुझे फल अच्छे लगते हैं the liked thing is the subject — in a FACT callout, the Hindi, a note and a quiz key. Majors: two friends saying वयम् in the lesson that teaches the dual for two; the Hindi names of the persons given to the wrong persons; exercise prompts with two readings (ते, बालिके); "the family is a property of the word" for every verb the course owns; "the done-to becomes the कर्ता"; पूर्ण भूत for मैंने फल खाया; the chunks said to exist in the 3rd singular only; l03's quiz placed nowhere; two quiz items in l04 with a second defensible answer; "every Volume 1 story opened with पश्य"; भवान् cited to the wrong Whitney section; the second family's present filed under listed cells; "the 2nd person has only two forms"; a wrong note on syllable weight; in l05 a table row pairing five words with four lessons and a model answer that did not follow its examiner's card. | fixed; pass |
| B | Policy and load (6 confirmed, 4 rejected; 4 of the 6 repeated Pass A or D): the time before the exam sitting re-stated from the item count (self-study 48 minutes: 18 before the sitting, 30 after); a pointer in l02 to a lesson of the next chapter. | fixed; pass |
| C | Citations (6 confirmed, 1 rejected): the persons' and families' names cited to the wrong Laghukaumudī passage; "a famous instance" and "in any traditional classroom"; Whitney quotes a quarter of the verse; ह्यः अगच्छम् framed as the tradition's example; the e-text joins every pronoun of the recital. | fixed; pass |
| D | Coherence (6 confirmed, 1 rejected): l01's review section missed two of its review_of lessons; three Station 0 keys counted recognition cells; GLOSSARY lacked every term the chapter adds; two Hindi names for the virāma sign; a remediation address given two ways; a key that accepted only मा गच्छ for Hindi मत जाओ. | fixed; pass |

Post-fix verification: one verifier per changed file (seven files: the five lessons, the
fact base and GLOSSARY) re-read the applied fixes against the pre-review commits, re-solved
the keys and checked every restatement; each claimed defect faced a skeptic (none refuted).
Sixteen minor defects survived and were fixed. In the lessons: English notes left in a
parenthesis after a Devanagari word in one step of l01; a sentence that gave ददाति two
sources; a related-lessons line not updated for l01's two new review prompts; a
verification flag in l02 that still named the old source for the liking frame; l03's
revision box, which still called the chunks "3rd sg. only", and its new Hindi line; and
उभयपदी, which GLOSSARY listed as a Teacher Notes term of l02 although l02 never printed it
(now named once there). In the fact base: nine places that had not followed a correction
made in a lesson.

Status change: v3.c03 chapter frame and lessons 01–05 `draft` → `reviewed`. The Volume 3
frame stays `draft` until the volume is complete.

Decisions recorded with this chapter: a wrong option of a quiz or exercise item may be an
error form built from taught material, but not an untaught form and not a construction the
language attests; a prompt with two readings is changed so that one remains, and a key is
widened only where the language itself allows two answers; recognition cells are never
scored, in Station 0 keys as elsewhere; the Laghukaumudī is cited under the sūtra where
the cited words stand, and a recital is not cited for the names it illustrates.

## Chapter v3.c04 — research verdicts (2026-11-10)

Fact base: research/notes/vol3-ch4-sandhi-in-use.md, written from the plan's §4.4 and checked
before drafting by three checkers (forms, facts, contract), every finding challenged: 40
findings confirmed (17 major, 23 minor), 8 of them duplicates between checkers, so 32
distinct (13 major, 19 minor); 2 rejected. The editor's eleven decisions are in its §7.

| Claim | Source checked | Verdict | Lands in |
|---|---|---|---|
| What sandhi is: words said together without a pause adjust at the seam; between words and at a compound's inner seam it is this chapter's, inside a word it is only named; Pāṇini's vowel rules stand under the heading 6.1.72 संहितायाम् | [REF:whitney1889 §125]; [REF:whitney1889 §152]; [REF:ashtadhyayi 6.1.72] | ✅ 6.1.72 in Teacher Notes only; corrected at review: 1.1.11 is a definition in the first book and does not stand under the heading संहितायाम् | l01, l04 |
| The printing and IAST layout: each Devanagari line with its own IAST; word examples in four-column tables in l01–l03; from l04 the joined line, then the pause form beneath, then the gloss; a hyphenated compound form never directly before a parenthesis | STYLE_GUIDE §3.1; plan §1.4; [REF:whitney1889 §126]; `scripts/validate.py` (tried on a sample block) | ✅ policy, decided once for the chapter; at review, split keys and other notes after a Devanagari word moved into square brackets or after a dash | all |
| The stops: no sandhi across a daṇḍa, "?", "!", a speech-frame dash, the closing quotation mark before इति, or a comma; the word before a stop in its pause form; हे never joined to a following vowel | STYLE_GUIDE §3.1; [REF:whitney1889 §138] | ✅ the comma, "?" and "!" approved by the editor and added to STYLE_GUIDE §3.1 (decision 2); हे left unjoined (decision 9) | all |
| The seven vowel rules, their scope and the order of checks; अयादि at a word end leaves a gap that is not joined further | [REF:whitney1889 §126]; [REF:whitney1889 §127]; [REF:whitney1889 §131]; [REF:whitney1889 §132]; [REF:whitney1889 §133]; [REF:whitney1889 §134]; [REF:whitney1889 §135]; [REF:whitney1889 §138] | ✅ every section re-opened; guṇa and vṛddhi are both §127; two rows added to the plan's map (-औ → -आव्, §134b; the -औ dual joins, the -ई/-ऊ/-ए dual does not) | l01 |
| The seven sūtras of l01: 6.1.101, 6.1.87, 6.1.88, 6.1.77, 6.1.78, 6.1.109, 1.1.11 | [REF:ashtadhyayi 6.1.101] … [REF:ashtadhyayi 1.1.11]; [REF:kashika 6.1.101] … [REF:kashika 1.1.11] | ✅ numbers and texts in the data file, examples in the Kāśikā; IR-017 in the open: इको यणचि is 6.1.77 (the 1.x book cited 1.1.45); 1.1.11 corrected at review (above) | l01 |
| The visarga map: what decides is the vowel before the visarga and the sound after it; the -अः, -आः and other-vowel columns; र + र | [REF:whitney1889 §145]; [REF:whitney1889 §169]; [REF:whitney1889 §170]; [REF:whitney1889 §172]; [REF:whitney1889 §174]; [REF:whitney1889 §175]; [REF:whitney1889 §176]; [REF:whitney1889 §177]; [REF:whitney1889 §178]; [REF:whitney1889 §179] | ✅ the -आः column and the other-vowel column productive (decision 10), the र + र row recognition only; corrected at review: the voice-over said -अः becomes -ओ before every voiced sound; the exam's map now agrees with l02's (पुनः is an r-final); keys accept the visarga or the doubled sibilant | l02, l05 |
| The special words and the r-finals: सः and एषः drop ः before a consonant (6.1.132); भोः before a voiced sound; पुनः, प्रातः, अन्तः keep र्; बहिः is *bahis*; नमस्कारः keeps स् | [REF:whitney1889 §169]; [REF:whitney1889 §171]; [REF:whitney1889 §174]; [REF:whitney1889 §176]; [REF:ashtadhyayi 6.1.132]; [REF:monierwilliams1899 s.v. bahis]; [REF:apte1890 s.v. बहिस्] | ✅ corrected at review: the two words अन्तः, "inside" and the nominative of अन्त, told apart in full | l02 |
| Sūtra 8.3.34 विसर्जनीयस्य सः, the नमस्ते thread's step 2 | [REF:ashtadhyayi 8.3.34]; [REF:kashika 8.3.34] | ✅ the learner wording says "before a voiceless consonant" (the Kāśikā: *khari parataḥ*), not the plan's "an s at heart"; corrected at review: 8.3.35 described as what it prescribes (Teacher Notes) | l02 |
| The consonant map: म् → anusvāra before a consonant; a final stop voiced before a voiced sound; त् + च, छ, ज; the doubled न्; a consonant-final word written together with the next; the optional class nasal | [REF:whitney1889 §139]; [REF:whitney1889 §159]; [REF:whitney1889 §161]; [REF:whitney1889 §162]; [REF:whitney1889 §163]; [REF:whitney1889 §202]; [REF:whitney1889 §203]; [REF:whitney1889 §208]; [REF:whitney1889 §210]; [REF:whitney1889 §213] | ✅ keys accept the anusvāra or the class nasal and the voiced or the voiceless pause form; corrected at review: the Hindi voicing rule wrongly listed ज, ल, ह for त् | l03 |
| The three sūtras of l03: 8.3.23, 8.2.39, 8.4.40 | [REF:ashtadhyayi 8.3.23]; [REF:ashtadhyayi 8.2.39]; [REF:ashtadhyayi 8.4.40]; the Kāśikā on each | ✅ the learner line on 8.2.39 says that the pause form षट् is not wrong; the 1.x book's "8.2.39: झलां जश् झशि" is the text of 8.4.53 (Teacher Notes, IR-017) | l03 |
| पदच्छेदः: six steps for splitting a joined line, the reverse table, and ambiguity (मूषक आगच्छति; छात्रा गच्छन्ति) | STYLE_GUIDE §3.1; [REF:whitney1889 §126]; plan c04.l04 block | ✅ the course's method; corrected at review: it is not a FACT cited to Whitney; step 2 keeps the word in -आ, in the same words in l04, l05 and the fact base | l04, l05 |
| The changes inside a word named, not taught: the ṇ of रामेण, the ṣ of रामेषु and करोषि, the guṇa inside गुरवे, भवति = भो + अति | [REF:whitney1889 §131]; [REF:whitney1889 §180]; [REF:whitney1889 §189] | ✅ named in l04, the rules v4.c02; भवति moved from l01 to l04; §235 is not cited (decision 5) | l04 |
| The two sūtras of l04: 1.4.109 परः सन्निकर्षः संहिता, 1.4.110 विरामोऽवसानम् | [REF:ashtadhyayi 1.4.109]; [REF:ashtadhyayi 1.4.110]; [REF:kashika 1.4.109]; [REF:kashika 1.4.110] | ✅ the ledger words संहिता and अवसानम् carry their ordinary senses, the technical senses are GLOSSARY rows (decision 3) | l04 |
| The saṃhitā and padapāṭha recitations; Śākalya as the arranger of the Ṛgveda's padapāṭha; the Nirukta (6.28) disputes his division of a word in Ṛgveda 10.29.1 | [REF:monierwilliams1899 s.v. padapāṭha]; [REF:monierwilliams1899 s.v. śākalya]; [REF:nirukta 6.28]; [REF:rigveda 10.29.1] | ✅ TRADITION, one line, no date; the passage and the verse read in the local GRETIL e-texts; the `nirukta` entry's bibliographic data search-confirmed, page not opened (decisions 1 and 6) | l04 |
| "Editions vary": Volume 1's spaced मा कश्चिद् दुःखभाग् भवेत्; Hit 0.6 and the Pañcatantra's *mahān jambū-pādapaḥ* as the e-texts print them | [REF:hitopadesha prastāvikā 6]; [REF:panchatantra] (Book 4, frame story, the opening prose); v1.c06.l04 | ✅ re-found by line in the e-texts, 2026-11-10; no claim about any printed edition | l04 |
| Hindi parallels: Hindi school grammar's स्वर, व्यंजन and विसर्ग सन्धि and its five vowel names; the tatsama words; the anusvāra dot of Hindi print; schwa deletion at a seam | [REF:kachru2006], [REF:guru1952], cited bare; [REF:masica1991 ch.6] | ✅ attributed to Hindi school grammar; corrected at review: Hindi's visarga is not said to stand only in tatsama words; the schwa example corrected (Pass C) | l01–l05 |
| No sandhi called common or frequent; where a preference is stated it is Whitney's words | STYLE_GUIDE §7; [REF:whitney1889 §16]; Whitney §§161, 163, 172, 202, 203 | ✅ the plan's "most frequent" not printed; corrected at review: a Whitney quotation in the exam made verbatim | all |
| The headwords against Apte and Monier-Williams | [REF:apte1890]; [REF:monierwilliams1899] | ✅ corrected at review: the sense cited for एव is MW's emphatic one; the MW quotation for पद corrected in l04 and the fact base; Apte and MW quotations made exact (Pass C) | l01–l04 |
| The 1.x book's sandhi examples (pp. 41–42 vowels; pp. 71–73 visarga) | the 1.x PDF, re-derived against the fact base's tables 0.A and 0.B | ✅ at Pass C: the correct ones built from owned words carried (देवालयः, सूर्योदयः in l01 §13; रामोऽहम्, रामो गच्छति, रामश्च, रामः करोति in l02 §13); the wrong ones, among them a memory card that defines वृद्धि as आ + इ/उ, listed with their corrections in each lesson's §22 | l01, l02 |
| The exam: one closed-book 45-minute sitting with Station 0 outside it; task C's text printed joined only | plan §4.4; [REF:cepeda2006] for the bookings | ✅ decision 8; corrected at review: the sitting said to be closed-book; quiz options that were correct joins under another analysis, or only a different word division, replaced by error forms | l05 |
| Station 0 bookings, worded once: three arriving from Chapter 3, ten booked in Chapter 4 | the Chapter 3 lesson files (v3.c03.l04 §20, v3.c03.l05 §20); [REF:cepeda2006] | ✅ diffed against the files on disk; one booking line reworded in v3.c03.l05 §20, v3.c04.l01 §3 and the fact base together | l01–l05 |
| Ledger 439 → 445 → 451 → 455 → 460 → 460 (21 ledger-new; upgrade row सूर्यः; vocabulary_count 7 · 6 · 4 · 5 · 0; cells drilled 14 · 26 · 10 · 0 new · 0 new) | STYLE_GUIDE §8 rules 1–15; `ledger-all.tsv` (832 rows) and the 28 Chapter 3 headwords | ✅ no double count; sandhi spellings add 0 | all |

## Review-pass findings — v3.c04 (2026-11-10)

| Pass | Finding | Resolution |
|---|---|---|
| A | Accuracy, lesson by lesson, every finding verified by skeptics: 72 confirmed (18 major, 54 minor), 1 rejected. Lesson 1: 16 (2 major, 14 minor) — 1.1.11 is a definition in the first book and does not stand under the heading संहितायाम्; the Monier-Williams sense cited for एव is the emphatic one; the prefix seams, the serial's departures and several pointers corrected; objectives recast without notes in a parenthesis after Devanagari. Lesson 2: 14 (3 major, 11 minor), 1 rejected — the voice-over said that -अः becomes -ओ before every voiced sound; the two words अन्तः told apart in full; Hindi's visarga no longer said to stand only in tatsama words. Lesson 3: 14 (4 major, 10 minor) — the Hindi voicing rule listed ज, ल, ह for त्; keys accept the voiced pause form; a quiz option that was only a different word division replaced by an error form; split keys in square brackets. Lesson 4: 15 (4 major, 11 minor) — the Monier-Williams quotation for पद corrected here and in the fact base; the dictation key accepts the class nasal; the printing convention stated as plain text, not as a FACT callout; no fact-base row number in the objectives; step 2 of the method keeps the word in -आ. Lesson 5: 13 (5 major, 8 minor) — a Whitney quotation made verbatim; a quiz option that was a correct join of another word replaced by an error form; the rule on spaces in joined print stated exactly; the six steps are the course's method, not a FACT cited to Whitney; the sitting said to be closed-book. | fixed; pass |
| B | Policy and load (10 confirmed: 6 major, 4 minor; 1 rejected): lesson 2 could not be taught in 45 minutes as written — its dictation moved to homework (self-study 40 → 44 minutes); lesson 3's listening drill moved the same way (35 → 38); the dictation items of lessons 1–2 no longer printed under the instruction to write them from hearing; a homework task no longer asks for a recognition-only join; Hindi objectives recast without notes in a parenthesis. | fixed; pass |
| C | Citations (8 confirmed: 4 major, 4 minor; 3 rejected, because another pass had already made the same fix): the 1.x book's vowel and visarga examples re-derived — the correct ones built from owned words carried into lessons 1 and 2, the wrong ones listed in the Teacher Notes with their corrections; 8.3.35 described as what it prescribes; the schwa example corrected; Apte and Monier-Williams quotations made exact; the `nirukta` entry names the imprint of the text volume (search-confirmed; page not opened). | fixed; pass |
| D | Coherence (9 confirmed: 6 major, 3 minor; 2 rejected, because another pass had already made the same fix): the exam's visarga map agrees with lesson 2's (पुनः is an r-final); step 2 of the method agrees across lessons 4 and 5 and the fact base; every lesson's §3 reaches the lessons its review_of lists; the claim that the joined crow story is first seen in the exam withdrawn; GLOSSARY gains fourteen terms (स्वरसन्धिः, सवर्णदीर्घः, गुणः, वृद्धिः, यण्, अयादि, पूर्वरूपम्, प्रगृह्यम्, विसर्गसन्धिः, व्यञ्जनसन्धिः, संहिता, पदपाठः, पदच्छेदः, अवसानम्) and five updated rows (सन्धि, अवग्रह, अनुस्वार, विसर्ग, विराम-रूप); the plan's §7.6 records that the -आः column is productive; outside the findings, the fact base's self-study figures were aligned with the lessons in the same commit. | fixed; pass |

Totals: 99 confirmed findings (34 major, 65 minor), one of them found by two passes, so 98
distinct (33 major, 65 minor); 7 rejected, five of them because another pass had already
made the same fix; 242 fixes applied and 1 found already applied. No blocker. Keys now
accept every correct answer: the anusvāra or the class nasal, the visarga or the doubled
sibilant, the voiced or the voiceless pause form.

Post-fix verification: twelve files (lessons 1–5, chapter.md, the fact base, GLOSSARY.md,
REFERENCES.md, research/notes/vol3-plan.md, the shipped v3.c03.l05, and one line of the
Chapter 3 fact base) were re-read against the diff from their first drafts in three runs,
each claimed defect challenged (none refuted). Twenty-five minor leftovers survived and were
fixed: 4 in the first run (the rule on spaces in joined print stated the same way in three
more places of the exam; one row of the plan's §7.6 brought into line with lesson 2's maps;
GLOSSARY and REFERENCES verified with no change), 9 in the second (a step heading in lesson 1
that disagreed with the line under it; two Pass C flags the review had already settled,
closed; the serial's departures placed in the right chapters in lessons 2 and 3; the fact
base's Hindi row and timing line, and the Chapter 3 fact base's booking line, brought into
line with the lessons), and 12 in the third (notes in a parenthesis after Devanagari recast in
lesson 3; a false sentence about a word-final स् corrected in lesson 4; the fact base's
scene, its wording of 8.2.39, its reverse table and two dictionary rows brought into line
with the lessons; the chapter frame verified with no change). The editor aligned three more
sentences of lesson 2 on the -आः column with its maps: आ before every voiced sound, with a
gap before a vowel.

Status change: v3.c04 chapter frame and lessons 01–05 `draft` → `reviewed`. The Volume 3
frame stays `draft` until Chapter 6 ships.

Decisions recorded with this chapter: split keys and other notes after a Devanagari word go
in square brackets or after a dash, since a parenthesis there holds IAST only; no fact-base
row number stands in learner-facing text; a course convention is plain text, not a FACT
callout; a wrong option is at fault only if it could be a correct answer to the item as
asked; a dictation's items are not printed where the learner writes them from hearing; a
class slot must be able to hold what is put in it, and what cannot fit goes to homework; §3
reaches every lesson that review_of lists; a quotation in quotation marks is verbatim from a
source that was opened.

The editor's eleven decisions on the fact base (its §7), 2026-11-10: (1) the REFERENCES key
`nirukta` is added, after the editor re-read Nirukta 6.28 in the GRETIL e-text, and the
TRADITION line on it prints; (2) the comma, "?" and "!" are stops, and the word before a
stop stands in its pause form (STYLE_GUIDE §3.1); (3) the five l04 headwords that are also
grammar terms keep both rows — the ledger counts the word in its ordinary sense, GLOSSARY
carries the technical sense and the Hindi term; (4) the GLOSSARY terms are approved as
listed, their Hindi forms binding on the lessons from the first draft; (5) Whitney §180,
§189, §191 and §235 are cited in a lesson only if Pass C opens the section and it says what
it is cited for; (6) the Ṛgveda locus is 10.29.1, confirmed in the GRETIL Ṛgveda; (7)
`kachru2006` and `guru1952` stay bare, and the schwa-deletion row cites `ohala1994` only if
Pass C finds the statement there; (8) the exam is one 45-minute sitting with Station 0
outside it, and its booklet prints task C's text joined only, the pause form standing in
the key; (9) हे is left unjoined and no drill puts it before a vowel; (10) the -आः column
and the other-vowel column of the visarga map are productive, the र + र row recognition
only, recorded in the plan's §7.6; (11) the erratum to v1.c03.l04 §14 is approved and
applied.

The evidence rule for web sources, adopted 2026-11-10, because this session's network
policy lets no page be opened on archive.org, HathiTrust, WorldCat, Encyclopaedia Iranica
and similar hosts, while web search works: a reading, a quotation, a verse number or a locus
prints only from a text the project opened itself; bibliographic data may rest on search
results that quote a title page, a library catalogue or the publisher's own page, and is
marked "search-confirmed; page not opened"; a hedged statement of scholarship may rest on
search results that quote the source's own page, is attributed in the text, and is marked
the same way; anything else does not print. Under this rule the `nirukta` entry's
bibliographic data (Sarup's edition, first published 1920–1927; the Sanskrit text Lahore:
University of the Panjab, 1927; repr. Delhi: Motilal Banarsidass, 1967) is search-confirmed,
page not opened, while the passage itself (Nirukta 6.28) and the Ṛgveda verse (10.29.1) were
read in the local GRETIL e-texts.

## Chapter v3.c05 — research verdicts (2026-11-10)

Fact base: research/notes/vol3-ch5-pronouns-indeclinables-compounds.md, written from the plan's
§4.5 and checked before drafting by three checkers (forms, facts, contract), every finding
challenged: 52 findings confirmed (3 blockers, 19 major, 30 minor), 3 rejected; 79 fixes
applied, 7 found already made, 16 duplicates between checkers. Among the blockers: a key that
printed a form neither joined nor in pause form, and a row that starred the good Sanskrit यदा …
ततः as a mistake. The editor's eleven decisions are in its §7.

| Claim | Source checked | Verdict | Lands in |
|---|---|---|---|
| The status marks, one wording everywhere (✓ productive, ◐ recognition, ○ display); no objective, exercise, quiz item, homework task, Station 0 key or exam task demands or scores a ◐ cell | STYLE_GUIDE §8; plan §0, §1.3, D15 | ✅ policy; corrected at review: a recognition-only cell (अस्मै) stood as a wrong quiz option in l02, and the recognition-only kind द्विगु as a wrong option in l04; a Station 0 key named a recognition-only cell; homework asked for recognition-only duals and a recognition-only kind; one wording for the third mark throughout | all |
| The printing: every course-written text joined, with its pause form beneath; tables, cited forms and vigraha tables in pause form; a compound one word in the pause form; the learner's compositions joined from l01 | STYLE_GUIDE §3.1; the Chapter 4 fact base, row 0.2; plan §1.4, D10 | ✅ taken over from Chapter 4 unchanged; corrected at review: quiz options of two or more words printed joined, one unjoined seam joined, every Devanagari line of the exam given its own IAST; 21 notes in a parenthesis directly after a Devanagari word moved into square brackets by the editor's sweep | all |
| The joins allowed: Chapter 4's rules and stops; the seams Chapter 4 marks ◐ avoided — a relative clause ending in -न् closed by a comma before its correlative; कश्चिन्नृपः only as one labelled recognition line | the Chapter 4 fact base, rows 0.3–0.12 and tables 0.A–0.C; [REF:whitney1889 §161]; [REF:whitney1889 §208] | ✅ every seam re-derived; the model sentence is कश्चिद्व्याध आसीत्, by decision 2; corrected at review: l03 said Chapter 4 has no row for न् + त, which it has, as recognition | all |
| अस्मद् and युष्मद्: every singular cell and the plural nominative, accusative, instrumental and genitive ✓, the duals and the other plural cells ◐; the short forms are accentless and never stand first or where emphasis is laid; dative plural ≠ ablative plural | [REF:whitney1889 §491]; [REF:whitney1889 §494]; [REF:ashtadhyayi 8.1.18]; [REF:ashtadhyayi 8.1.24]; [REF:kashika 8.1.24] | ✅ every cell re-derived against §491a; the plan's locator for the verse-quarter rule corrected (8.1.18, not Whitney §491b; Teacher Notes only, never tested) | l01 |
| Sūtra 8.1.22 तेमयावेकवचनस्य and the नमस्ते thread, step 3: the three-line proof (2.3.16; 8.1.22; 8.3.34) | [REF:ashtadhyayi 8.1.22]; [REF:kashika 8.1.22]; [REF:ashtadhyayi 2.3.16]; [REF:ashtadhyayi 8.3.34] | ✅ text in the data file, gloss and examples in the Kāśikā; 2.3.16 and 8.3.34 re-quoted, not counted again; corrected at review: the hook said the learner had never been told what the ते of नमस्ते is (v1.c05.l02 and v3.c01.l03 say it) | l01 |
| भवत् "Your Honour" in its listed cells, with भवती and भवन्तः and the third-person verb; the R6 card (-वान्, -मान्, महान्); सखा and सखे | [REF:whitney1889 §343]; [REF:whitney1889 §450]; [REF:whitney1889 §452]; [REF:whitney1889 §453]; [REF:whitney1889 §456] | ✅ cells re-derived against §453's भगवन्त् table; Whitney's view of the origin of भवत् in Teacher Notes only; corrected at review: the सखा callout restores Whitney's clause on सख्या and सख्ये; objective 3 listed six of the twenty productive cells of भवत् and भवती | l01 |
| तद् in three genders as the model of the pronominal declension; सः and सा from one stem, every other cell from त-; IR-025, the 1.x "स् → त्" withdrawn | [REF:whitney1889 §495]; [REF:whitney1889 §496]; [REF:whitney1889 §176] | ✅ identical to the plan's table cell for cell; the oblique duals ◐, as on the v3.c02.l04 dual card | l02 |
| The Δ cards: एतद्, यद्, किम् with its feminine, सर्व, अन्य, एक; पर and स्व as plain a-adjectives | [REF:whitney1889 §499]; [REF:whitney1889 §500]; [REF:whitney1889 §504]; [REF:whitney1889 §509]; [REF:whitney1889 §523]; [REF:whitney1889 §524]; [REF:whitney1889 §525]; [REF:apte1890 s.v. पर]; [REF:ashtadhyayi 7.1.25]; [REF:ashtadhyayi 1.1.34]; [REF:ashtadhyayi 1.1.35] | ✅ the oblique duals of each card ◐, as l02 prints them (the fact base aligned at Pass D); corrected at review: the ष of एतेषाम् explained from the right form; the Δ cards carry the model table's marks | l02 |
| इदम्: four stems (Whitney §502a); its key cells ✓, the rest ◐; अदस् not taught in Volume 3 | [REF:whitney1889 §501]; [REF:whitney1889 §502] | ✅ the plan's ◐ for the key cells corrected (c05#3); अदस् one Teacher-Notes line (decision 3); corrected at review: Whitney §502 on the stems of इदम् no longer narrowed | l02 |
| Sūtra 1.1.27 सर्वादीनि सर्वनामानि | [REF:ashtadhyayi 1.1.27]; [REF:kashika 1.1.27] | ✅ corrected at review: the Kāśikā's examples printed in full, as the fact base gives them | l02 |
| The indefinites: कः, का, किम् + चित् or अपि; कापि from का + अपि; only कश्चित् and कदाचित् counted | [REF:whitney1889 §507]; [REF:whitney1889 §1103] | ✅ plan c05#7 applied; the oblique indefinites display only; corrected at review: the quotation from Whitney §507 made exact | l02 |
| The correlative grid: -तः, -त्र, -था, -दा | [REF:whitney1889 §1097]; [REF:whitney1889 §1098]; [REF:whitney1889 §1099]; [REF:whitney1889 §1101]; [REF:whitney1889 §1103]; [REF:whitney1889 §505] | ✅ the four rows located (§1098, §1099, §1101, §1103); corrected at review: a key accepts इत्थम् beside एवम् and तथा | l03 |
| The relative–correlative sentence: the relative clause first, Whitney's "very decided preference"; each pronoun in its own clause's case | [REF:whitney1889 §512]; [REF:whitney1889 §1132] | ✅ keys expect तदा after यदा and accept ततः, by decision 10; keys accept the main clause first | l03, l05 |
| The particles: च, वा, हि, तु never first; एव and इव | [REF:whitney1889 §1102]; [REF:whitney1889 §1122]; [REF:whitney1889 §1133]; [REF:whitney1889 §1077]; [REF:apte1890 s.v. हि] | ✅ corrected at review: "तु never stands first" no longer rests on citations that do not say it; Whitney §1102 cited beside §1122 for the place of एव and इव, at Pass C, second round | l03 |
| The words placed with the genitive: अधः, उपरि, समीपे | [REF:whitney1889 §1130]; [REF:apte1890 s.v. अधस्] | ✅ | l03 |
| Sūtras 1.1.37 स्वरादिनिपातमव्ययम् and 1.4.59 उपसर्गाः क्रियायोगे; 1.4.58 in Teacher Notes | [REF:ashtadhyayi 1.1.37]; [REF:kashika 1.1.37]; [REF:ashtadhyayi 1.4.59]; [REF:kashika 1.4.59]; [REF:ashtadhyayi 1.4.58] | ✅ corrected at review: the callout words both as the naming rules they are, as the Kāśikā reads them, and is printed once; an e-text typo in a Kāśikā gloss corrected | l03 |
| The upasarga card: twenty-two in the tradition's list, nineteen in Whitney's | [REF:ashtadhyayi 1.4.58]; [REF:kashika 1.4.58]; [REF:whitney1889 §1077]; [REF:whitney1889 §1121] | ✅ the Kāśikā e-text's typos (*rus*, *up*) corrected on the card; corrected at review: the 1.x list's errors (अति and उप twice; नि and अपि missing) listed in l03 §22 | l03 |
| Compounds: the four rules, the four kinds produced (द्वन्द्वः, तत्पुरुषः, कर्मधारयः, बहुव्रीहिः), द्विगुः, उपपद and अव्ययीभावः recognised; the names that are examples of themselves | [REF:whitney1889 §1246]; [REF:whitney1889 §1247]; [REF:whitney1889 §1249]; [REF:whitney1889 §1263]; [REF:whitney1889 §1293]; [REF:whitney1889 §1312]; [REF:whitney1889 §1313] | ✅ lesson 4's objective 4 dropped (decision 5); the feminine of a bahuvrīhi withheld until Whitney §1294 ff. is opened (decision 4); corrected at review: the seam of हिमालयः is अ + आ; the vigraha of सज्जनः is सन् जनः; the claim that the learner had met सिंहमूषकौ and नीलकण्ठः before withdrawn; an accented citation form removed | l04 |
| Sūtras 2.2.29 चार्थे द्वन्द्वः and 2.2.24 अनेकमन्यपदार्थे | [REF:ashtadhyayi 2.2.29]; [REF:kashika 2.2.29]; [REF:ashtadhyayi 2.2.24]; [REF:kashika 2.2.24] | ✅ numbers and texts in the data file; the Kāśikā's example on 2.2.24 | l04 |
| A genitive tatpuruṣa is not resolved with a dative: विद्यालयः, जलपात्रम् | [REF:kashika 2.1.36] | ✅ found at review: l04 and the exam's keys accepted a dative vigraha (in the exam a blocker); the Kāśikā on 2.1.36 keeps the dative compound for a product and its material (यूपदारु) and refuses it for रन्धनाय स्थाली | l04, l05 |
| A compound that can be read two ways (अल्पशक्तिः, नीलकण्ठः, शुभरात्रिः, प्रियमित्रम्) | l04 §8 (the context test); l04 §22 | ✅ the context decides: every prompt in l04 §18 and §19 and in the exam gives the compound's use, and where no context is given a key accepts either analysis (settled at review) | l04, l05 |
| Hindi parallels; the six kinds of समास and the six names of सर्वनाम in the Hindi school textbooks | [REF:kachru2006], cited bare; current Hindi school material (web) | ✅ decision 1, outcome at Pass C: confirmed for the school textbooks only, Guru's own page not opened, so both lines are credited to the textbooks with no key and [REF:guru1952] is not cited in this chapter (the six kinds at the first round, the six names at the second); corrected at review: Hindi यह / वह no longer said to serve three genders | l01–l05 |
| The serial, episode 5: the flight told again with names, in four parts and a new exam page | [REF:hitopadesha mitralābha]; GRETIL `hitop_u.htm`, by line (table 0.I) | ✅ every statement re-found by line; departures in Teacher Notes; corrected at review: the parts across l03 and l04 agree; three lines of the exam's passage that restated lesson lines reworded | l01–l05 |
| Hitopadeśa 1.40 in l03 §13: display, read in homework only | `hitop_u.htm` l. 483–486 | ✅ never drilled, asked or scored | l03 |
| The 1.x pages this chapter replaces: pronouns (pp. 111–114), avyaya and the upasargas (pp. 114–115), compounds (pp. 42–43, 82–84) | the 1.x PDF | ✅ at Pass C, first round: opened, the errors listed with their corrections in the Teacher Notes of l02–l04 (रामसीतौ for रामसीते; an avyayībhāva glossed as a noun; "सर्वनाम-स्थानीय"; अति and उप doubled; 1.1.37 glossed from स्व for स्वर्); at the second round the 1.x lesson "6 Samāsa Types" (pp. 83–84) added to l04's list, with 1.2.42 and 2.1.23 | l02–l04 |
| No form called common or frequent in the course's own voice | STYLE_GUIDE §7; [REF:whitney1889 §512] | ✅ the 1.x claims of scale ("among the most common words") not repeated | all |
| The exam: one closed-book 45-minute sitting of five tasks; task D printed joined only; Station 0 before it | plan §4.5; [REF:cepeda2006] for the bookings | ✅ task A is eight separate sentences (deviation 9); corrected at review: Station 0 re-timed to about 15 minutes and the room time stated as about 60; task D's second question asks what only the passage tells; the Hindi explanation no longer prints the key of a task item | l05 |
| Station 0 bookings, worded once: three arriving from Chapter 4, ten booked in Chapter 5 | the Chapter 4 lesson files (v3.c04.l04 §20, v3.c04.l05 §20); [REF:cepeda2006] | ✅ diffed against the files on disk: identical; corrected at review: a Station 0 prompt and a booked item of the exam gave each other away | l01–l05 |
| The headwords against Apte and Monier-Williams | [REF:apte1890]; [REF:monierwilliams1899] | ✅ corrected at review: quotations from Apte made exact; at Pass C, Apte found to have the headword इदम् | l01–l04 |
| Ledger 460 → 464 → 472 → 480 → 488 → 488 (28 ledger-new; upgrade row शक्तिः; vocabulary_count 4 · 8 · 8 · 9 · 0; cells drilled 46 · 73 · 0 · 0 · 0 new, 119 reviewed in the exam) | STYLE_GUIDE §8 rules 1–15; `ledger-all.tsv` (872 rows) and the 21 Chapter 4 headwords | ✅ no double count; pronoun cells, built indefinites and transparent compounds add 0; only नीलकण्ठः and पादपः among the compounds count | all |

## Review-pass findings — v3.c05 (2026-11-10)

| Pass | Finding | Resolution |
|---|---|---|
| A | Accuracy, lesson by lesson, every finding verified by skeptics: 58 confirmed (3 blockers, 25 major, 30 minor), none rejected. Lesson 1: 10 (3 major, 7 minor) — the hook said the learner had never been told what the ते of नमस्ते is (v1.c05.l02 and v3.c01.l03 say it) and dated मया and त्वया to Volumes 1–2; the सखा callout dropped Whitney's clause on सख्या and सख्ये; objective 3 recast without a parenthesis of forms after a Devanagari word; quiz options of two words printed joined; one unjoined seam joined; the contingency in the load note removed. Lesson 2: 12 (2 blockers, 6 major, 4 minor) — a recognition-only cell (अस्मै) stood as a wrong quiz option, and Hindi यह / वह were said to serve three genders; the ष of एतेषाम् was explained from the wrong form; रामाः was dated to Volume 2; the Kāśikā's examples under 1.1.27 were cut short; Whitney §502 on the stems of इदम् was narrowed; homework asked for recognition-only duals; quotations from Whitney §507 and Apte made exact. Lesson 3: 14 (5 major, 9 minor) — the callout on 1.1.37 and 1.4.59 now words both as the naming rules they are, as the Kāśikā reads them, and is printed once; the lesson said Chapter 4 has no row for न् + त; the quiz moved from a 2-minute class slot to homework (self-study 40 → 45 minutes); a key accepts इत्थम् beside एवम् and तथा; "तु never stands first" no longer rests on citations that do not say it. Lesson 4: 12 (8 major, 4 minor) — the seam of हिमालयः is अ + आ; the claim that the learner had met सिंहमूषकौ and नीलकण्ठः before withdrawn; the vigraha of सज्जनः is सन् जनः, both members in one case and gender; a dative vigraha was accepted for a compound the tradition does not resolve so; a recognition-only kind stood as a wrong quiz option; an accented citation form removed; a key accepts स्वागतम्. Lesson 5: 10 (1 blocker, 3 major, 6 minor) — two keys accepted a dative vigraha for a genitive tatpuruṣa, which lesson 4 calls wrong (the Kāśikā on 2.1.36 keeps the dative compound for a product and its material); three lines of the unseen passage restated lines of lessons 3 and 4 and were reworded; a Station 0 prompt and a booked item gave each other away; the Hindi explanation printed the key of a task item; every Devanagari line given its own IAST. | fixed; pass |
| B | Policy and load (10 confirmed: 8 major, 2 minor; none rejected): lesson 2 could not be taught in 45 minutes as written — exercise 1, the conversation and the quiz moved to homework (self-study 40 → 52 minutes); lesson 4's quiz moved to homework so that Station 0 can hold its second item (40 → 45); the exam's Station 0 re-timed and the room time stated as it is (about 60 minutes); a Station 0 key named a recognition-only cell; a homework task asked for a recognition-only kind; objective 3 of lesson 1 listed six of the twenty productive cells of भवत् and भवती; task D's second question could be answered from memory and now asks what only the passage tells; notes after Devanagari words moved out of parentheses. | fixed; pass |
| C, first round | Citations (3 confirmed: 2 major, 1 minor; 1 rejected): the 1.x pages this chapter replaces (pp. 42–43, 82, 111–115) were opened and their errors are listed with corrections in the Teacher Notes of lessons 2–4 — रामसीतौ for रामसीते, an avyayībhāva glossed as a noun, "सर्वनाम-स्थानीय", a doubled अति and उप in the list of twenty-two prefixes, 1.1.37 glossed from स्व for स्वर्; the six kinds of समास are confirmed for the Hindi school textbooks but not for Guru's grammar, so the line is credited to the textbooks and its key withdrawn; Apte has the headword इदम्. | fixed; pass |
| D | Coherence (14 confirmed: 7 major, 7 minor; none rejected): the chapter frame and the exam describe task A as the eight separate sentences it prints; lesson 1 carries the serial illustration the frame books for it; the fact base's Δ-card lines state the recognition-only duals as lesson 2 prints them; GLOSSARY gains eleven terms (सर्वनाम, निपात, विग्रह, द्वन्द्व, तत्पुरुष, कर्मधारय, द्विगु, बहुव्रीहि, अव्ययीभाव, उपपद, प्रादि) and three updated rows (अव्यय, उपसर्ग, समास); the plan's §7.6 gains the Chapter 5 corrections that Chapter 6 and Volume 4 must follow; the serial's parts across lessons 3 and 4 agree; one wording for the third status mark throughout. | fixed; pass |
| C, second round | Citations again, because the first round returned only three findings and no record of what it had opened; this time the reviewer returned a coverage record (19 lines: every focus point, what was opened, what was found). 3 confirmed (2 major, 1 minor), none rejected; 6 fixes: lesson 2 §7 credits the six सर्वनाम names to the Hindi school textbooks with no key, as lesson 4 does for the six kinds of समास, since Guru's own page was not opened, and its §22 and §27 follow; the 1.x lesson "6 Samāsa Types" (pp. 83–84) added to lesson 4's §22, with 1.2.42 and 2.1.23; Whitney §1102 cited beside §1122 in lesson 3 §15 for the place of एव and इव; an editor's note in the fact base (§7, decision 1) records the outcome. | fixed; pass |

Totals: the four passes confirmed 85 findings (3 blockers, 42 major, 40 minor) and rejected 1;
254 fixes applied, 3 found already made, 11 duplicates between passes (the editor merged two of
them by hand in the exam's task D key and its note). With the second citation round: 88
confirmed findings (3 blockers, 44 major, 41 minor), 1 rejected; 260 fixes applied, 3 found
already made, 11 duplicates between passes. [REF:guru1952] is not cited in this chapter.

Post-fix verification: nine files (lessons 1–5, chapter.md, the fact base, GLOSSARY.md and
research/notes/vol3-plan.md) were re-read in three runs against the commits before the review
fixes — 16267eb for lessons 1–4, the fact base and chapter.md; 73e815c for lesson 5, GLOSSARY.md
and the plan — with every claimed leftover challenged (none refuted). Twenty-one leftovers
survived and were fixed (1 major, 20 minor): 3 in the first run (the exam and the plan rows had
none; the Teacher Notes of lessons 1, 2 and 4 still called the GLOSSARY terms "candidate
additions" or promised them "when the chapter ships"), 8 in the second (lessons 3 and 4: the
major one, a new Teacher Note that said the 1.x book's four kinds are the lesson's, though the
1.x list has the avyayībhāva and no karmadhāraya; quiz item 9 still offered the
recognition-only kind द्विगु as a wrong option; notes and pointers still in parentheses after
Devanagari words in lesson 3; the chapter frame had none), and 10 in the third (lessons 1 and 2
and the fact base: a fix that had put its own note in a parenthesis after a Devanagari word; a
1.x line in quotation marks that was not verbatim; two places that still described work moved
to homework as class work; the fact base's 1.1.27 examples, its audit of the Δ cards and the
key of the exam passage's second question aligned with the lessons). An editor's sweep by
script then moved 21 notes that stood in parentheses directly after a Devanagari word into
square brackets (18 after the second run, 3 more after the third). The second citation round's
fixes were checked in a fourth run (four files, against 55d6670): 5 minor leftovers fixed
(lesson 4 §22 names the pages of its item 6 and the tradition's four kinds in its item 7; the
fact base's row 0.17 cites Whitney §1102e for the place of एव and इव, its row 0.25 records that
Guru's key is not cited, and its lists of the Whitney sections opened gain §1102), 1 duplicate
between two verifiers, none refuted. Post-fix verification in all: 26 leftovers fixed (1 major,
25 minor), none refuted.

Status change: v3.c05 chapter frame and lessons 01–05 `draft` → `reviewed`. At release the
frame's Assessment was aligned with lesson 5 §18 (task D, ten joined lines; task E, at least six
lines and one short form not first), and its goals line now names the six kinds of समास of the
Hindi school textbooks beside the tradition's four, as lesson 4 §4 does. The Volume 3
frame stays `draft` until Chapter 6 ships.

Decisions recorded with this chapter: a recognition-only cell or kind is never a wrong option;
the Δ cards carry the model table's marks; quiz options of two or more words are printed
joined, and all the options of one item alike; a compound that can be analysed two ways has
one answer only in its context, and a key accepts either analysis where no context is given;
no contingency clause stands in a timing plan; a statement about what an earlier lesson taught
is checked by grep; an exam's unseen passage repeats no line of the lessons, and each of its
questions is answerable from the passage alone; a reviewer returns a record of what was opened
and checked.

The editor's eleven decisions on the fact base (its §7), 2026-11-10: (1) the Hindi school
grammar's six kinds of समास and its six names of सर्वनाम print as attributed TRADITION with
[REF:guru1952] bare, if Pass C confirms each on the web — outcome at Pass C, in two rounds: the
web confirmed both in current school material only and Guru's own page was not opened, so both
lines are credited to the Hindi school textbooks with no key and [REF:guru1952] is not cited in
this chapter; (2) the model sentence of lesson 2 is कश्चिद्व्याध आसीत्, with ✓ seams only, and
कश्चिन्नृपः stands beneath it as one labelled recognition line; (3) अदस् is not taught: one
Teacher-Notes line in lesson 2 says that असौ "that one yonder" is not taught in Volume 3 and is
glossed where met, and its home is recorded in the plan's §7.6 (Volume 4 leaves it
recognition-only; Volume 5 meets it in reading); (4) the feminine of a bahuvrīhi prints only if
Pass C opens the Whitney section and it says so, otherwise lesson 4's §12 drops it; (5) lesson
4's objective 4 is dropped, because an objective is something the lesson can score, and
objective 3 ends with the labels द्विगु, उपपद and अव्ययीभाव recognised when met and never scored;
(6) the Chapter 4 exam's bookings: closed, S0-an and S0-ao identical to that lesson's §20; (7)
each Apte sub-entry is quoted at Pass C, or the row cites Monier-Williams alone; (8) Whitney
§364, §1121 and §1250 are cited in a lesson only if Pass C opens the section and it says what
it is cited for; (9) no upgrade row beyond the plan's शक्तिः, and vocabulary_count stays as the
plan gives it; (10) यदा … ततः is good Sanskrit: keys expect तदा and accept ततः, and no quiz
option offers ततः as wrong; (11) the errata of the fact base's §8 (two lines of v2.c06.l04)
are approved and applied.

## Chapter v3.c06 — research verdicts (2026-11-10)

Fact base: research/notes/vol3-ch6-connected-reading.md, written from a research dossier (six
topics, web-verified, every finding challenged) and checked before drafting by three checkers
(forms, facts, contract), every finding challenged: 35 findings confirmed (16 major, 19 minor), 4
rejected; 60 fixes applied, 5 found already made, 9 duplicates between checkers. The editor's
twelve decisions after the verification are in its §7, after the decisions taken from the
dossier; its §7 also lists 22 deviations from the plan. (Recorded under 0.17.0 in CHANGELOG.md.)

The evidence rule of the dossier (fact base §7): a reading, a quotation, a verse number or a
locus prints only from a text the project opened itself; bibliographic data may rest on search
results that quote a title page, a library catalogue or the publisher's page; a hedged statement
of scholarship may rest on search results that quote the source's own page, is attributed in
the text and is marked here "search-confirmed; page not opened"; anything else does not print.

| Claim | Source checked | Verdict | Lands in |
|---|---|---|---|
| The status marks, one wording everywhere (✓ productive, ◐ recognition, ○ display); the inventory codes T, C, L, G of the reading texts; no objective, exercise, quiz item, homework task, Station 0 key or exam task demands or scores a ◐ item | STYLE_GUIDE §8; plan §0; the Chapter 5 fact base, row 0.1 | ✅ policy, unchanged from Chapter 5; R5 is never an objective or a scored item (deviation 14) | all |
| The printing: every course-written text joined, with its pause form beneath; authentic text keeps the e-text's sounds, with its division kept where the e-text departs from full sandhi (महान् जम्बूपादपः, पात्रत्वात् धनम्) and "editions vary" said once | STYLE_GUIDE §3.1; the Chapter 4 and 5 fact bases, row 0.2; editor's decision 1 | ✅ corrected at review: H8's बन्धनानि छिन्नानि recorded in lesson 2's Teacher Notes as a seam the e-text leaves unjoined [REF:ashtadhyayi 6.1.73]; [REF:whitney1889 §227]; an anvaya is written in pause form (settled at review; STYLE_GUIDE §3.1) | all |
| The joins and stops of Chapter 4's maps; course-written texts use ✓ seams only, with two labelled ◐ seams in quoted material (बलाच्छ्रेष्ठा; तन्मे, प्रियसुहृन्मे) | the Chapter 4 fact base, tables 0.A–0.C; [REF:whitney1889 §161]; [REF:whitney1889 §203] | ✅ every seam of Texts A1, A2, B1, B2 derived from the maps; keys accept बलाच्श्रेष्ठा and तद्मे | l01–l05 |
| Authentic text: 22 passages (H1–H8, P1–P6, D1–D4, V1–V3, Hit 0.36, T5) against the GRETIL e-texts | `hitop_u.htm`; `vispancu.htm`, by line; `scripts/translit.py` run backwards | ✅ all 22 agree sound for sound; the source line is "text of the GRETIL e-text" and nothing more; no printed edition could be opened, so none is named (editor's decision 1); the e-text corrections (*prativasa ti*, *nahi*) listed in Teacher Notes | l02–l05 |
| Loci: the Hitopadeśa by GRETIL numbering, the Pañcatantra by book and story only; Jha's numbers in research notes and Teacher Notes only | editor's decisions 1, 8; Apte's list of abbreviations (the Nirṇaya Sāgara edition: his "H. 1. 70" is GRETIL 1.71) | ✅ "textus simplicior" stays in REFERENCES and Teacher Notes; the shipped Volume 2 lines that use the label are left as they are (an open point) | l02–l05 |
| R5, the absolutive in -त्वा / -य, "having …-ed"; its doer the doer of the main verb, or in an R2 sentence the instrumental | [REF:whitney1889 §989]; [REF:whitney1889 §990]; [REF:whitney1889 §994]; [REF:ashtadhyayi 1.1.40], 3.4.21, 7.1.37 in Teacher Notes | ✅ recognition only; no absolutive in any v3.c01–c04 lesson (grep), so the card is the learner's first meeting; formation v4.c04; the Hindi school term पूर्वकालिक क्रिया prints without Guru's key (outcome at Pass C) | l01 |
| The speech frame: X उवाच / आह / अब्रवीत् / अवदत् — "…", and "…" इति X अवदत्; the quoted words keep their persons | [REF:whitney1889 §1102]; [REF:whitney1889 §801] | ✅ the promise of v3.c03.l01 ("the frame is named and taught in v3.c06.l02") kept | l02 |
| The story-opening formula: अस्ति + a locative + the subject; X नाम Y; the storyteller's present + स्म | [REF:apte1890 s.v. अस्ति]; [REF:whitney1889 §777]; [REF:whitney1889 §778]; [REF:whitney1889 §1111] | ✅ the Bhāsuraka story opens without अस्ति and is not used as an example of it (deviation 11); corrected at review: two universal claims about how stories begin reworded to what the lesson shows | l03 |
| Sūtra 3.2.118 लट् स्मे, the one sūtra quoted to the learner in this chapter (the volume's count stays 28) | [REF:ashtadhyayi 3.2.118]; [REF:kashika 3.2.118]; [REF:laghukaumudi on 3.2.118] | ✅ text and anuvṛtti in the data file; the Kāśikā (*liṭo 'pavādaḥ*) and the Laghukaumudī (*yajati sma yudhiṣṭhiraḥ*) in Teacher Notes | l03 |
| The corpus counts in Teacher Notes: 27 prose passages open with अस्ति कस्मिंश्चित्, 35 more lines with कस्मिंश्चित् alone; प्रतिवसति स्म 32 times | `vispancu.htm`, grep of line-initial matches | ✅ method stated; no claim beyond this e-text; "opens many tales" and "a famous fable" not printed | l03 |
| अन्वयः, prose order, in seven steps; reading a verse through its अन्वयः as TRADITION | [REF:apte1890 s.v. अन्वयः]; [REF:monierwilliams1899 s.v. anvaya] | ✅ attributed to "Sanskrit readers and teachers" only, because no commentary was opened (deviation 12); the school-course lead (CBSE *Śāradā*) not printed | l04 |
| The rhythm of the verses: four quarters of eight syllables, counted; metre itself v5.c04 | [REF:apte1890 s.v. अनुष्टुभ्]; GLOSSARY श्लोक | ✅ | l04 |
| Hitopadeśa 1.71 (वसुधैव कुटुम्बकम्), spoken by the jackal Kṣudrabuddhi; its other locus, the Pañcatantra, Book 5, where the third of the brahmins who made a lion speaks it | [REF:hitopadesha mitralābha 71] (`hitop_u.htm` l. 570, 660–667); [REF:panchatantra tantra 5] (`vispancu.htm` l. 6241–6266) | ✅ editor's decision 3: the Mahā Upaniṣad locus is not verified and does not print; no claim about which text has it first; the erratum to v2.c02.l02 recorded under 0.17.0 | l04, l05 |
| यस्य बुद्धिर्बलं तस्य introduces the story of the lion Bhāsuraka and the hare (Pañcatantra, Book 1); its Hitopadeśa variant (2.122) is spoken by the crow | [REF:panchatantra tantra 1]; [REF:hitopadesha suhṛdbheda 122]; [REF:apte1890 s.v. तद्] | ✅ the speaker of the Pañcatantra verse is inferred from the frame, not named on the line | l04, l05 |
| The Hitopadeśa callout: Nārāyaṇa and Dhavalacandra from its closing verses and the Book 3 colophon; the prologue's statement that it draws on the Pañcatantra "and another work"; the same cast in the frame of the Pañcatantra's second book | [REF:hitopadesha sandhi 141, 143]; [REF:hitopadesha prastāvikā 9]; [REF:panchatantra tantra 2, frame story] | ✅ e-text lines 4010, 4017–4018, 3244–3245, 126–127; no claim about which came first; v2.c06.l02's sentence on the mouse and the net restated exactly | l02 |
| The Hitopadeśa's date | [REF:hitopadesha] | ✅ corrected at Pass C: "on the scholarly estimate … roughly the 9th–12th centuries CE", as the fourteen shipped Volume 3 lessons have it, and the oldest dated manuscript (1373 CE); the 800–950 CE estimate withdrawn (table below) | l02 |
| The Pañcatantra's date: no range prints; the Middle Persian translation under Khosrow I, attributed to the Encyclopaedia Iranica | [REF:iranica s.v. Borzūya]; [REF:iranica s.v. Kalila wa Demna] | ✅ search-confirmed; page not opened (table below); IR-030's "c. 200 BCE–300 CE" not printed; no translator's name for the Syriac, no year for any version | l03 |
| The Suṃsumāra-jātaka (no. 208): a crocodile's wife craves a monkey's heart; the monkey says his heart hangs on a fig tree | [REF:cowell1895 vol. II, no. 208] | ✅ the story read in a transcription of Cowell vol. II and in the GRETIL Pali e-text; the bibliographic data search-confirmed (table below); corrected at review: no word of kinship and none of priority | l03 |
| The Pañcatantra names Viṣṇuśarman as its author (TRADITION) | [REF:panchatantra kathāmukha, opening verses] (`vispancu.htm` l. 106–107) | ✅ printed as the text's own statement | l03 |
| साहाय्यम्, not सहायम्, for "help"; साहाय्यं करोति with the genitive | [REF:apte1890 s.v. सहायः]; [REF:monierwilliams1899 s.v. sāhāyya]; [REF:mahabharata 1.142.26]; [REF:panchatantra] | ✅ editor's decision 2; the 1.x line stays a display quotation; the Purāṇic readings in Teacher Notes only | l02 |
| The 1.x graded readers (pp. 64–65), carried in their original form | `Sanskritam-Curriculum.pdf`, read from page images | ✅ restored in Text B1 (तृष्णार्तः, पाषाणान्, the moral) and Text B2 (धावति, the mouse's promise); corrected at review: lesson 1 gave the wrong reason for Volume 2's पिपासितः: Volume 2 preferred it because तृष्णा also means "craving" | l01, l02 |
| The serial's departures from the Hitopadeśa, 23 rows | the fact bases of Chapters 1–3 and 5; `hitop_u.htm` by line | ✅ corrected at review: lesson 2 lists every departure the earlier lessons put on the record (the §22 of v3.c01.l03, v3.c02.l01, l03, l04, v3.c03.l01–l03, v3.c05.l02, l04, l05) | l02 |
| Hindi parallels: -कर / -करके and the absolutive; कि before a quotation against इति after it; the Hindi story opening; अन्वय | [REF:kachru2006], cited bare; the Hindi school term without a key | ✅ the quotation contrast limited to position; no claim about pronoun shift in Hindi reported speech | l01–l04 |
| Gloss ratios: H 4 of 55, P 6 of 44, V1 0 of 13, V2 2 of 12, V3 2 of 13, T5 5 of 33 (names excluded) | the drafts, recounted | ✅ exit can-do 2 measured on 5 of 33 (about 1 in 6.6), not the plan's 6 | l02–l05 |
| The headwords against Apte and Monier-Williams; जामुन for जम्बूः | [REF:apte1890]; [REF:monierwilliams1899] (MW s.v. jambu) | ✅ Apte sub-entries quoted or the row cites MW alone (decision 7) | l01–l04 |
| Ledger 488 → 492 → 498 → 503 → 508 → 508 (20 ledger-new; the upgrade row धनम्; vocabulary_count 4 · 6 · 5 · 6 · 0; cells drilled 0 · 0 · 0 · 6 · 0 new) | STYLE_GUIDE §8 rules 1–15; `ledger-all.tsv` and the Chapter 4–5 headwords (539 owned strings) | ✅ no double count; names, absolutives, perfects other than उवाच and आह and prefixed forms met only in reading never count; Volume 3: 148 ledger-new, 360 → 508 | all |
| Station 0 bookings, worded once: three arriving from Chapter 5, ten booked in Chapter 6, three of them for v4.c01.l01 and v4.c01.l02; the monthly task of v2.c06.l05 closed | the Chapter 5 lessons' §20; [REF:cepeda2006] | ✅ diffed against the files on disk: identical; corrected at review: the exam's Station 0 retelling is said aloud and keyed by a checklist; the Volume 4 plan amended to carry the three items (editor's decision 1) | l01–l05 |

**Statements that rest on "search-confirmed; page not opened".** Each prints only as the
evidence rule allows; each is to be re-checked against the page when the host can be opened.
This session's network policy refused archive.org, catalog.hathitrust.org,
www.iranicaonline.org and worldcat.org; web search worked.

| Statement | What was found, and where | Status | Lands in |
|---|---|---|---|
| The Hitopadeśa composed between 800 and 950 CE, "on the estimate printed with the Clay Sanskrit Library translation" (Törzsök, 2007) | At the dossier, search results that were taken to quote the publisher's description. At Pass C the estimate could not be tied by search to Törzsök's translation or to any source that could be opened or quoted: the publisher's pages found give no such range, and pages that give it name other sources or none | withdrawn: does not print; the key `torzsok2007` is withdrawn from REFERENCES.md (outcome under editor's decision 9) | — |
| The oldest dated manuscript of the Hitopadeśa: Cambridge University Library MS Add. 2564, dated Nepāla saṃvat 493 = 1373 CE | search results quoting the Cambridge University Library's record of the manuscript; the record itself not opened | prints, in lesson 2's HISTORY callout ("the oldest dated manuscript known is of 1373 CE") and in the `hitopadesha` entry of REFERENCES.md; it dates a copy, not the composition | l02 |
| A physician named Borzūya, of the time of the Sasanian king Khosrow I (reigned 531–579 CE), translated the Pañcatantra from Sanskrit into Middle Persian; that version was soon translated into Syriac and later into Arabic | search results quoting Encyclopaedia Iranica, s.v. "Borzūya" (Djalal Khaleghi-Motlagh, published 15 December 1989), and s.v. "Kalila wa Demna i. Redactions and circulation" (Dagmar Riedel, vol. XV, fasc. 4, 2010, pp. 386–395); the articles at www.iranicaonline.org not opened | prints, attributed ("According to the Encyclopaedia Iranica"), with [REF:iranica]; no translator's name for the Syriac and no year for any version | l03 |
| E. B. Cowell (ed.), *The Jātaka*, 6 vols., Cambridge University Press, 1895–1907; vol. II tr. W. H. D. Rouse, 1895; the Suṃsumāra-jātaka is no. 208 | the bibliographic data from search results; the story itself read in a transcription of Cowell vol. II and in the GRETIL Pali e-text; the printed volume (archive.org) not opened | prints, with [REF:cowell1895 vol. II, no. 208]; only what both texts show | l03 |

## Review-pass findings — v3.c06 (2026-11-10)

| Pass | Finding | Resolution |
|---|---|---|
| A | Accuracy, lesson by lesson, every finding verified by skeptics, each reviewer returning a coverage record (29 lines for lessons 1–2, 33 for lessons 3–4, 17 for the exam): 50 confirmed (17 major, 33 minor), 1 rejected. Lesson 1: 12 (3 major, 9 minor), 1 rejected — Volume 2 preferred पिपासितः because तृष्णा also means "craving", not because compounds were untaught; the hook no longer says that the pause line said fast gives the joined line's sounds; the locus of the Pañcatantra sentence in exercise 5 is the prose after the verses on the guest; the Teacher-Notes sūtras carry their texts and keys. Lesson 2: 8 (4 major, 4 minor) — the model line uses the owned अष्ट, since अष्टौ is display only; a yes/no question is asked with अपि, as taught, not with a final वा; H8's बन्धनानि छिन्नानि is recorded as a seam the e-text leaves unjoined (6.1.73; Whitney §227); fourteen shipped lessons, not twelve, date the Hitopadeśa, and the 1373 manuscript dates a copy. Lesson 3: 10 (3 major, 7 minor) — objective 3 and exercise 3 ask for the same thing (the first sentence of two stories); two universal claims about how stories begin reworded to what the lesson shows; the §3 prompts get class slots and the timing plan loses its contingency clause; two e-text line locators corrected. Lesson 4: 9 (1 major, 8 minor) — the mouth check for न in आप्नोति no longer keeps the lips closed; the वसुधा row cites its dictionary entry; a Hindi gloss that made पात्रता the subject corrected. Lesson 5: 11 (6 major, 5 minor), applied in one run with Passes B, C and D (the exam's fixes are in the row below that covers that run). | fixed; pass |
| B | Policy and load (15 confirmed: 7 major, 8 minor; 1 rejected; coverage record 19 lines), applied in one run with the exam's Pass A and Passes C and D: among them, lesson 4's class plan gives the second and third verses the time they need, exercise 2 going to homework (self-study 40 → 44 minutes). | fixed; pass |
| C, first round | Citations (6 confirmed: 5 major, 1 minor; 1 rejected; coverage record 24 lines): the estimate "800–950 CE, printed with the Clay Sanskrit Library translation" could not be confirmed by search and is withdrawn — lesson 2 dates the Hitopadeśa as the fourteen shipped lessons do and keeps the manuscript of 1373 CE, and the key `torzsok2007` is withdrawn from REFERENCES.md; the Hindi school term पूर्वकालिक क्रिया prints without Guru's key. | fixed; pass |
| D | Coherence (13 confirmed: 6 major, 7 minor; none rejected; coverage record 14 lines): GLOSSARY gains five rows (लिट्, स्म, क्त्वा · ल्यप्, अन्वय, the speech frame) and an updated श्लोक row; the Volume 3 frame brought up to what Chapter 6 delivered; plan §7.6 gains the v3.c06 rows. | fixed; pass |
| A (exam), B, C, D in one run | Also found in this run, each with the passes that found it (a point found by more than one pass was fixed once): in the exam, Station 0's retelling is said aloud and keyed by a checklist, no dictation sentence is a sentence of lessons 1–4, and Teacher Notes say why the retelling, the dictation and the unseen passage share one story (A, B); cards 4 and 6 of task F carry the sūtra numbers Volume 3 printed in learner text, 8.3.34 and 6.1.77 against the 1.x book's 1.1.45 (A, B, D); task C's translation rule no longer asks for one tense where the passage has two (A); जम्बूः is an ū-stem, not a consonant stem (A, D); three phrases printed as quotations of earlier lessons are verbatim or unquoted (A). In the chapter: the quiz keys of lessons 1, 3, 4 and 5 are spread over the options, where they had been (a) throughout (A, B); lesson 2 lists every departure of the serial that earlier lessons put on the record (D); the Pañcatantra's date stays with the reign the Encyclopaedia Iranica gives, attributed (B, C, D); no word of kinship stands between the Pañcatantra story and the Jātaka (B, C). | fixed |
| C, second round | Citations again, on the chapter as reviewed, with the whole checklist (authentic text letter for letter, the HISTORY callouts clause by clause, the sūtras, Whitney, the dictionaries, the Hindi statements, the 1.x pages, the registers); coverage record 25 lines. No finding. | pass |

Totals: the four passes confirmed 84 findings (no blockers, 35 major, 49 minor) and rejected 3.
209 fixes applied (49 for lessons 1–2, 29 for lessons 3–4, 131 for the exam's Pass A with Passes
B, C and D, applied in one run), 4 found already made, 32 duplicates between passes. Three of
the applied fixes collided with another pass's fix on the same lines and were set aside by the
editor, so 206 stand (the exam's quiz keeps one spread of keys; the dictation's first sentence
has one wording). The second citation round returned nothing.

The editor's corrections at the merge of the passes: the withdrawal of the 800–950 CE estimate
carried through REFERENCES.md (the key `torzsok2007` withdrawn; the `hitopadesha` entry keeps
the range and the manuscript), lesson 2's Teacher Notes, the fact base and plan §7.6; the list
of lessons that put the serial's departures "on the record"; three notes moved out of
parentheses directly after a Devanagari word.

Post-fix verification: ten files (lessons 1–5, chapter.md, the fact base,
curriculum/volume-3/volume.md, GLOSSARY.md, research/notes/vol3-plan.md and REFERENCES.md) were
re-read in four runs against the commits before the review fixes — 55d6670 for lessons 1–4;
55e55d0 for the fact base and chapter.md; e70976a for lesson 5, the volume frame, GLOSSARY.md,
the plan and REFERENCES.md — with every claimed leftover challenged. 37 leftovers were claimed
and 4 refuted; of the 33 that stood, 26 were distinct and were fixed (4 major, 22 minor) and 7
were duplicates between verifiers. The four majors were all the same point: places in the fact
base and in CHANGELOG.md (the 0.17.0 notes) that still stated the withdrawn 800–950 CE estimate
as live. Among the minor ones: the booking "your own story openings" asks for the first sentence
of two stories in lesson 3 §20, lesson 4 §3 and the fact base, as the objective and the exercise
do; the exam's list of lessons that put the serial's departures on the record gains v3.c02.l04;
the fact base's quiz specs, class timings and self-study figures (40 · 44 · 40 · 44 · 60) follow
the lessons as reviewed.

Status change: v3.c06 chapter frame and lessons 01–05 `draft` → `reviewed`; with them the
Volume 3 frame (curriculum/volume-3/volume.md) goes to `reviewed`, its text brought to what the
fact base's §8 (c) says it must state when the chapter ships. **Volume 3 is complete:** 30
lessons, 508 readable words (148 ledger-new, 360 → 508); canonical exits 387 · 411 · 439 · 460
· 488 · 508, all reached.

Decisions recorded with this chapter: an anvaya is written in pause form; a quoted earlier
lesson is quoted verbatim or not in quotation marks; a Volume exam may name by number a sūtra
that an earlier lesson of the volume printed by number in learner text; a Station 0 item run
before a sitting is said aloud and keyed by a checklist when a task of the sitting uses the
same story; no dictation sentence is a sentence printed in the lessons; quiz keys are spread
over the options; an estimate or date that cannot be tied to a source that was opened or quoted
by search does not print, whoever is said to have printed it; when passes are applied together,
colliding fixes are compared and one is kept; a second citation round runs until it returns
nothing.

The editor's twelve decisions on the fact base (its §7), 2026-11-10: (1) the Station 0 items
S0-bh and S0-bg run in v4.c01.l01 and S0-bi in v4.c01.l02, and the Volume 4 plan is amended to
say so; (2) the Chapter 5 bookings are closed by the verification, and Pass D diffs them again
against the Chapter 5 lessons as reviewed; (3) अन्वयः prints as TRADITION attributed to Sanskrit
readers and teachers, no commentary named; (4) the exam's room time, about 98 minutes plus the
break, is accepted; (5) the Hindi gloss जामुन prints, on MW s.v. jambu; (6) the drafter of lesson
5 writes one alternative item set each for tasks D and F into §22; (7) each Apte sub-entry is
quoted at Pass C, or the row cites Monier-Williams alone; (8) Pass C confirms each Hindi
statement on the web, or rewords or cuts it; (9) the fourteen shipped lessons that date the
Hitopadeśa to the 9th–12th centuries CE stay as they are — outcome at Pass C: the 800–950 CE
estimate could not be tied to a source, does not print, and `torzsok2007` is withdrawn; (10)
each statement that rests on search results is marked here "search-confirmed; page not opened"
and is re-checked when the hosts can be opened (the table above); (11) the key of S0-aw accepts
either analysis of नीलकण्ठः, अल्पशक्तिः and शुभरात्रिः when it comes with its matching vigraha;
(12) the errata of the fact base's §8 (a) and the REFERENCES entries of §8 (b2) are approved
and applied.

## Chapter v4.c01 — research verdicts (2026-11-10)

Fact base: research/notes/vol4-ch1-the-fourteen-sutras.md, written from the Volume 4 plan (§4.1
and the sections its header names) and from sources opened locally — the Aṣṭādhyāyī data file
(3,983 entries), the GRETIL e-texts of the Kāśikā and the Laghusiddhāntakaumudī, Whitney, Apte,
Monier-Williams, and pp. 69–71 and 95–96 of the 1.x book — and checked before drafting by three
checkers (forms, facts, contract), every finding challenged: 25 findings confirmed (2 blockers,
9 major, 14 minor), 5 rejected; 63 fixes applied, 7 duplicates between checkers. Both blockers
were the same point found twice: the आत् of 6.1.87 आद्गुणः had been listed as a tapara letter;
it is the ablative of अ and covers अ and आ. The editor's nine decisions after the verification
are in its §7; its §7 also lists 15 deviations from the plan, the last two added at and after
the review. (Recorded under 0.18.0 in CHANGELOG.md.)

The evidence rule recorded above under the v3.c04 review applies: a reading, a quotation, a
verse number or a locus prints only from a text the project opened itself; bibliographic data
may rest on search results that quote a title page, a library catalogue or the publisher's
page; a hedged statement of scholarship may rest on search results that quote the source's own
page, is attributed in the text and is marked here "search-confirmed; page not opened";
anything else does not print. No printed edition of the Kāśikā or of the Laghusiddhāntakaumudī
could be opened, so every commentary quotation stands under the source line "text of the GRETIL
e-text" and nothing more.

| Claim | Source checked | Verdict | Lands in |
|---|---|---|---|
| The status marks, one wording everywhere (✓ productive, ◐ recognition, ○ display); the sūtra tiers Q, B and D (no K, no R in this chapter); no objective, exercise, quiz item, homework task, Station 0 key or exam task demands or scores a ◐ item | STYLE_GUIDE §8; plan §1.1 principle 9, §1.4.1 | ✅ policy, unchanged from Volume 3; corrected at review: an item that is scored is ✓ in the lesson's ledger — the Kāśikā's count, asked only "According to the Kāśikā" (lesson 4 §19 Q3), and 1.1.50 by its gist (lesson 3) — and a D-tier sūtra may be given by its gist in a closed-book task | all |
| The printing: every course-written line joined, with its pause form beneath; a sūtra printed as the data file has it, never re-joined or split, its IAST with a space at each word boundary; quoted sounds and sound-lists left unjoined; a derivation shows its seams and ends on the joined word, in bold | STYLE_GUIDE §3.1; vol3-plan §7.6 (the v3.c04 rows); the Kāśikā's own practice (*a i u ityanena*, line 140; *ṛ ḷ ity etau*, line 147) | ✅ corrected at review: lesson 1 §15 states the rule on quoted forms once — a quoted form is joined to the इति after it, and its first sound is never fused with the word before it; a name ending in ण् after a short vowel is not set before a vowel [REF:ashtadhyayi 8.3.32]; tier marks stand in square brackets; the rules are entered in STYLE_GUIDE §3.1 | all |
| Every sūtra number and text in the four lessons and the two frames; the padaccheda case labels; the bracketed carried words | the Aṣṭādhyāyī data file (`corp/ashd/sutraani/data.txt`), by script: its text, `pc` and `an` fields | ✅ at both rounds of Pass C; at the second, 93 distinct sūtra numbers, none missing, every text equal to the file's; two padaccheda forms are printed inflected (भिसः of 7.1.9, [खरि] of 8.3.34), and lesson 3's Teacher Notes say so; tools added 4 · 3 · 5 by the plan's script | all |
| Every seam of the chapter's course-written lines | the Volume 3 Chapter 4 fact base, tables 0.A–0.C; [REF:whitney1889 §126]; [REF:whitney1889 §127]; [REF:whitney1889 §129]; [REF:whitney1889 §131] | ✅ productive seams only, no ◐ seam; स इत् follows the ordinary rule for -अः before a vowel, not 6.1.132; corrected at review: lesson 2's §16, turn 9, reworded as थकारो न यञ्। so that no word-final consonant meets a following न; lesson 3's भिसः स्थान ऐस् joined | all |
| T9, the fourteen sūtras, each with its sounds and its marker (memorised) | [REF:maheshvarasutras 1–14]; the Kāśikā's comment on each (`jvkasipu.htm` lines 139–270) | ✅ the e-text's slips in sūtra 11 (*kha pha dha ḍha tha*, lines 249–250; *dhakareṇa*, line 252) corrected and listed in Teacher Notes | l01, l04 |
| The fourteen sūtras are handed down with the Aṣṭādhyāyī, at its head, and are not among its numbered rules; the Kāśikā (c. 7th c. CE) explains them first, "for the sake of the pratyāhāras" | the data file (3,983 entries, from 1.1.1 on, none of them one of the fourteen); `jvkasipu.htm` lines 135–292, before its comment on 1.1.1 at line 298; line 137 | ✅ HISTORY, keyed [REF:maheshvarasutras]; [REF:kashika]; corrected at Pass C: the sentence on the authorship and transmission of the fourteen sūtras, keyed to Cardona 1997, is cut (table below); the Kāśikā's date is that of its REFERENCES entry (table below) | l01, l04 |
| Pāṇini's date, and the teachers he names in his own rules (Āpiśali, Śākaṭāyana, Śākalya) | [REF:cardona1997]; the data file: 6.1.92; 3.4.111, 8.3.18, 8.4.50; 1.1.16, 6.1.127, 8.3.19, 8.4.51 | ✅ corrected at both rounds of Pass C: "placed around the 4th century BCE or earlier; estimates vary. According to Cardona, the evidence allows no date later than the early 4th century BCE" — search-confirmed; page not opened (table below); the clause dating the teachers "before him or of his time" is cut: "other teachers of grammar", with no claim of date; no count of named teachers prints | l01 |
| The legend of Śiva's drum: TRADITION, labelled "Legend", told once, never assessed; no verse, no ascription | the 1.x book p. 69 (the label "Legend"); plan §7.3 Q2 | ✅ no REFERENCES key for the Nandikeśvarakāśikā; Volume 1's telling was aligned by the erratum to v1.c01.l02 §4 (recorded below) | l01 |
| The pratyāhāra: a sound of the list followed by a marker names that sound and every sound after it up to the marker; the markers passed are not among the sounds named | [REF:ashtadhyayi 1.1.71]; [REF:kashika 1.1.71] (lines 1758–1765; the verse at line 176) | ✅ the English line of 1.1.71 fixed; *sup* and *tiṅ* named as pratyāhāras of lists that Chapters 2 and 3 open | l01, l04 |
| How many pratyāhāras Pāṇini's rules use: 41 by the Kāśikā's own list, marker by marker (1 + 3 + 1 + 4 + 1 + 3 + 3 + 1 + 2 + 6 + 1 + 4 + 5 + 6), the total of its closing verse; ञम् noted apart, and the र of 1.1.51 that names र and ल | [REF:kashika] on the fourteen sūtras (lines 139–292; the verse, lines 289–290; ञम्, line 227); each of the 41 rules it cites found in the data file | ✅ attributed ("By its count there are 41"), never given as an independent figure; the 1.x "~42" (p. 95) is quoted beside it as a count given without its method and is not called an error; corrected at review: the count is ✓ and asked only in the frame "According to the Kāśikā"; re-added at both rounds of Pass C | l01, l04 |
| The marker and its deletion: the final consonant of a teaching is a marker (1.3.3) and is dropped (1.3.9); the final consonant of an ordinary word is not one | [REF:ashtadhyayi 1.3.3]; [REF:kashika 1.3.3] (lines 3464–3473: its examples are the markers of the fourteen sūtras, its counter-examples *agnicit*, *somasut*); [REF:ashtadhyayi 1.3.9]; [REF:kashika 1.3.9]; [REF:laghukaumudi on 1.3.3] | ✅ model sentence 2 is glossed "the last sound of each of the fourteen sūtras"; 1.3.2, c02.l01's, stays in Teacher Notes with no number in learner text | l01 |
| The helping अ: the consonants of sūtras 5–14 are taught with an अ "for pronunciation", which is no marker | [REF:kashika] on लण्, line 219, printed in learner text | ✅ corrected at Pass C, second round: in Teacher Notes, the Kāśikā's next sentence (line 220) speaks of the nasal अ of ल, not of a nasal ल | l01 |
| The grid behind the order: the sūtras list the sounds by manner; चय् = च ट त क प, the first member of each of the five series, voiceless and unaspirated; झश् the ten voiced stops; जश् the five unaspirated ones | [REF:whitney1889 §32]; [REF:whitney1889 §33]; [REF:whitney1889 §34]; [REF:whitney1889 §35]; [REF:whitney1889 §37]; [REF:maheshvarasutras 1–14]; STYLE_GUIDE §2 | ✅ corrected at Pass A (a blocker): the lesson said "four series"; "unaspirated" rests on §37, not on §§34–35 | l01, l04 |
| The 1.x errors corrected in the open, each quoted with its page — p. 96: चय्, झश् and जश्; p. 70: the memory aid without sūtra 12 and without the ह of sūtra 5; p. 71: इको यणचि numbered 1.1.45 | `Sanskritam-Curriculum.pdf` pp. 69–71, 95, 96, by `pdftotext` and from page images; the data file (6.1.77; 1.1.45 इग्यणः सम्प्रसारणम्) | ✅ corrected at review: two quotations restored letter for letter ("Sutra 5-6"; "(1.1.45)"); a fourth 1.x line (p. 96, on the two ण्) is wrong and is corrected in the Teacher Notes of lessons 1–2 only (editor's decision 5) | l01, l02, l04 |
| 6.1.77 इको यणचि re-read: "ik before ac: yaṇ"; इति + अवदत् → इत्यवदत् derived, the यण् chosen by 1.1.50 | [REF:ashtadhyayi 6.1.77]; [REF:kashika 6.1.77] (line 52887); [REF:ashtadhyayi 1.1.50]; [REF:kashika 1.1.50]; [REF:whitney1889 §129] | ✅ Volume 3's wording (v3.c04.l01 §15 Step 4) quoted verbatim; what the language does is FACT (Whitney), the derivation TRADITION | l01, l03, l04 |
| Savarṇa: the same place and the same effort (1.1.9); the places of the mouth as the Laghusiddhāntakaumudī lists them under 1.1.9; a vowel and a consonant are never savarṇa (1.1.10, Teacher Notes) | [REF:ashtadhyayi 1.1.9]; [REF:kashika 1.1.9] (lines 493–499: the four inner efforts); [REF:laghukaumudi on 1.1.9] (line 140); [REF:whitney1889 §20]; [REF:ashtadhyayi 1.1.10] | ✅ the place list is printed in learner text as the e-text has it; the e-text's label slips (VLk 9, 10, 12) are noted in Teacher Notes; corrected at Pass C, second round: the Kāśikā's "the palate and the rest" is keyed under 1.1.9, and Whitney §32 and §37 stand beside §34 | l02 |
| 1.1.69: a short aṇ letter or an udit letter stands for its savarṇas, unless the rule introduces it; the two ण् — every अण् runs to the first ण् but that of 1.1.69, every इण् to the second | [REF:ashtadhyayi 1.1.69]; [REF:kashika 1.1.69] (lines 1734–1741); [REF:kashika] on लण्, lines 215–216, and on अइउण्, line 141; [REF:laghukaumudi on 1.1.69] (line 143) | ✅ corrected at review: "as every rule but 1.1.69 reads it", never "as most rules read it"; the paraphrase of the Kāśikā stands without quotation marks; corrected at Pass C, second round: the limit "unless it is something the rule introduces" is the Laghusiddhāntakaumudī's reading (*avidhīyamānaḥ*), cited beside the Kāśikā, whose gloss excepts an affix | l02, l04 |
| Tapara: a vowel written with त् stands for its own length only (1.1.70); अत् in 7.1.9 and 7.3.101, ईत् ऊत् एत् in 1.1.11; the आत् of 6.1.87 is not tapara | [REF:ashtadhyayi 1.1.70]; [REF:kashika 1.1.70] (lines 1743–1757: its own example is 7.1.9, वृक्षैः against खट्वाभिः); [REF:kashika 7.3.101]; the data file's padaccheda of 6.1.87 (आत्, ablative) | ✅ found at the fact-base verification (both blockers): the आत् of 6.1.87 is the ablative of अ and covers अ and आ by 1.1.69 | l02, l04 |
| The case code: the genitive "in place of" (1.1.49), the locative "before" (1.1.66), the ablative "after" (1.1.67), the nominative the result; 1.3.10 for pairing in order; 1.1.50 for the most similar substitute | [REF:ashtadhyayi 1.1.49]; [REF:kashika 1.1.49] (lines 1333–1339); [REF:ashtadhyayi 1.1.66]; [REF:kashika 1.1.66]; [REF:laghukaumudi on 1.1.66]; [REF:ashtadhyayi 1.1.67]; [REF:kashika 1.1.67]; [REF:laghukaumudi on 1.1.67]; [REF:ashtadhyayi 1.3.10]; [REF:kashika 1.3.10]; [REF:laghukaumudi on 1.3.10] | ✅ no single sūtra says that the nominative is the result: it is "the word the others leave"; corrected at review: the English line of 1.1.49 has the Kāśikā's limit (a genitive whose link is not otherwise fixed); the commentators read "the rules", not "every rule", through the code; 1.3.10 and 1.1.50 are printed with their padaccheda, their case names labels only | l03, l04 |
| One form for the genitive and the ablative (इकः, एचः, अकः, अतः, भिसः, स्तोः): the padaccheda names the case; अतः is ablative in 7.1.9 and genitive in 7.3.101; in 6.1.101, 6.1.87 and 6.1.88 what is replaced is both sounds, by a heading printed as the bracket [पूर्वपरयोः]; the instrumental of 8.4.40 is the exception | the data file's `pc` field; [REF:kashika 7.1.9] (line 67159, *akārāntāt*); [REF:kashika 7.3.101] (line 74087, *akārāntasya*); [REF:kashika 6.1.101]; [REF:kashika 6.1.84]; [REF:kashika 8.4.40]; [REF:whitney1889 §307] | ✅ the test "what can the result stand in place of?" is the course's own; the heading's number (6.1.84) is c02.l02's and stays in Teacher Notes | l03, l04 |
| भो + अति → भवति by 6.1.78 with 1.3.10, the first step of the भवति thread; देव + भिस् → देवैः by 7.1.9 and 6.1.88 | [REF:ashtadhyayi 6.1.78]; [REF:ashtadhyayi 1.3.10]; [REF:ashtadhyayi 7.1.9]; [REF:kashika 7.1.9]; [REF:whitney1889 §735]; [REF:whitney1889 §131]; [REF:whitney1889 §329] | ✅ the final स् → visarga is a labelled preview (8.2.66 + 8.3.15, c02.l01); why the स् of भिस् is no marker is 1.3.4, in Teacher Notes; corrected at review: भवति is one of the learner's first verbs, not the first (चलति, v1.c03.l02) — with an erratum to v3.c04.l04 §15, recorded below; the 1.x line of p. 89 ("where गुण inserts व") was read from the page image and stands as quoted | l03 |
| The derivation format: a four-column table (Step · String · Sūtra · What happens), every item headed "Derive, according to Pāṇini, …"; from lesson 3 on, a "derive it yourself" item in every lesson | plan §1.4.2, §1.1 principle 7 | ✅ the plan's three-column tables are set out in four columns with the same steps (deviation 2) | all |
| Commentary lines in learner text: three — in lesson 1 the Kāśikā on the helping अ, in lesson 2 the Laghusiddhāntakaumudī's list of places, in lesson 3 the Kāśikā's gloss of 6.1.77; every other line in Teacher Notes until Chapter 6 | `jvkasipu.htm` line 219; `varlghku.htm` line 140; `jvkasipu.htm` line 52887; every commentary line of the Teacher Notes re-found in the e-texts at both rounds of Pass C | ✅ source line "text of the GRETIL e-text" and nothing more; every correction of the e-text is listed in Teacher Notes and in the plan's §7.6 for its spelling list; the third line is the fact base's deviation 8 | l01–l04 |
| Registers: what the language does is FACT, with Whitney; what Pāṇini's rules say is TRADITION, attributed and assessed only in that frame; dates are HISTORY, keyed and hedged; the legend is never assessed; no SYMBOL content | STYLE_GUIDE §4; plan §1.1 principle 5 | ✅ at Pass C, second round: 31 callouts (FACT 13, HISTORY 3, TRADITION 15, SYMBOL 0) and all 40 quiz questions read | all |
| अ is /ɐ/, the closed short a; the grammar takes it as open, so that अ and आ count as savarṇa (Teacher Notes) | [REF:whitney1889 §21]; [REF:kashika] on अइउण्, lines 142–145; 8.4.68 अ अ, in learner text since v1.c01.l03 | ✅ one learner line (lesson 1 §10); the rest in Teacher Notes | l01, l02 |
| Hindi parallels: the order of the Hindi वर्णमाला beside the sūtras' order; दीर्घ सन्धि and सवर्ण; के स्थान पर, से पहले and के बाद beside the bare cases of a rule | [REF:kachru2006], cited bare; the Hindi school-grammar line without a key | ✅ outcome at review: Guru's page was not opened, so the दीर्घ सन्धि line is credited to Hindi grammar books, with no key (table below); the Hindi term is सन्धि, as the GLOSSARY has it; corrected at Pass C, second round: [REF:kachru2006] stands after the Hindi facts it supports | l01–l03 |
| The 13 headwords against Apte and Monier-Williams | [REF:apte1890]; [REF:monierwilliams1899] | ✅ corrected at Pass C, second round: four Apte quotations restored to the source's own letters; प्रत्याहारः is "drawing together" in neither dictionary — the row gives the grammar sense and the first sense, "drawing back" | l01–l03 |
| Ledger 508 → 513 → 517 → 521 → 521 (13 ledger-new; vocabulary_count 5 · 4 · 4 · 0; tools added 4 · 3 · 5 · 0, twelve in the toolbox; cells drilled 0 · 7 · 2 · 0) | STYLE_GUIDE §8 rules 1–23; plan §3; the entry ledger (`ledger-entry-v4.tsv`, 946 rows) | ✅ none of the 13 owned before; the fourteen sūtras, the pratyāhāra names, इत्, the -कार names, the case names and every sūtra-internal or commentary form never count | all |
| Station 0, worded once: three items arriving from Volume 3 (run in lessons 1 and 2); eight booked in the chapter, three of them for v4.c02.l01 and v4.c02.l02 | v3.c06.l04 §20 and v3.c06.l05 §20; [REF:cepeda2006] | ✅ diffed against the files on disk: identical; the entry pattern is the one plan §4.0.5 states; corrected at review: the +1-week item for v4.c02.l02 reads "as every rule but 1.1.69 reads it" in every copy; no Station 0 item of the exam is an item of tasks A–E | l01–l04 |
| The Chapter 1 exam: one closed-book 45-minute sitting, 2 of its minutes for instructions; five tasks (A 6, B 7, C 10, D 12, E 8 minutes; 14 + 10 + 18 + 20 + 12 = 74 marks); pass = every task at its pass mark and the §19 quiz at 7/10; Station 0 before the sitting and outside it | plan §4.1 (the exam shape); editor's decision 6; the Volume 3 chapter frames | ✅ corrected at review: the text read before the sitting works out no task item; a vṛddhi join is worked in §13 (मम + ओष्ठौ → ममौष्ठौ), so that every derivation of task D has a shape a lesson worked; a D-tier sūtra may be named by its gist; the retake set of task B uses only pratyāhāras the lessons opened | l04 |

**Statements that rest on "search-confirmed; page not opened".** Each prints only as the
evidence rule allows; each is to be re-checked against the page when the host can be opened.
This session's network policy refused archive.org, catalog.hathitrust.org,
www.iranicaonline.org and worldcat.org; at Pass C's second round en.wikipedia.org and
jainqq.org could not be reached from the session either; web search worked.

| Statement | What was found, and where | Status | Lands in |
|---|---|---|---|
| The authorship and transmission of the fourteen sūtras are matters of scholarly discussion (keyed to Cardona 1997) | The book could not be opened. At both rounds of Pass C, web search found no quotation of it on who composed the fourteen sūtras; the one statement of Cardona's that was found, quoted second-hand from his study of 1969, says that he leaves the question of their authorship aside | withdrawn: does not print; the HISTORY callout ends at "for the sake of the pratyāhāras" and keeps [REF:maheshvarasutras]; [REF:kashika] (outcome under editor's decision 2) | — |
| The teachers Pāṇini names are grammarians "before him or of his time" (keyed to Cardona 1997) | No search result quotes the book for it; the list of predecessors that the search returned stands on Wikipedia pages, which credit it to another author | withdrawn: does not print; lesson 1 §17 says "other teachers of grammar", with no claim of date; the names themselves stand in the rules (the data file) | — |
| According to Cardona, the evidence allows no date for Pāṇini later than the early 4th century BCE | Search results of 2026-11-13: a later publication (M. A. Dhaky's article in the Mehendale Festschrift, on jainqq.org) quotes *Pāṇini: His Work and its Traditions*, vol. 1, as saying that the evidence does not fix Pāṇini's dates exactly, precludes a date later than the early fourth century B.C., and makes 500 B.C. a reasonable date to accept. Neither the book nor the article was opened. The "Cardona 1997", p. 268, that Wikipedia quotes for a limit at the early to mid fourth century B.C. is his *Pāṇini: A Survey of Research* (1976; repr. 1997), another book | prints, attributed, in lesson 1 §17's HISTORY callout, after "placed around the 4th century BCE or earlier; estimates vary", with [REF:cardona1997]; only the upper limit prints; "on the usual scholarly estimate", for which no quotation was found, is dropped | l01 |
| G. Cardona, *Pāṇini: His Work and its Traditions*, vol. 1: Background and Introduction, 2nd ed., revised and enlarged, Delhi: Motilal Banarsidass, 1997 | bibliographic data from search results (the second edition, revised and enlarged, Delhi: Motilal Banarsidass, 1997; Volume I: Background and Introduction); no catalogue page was opened | prints, in the `cardona1997` entry of REFERENCES.md, which also says which statement rests on what | REFERENCES.md |
| The Kāśikā: c. 7th c. CE | the date of the `kashika` entry of REFERENCES.md; at Pass C's second round a search result quoting the preface of *Studies in the Kāśikāvṛtti* (a listing on cambridge.org) gives the 7th century CE as the date generally believed; the page was not opened | prints, in the HISTORY callout of lesson 1 §4, reprinted in lesson 4 §4 | l01, l04 |
| The Laghusiddhāntakaumudī: 17th c. | the date of the `laghukaumudi` entry of REFERENCES.md; at Pass C's second round a search result describes Varadarāja as a grammarian of the 17th century; the page was not opened | prints, in the TRADITION callout of lesson 1 §17 | l01 |
| Y. Kachru, *Hindi* (London Oriental and African Language Library 12), Benjamins, 2006, cited for the Hindi phrases के स्थान पर, से पहले and के बाद | bibliographic data from a search result; a paper of 2022 on Hindi adpositions, found by search, cites Kachru (2006) for the postpositions built on the genitive or on से; Hindi study material words the rule of 6.1.77 with के स्थान पर; the pages were not opened | prints, in lesson 3 §7, with [REF:kachru2006] cited bare, after the Hindi facts | l03 |
| Hindi grammar books describe दीर्घ सन्धि as the meeting of two सवर्ण vowels | Hindi school and study pages found by search word the rule so (at the fact base, at Pass A and at Pass C's second round); the pages were not opened, and Guru's own page was not opened | prints, in lesson 2 §7, without a key, credited to Hindi grammar books | l02 |

## Review-pass findings — v4.c01 (2026-11-10 → 2026-11-13)

| Pass | Finding | Resolution |
|---|---|---|
| A | Accuracy, lesson by lesson, every finding verified by skeptics, each reviewer returning a coverage record (57 lines for lessons 1–3, 12 for the exam): 43 confirmed (1 blocker, 13 major, 29 minor), 1 rejected. Lesson 1: 13 (1 blocker, 5 major, 7 minor) — the blocker: the lesson said that चय् names the first member of each of four series; it names the first member of each of the five (च ट त क प), and "unaspirated" rests on Whitney §37, not §§34–35; two 1.x quotations restored letter for letter from the page; the rule on quoted forms stated once in §15; a claim about how Volume 3 joined a quoted rule, which grep did not bear out, withdrawn; the key no longer says that a sound-list name cannot be declined. Lesson 2: 8 (4 major, 4 minor) — "as every rule but 1.1.69 reads it" replaces "as most rules read it"; a paraphrase of the Kāśikā no longer stands in quotation marks; the Hindi line on दीर्घ सन्धि is credited to Hindi grammar books without Guru's key; the joined line of §16, turn 9, follows the consonant map. Lesson 3: 15 (2 major, 13 minor) — भवति was not the learner's first verb (चलति was); भिसः स्थान ऐस् is joined, as the chapter's rule on quoted forms requires; the English line of 1.1.49 has the Kāśikā's limit (a genitive whose link is not otherwise fixed); the commentators read "the rules", not "every rule", through the case code, the instrumental of 8.4.40 being the lesson's own exception; 1.3.10 and 1.1.50 carry their padaccheda; the 1.x line of p. 89 was read from the page image and stands as quoted. Lesson 4: 7 (2 major, 5 minor), 1 rejected, applied in one run with Passes B, C and D (the exam's fixes are in the row below that covers that run). | fixed; pass |
| B | Policy and load (14 confirmed: 1 blocker, 7 major, 6 minor; none rejected; coverage record 22 lines), applied in one run with the exam's Pass A and Passes C and D. The blocker: lesson 1's key to exercise 6 (4) printed अइउणित्यस्यान्त्यो …, a seam the chapter does not teach — by 8.3.32 a final ण् after a short vowel doubles before a vowel; the item now follows §16: अइउण्। तस्यान्त्यो वर्णो णकारः। Among the majors: lesson 1's class plan could not hold what was put in it, so exercise 2 went to homework (self-study 43 → 45 minutes); two reel lines claimed more than the lessons teach. | fixed; pass |
| C, first round | Citations (2 confirmed: 2 major; 1 rejected; coverage record 19 lines): two statements rested on a book that could not be opened under the session's network policy (Cardona 1997), and no search result quoting the book confirmed them — the sentence that the authorship and transmission of the fourteen sūtras are matters of scholarly discussion (lesson 1 §4, reprinted in lesson 4 §4), and the clause dating the teachers Pāṇini names "before him or of his time" (lesson 1 §17, now "other teachers of grammar"). Both are cut. Pāṇini's own date kept its key and its hedge (reworded at the second round). | fixed; pass |
| D | Coherence (12 confirmed: 4 major, 8 minor; none rejected; coverage record 17 lines): lesson 1's exercise 6 (3) asked for a word that was only a labelled preview (लोपः) — it now asks "ṇ is a marker" (णकार इत्।); the chapter frame promises only the fifteen pratyāhāra readings the lessons open; the volume frame gains "Chapter 1, as delivered"; GLOSSARY gains the chapter's eleven terms (माहेश्वराणि सूत्राणि, इत्, प्रत्याहारः, उपदेशः, सवर्णः, तपरः, उदित्, the case code, आदेशः, यथासंख्यम्, अन्तरतमः) and updated rows; plan §7.6 gains three rows; the Hindi term is सन्धि, as the GLOSSARY has it; the benediction's IAST has "." for the daṇḍas, as Volume 3 printed it. | fixed; pass |
| A (exam), B, C, D in one run | Also found in this run, each with the passes that found it (a point found by more than one pass was fixed once): the Kāśikā's count of the pratyāhāras (41, by its own list) was marked "never assessed" in lesson 1 and scored in the exam's quiz — it is now ✓, asked only in the frame "According to the Kāśikā" (A, B); a name ending in ण् is kept away from a following vowel in every course-written line of the chapter — alone before a daṇḍa, or in a compound: इण्प्रत्याहारे — and the Laghusiddhāntakaumudī's printed यथाणिति is reported, not copied (A, B, D); the exam's pre-sitting text worked out one of its own task items, task D (4), and no longer does (B); task D's marks no longer require D-tier sūtra numbers in a closed-book sitting (B); a vṛddhi join is worked in lesson 4 §13, मम + ओष्ठौ → ममौष्ठौ, so that no exam derivation has a shape that no lesson worked (B); "as most rules read it" became "as every rule but 1.1.69 reads it" in every copy, the Station 0 line for v4.c02.l02 included (B, D); the retake set of task B, where झल् and हल् replace अट् and खर्, uses only pratyāhāras the lessons opened (D); tasks A and B are credited to lessons 1–2 (A, B, D); the wrong options of the exam's Q10 are figures of the chapter's own chain (B, D); the exam counts lesson 1's three 1.x errors as lesson 1 does and prints "the seven Volume 3 vowel sūtras" (A); the frame of §8 Step 5 is filled on a sheet of the learner's own before the sitting, because the booklet is not handed out before it (A). | fixed |
| C, second round | Citations again (2026-11-13), on the chapter as reviewed and verified, with the whole checklist (the sūtras by script, the fourteen sūtras, every commentary line letter for letter, 8.3.32, Whitney, the HISTORY callouts clause by clause, the legend, the dictionaries, the Hindi statements, the 1.x pages, the learning-science keys, the registers); coverage record 30 lines. 10 confirmed (2 major, 8 minor), none rejected; 37 fixes applied. The majors: (1) Pāṇini's date was printed "around the 4th century BCE on the usual scholarly estimate" under the key cardona1997; no quotation of the book says so, and a later publication (M. A. Dhaky's article in the Mehendale Festschrift) quotes it as saying that the evidence precludes a date later than the early fourth century B.C. — the callout now reads "Pāṇini's Aṣṭādhyāyī is placed around the 4th century BCE or earlier; estimates vary. According to Cardona, the evidence allows no date later than the early 4th century BCE [REF:cardona1997]" (search-confirmed; page not opened), and the REFERENCES entry for cardona1997 says what rests on what; (2) lesson 2 cited the Kāśikā for the limit in its English line of 1.1.69 ("unless it is something the rule introduces"); the Kāśikā's gloss excepts an affix, and the wider reading is the Laghusiddhāntakaumudī's (*avidhīyamānaḥ*), now cited beside it. The minors: four Apte quotations and one Whitney quotation restored to the source's own letters; प्रत्याहारः is "drawing together" in neither dictionary (first sense "drawing back"); two locators added (Whitney §32 and §37; the Kāśikā under 1.1.9); a Kāśikā example under 1.1.49 quoted whole; the key kachru2006 moved to the Hindi facts it supports; three e-text corrections added to the chapter's list; the Kāśikā on लण् speaks of the nasal अ of ल, not of a nasal ल. | fixed |
| C, third round | Citations a third time (2026-11-13), on the chapter after the second round's fixes, with most of its effort on what the second round's coverage showed was opened least (quotations letter for letter; each sūtra's English line against the Kāśikā's own paraphrase; statements about what another lesson says): 4 confirmed (1 major, 3 minor), none rejected; coverage record 25 lines. The major: lesson 2 §17 said that ऋ's long ॠ "is in no word you own" — v3.c02.l04 taught and drilled पितॄन् and मातॄः (✓ in its table T5). The minors: the volume frame listed पठ्यते among the forms the learner has used since Volumes 1–3 (no lesson of those volumes prints it); lesson 1 said the pratyāhāra names are "not in any dictionary" (Apte enters अच्; Monier-Williams enters ac, yaṇ and hal); lesson 3's English line of 1.3.10 speaks of replaced items and results, which is the Laghusiddhāntakaumudī's use of the rule — the Kāśikā's gloss is general. | ✅ 6 fixes applied with the release: §17 gives ॠ in पितॄन् as its example; the volume frame and the plan's §1.1 name उच्यते; lesson 1 says the names "are not ordinary words of the language"; 1.3.10's line is cited to the Laghusiddhāntakaumudī beside the Kāśikā (lesson 3 and the fact base). The editor searched the chapter's files for restatements of each point. Because this round still found a major, a fourth round follows the release; what it finds is recorded as errata to the chapter. |

Totals: the four passes confirmed 71 findings (2 blockers, 26 major, 43 minor) and rejected 2.
193 fixes applied (91 for lessons 1–3 after their Pass A, commit 79fd954; 102 for the exam's
Pass A with Passes B, C and D, applied in one run, commit b25c732), 9 found already made, 10
duplicates between passes. In three places two passes had fixed the same lines in different
words and the editor kept one wording: lesson 1's exercise 6 (4) and its prompt; the paragraph
on quoted forms in lesson 1 §15 with its teacher note; the fact base's retake set of task B.
The second citation round confirmed 10 more findings (2 major, 8 minor), with 37 fixes applied
(commit f66331a); they are not counted in the totals of the four passes.

The editor's corrections outside the passes: after the review, the options of twelve quiz items
in the four lessons were re-ordered so that the correct answers are spread over the letters
(commit 1c992af; keys l01 1c 2c 3b 4d 5a 6c 7b 8a 9d 10b · l02 1b 2a 3d 4a 5c 6c 7b 8d 9b 10a ·
l03 1c 2d 3b 4a 5c 6b 7a 8d 9b 10c · l04 1c 2d 3b 4a 5c 6b 7d 8b 9a 10c), checked by
scripts/quizcheck.py and by an independent reader, and re-solved by the post-fix verifiers; the
fact base records it (its §7, deviation 15) and keeps its quiz listings in the drafting order.
This was the start of the course-wide re-ordering recorded below under "Quiz keys spread over
the option letters". The second citation round's fixes were checked by the editor by a search
of the four lessons, chapter.md, the volume frame, the fact base, the plan and GLOSSARY.md for
every restatement of each corrected point (no separate verifier run); the plan's §7.6 gained
one row.

Post-fix verification: nine files (the four lessons, chapter.md, the fact base,
curriculum/volume-4/volume.md, GLOSSARY.md and research/notes/vol4-plan.md) were re-read in
four runs against the commits before the review fixes — acccef3 for lessons 1–3; 00caada for
the fact base and chapter.md; f3e98a1 for lesson 4, the volume frame, GLOSSARY.md and the plan
— with every claimed leftover challenged. A first attempt on 2026-11-10 was cut off by a usage
limit after it had passed the volume frame and found three notes in parentheses directly after
a Devanagari word (chapter.md and two new GLOSSARY rows; fixed in commit 2f510ca). The run was
resumed on 2026-11-13 from the verifiers' saved first stage, with one challenger per file: 72
leftovers were claimed and none refuted; 52 distinct fixes were applied, 13 were duplicates
between verifiers and 7 were already in place (commit cb119a5). All 52 were rated minor by the
verifier whose fix was applied; one of them, the line on अट् in the draft of v4.c02.l03, was
rated major by a second verifier: the draft told the learner that अट् is a pratyāhāra owned
from Chapter 1, which opens no अट्. By file: lesson 1: 5, lesson 2: 4, lesson 3: 2, lesson 4:
4, chapter.md: 2, the fact base: 25, the plan: 5, volume.md: 1, GLOSSARY.md: 1, the Chapter 2
fact base: 1, the draft of v4.c02.l03: 1, and one shipped lesson, v3.c04.l04 §15, where भवति is
"one of the course's first verbs", not "the course's first verb" — an erratum, with its JSON
export, recorded below (2026-11-13). Most leftovers were restatements in the fact base and the
plan of things the review had corrected only in the lessons (30 of the 52 fixes were made in
those two files): among them the self-study minutes (45 · 40 · 45 · 40), the Kāśikā correction
at line 1740, "the rules", not "every rule", read through the case code, the teachers Pāṇini
names without a date, and the seven Volume 3 vowel sūtras. The plan's §7.6 gained in this run
the row that records Pass C's two cuts.

Status change: v4.c01 chapter frame and lessons 01–04 `draft` → `reviewed`. The Volume 4 frame
(curriculum/volume-4/volume.md) stays `draft` until the volume's last chapter ships; its text
states what Chapter 1 delivered, as the fact base's §8 (c) says it must when the chapter
ships. Volume 4 so far: 4 lessons, 13 ledger-new words, 521 readable words (508 → 521); of the
canonical exits 521 · 537 · 565 · 591 · 617 · 627 the first is reached. The course has 95
reviewed lessons (91 in Volumes 1–3, 4 in Volume 4).

Decisions recorded with this chapter: a name ending in ण् after a short vowel is never set
before a vowel in a course-written joined line (8.3.32), and a printed form that does not show
the doubling is reported, not copied; an item that is scored must be ✓ in the lesson's ledger,
and an item asked only "According to X" is ✓ in that frame; the text a learner reads before a
sitting never works out an item of the sitting; an exam derivation has a shape that a lesson
worked; a retake set uses only what the lessons opened; a D-tier sūtra is never asked by number
in a closed-book task; a chapter frame promises only what its lessons open in learner text;
"most" gives way to the exact claim wherever one exists; a statement that rests on a source
that could not be opened, and that no search result quoting the source confirms, does not
print, whoever is cited for it (the evidence rule); the correct answers of a quiz are spread
over the option letters (STYLE_GUIDE §5, scripts/quizcheck.py); when passes are applied
together, colliding fixes are compared and one wording is kept; a post-fix verification may be
resumed from its saved first stage, and its challenges may be run one per file. The printing
rules among them are entered in STYLE_GUIDE §3.1.

The editor's nine decisions on the fact base (its §7), 2026-11-10: (1) the Station 0 chain
stands as the plan's amended §4.0.5 states it; the three arriving items follow v3.c06.l04 §20
and v3.c06.l05 §20 as those lessons ship, and Pass D of both chapters re-diffs them; (2) Pass C
decides the authorship sentence of lesson 1's HISTORY callout under the evidence rule — outcome
at Pass C: it could not be confirmed, so the callout ends at "for the sake of the pratyāhāras"
and keeps [REF:maheshvarasutras] and [REF:kashika]; (3) the Laghusiddhāntakaumudī's examples
under 6.1.101, which the e-text prints with their vowels exchanged, are not printed, and join
the spelling list only if a later chapter prints them; (4) Volume 1's telling of the legend is
reworded, as an erratum to v1.c01.l02 §4 (recorded below); (5) the fourth 1.x line of p. 96
stays in the Teacher Notes of lessons 1–2; (6) the exam's minutes — A 6, B 7, C 10, D 12, E 8,
with 2 minutes of instructions inside the 45 — are accepted; (7) the GLOSSARY rows and updates
are proposed as exact fixes by Pass D and added when the chapter is reviewed; (8) no new
REFERENCES key; (9) the class plans of lessons 1–3 are re-timed from the exercises placed in
them, and §16 is not read in class; self-study minutes 45 · 40 · 45 · 40 after Pass B moved
lesson 1's exercise 2 to homework (first set 43 · 40 · 45 · 40).

## Chapter v4.c02 — research verdicts (2026-11-10)

Fact base: research/notes/vol4-ch2-inside-the-ashtadhyayi.md, written from the Volume 4 plan (§4.2
and the sections its header names) and from sources opened locally — the Aṣṭādhyāyī data file
(72 sūtra numbers looked up by script, with their padaccheda, anuvṛtti and adhikāra fields), the
GRETIL e-texts of the Kāśikā, the Laghusiddhāntakaumudī and the Mahābhāṣya (its header, the
Paspaśāhnika and the line that names Kātyāyana), Whitney, Apte, Monier-Williams, the Hitopadeśa
e-text, the entry ledger, and pp. 73–74, 89 and 97–99 of the 1.x book, read from page images
where the text layer garbles Devanagari — and checked before drafting by three checkers (forms,
facts, contract), every finding challenged: 32 findings confirmed (1 blocker, 8 major, 23 minor),
5 rejected; 44 fixes applied, 1 found already made, 16 duplicates between checkers (commit
127a6a6). The blocker: the Hindi parallel credited the ण of रामायण and प्रमाण to 8.4.1–2 — other
rules make them (8.4.3; 8.4.29), and the examples are now words the chapter's own rules explain
(कारण, हरण, मरण; भविष्य). The editor's eleven decisions after the verification are in its §7;
its §7 also lists 15 deviations from the plan and the eleven corrections entered in the plan's
§7.6. (Recorded under 0.19.0 in CHANGELOG.md.)

The evidence rule recorded above applies as it did to v4.c01: a reading, a quotation, a verse
number or a locus prints only from a text the project opened itself; bibliographic data may rest
on search results that quote a title page, a library catalogue or the publisher's page; a hedged
statement of scholarship may rest on search results that quote the source's own page, is
attributed in the text and is marked here "search-confirmed; page not opened"; anything else does
not print. No printed edition of the Kāśikā, the Laghusiddhāntakaumudī or the Mahābhāṣya could be
opened, so every commentary quotation stands under the source line "text of the GRETIL e-text"
and nothing more, and two readings of the Kāśikā e-text that look like slips, but could not be
checked against a printed edition, are corrected only in Teacher Notes and marked probable
(table below).

| Claim | Source checked | Verdict | Lands in |
|---|---|---|---|
| The status marks, one wording everywhere (✓ productive, ◐ recognition, ○ display); the tiers Q, B and D and, first in this chapter, K — a reference card, looked up and never assessed (1.2.45 and 1.1.43 in lesson 1, 1.1.51 in lesson 2); no R; a D sūtra never recalled by number; no objective, exercise, quiz item, Station 0 key or exam task demands or scores a ◐ item | STYLE_GUIDE §8; plan §1.1 principle 9, §1.4.1; fact base row 0.1 | ✅ policy; corrected at review: D-tier sūtras were asked by number in closed-book items (lesson 3's quiz and exercise keys, the Station 0 keys of lessons 1–3, the S0-de booking) — a D-tier sūtra may now be named by its gist in place of its number, and the Chapter 3 fact base's S0-df and S0-dg follow; a K card's term, prātipadika, stood as a wrong option in l01 Q4 and l04 Q1 and no longer does | all |
| The printing: every course-written line joined, with its pause form beneath; a sūtra printed as the data file has it, its tier after it in square brackets; a parenthesis directly after a Devanagari word holds that word's IAST and nothing else; a derivation a four-column table that shows its seams and ends on the joined word, in bold, a later lesson's step printed as one marked line | STYLE_GUIDE §3.1; fact base rows 0.2 and 0.20; the Volume 3 Chapter 4 fact base, tables 0.A–0.C (the seams) | ✅ productive seams only, no ◐ seam; corrected at review: notes that stood in a parenthesis directly after a Devanagari word moved into square brackets or after a dash, in lessons 1–3 and the chapter frame | all |
| Every sūtra number and text in the four lessons and the two frames; the padaccheda case labels; every bracket line | the data file (`corp/ashd/sutraani/data.txt`), by script: its text, `pc`, `an` and `ad` fields; at Pass C's second round 113 numbers, all in the file | ✅ at both rounds of Pass C: every text equal to the file's, every bracket line equal to the `an` and `ad` fields with only the exception labels (7.3.103's carried words printed in another order than the file's, as its Teacher Notes say); corrected at review: the English line of 3.4.99 नित्यं ङितः read the genitive ङितः as an ablative — it is "of a ṅ-marked l-affix"; the heading 8.3.55 was given "[in place of स्]", which it does not contain (the स् comes from 8.3.56); 8.3.57's सः labelled as carried and not used by the heading | all |
| The word anatomy: a form is a base and an affix, the affix after the base (3.1.1–2, headings according to the Kāśikā), its markers dropped (1.3.2, 1.3.3, 1.3.9); the ending-marker line, which says which sounds of a case ending are markers and which are kept; the nasality of सुँ declared by the tradition and not shown in the printed rule; *sup* a pratyāhāra of the twenty-one endings of 4.1.2 | [REF:ashtadhyayi 3.1.1]; [REF:kashika 3.1.1]; [REF:kashika 3.1.2]; [REF:kashika 1.3.2] (*pratijñānunāsikyāḥ*); [REF:kashika 1.3.4]; the Kāśikā under 4.1.2 (lines 25867–25868); [REF:kashika 1.4.13]; [REF:kashika 1.2.45]; the data file's padaccheda of 4.1.2 (21 items); [REF:whitney1889 §421] | ✅ corrected at review and at the post-fix verification: the ending-marker line names the इँ of ङसिँ and the ट् of औट् among the markers, wherever the line is stated; 1.3.4 and 1.3.7 stay in Teacher Notes, and 1.3.8 is a labelled preview | l01, l04 |
| aṅga, pada and bha: aṅga before every affix (1.4.13); before the case endings pada (1.4.17) or bha (1.4.18), an exception to 1.4.17 according to the Kāśikā; neither before the five strong endings, which 1.1.43, a K card, calls sarvanāmasthāna | [REF:ashtadhyayi 1.4.13]; [REF:ashtadhyayi 1.4.17]; [REF:ashtadhyayi 1.4.18]; [REF:kashika 1.4.18] (line 5674); [REF:laghukaumudi on 1.4.17] (line 619); [REF:ashtadhyayi 1.1.43]; [REF:kashika 1.1.43] (its examples are the strong cells of राजन्) | ✅ the e-text has no comment under 1.4.17 (lines 5661–5666 hold only the heading), so its English line follows the Kāśikā under 1.4.18 and the Laghusiddhāntakaumudī; corrected at review (major): sarvanāmasthāna names the five endings, not the base, and aṅga is no third state beside pada and bha — in lesson 1, the Hindi of its objective 2, its reply to the 1.x card, the fact base, the chapter frame's goal and the plan (§7.6) | l01, l04 |
| The राजन् paradigm, cell by cell, with the name of the base before each ending; three cells derived or read in lesson 1, the rest display until c05.l03 | [REF:whitney1889 §421] (and §421b); [REF:whitney1889 §424] (every cell, the local e-text, lines 4303–4490); the Kāśikā's examples under 1.1.43, 8.2.7 and 6.4.134 | ✅ Whitney's strong, middle and weakest cases are the tradition's strong, pada and bha for a masculine — FACT beside TRADITION, both printed; Whitney's final -स् printed as the visarga, as Volume 3 did | l01 |
| The three operations: substitute, with what it replaces in the genitive (1.1.49); augment, placed by its own marker (1.1.46); deletion (1.1.60); 6.1.84, one substitute in place of two, a heading | [REF:ashtadhyayi 1.1.46]; [REF:kashika 1.1.46]; [REF:ashtadhyayi 1.1.60]; [REF:kashika 1.1.60]; [REF:ashtadhyayi 6.1.84]; [REF:kashika 6.1.84]; fact base row 0.26 ("many", never "all") | ✅ corrected at review (major): "every sūtra does one of three things", the 1.x card's overclaim, became "many of the rules you read do one of three things to a form"; not every rule does one of them — a definition gives a name, a heading stands over other rules; the volume frame sets each operation beside its own sūtra (post-fix verification) | l02, l04 |
| guṇa and vṛddhi defined: by 1.1.2 अ ए ओ are guṇa and by 1.1.1 आ ऐ औ are vṛddhi, put in place of an इक् vowel when a rule names them without saying what they replace (1.1.3); the nearest by 1.1.50; अर्, आर् by 1.1.51, a K card | [REF:ashtadhyayi 1.1.1]; [REF:kashika 1.1.1]; [REF:kashika 1.1.2]; [REF:kashika 1.1.3] (line 342; its own example is 7.3.84, *nayati*); [REF:kashika 1.1.51]; [REF:whitney1889 §235] (the e-text prints "255"); [REF:whitney1889 §236] | ✅ corrected at review (major): the vṛddhi of अ is आ, where the note under the table said nothing changes (Whitney §236); 1.1.3 was said to serve only a rule with no genitive, against the Kāśikā's own example, 7.3.84 — it serves a rule whose genitive names no vowel to replace; 1.1.70's second reading glossed the right way round; at Pass C's first round the Kāśikā line on 1.1.3 gained the listed correction *ārdhadhātukayoḥ* (line 343); at the post-fix verification the GLOSSARY rows गुणः and वृद्धिः gained 1.1.3's condition | l02, l04 |
| The derivations of lesson 1: राम + सुँ → रामः by 8.2.66 and 8.3.15, with 1.4.14; फलम् by 7.1.24 and 6.1.107; राजभिः by 8.2.7; राज्ञा by 6.4.134 and then 8.4.40; नमः by 2.4.82 | the Kāśikā under each rule (the fact base's table 0.E); [REF:laghukaumudi on 2.4.82]; plan §1.4.2 | ✅ every step re-derived; corrected at review (major): the Kāśikā's *dīrghatvaṃ prāpnoti* under 7.1.24 was explained by 6.1.102, which needs a following vowel — it is 7.3.102 सुपि च; "a khar sound" stood five times and was never opened — lesson 1 now opens खर् from the fourteen sūtras, the voiceless consonants | l01, l04 |
| The नमस्ते thread concluded: the ending after the indeclinable नमस् deleted by 2.4.82, the word still a pada (1.1.62, Teacher Notes), its स् → रुँ → visarga; before ते the visarga replaced by स् by 8.3.34 | [REF:ashtadhyayi 2.4.82]; [REF:kashika 2.4.82]; [REF:laghukaumudi on 2.4.82]; [REF:ashtadhyayi 8.3.34]; Whitney §170b, quoted in lesson 1's Teacher Notes | ✅ corrected at review (major, Passes A, B and D) and at Pass C's second round: that the स् of नमस्ते is a substitute for the visarga is Pāṇini's derivation, TRADITION; Whitney's account keeps the stem's स् before त् — every statement of it, in the lessons, the chapter frame, the volume frame, the fact base and the plan, is now attributed | l01, l04 |
| अगच्छत् derived as all three operations: ल् replaced by तिप् by 3.4.78, a preview; the इ of ति dropped by 3.4.100, with ङितः carried from 3.4.99 and लोपः from 3.4.97; the augment अट् put at the beginning by 6.4.71 and 1.1.46; ऐच्छत् read; the guṇa inside गुरवे by 7.3.111, Teacher Notes | [REF:kashika 3.4.100] (*parasmaipadeṣu ity eva*); [REF:kashika 6.4.71]; [REF:whitney1889 §585]; [REF:whitney1889 §586]; [REF:whitney1889 §336] | ✅ the data file's `an` of 3.4.100 lacks परस्मैपदेषु, which the Kāśikā carries (plan §7.6); Pass C's first round opened Whitney §§585–586 and added a FACT line on the augment under derivation (b), as the editor's decision 5 provided | l02 |
| anuvṛtti and adhikāra: words of earlier sūtras carried down; 6.4.1 अङ्गस्य a heading to the end of Book 7; 8.3.55 and 8.3.57 headings over the ṣ rules; the bracket line under every sūtra from lesson 3 on | [REF:monierwilliams1899 s.v. anuvṛtti]; [REF:kashika 6.4.1]; [REF:kashika 8.3.55] (line 81489); [REF:kashika 8.3.57]; [REF:kashika 8.3.59] (*mūrdhanyaḥ iti vartate, sa iti ca*); the data file's `an` and `ad` fields; plan §1.4.3 | ✅ corrected at review: the heading 8.3.55 contains no स् [major]; "rules stand in groups and lend their words" said as the tradition's reading, attributed; अट् and शर् opened in lesson 3 itself, from the fourteen sūtras | l03, l04 |
| ṇatva: after र् or ष् — and ऋ, by the vārttika the Kāśikā cites — न् becomes ण् in one word (8.4.1); even across अट् sounds, the k-row, the p-row, आङ् and num (8.4.2); not at the end of a word (8.4.37, with the न "not" carried from 8.4.34) | [REF:ashtadhyayi 8.4.1]; [REF:kashika 8.4.1] (the vārttika, line 82815); [REF:kashika 8.4.2]; [REF:kashika 8.4.37]; [REF:laghukaumudi on 8.4.2]; [REF:laghukaumudi on 8.4.37]; [REF:whitney1889 §189] | ✅ corrected at review (major): 8.4.2 has the न of नुम् — what it lacks is a word for the न that changes (lesson 3, lesson 4, the reel); at Pass C's first round the Laghusiddhāntakaumudī is cited under 8.4.2 and 8.4.37 for what it says there (lines 541, 544) | l03, l04 |
| ṣatva: a स् that is a substitute or belongs to an affix becomes ष् after an इण् sound or the k-row, not at the end of a word (8.3.59 under 8.3.55 and 8.3.57, with सः from 8.3.56); the ष of करोषि and शृणोषि belongs to the ending, not to the root | [REF:ashtadhyayi 8.3.59]; [REF:kashika 8.3.59]; [REF:kashika 8.3.57] (*vākṣu*, line 81530); [REF:whitney1889 §180]; the decision recorded above at the error sweep of 2026-11-10: no lesson ties this ष to the root कृ | ✅ corrected at review (major): झल् in 7.3.103 restated with its ह; the stem करो- given and pointed to v4.c03.l03 | l03, l04 |
| The 1.x errors corrected in the open, each quoted from the page image: p. 73 (IR-016), p. 89 (IR-021 and the rest of the card), p. 98 (the rājan card) | `Sanskritam-Curriculum.pdf` pp. 73, 74, 89 and 98, rendered as images and read at both rounds of Pass C | ✅ every quotation verbatim; corrected at review: words that are not on the page no longer stand in quotation marks as its words (lesson 2 §12, lesson 3 §12); the p. 89 lopa example is रामस् + अहम्, not the plan's अपि, as the fact base's deviation 3 records | l01–l04 |
| The grammarians' line, instalments 4–6: Kātyāyana's vārttikas and Patañjali's Mahābhāṣya (HISTORY, hedged and keyed); the Paspaśāhnika's line on the purposes of grammar and its sentence on deletion, augment and the change of sounds (TRADITION, display, asked only "According to Patañjali"); Varadarāja's Laghusiddhāntakaumudī at the declension of राम | `pmbhassu.htm` line 40 (the header: "BOLD for Kātyāyana's Vārttikas"), lines 144–147 (not bold; KA_I,1.14-2.2), line 24006 (bold: *bhagavān kātyaḥ*); [REF:mahabhashya]; `varlghku.htm` lines 541, 544 and 547 | ✅ corrected at Pass C, first round (major): [REF:cardona1997] removed from the HISTORY callout — the book was not opened, and no search result quotes it on the vārttikas or the Mahābhāṣya (table below); the date is the key's own (search-confirmed; table below); no "over two thousand years", no "long", no date for Kātyāyana; corrected at review: the Mahābhāṣya is not said to open with its question; the instalments are numbered 4–6, after Chapter 1's three; the e-text correction *proyojanam* → *prayojanam* is listed | l01, l02, l03 |
| Commentary lines: two Mahābhāṣya lines quoted in learner text (lesson 1 §17, lesson 2 §17), and statements of what a commentary says, attributed; every quoted Kāśikā and Laghusiddhāntakaumudī line in Teacher Notes until Chapter 6, under the source line "text of the GRETIL e-text" | `jvkasipu.htm` (every range of the fact base's K1–K40), `varlghku.htm` and `pmbhassu.htm`, by line, at both rounds of Pass C (by script at the second) | ✅ every quotation letter for letter, with only the listed corrections; corrected at review: a correction "by sense" withdrawn, the line printed as the e-text has it; *uttareṣām* as the e-text writes it; at Pass C's first round one unlisted slip (line 343) corrected and listed; at its second round the Kāśikā on 7.1.14 (lines 67259–67265) quoted and cited for the retake's E′ | l01–l04 |
| Registers: what the language does is FACT, with Whitney; what Pāṇini's rules say, and every derivation, is TRADITION, attributed and asked only in that frame; the dates are HISTORY, keyed and hedged; no SYMBOL content | STYLE_GUIDE §4; fact base row 0.22 | ✅ corrected at review (Pass B, major): TRADITION was scored without its frame in seven exercises and three exam tasks, and is now asked "according to Pāṇini"; at Pass C's first round lesson 4 §4 calls lesson 1 §17 the chapter's one HISTORY callout, not its one dated line: the chapter prints three dates (the Kāśikā, the Mahābhāṣya, the Laghusiddhāntakaumudī), each hedged and keyed | all |
| Hindi parallels: गुण and वृद्धि, names of joins in Hindi school grammar and of vowels in Pāṇini (lesson 2); the ण and ष of tatsama words, made by Sanskrit's rules (lesson 3); none for lesson 1 | [REF:guru1952]; [REF:kachru2006], cited bare; the v3.c04 verification recorded above (its decision 7) | ✅ the examples are words the chapter's own rules make (कारण, हरण, मरण; भविष्य), corrected at the fact-base verification (its blocker); corrected at Pass C's second round: [REF:guru1952] stands after the Hindi sentence it supports, not after a sentence about Pāṇini; the parallel for lesson 1 was not confirmed at either round and does not print (table below) | l02, l03 |
| The 16 headwords and the upgrade गुणः against Apte and Monier-Williams; the Hitopadeśa loci of the headword rows; the DCS counts | [REF:apte1890]; [REF:monierwilliams1899]; `hitop_u.htm` lines 139, 370, 418, 1094, 1249, 1346, 1500, 2048; `hitlem.txt` (rājan 227, ātman 73, svāmin 68, kopa 22, bhṛtya 22, kāraṇa 21) | ✅ every gender and every quoted sense agrees, at both rounds of Pass C; the locus of निमित्तम् is Hit 1.158, the plan's being absent from the e-text (the fact base's deviation 11); corrected at Pass C's first round: the counts printed for कोपः and कारणम् carry [REF:dcs] and their method | l01–l03 |
| Ledger 521 → 527 → 532 → 537 → 537 (16 ledger-new; vocabulary_count 6 · 6 · 5 · 0, with गुणः an upgrade row; tools added 13 · 8 · 10 · 0, 43 in the toolbox; cells drilled 3 · 3 · 4 · 0) | STYLE_GUIDE §8 rules 1–23; plan §3; the entry ledger (`ledger-entry-v4c02.tsv`, 959 rows); `work/owned.py` | ✅ none of the 16 owned before; the names अङ्गम्, भम्, प्रातिपदिकम्, सर्वनामस्थानम्, णत्वम्, षत्वम्, every affix name and every sūtra-internal, commentary or derived form never count; corrected at review: छात्रासु, not an owned word, replaced by मालासु; किम् for "why" replaced by the owned किमर्थम्; the asker agrees with its noun, का प्रकृतिः | all |
| Station 0: three items arriving from Chapter 1 (S0-cf, S0-cg, S0-ch); eight booked in the chapter (S0-da … S0-dh), three of them for v4.c03.l01 and v4.c03.l02 | v4.c01.l03 §20 and v4.c01.l04 §20; [REF:cepeda2006]; the Chapter 3 fact base (S0-df, S0-dg, S0-dh) | ✅ extracted by script at both rounds of Pass C: every booking identical in its booking and running lessons; re-diffed on 2026-11-17 against Chapter 1 as reviewed; corrected at review: no key asks a D-tier sūtra by number — it may be named by its gist (the keys of lessons 1–3, S0-cf among them; the Chapter 3 fact base's S0-df and S0-dg), or it is printed with its text on the slip (S0-de, run in lesson 4); no item of the exam's Station 0 is an item of tasks A–E | l01–l04 |
| The Chapter 2 exam: one closed-book 45-minute sitting, 2 of its minutes for instructions; five tasks (A 7, B 6, C 8, D 14, E 8 minutes; 16 + 12 + 12 + 20 + 8 = 68 marks); pass = every task at its pass mark and the §19 quiz at 7/10; the toolbox card of 43 open for tasks C–E; the last step of task E printed for the learner; Station 0 before the sitting and outside it | plan §4.2 (the exam shape); the fact base's deviations 7 and 8 and the editor's decisions 9 and 10; v4.c01.l04 | ✅ corrected at review (majors): the card printed the carried words that task C (3), (5) and (6) score — now only lesson 3's ten rows carry the bracket line lesson 3 prints; the retake sets reused remediation items and worked derivations and are replaced (A′ जलम्, शशकान्, दण्डानाम्; C′ अखादत्, राज्ञा, वनेषु; D′ नृपैः, अग्निषु; E′ the unseen rule 7.1.14, deriving सर्वस्मै); task E's printed last line labelled "last", not numbered 3; a K card's term no longer a wrong option | l04 |
| Pointers to other lessons | each lesson named, opened | ✅ corrected at review (majors): बालिकासु is v3.c02.l02's, not v3.c02.l01's; इण् is v4.c01.l02's, and अट् is opened by lesson 3 itself; the stems करो- and शृणो- are v4.c03.l03's; the cells of वाच् are a c05.l03 card's | l01–l04 |

**Statements that rest on "search-confirmed; page not opened".** Each prints only as the
evidence rule allows; each is to be re-checked against the page when the host can be opened.
This session's network policy refuses archive.org, catalog.hathitrust.org,
www.iranicaonline.org and worldcat.org; en.wikipedia.org and jainqq.org were refused in earlier
rounds; web search worked, at both rounds of Pass C (2026-11-17), whose coverage records give
what was found.

| Statement | What was found, and where | Status | Lands in |
|---|---|---|---|
| Patañjali's Mahābhāṣya: c. 2nd century BCE on the usual estimate | the date of the `mahabhashya` entry of REFERENCES.md; at the first round, search results from Wikipedia's article on the Mahābhāṣya and from encyclopedia.com's article on Pāṇini put Patañjali in the middle or second half of the 2nd century BCE; at the second, the Sanskrit Library's page on its grammatical data gives "150 B.C." for Patañjali's commentary; none of the pages was opened | prints, hedged and keyed [REF:mahabhashya], in the HISTORY callout of lesson 1 §17 | l01 |
| Kātyāyana wrote short notes on Pāṇini's rules, the vārttikas; the Mahābhāṣya discusses Pāṇini's rules and Kātyāyana's notes together | the opened e-text: its header (line 40, "BOLD for Kātyāyana's Vārttikas") and the bold line 24006 (*provāca bhagavān kātyaḥ*); for the description of the Mahābhāṣya, search results — at the first round Britannica's article on Patañjali (the Mahābhāṣya defends Pāṇini against his chief critic), at the second the Sanskrit Library's page ("Kātyāyana's vārttikas … and Patañjali's commentary on both"); the pages were not opened | prints, in the same callout, keyed [REF:mahabhashya]; no date for Kātyāyana and no word of age | l01 |
| Statements on Kātyāyana's vārttikas and the Mahābhāṣya keyed to Cardona 1997 | The book could not be opened. At the first round three searches found only catalogue records and a footnote on a mirror site, no quotation of the book on either point; at the second, a search for Cardona on Kātyāyana or the Mahābhāṣya found only secondary summaries (Wikipedia's article on George Cardona and a mirror of it), with no quotation | withdrawn: the key [REF:cardona1997] is removed from the callout, which stands on [REF:mahabhashya] and the e-text; no sentence of scholarship is added (editor's decision 2) | — |
| The Kāśikā: c. 7th century CE | the date of the `kashika` entry of REFERENCES.md, search-confirmed at the first round; at the second, a search result quoting the preface of *Studies in the Kāśikāvṛtti* (a listing on cambridge.org) gives the 7th century CE as the date "generally believed"; the page was not opened | prints, in the TRADITION callout of lesson 1 §4 | l01 |
| Varadarāja's Laghusiddhāntakaumudī: c. 17th century | the date of the `laghukaumudi` entry of REFERENCES.md; at the first round a manuscript record of the University of Pennsylvania's OPenn ("active 17th century") and a CiNii catalogue record (BB05406535); at the second, Wikipedia's article on Varadarāja, the same CiNii record and the record of Cambridge University Library MS Add. 2514; the pages were not opened | prints, in lesson 3 §17, keyed [REF:laghukaumudi] | l03 |
| The bibliographic data of the keys the chapter cites | `mahabhashya`: Kielhorn's edition, 3 vols, Bombay 1880–85 (a Princeton University Library catalogue record); `guru1952`: a catalogue record of the Center for Research Libraries; `kachru2006`: *Hindi*, London Oriental and African Language Library 12, Benjamins 2006 (Glottolog; the New York Public Library's catalogue); the other keys (`kashika`, `laghukaumudi`, `whitney1889`, `apte1890`, `monierwilliams1899`, `roediger2006`, `cepeda2006`, `nation2013`, `cefr2020`, `dcs`) unchanged since the v4.c01 rounds; no catalogue page was opened | prints, in the entries of REFERENCES.md, unchanged | REFERENCES.md |
| Hindi school grammar sorts the vowel joins under five names, दीर्घ, गुण, वृद्धि, यण्, अयादि | at both rounds, Hindi school and study pages found by search (tiwariacademy.com, leverageedu.com) give the five names; the pages were not opened, and Guru's own page was not opened | prints, in lesson 2 §4, with [REF:guru1952] after this sentence and not after the next, which is about Pāṇini (Pass C, second round) | l02 |
| Hindi takes Sanskrit words whole, in their Sanskrit shapes (tatsama), so the ण of कारण, हरण, मरण and the ष of भविष्य come into Hindi already made | the wording rests on the v3.c04 verification recorded above (✅, its decision 7); at both rounds one search surfaced only bibliographic records of Kachru's book, not its text; the second round found the same account of tatsama words in Wikipedia's article "Tatsama"; the pages were not opened | prints, in lesson 3 §7, with [REF:kachru2006] cited bare, after the Hindi fact | l03 |
| A Hindi parallel for lesson 1: Hindi राजा keeps one form in the oblique singular | two searches at each round: Wikipedia's article on Hindustani declension gives pitā and kartā keeping -ā; a skeleton grammar of the University of Texas lists rājā only as unchanged in the plural; no reference grammar found states the oblique singular | withdrawn: does not print (editor's decision 3) | — |
| The Kāśikā e-text's *upacattām* (line 3495) and *upacāva, upacāma* (line 25494) are slips for *apacatām* and *apacāva, apacāma* | no printed edition could be reached at either round; a search found the text of 1.3.4 on sanskritdocuments.org also reading *upacattām* | probable, edition not opened: corrected only in Teacher Notes, so marked, and listed in the plan's §7.6 (editor's decision 4) | l01, l03 (Teacher Notes) |

## Review-pass findings — v4.c02 (2026-11-13 → 2026-11-17)

| Pass | Finding | Resolution |
|---|---|---|
| A | Accuracy, lesson by lesson, every finding verified by skeptics (a minor finding by one verifier; a major one by three, on the evidence, the domain and the fix, by majority), each reviewer returning a coverage record (68 lines for lessons 1–3, 18 for the exam): 84 confirmed (no blocker, 24 major, 60 minor), 1 rejected. A usage limit cut the run on lessons 1–3 off on 2026-11-13; it was resumed on 2026-11-17, when its majors got their second and third votes. Lesson 1: 25 (5 major, 20 minor) — the Kāśikā's *dīrghatvaṃ prāpnoti* under 7.1.24 is 7.3.102 सुपि च, not 6.1.102, which needs a following vowel; sarvanāmasthāna names the five endings, not the base, and aṅga is no third state beside pada and bha (the lesson, the Hindi of its objective 2, its reply to the 1.x card, the fact base); "a khar sound" stood five times unopened, and खर् is now opened; the asker agrees with its noun, का प्रकृतिः; §12's row on the स् of नमस्ते is framed as Pāṇini's derivation, Whitney's account (§170b) keeping the stem's स्. Among the minors: the ending-marker line names the इँ of ङसिँ and the ट् of औट्; the grammarians' line is numbered from 4; "long", "many languages" and "much of modern India" are cut; the Mahābhāṣya is not said to open with its question. Lesson 2: 19 (3 major, 16 minor), 1 rejected — "every sūtra does one of three things" became "many of the rules you read"; the vṛddhi of अ is आ; 1.1.3 serves a rule whose genitive names no vowel to replace, as the Kāśikā's own example, 7.3.84, shows. The rejected finding asked to move a sentence-final किम् of a yes/no question to the front; the verifier found it a matter of word order, the sentence being Sanskrit as it stands. Lesson 3: 26 (11 major, 15 minor) — the English line of 3.4.99 reads ङितः as the genitive it is; the heading 8.3.55 contains no स्; झल् includes ह; 8.4.2 has the न of नुम्; D-tier sūtras are no longer asked by number in closed-book items (the quiz, the S0-de booking, the keys); किमर्थम् for "why"; छात्रासु replaced by मालासु; the pointers: बालिकासु is v3.c02.l02's, इण् v4.c01.l02's and अट् the lesson's own, the stems करो- and शृणो- v4.c03.l03's, the cells of वाच् a c05.l03 card's. Lesson 4: 14 (5 major, 9 minor), applied in one run with Passes B, C and D (the rows below). | fixed; pass |
| B | Policy and load (18 confirmed: 7 major, 11 minor; none rejected; coverage record 19 lines), applied in one run with the exam's Pass A and Passes C and D. Four of its majors were problems other passes found too (the row "A (exam), B, C, D in one run"); the other three: TRADITION was scored without its frame in seven exercises and three exam tasks, and is now asked "according to Pāṇini"; the स् of नमस्ते was stated as plain fact in five places (lesson 1's key to exercise 5, its real-world task, the video caption, the voice-over and the chapter frame, whose sentence Pass D found too), now attributed; lesson 1's class plan could not hold what was put in it, so its model sentences went to homework (self-study 45 → 48 minutes). Among the minors: a frequency claim about Hindi-medium learners cut; in three quiz items the keyed option was the only one with a sūtra number, and the number now stands in the key; two derive-it-yourself items had their answer printed outside §19; the chapter goal names the sort strong, pada or bha. | fixed; pass |
| C, first round | Citations (6 confirmed: 1 major, 5 minor; none rejected; coverage record 27 lines). The major: lesson 1's HISTORY callout cited [REF:cardona1997] for Kātyāyana's vārttikas and the Mahābhāṣya; the book could not be opened and no search result quotes it on either — the key is removed, and the callout stands on [REF:mahabhashya] and the e-text. The minors: Whitney §§585–586, opened in the local text, give a FACT line on the augment under derivation (b) of lesson 2 §13, as the editor's decision 5 provided; lesson 3 §17 cites the Laghusiddhāntakaumudī under 8.4.2 and 8.4.37 for what it says there; the DCS counts of कोपः and कारणम् carry [REF:dcs] and their method; lesson 4 §4 calls lesson 1 §17 the chapter's one HISTORY callout, not its one dated line; the Kāśikā line on 1.1.3 corrects and lists *ārdhadhātukayoḥ* (line 343). | fixed; pass |
| D | Coherence (18 confirmed: 5 major, 13 minor; none rejected; coverage record 15 lines). One major was rated major by no other pass: lesson 3 used the pratyāhāra शर् in 8.3.59's bracket line and in a key without opening it, which Pass B found as a minor — §8 Step 4 now opens it, श ष स; the other four were problems other passes found too (next row). Among the minors: the chapter frame's grammarians' line names all three instalments; the volume frame gains "Chapter 2, as delivered"; GLOSSARY gains the chapter's ten term rows and three course terms, and six rows are updated; plan §7.6 gains three rows; the three K cards are printed one way; lesson 1's §3 names v4.c01.l03, not "lesson 3"; the key to lesson 1's Station 0 item 2 says what the last line of देवैः needs; the Chapter 3 fact base's key to S0-df lets D-tier rules be named by gist; the fact base's header no longer says that Chapter 1 is not on disk as lessons. | fixed; pass |
| A (exam), B, C, D in one run | Ten problems were each found by two or three passes, and the editor kept one fix for each (the merge is recorded finding by finding): the exam's toolbox card printed the carried words that task C (3), (5) and (6) score — now only lesson 3's ten rows carry the bracket line lesson 3 prints (A, B, D); the retake sets reused items of the remediation exercises and worked derivations — one fresh set: A′ जलम्, शशकान्, दण्डानाम्; C′ अखादत्, राज्ञा, वनेषु; D′ नृपैः, अग्निषु; E′ an unseen rule, 7.1.14, with सर्वस्मै derived (A, B, D); the printed last line of task E was numbered 3, a step only one accepted route reaches — now labelled "last" (A, B, D); a K card's term, prātipadika, stood as a wrong option in l01 Q4 and l04 Q1 — the options are now "aṅga only" and "pratyaya" (A, B, D); the stems शृणो- and करो- point to v4.c03.l03 (A, B, D); a stale note on the Kāśikā's *uttareṣām* removed (A, B, D); the exam's §12 row 1 names अम्, as its own pointer does (A, B, D); the toolbox card's Hindi name is plain Hindi (A, B); the chapter frame's sentence on नमस्ते is attributed to Pāṇini's derivation (B, D); शर् is opened once, in lesson 3 §8 Step 4 (B, D). The 92 fixes the other findings proposed for these problems were not applied, and four fixes were rewritten by the editor to agree with the fix kept. | fixed |
| C, second round | Citations again (2026-11-17), on the chapter as reviewed, with the whole checklist (the sūtras, bracket lines and commentary lines by script, the Paspaśāhnika lines, the HISTORY callout clause by clause, Whitney, the 1.x page images, the headwords and loci, the Hindi statements, the Station 0 wording, the exam guard, the counts) and the text no round had seen (the retake sets with 7.1.14, the toolbox card, शर्, the new GLOSSARY rows, the attributions of नमस्ते); round one's six fixes re-checked; coverage record 29 lines. 3 confirmed, all minor, none rejected; 12 fixes applied (commit d65f457): the Kāśikā on 7.1.14 (lines 67259–67265) quoted and cited for the retake's E′; [REF:guru1952] moved to the Hindi sentence it supports, off a sentence about Pāṇini; two more sentences on the स् of नमस्ते, in lesson 1 §8 Step 5 and under derivation (d) of its §13, framed as Pāṇini's derivation, with their copies in the fact base and the plan. | ✅ no blocker or major finding: the citations rounds for this chapter end here (plan §7.6: a round is repeated until one returns no blocker or major finding). |

Totals: the four passes confirmed 126 findings (no blocker, 37 major, 89 minor) and rejected 1.
364 fixes applied (188 for lessons 1–3 after their Pass A, commit db1e9da, 2026-11-17; 176 for
the exam's Pass A with Passes B, C and D, applied in one run, commit ad12f0e, 2026-11-17), 2
found already made; for the ten problems found by more than one pass one fix was kept, and the
other 92 fixes proposed for them were not applied. Coverage records: 68 lines (Pass A, lessons
1–3), 37 (Pass A on the exam and Pass B), 42 (Passes C and D). The second citation round
confirmed 3 more findings, all minor, with 12 fixes applied (commit d65f457); they are not
counted in the totals of the four passes.

The editor's corrections outside the passes: the merge of the second set — one fix kept for each
of the ten problems found by more than one pass, and four fixes rewritten to agree with the fix
kept — and the GLOSSARY row "toolbox card" aligned with it.

Post-fix verification: ten files (the four lessons, chapter.md, the fact base,
curriculum/volume-4/volume.md, GLOSSARY.md, research/notes/vol4-plan.md, and the Station 0 rows
S0-df and S0-dg of the Chapter 3 fact base, which this review changed) were re-read in four runs
against the commits before the review fixes — 8466b2b for lessons 1–3; 127a6a6 for the fact
base and chapter.md; e9982e6 for lesson 4, the volume frame, GLOSSARY.md and the plan; for the
two Chapter 3 rows, the commit before the review changed them — with one verifier and one
challenger per file, every claimed leftover challenged: 43 follow-ups confirmed, all minor, and 1
claimed defect refuted (that S0-df still asked the D-tier headings 8.3.55 and 8.3.57 by number:
its own clause already lets no D-tier sūtra be asked by number, and its bracket lines are
checked, not scored). 41 fixes were applied, and 2 were the same change found in two runs and
applied once (commit d65f457). By file of the fix: lesson 1: 4, lesson 2: 2, lesson 3: 2, lesson
4: 1, chapter.md: 4, the fact base: 19, volume.md: 2, GLOSSARY.md: 4, the plan: 2, the Chapter 3
fact base: 1. They bring restatements into line with the fixed lessons: the ट् of औट् named as a
marker wherever the marker line is stated; the strong endings setting off their own rule; शर्
among lesson 3's labels; the volume frame's three operations each beside its own sūtra, and its
benediction line naming the ण of भद्राणि and the ः of निरामयाः; the fact base's pointers,
homework lines and Pass C checklist; 1.1.3's condition in the GLOSSARY rows गुणः and वृद्धिः, the
Hindi of the row आगमः in Pāṇini's sense, and the toolbox card's Hindi name; the plan's row on the
names of the base widened to every place in the plan that gave sarvanāmasthāna as a name of the
base, and its retake rule given its one exception, a closed set too small for it (task B′); and
7.1.9 named by its gist in S0-dg.

Status change: v4.c02 chapter frame and lessons 01–04 `draft` → `reviewed`. The Volume 4 frame
(curriculum/volume-4/volume.md) stays `draft` until the volume's last chapter ships; its text
states what Chapter 2 delivered, as the fact base's §8 (c) says it must when the chapter ships,
with the names of the base as the lessons now print them. Volume 4 so far: 8 lessons, 29
ledger-new words, 537 readable words (508 → 537); of the canonical exits 521 · 537 · 565 · 591 ·
617 · 627 the first two are reached. The course has 99 reviewed lessons (91 in Volumes 1–3, 8 in
Volume 4).

Decisions recorded with this chapter: a retake item is never an item of the remediation exercise
its task sends the learner to, unless the closed set both draw on is too small for that (task B:
five of B′'s six endings of राजन् are among the twelve that lesson 1's exercise 3, its
remediation, sorts), and never a derivation a lesson prints worked; a K card's term may stand in
a quiz item only as a gloss the item can be answered without, never as a wrong option; the
printed last line of a derivation task whose last step belongs to a later lesson is labelled
"last", not numbered, because a key that accepts two routes reaches it at different steps; the
open toolbox card prints no bracket for a rule whose carried word is what a task asks; in a
closed-book task a D-tier sūtra may be named by its gist in place of its number. They are entered
after the table of the Volume 4 plan's §7.6. The printing rules of the chapter — the bracket line
under a quoted sūtra from v4.c02.l03 on, and no derivation printed or keyed as ending on a form
that is not a word, a later lesson's step printed as one marked line — are entered in
STYLE_GUIDE §3.1.

The editor's eleven decisions on the fact base (its §7), 2026-11-10: (1) the Station 0 chain
stands; the three arriving items follow v4.c01.l03 §20 and v4.c01.l04 §20 as those lessons ship —
re-diffed at review on 2026-11-17 against the lessons as reviewed, all three verbatim; (2) the
grammarians' callout is printed as the fact base's row 0.17 words it, with no "over two thousand
years" and no date for Kātyāyana, and Pass C may add one hedged sentence of scholarship only under
the evidence rule — outcome at Pass C: none added, and the key cardona1997 removed; (3) no Hindi
parallel for lesson 1 unless a source confirms it — outcome: not confirmed at either round of
Pass C, none prints; (4) the interpretive e-text corrections *upacattām* and *upacāva, upacāma*
are not printed in learner text and are listed in the plan's §7.6 as probable, edition not opened;
(5) Pass C opens Whitney's section on the augment, and a FACT line prints if it says so —
outcome: §§585–586 opened, the line prints under derivation (b) of lesson 2 §13; (6) the
Teacher-Notes sūtras are recorded as a row of the plan's §7.6, with no count changed; (7) the
GLOSSARY rows and updates are proposed as exact fixes by Pass D and added at review — outcome: ten
rows, six updated rows and three course terms; (8) no new REFERENCES key; (9) the exam's task E
prints no non-word as a result: रामाय from राम + ङे, its last line, 7.3.102, printed for the
learner and marked with its lesson — at review that line is labelled "last", not numbered, and
the retake reads a fresh unseen rule, 7.1.14; (10) the second Mahābhāṣya line (lesson 2 §17) and
the toolbox card open for tasks C–E are accepted — at review the card carries the bracket line on
lesson 3's ten rows only; (11) the corrections for the plan's §7.6 — the eight rows the fact base
proposed and three from the verification — are entered in the plan.

## Chapter v4.c03 — research verdicts (2026-11-10)

Fact base: research/notes/vol4-ch3-roots-and-the-full-verb.md, written from the Volume 4 plan (§4.3
and the sections its header names) and from sources opened locally — the Aṣṭādhyāyī data file
(121 sūtra numbers looked up by script, with their padaccheda, anuvṛtti and adhikāra fields, and the
chapter's bracket lines generated from them), the GRETIL e-texts of the Kāśikā and of the
Laghusiddhāntakaumudī (the Dhātupāṭha entries as it prints them, its groupings of the roots and its
list of the ten l-affixes), Whitney (the sections its header lists, and the Appendix synopsis of √भू
and √कृ), Apte and Monier-Williams for the 28 headwords, the Hitopadeśa and Pañcatantra e-texts, the
entry ledger (975 rows), and pp. 74–76, 93–95 and 127–128 of the 1.x book, the Devanagari of pp. 75,
127 and 128 read from page images — and checked before drafting by three checkers (forms, facts,
contract), every finding challenged: 30 findings confirmed (2 blockers, 9 major, 19 minor), 5
rejected; 65 fixes applied, 5 duplicates between checkers (commit 10a9135). The blockers: 6.4.111
श्नसोरल्लोपः was said to drop the vowel of the class-9 sign श्ना — it drops the अ of the class-7 infix
and of अस् — and पृच्छति was given as the example of a ṅit class sign blocking guṇa, where no guṇa
could arise, its ऋ being neither final nor penultimate — the example is now लिखति. The editor's nine
decisions after the verification are in its §8; its §8 also lists 14 deviations from the plan and
the nine corrections entered in the plan's §7.6. (Recorded under 0.19.0 in CHANGELOG.md.)

The evidence rule recorded above applies as it did to v4.c01 and v4.c02: a reading, a quotation, a
verse number or a locus prints only from a text the project opened itself; bibliographic data may
rest on search results that quote a title page, a library catalogue or the publisher's page; a
hedged statement of scholarship may rest on search results that quote the source's own page, is
attributed in the text and is marked here "search-confirmed; page not opened"; anything else does
not print. No printed edition of the Kāśikā or the Laghusiddhāntakaumudī could be opened, so every
commentary quotation stands under the source line "text of the GRETIL e-text" and nothing more, each
slip of the e-text corrected only where it is listed (the plan's §4.6 spelling list). The corpus
counts print only with their method and the key `dcs`, added with the fact base (search-confirmed;
page not opened).

| Claim | Source checked | Verdict | Lands in |
|---|---|---|---|
| The status marks, one wording everywhere (✓ productive, ◐ recognition, ○ display); the tiers Q, B, D and K, no R in this chapter; a K card looked up and never assessed; a D sūtra never recalled by number; no objective, exercise, quiz item, Station 0 key or exam task demands, scores or offers a ◐ item | STYLE_GUIDE §8; plan §1.1 principle 9, §1.4.1; fact base rows 0.1 and 0.3 | ✅ policy; corrected at review (majors, each found by several passes): K rules were assessed — lesson 2's exercise 2 scored 7.3.79 for जानाति, now replaced by उत्तिष्ठति with 7.3.78; lesson 4's Q7 asked 1.2.6 and its Q9 3.4.84, now replaced by items on 7.4.59 and 7.4.60; the chapter frame and the fact base still described the exam's task D (6) as asking the lakāra आह stands for by 3.4.84, where the exam asks the seam of राजाह, and now describe it so; D-tier sūtras were asked by number in the closed-book Station 0 keys of lessons 1 and 4, and may now be named by their gist; ◐ forms were demanded or offered — the 2nd- and 1st-person duals in lesson 1's exercise 1 and §14, अगृह्णात् and शृणु in lesson 3's review prompts, देहि as a wrong option in lesson 5's Q6, replaced by ददातु at the post-fix verification — and no longer are; lesson 1's Q10 offered the non-forms लभन्ति and लभन्तु, and its options are now owned cells of लभते | all |
| The printing: every course-written line joined, with its pause form beneath; a sūtra printed as the data file has it, its tier after it in square brackets; a parenthesis directly after a Devanagari word holds that word's IAST and nothing else; a derivation a four-column table that shows its seams and ends on the joined word, in bold | STYLE_GUIDE §3.1; fact base rows 0.2 and 0.29 | ✅ productive seams only; corrected after the drafts: 31 notes that stood in parentheses directly after Devanagari words moved into square brackets, one in lesson 1 and 30 in lesson 6; at review, lesson 1's +1-week booking printed as "पठ् + ति [steps 0–7 of the पठति table]", word for word the same in lesson 1 §20, lesson 3 §3 and the fact base | all |
| Every sūtra number and text in the six lessons and the frame; the padaccheda case labels; every bracket line (table 0.H) | the data file (`corp/ashd/sutraani/data.txt`), by script: its `s`, `pc`, `an` and `ad` fields; at both rounds of Pass C every number of lessons 1–6 and of the exam's toolbox card | ✅ at both rounds of Pass C: every text equal to the file's; every bracket line equal to the `an` and `ad` fields, the named exceptions apart — the course line for धातोः, the heading 3.1.22 not being taught, and भूते, 3.2.84, and भविष्यति, 3.3.3, printed by name where a lakāra rule's sense needs them; 1.4.99's लः read as a genitive, as the Kāśikā reads it (lines 7380–7385); 1.1.5's carried न the indeclinable "not"; corrected at Pass C's first round: the English line of 2.4.85, which limited its substitutes to the parasmaipada, now gives them for the prathama endings of both sets, as the Kāśikā does | l01–l06 |
| The root and the l-affix: a dhātu is an entry of the Dhātupāṭha, with its markers (1.3.1), the entries quoted as the Laghusiddhāntakaumudī prints them; 3.1.91 a heading; लट् for present time by 3.2.123; its ल् replaced by one of the eighteen endings of 3.4.77–78, mapped onto the owned present endings with the markers that drop (table 0.A) | [REF:kashika 1.3.1] (lines 3426–3431); [REF:kashika 3.2.123] (lines 19073–19076); the Laghusiddhāntakaumudī, line 1299 (*aṭāv itau*) and the Dhātupāṭha entries of row 0.6 at their lines; [REF:whitney1889 §541]; [REF:whitney1889 §553]; [REF:whitney1889 §602] | ✅ every entry re-found at its line at both rounds of Pass C; table 0.A agrees with Whitney §553a, the middle 3rd plural -ánte included; corrected at review (major): Pāṇini's analysis is attributed where lesson 1 stated it as a fact about the language — its "the same ending stands in the optative भवेत्" was not so, भवेत् ending in -त् | l01, l06 |
| The pada from the root's marker: 1.3.12 (Q); 1.3.72 (Q), both sets, the second when the fruit of the action goes to the doer; 1.3.78 (B), the first set after "the rest"; the names, 1.4.99–100; the pada card of twenty owned verbs; IR-020 and the 1.x "Action benefits oneself" corrected | [REF:kashika 1.3.12] (line 3658); [REF:kashika 1.3.72] (lines 4905–4915); [REF:kashika 1.3.78] (lines 5012–5014: *yena viśeṣaṇena*); [REF:apte1890] and [REF:monierwilliams1899] for the P., A. and U. of each verb on the card and s.v. ज्ञा; [REF:whitney1889 §529]; `Sanskritam-Curriculum.pdf` pp. 75–76, page images | ✅ corrected at review (majors): "the rest" of 1.3.78 is read with the Kāśikā's *yena viśeṣaṇena*, "with which qualification", so that पच, for which 1.3.72 gives the second set, takes the first by 1.3.78 when the fruit goes to another; the 1.x card's listing of ज्ञा among the roots of both sets is no slip — Apte marks it 9 U., Monier-Williams "cl. 9. P. Ā.", and 1.3.76 gives it the second set — and Teacher Notes no longer call it one; added at Pass C's first round, as the editor had allowed if the words are Whitney's: the FACT line of §529, the two sets "a word for another" and "a word for one's self", their antithesis "in no small measure blurred, or even altogether effaced" | l01 |
| Person and number: 1.4.101, 1.4.102, 1.4.108, 1.4.22 (B); the -ए of the ātmanepada in laṭ (3.4.79, D, with 1.1.64 in Teacher Notes) | [REF:kashika 1.4.101] (lines 7415–7420); the Kāśikā's restatement under 1.4.103 (line 7443), the e-text having no comment under 1.4.102 (lines 7433–7436); [REF:kashika 3.4.79] (line 25161) | ✅ corrected at review: the four rules cited together as 1.4.101–102, 1.4.108, 1.4.22 wherever they are named; the Kāśikā's example under 1.4.107 printed *aham pacāmi*, as the e-text has it (Pass C, first round) | l01 |
| The class sign: 3.4.113 (the tiṅ and ś-marked affixes sārvadhātuka), 3.1.68 (शप्), 1.3.8 (its श् a marker), 7.3.84 (guṇa before it, with 1.1.52, 1.1.3, 1.1.50 and 1.1.51), 7.3.86 (a light penultimate vowel) | [REF:kashika 3.4.113] (line 25740); [REF:kashika 3.1.68] (line 15128); [REF:kashika 7.3.84] (lines 73718–73724); [REF:kashika 7.3.86] | ✅ corrected at review (major): the penultimate, upadhā, is the sound just before the aṅga's last sound (1.1.65), not "the vowel before its last consonant", by which the इ of पिब would take guṇa; the words "what its श् is for" are the Kāśikā's under 3.1.68, not 1.3.8 (Pass C); the Kāśikā's three examples under 7.3.84 are printed, and the riddle "one other owned verb has exactly the steps of नयति" withdrawn — Whitney §734, quoted whole, names भव, and भवति now stands beside जयति | l02 |
| The ten present classes, as the tradition counts them, on one card (K), named by the first root of each list; the sort by stem before it; TRADITION and FACT on the tenth class | table 0.C; the class headings of the opened Laghusiddhāntakaumudī e-text; [REF:whitney1889 §602]; [REF:whitney1889 §603]; [REF:whitney1889 §607] | ✅ corrected at review (majors): Whitney's section ranges for the classes — §§694–696 end the nasal class, and the nu- and u-classes begin at §697; शृणोति stands on the card by its sign only, its root श्रु being of the first class; the substitute stems are "the stems whose reason Volume 3 left to this chapter", not "the stems Volume 3 called irregular" (chapter frame); the search-confirmed statement on the classes' names is in the table below | l02, l06 |
| The substitute stems before a ś-marked affix: गच्छ, इच्छ, यच्छ by 7.3.77; पिब, तिष्ठ, पश्य, सीद by 7.3.78 (D); जा for ज्ञा and जन् by 7.3.79, a card line (K); the इ of स्वपिति, the augment इट् by 7.2.76 (D), with वल् opened | [REF:kashika 7.3.77] (line 73593); [REF:kashika 7.3.78]; [REF:kashika 7.2.76] (from line 71039; the e-text's *rvapiti* corrected and listed); [REF:whitney1889 §631]; the fourteen sūtras | ✅ corrected at review (major): 7.3.79 is read off the card and never scored — lesson 2's exercise 2 asks उत्तिष्ठति in place of जानाति, and the +1-week booking for v4.c04.l02 scores the rule of तिष्ठति only, the card open | l02, l06 |
| Strong and weak: a sārvadhātuka affix without p counts as ṅ-marked (1.2.4), and before a k- or ṅ-marked affix guṇa and vṛddhi do not apply (1.1.5); one rule per verb for the weak stem (6.4.110, 6.4.111, 6.1.16; 6.4.113 on a card); 3.1.74; 7.1.3; the anubandha card (K); IR-022 corrected | [REF:kashika 1.2.4] (lines 1917–1927); [REF:kashika 1.1.5] (lines 402–409); the Kāśikā under 3.4.92 (`jvkasipu.htm` line 25374); the Laghusiddhāntakaumudī, VLk 503–505 (lines 1683–1690); [REF:whitney1889 §604]; [REF:whitney1889 §612]; `Sanskritam-Curriculum.pdf` pp. 93–95, page images | ✅ corrected at review: the exam stated 1.2.4 without its condition, so that its "pattern" predicted no guṇa before स्य and no vṛddhi before णल् — it now carries it, with the ārdhadhātuka cases and liṭ's endings (1.2.5, 1.2.6, card rules) set apart [blocker]; the anubandha card says that the क् blocks guṇa and vṛddhi alike (1.1.5), the correction the lesson makes of the 1.x card; the Kāśikā's counter-examples under 1.2.4 are *karoti, karoṣi, karomi*, not one word; by 3.4.92 the 1st-person loṭ ending itself is pit, not the augment; the 3rd-person loṭ of शृणोति stands in the Laghusiddhāntakaumudī under 6.4.107 (VLk 504), not 6.4.106; 7.2.117 belongs to v4.c04.l03 [majors] | l03, l06 |
| The perfect: liṭ for the past not of today and out of sight (3.2.115, Q); the root doubled (6.1.8) and the doubled syllable cut down (7.4.60, 7.4.59, 7.4.62); its own endings (3.4.82; T10); the vṛddhi before णल्, by 7.2.116, and the औ of ददौ, by 7.1.34; the production table; the card of the perfect's further tools (K); IR-019 corrected | [REF:kashika 3.2.115] (lines 18943–18950); [REF:kashika 6.1.8] (line 51310); [REF:kashika 7.1.34] (lines 67650–67656: *autvam, ekādeśaḥ, sthānivadbhāvaḥ, dvirvacanam*); [REF:whitney1889 §793]; [REF:whitney1889 §794]; [REF:whitney1889 §800]; [REF:whitney1889 §801]; `Sanskritam-Curriculum.pdf` pp. 74–75, page images | ✅ corrected at review (majors): ददौ is derived in the Kāśikā's order — 7.1.34, then the single substitute of 6.1.88, then the doubling, 7.4.59 after — and the key no longer accepts the two middle steps swapped; ✓ covers the 24 cells of the production table and the one perfect each vocabulary row prints, not the 3rd dual and plural of a card verb; the lesson now says why the perfect has no class sign; Q7 and Q9, which assessed 1.2.6 and 3.4.84, replaced (row 1) | l04, l06 |
| What the perfect is used for: TRADITION, 3.2.115's परोक्षे; FACT, Whitney §821a–c | [REF:whitney1889 §821]; [REF:kashika 3.2.115] | ✅ both print; corrected at review: the quotation of §821b runs to the end of its sentence (Pass C); "only the first is asked" withdrawn, Q8 asking Whitney's account as FACT [major]; the exam's reel no longer glosses बभूव "it was, long ago", the 1.x book's gloss [major] | l04, l06 |
| The future: lṛṭ for time to come (3.3.13), स्य by 3.1.33, ārdhadhātuka by 3.4.114, guṇa by 7.3.84, the augment इट् by 7.2.35, 7.2.70 and 7.2.58, and the ष of 8.3.59; T12; the future stems on the vocabulary card | [REF:kashika 3.3.13] (lines 20580–20586); [REF:kashika 3.1.33] (lines 14510–14514); [REF:kashika 7.2.70] (e-text *hanisyati*); [REF:kashika 7.2.58] (e-text *parasmaipadesu*); [REF:whitney1889 §931]; [REF:whitney1889 §932]; [REF:whitney1889 §933]; [REF:whitney1889 §935]; [REF:whitney1889 §936] | ✅ corrected at review (major): every key accepts both futures where Whitney §935 records both — नेष्यति and नयिष्यति, लप्स्यते and लभिष्यते among them — and the Teacher Note that rejected the second is withdrawn; at Pass C's first round two paraphrases of §935 were brought into line with it (vā, vyā and hvā take a form with इ; लभ् stands among the roots in mutes) | l05, l06 |
| The card of the other four lakāras (◐; table 0.D): luṭ, lṛṅ, luṅ, āśīrliṅ, recognised and named, never produced, their rules K; the chunk मा भैषीः ✓; the tradition's ten l-affixes beside the table's ten rows | [REF:whitney1889 §826]; [REF:whitney1889 §829]; [REF:whitney1889 §924]; [REF:whitney1889 §940]; [REF:whitney1889 §942]; [REF:whitney1889 §944]; [REF:whitney1889 §949]; [REF:laghukaumudi] (line 1293, copied character by character); [REF:kashika 3.4.77] (lines 25112–25123) | ✅ corrected at review: of the four rows only the name is ✓, so the exam's task A1 prints each by its 3rd singular and scores the name, not the use [majors, Passes B and D]; lesson 5's statement that only "According to Pāṇini …" is asked withdrawn, its Q10 asking Whitney's account of the periphrastic future [major]; and, as the fact base had settled, §944 is cited by its transliteration, the e-text printing मविता | l05, l06 |
| The √भू table of ten rows, cell by cell (table 0.B); the 1.x master table of six rows (pp. 127–128); the labels of laṅ corrected from 3.2.111 read cold | [REF:whitney1889 §735]; §742; §739; §738; §793b; §800; §§932–933; §944; §940; §829; §924; the Appendix synopsis of √भू; [REF:kashika 3.2.111] (lines 18875–18883); `Sanskritam-Curriculum.pdf` pp. 74, 75 and 128, page images | ✅ every cell agrees with Whitney, and so do the fifty-four cells of the 1.x table; corrected at review (major): the Whitney column cited §734, which prints none of the cells, for the four present-system rows — now §735, §742, §739 and §738 | l06 |
| The DCS counts of the perfect, in one wording with their method and [REF:dcs] | the DCS CoNLL-U files (commit 8aeed5a), re-counted at the review with `research/evidence/vol4-plan/work/dcspast.py`: of 271 tokens tagged 'past' in the Hitopadeśa, 258 perfects (7 periphrastic), 9 aorists, 3 benedictives and one adverb tagged as a verb; āha 112, uvāca 63, ūcuḥ 13 and once ūcur; the Viṣṇupurāṇa's perfect 17.4% of verb tokens, its imperfect 4.5% | ✅ corrected at review (major, Passes A, B and C): the wording printed the exact counts, without "most" and "commonest", as the editor had ruled | l04 |
| Commentary lines: the Kāśikā (K1–K53) and the Laghusiddhāntakaumudī (L1–L8) quoted in Teacher Notes under the source line "text of the GRETIL e-text"; in learner text only the Laghusiddhāntakaumudī's line of the ten l-affixes and the Dhātupāṭha entries | `jvkasipu.htm` and `varlghku.htm`, by line, at both rounds of Pass C (by script at the second) | ✅ every quotation letter for letter, with only the listed corrections, each also in the plan's §4.6 spelling list; corrected at Pass C's first round: four line ranges that did not match the text quoted; the adādi heading of the Laghusiddhāntakaumudī e-text, which a note had said it lacks; four statements of what the commentary's examples are, cut to what the e-text gives | l01–l06 |
| Registers: what the language does is FACT, with Whitney or the DCS; what Pāṇini's rules say, and every derivation, is TRADITION, attributed and asked only in that frame; the dates are HISTORY, keyed and hedged | STYLE_GUIDE §4; fact base rows 0.31 and 0.32 | ✅ corrected at review: Pāṇini's analysis attributed in lesson 1 (above); the FACT callout on Hindi भविष्य in lesson 5 printed a derivation as fact — the line on 8.3.59 now stands as plain text, and Monier-Williams's neuter sense, "the future", is given (Pass C); the dates of the Laghusiddhāntakaumudī hedged "c. 17th century" (table below) | all |
| The 28 headwords and the upgrade गणः against Apte and Monier-Williams; their DCS counts | [REF:apte1890]; [REF:monierwilliams1899]; `hitlem.txt`; `research/evidence/vol4-plan/work/owned.py` | ✅ every gender and every quoted sense agrees, at both rounds of Pass C; corrected at Pass C's first round: two Monier-Williams citations given the homograph numbers of the entries quoted | l01–l05 |
| Ledger 537 → 542 → 548 → 552 → 558 → 565 → 565 (28 ledger-new; vocabulary_count 5 · 7 · 4 · 6 · 7 · 0, lesson 2's seven being six ledger-new and the upgrade गणः; tools added 15 · 10 · 7 · 8 · 6 · 0, 89 in the toolbox; cells drilled 18 · 15 · 84 · 24 · 14 · 0) | STYLE_GUIDE §8 rules 1–23; plan §3; the entry ledger (`ledger-entry-v4c03.tsv`, 975 rows); `work/owned.py` | ✅ none of the 28 owned before; roots, lakāra, affix and class names, the names परस्मैपदम्, आत्मनेपदम् and विकरणः, every perfect, future or aorist cell of an owned verb and every sūtra-internal or commentary form never count; corrected at review (major): lesson 2's "cells drilled: 30" counted nothing the lesson makes the learner produce — the 15 cells its drills and exercises ask are now counted and listed; the six headwords of lesson 2 are ✓ in the parasmaipada only, in laṭ, laṅ and loṭ, no longer "laṭ P/Ā", as the lesson teaches them | all |
| Station 0: three items arriving from Chapter 2 (S0-df, S0-dg, S0-dh); twelve booked in the chapter (S0-ea … S0-el), three of them for v4.c04.l01 and v4.c04.l02 | v4.c02.l03 §20 and v4.c02.l04 §20; [REF:cepeda2006]; table 0.I | ✅ diffed at both rounds of Pass C: every booking identical in its booking and running lessons; corrected at review: no closed-book key asks a D-tier sūtra by number (row 1); every item timed from what it asks — an eight-step derivation from memory given five minutes, the stations seven to ten minutes, the exam's about ten — with the class plans changed together [majors, Pass B] | l01–l06 |
| The Chapter 3 exam: one closed-book 45-minute sitting, 2 of its minutes for instructions; five tasks (A 11, B 7, C 7, D 10, E 8 minutes; 26 + 36 + 16 + 12 + 16 = 106 marks); pass = every task at its pass mark and the §19 quiz at 7/10; the toolbox card of 89 open for task C only; Station 0 before the sitting and outside it | plan §4.3 (the exam shape); the fact base's deviation 11; the editor's rulings on lesson 6 | ✅ corrected at review: the blocker of 1.2.4 (row on strong and weak); task C (6) printed its answer in its own brackets and now asks another cell [major]; the retake D′ re-read N8 and now reads an unseen passage of its own [majors, Passes A, B and C]; the chapter frame and the fact base describe task D (6) as the exam sets it, the seam of राजाह, as row 1 says; the end-of-chapter ledger row on class, sign and stem brought into line with lesson 2's (post-fix verification) | l06 |
| The passages: N1, two parts of the Hitopadeśa (the opening prose of the Introduction; Book 3, the prose after 3.101); N2, the Pañcatantra's Book 4 frame story; N8, Book 3, the prose after 3.101, unseen; the thread verse, Hit 0.36; the retake's D′, Book 2, the prose after 2.123 | `hitop_u.htm` lines 131, 2946, 2956, 2932–2940, 233–234, 2044 and 2046; `vispancu.htm` lines 5228 and 5235 | ✅ every passage letter for letter, every printing change listed, the counts 43/8, 37/7, 24/4 and, for D′, 22/4; corrected at review (majors): N1 joined तत् श्रुत्वा, which the e-text prints apart, and now keeps the e-text's words, with the full list of printing changes; lesson 4 presented its two parts as one king's story, and now presents them as the two passages they are; N2's header cited the Pañcatantra by the verse numbers of one edition, and now by tantra and story (Pass C) | l04, l05, l06 |
| Pointers to other lessons | each lesson named, opened | ✅ corrected at review, the first three of these majors: the exam's key to Q8 sent the learner to lesson 4 §5 for the Kāśikā's gloss of liṭ, which stands in its §4 and §8 Step 3; lesson 2's hook quoted Volume 2's "builds its stem differently" of verbs Volume 2 did not say it of; lesson 3 sent the learner to Teacher Notes for the rule of देहि, which they did not give — देहि now stays an R4 word, read whole, its rules not taught; lesson 1's quotation of the crocodile's answer in v3.c06.l05 now quotes that passage | l01–l06 |

**Statements that rest on "search-confirmed; page not opened".** Each prints only as the evidence
rule allows; each is to be re-checked against the page when the host can be opened. This
session's network policy refuses archive.org, catalog.hathitrust.org, www.iranicaonline.org,
worldcat.org, en.wikipedia.org and jainqq.org; web search worked, at both rounds of Pass C
(2026-11-18), whose coverage records give what was found.

| Statement | What was found, and where | Status | Lands in |
|---|---|---|---|
| The Kāśikā: c. 7th century CE | the date of the `kashika` entry of REFERENCES.md; at the first round, search results naming its authors, Jayāditya and Vāmana, and I-tsing's report of Jayāditya's death, c. 661–662; at the second, the 7th-century date resting on I-tsing's report; no page was opened | prints, hedged "c.", in the HISTORY callout of lesson 4 §4, keyed [REF:kashika], and in the TRADITION callouts of lesson 3 §4 and lesson 5 §4 | l03, l04, l05 |
| Varadarāja's Laghusiddhāntakaumudī: c. 17th century | the date of the `laghukaumudi` entry of REFERENCES.md; at the first round, search results giving Gode's dating, 1620–1683, and Varadarāja's being Bhaṭṭoji Dīkṣita's pupil as the tradition's account; at the second, search results giving the 17th century; no page was opened | prints, hedged: at the first round the HISTORY callout of lesson 5 §4 and two TRADITION callouts printed the date without "c."; now "c. 17th century" in lesson 1 §4 and lesson 2 §4, and "c. 17th century CE on the scholarly estimate" in lesson 5 §4, keyed [REF:laghukaumudi] | l01, l02, l05 |
| The Hitopadeśa: c. 9th–12th century CE on the scholarly estimate | the date of the `hitopadesha` entry of REFERENCES.md, as v3.c02.l05 prints it; at the first round, a search result giving c. 800–950 CE, inside that range; at the second, the estimates of c. 800–950 CE and of the 12th century, both inside it; at both, the CUDL record of Cambridge University Library MS Add. 2564, dated Nepāla saṃvat 493 = 1373 CE, as the entry gives it; no page was opened | prints, hedged and keyed [REF:hitopadesha], in the HISTORY callout of lesson 4 §4 | l04 |
| The Dhātupāṭha's roots fall into ten lists, each named after its first root (bhvādi, adādi, juhotyādi … curādi) | the order of the class headings in the opened Laghusiddhāntakaumudī e-text; at the second round, search results giving the ten present classes, each named after its first root; at the first, search results crediting the tradition's Bhīmasena with the meanings of the list, a point scholars dispute, so lesson 1's "each with a meaning" stands as a description of the list as it is handed down; no page was opened | prints, in the TRADITION callouts of lesson 1 §4 and lesson 2 §4, keyed [REF:dhatupatha] and [REF:laghukaumudi] | l01, l02 |
| The bibliographic data of the keys the chapter cites | `dcs`: Hellwig, *DCS — The Digital Corpus of Sanskrit*, Berlin, 2010–2016 — confirmed at both rounds, at the second by a BibSonomy record and the author's announcement on the Indology list, February 2010; `kachru2006`: *Hindi*, London Oriental and African Language Library 12, Benjamins, 2006 — no locator for its account of tatsama words was found, so it stays cited bare; every other key the chapter cites (`whitney1889`, `kashika`, `ashtadhyayi`, `laghukaumudi`, `dhatupatha`, `hitopadesha`, `panchatantra`, `apte1890`, `monierwilliams1899`, `cepeda2006`, `roediger2006`, `nation2013`, `cefr2020`) exists in REFERENCES.md, unchanged; no catalogue page was opened | prints, in the entries of REFERENCES.md, unchanged | REFERENCES.md |

## Review-pass findings — v4.c03 (2026-11-18 → 2026-11-18)

| Pass | Finding | Resolution |
|---|---|---|
| A | Accuracy, lesson by lesson, every finding verified by skeptics (a minor finding by one verifier; a blocker or a major one by three, on the evidence, the domain and the fix, by majority), each reviewer returning a coverage record (101 lines for lessons 1–5, 20 for the exam): 138 confirmed (2 blockers, 44 major, 92 minor), none rejected. Lesson 1: 32 (8 major, 24 minor) — quiz Q10 offered the non-forms लभन्ति and लभन्तु; the Station 0 key asked D-tier sūtras by number; the 1.x card's listing of ज्ञा among roots of both sets was called a slip, which it is not; Pāṇini's analysis stood as a fact about the language; "the rest" of 1.3.78 dropped the Kāśikā's *yena viśeṣaṇena*; the editor's ruling on exercise 2 and the +1-day booking was not yet in §22; exercise 1 and §14 demanded the ◐ duals. Lesson 2: 27 (1 blocker, 11 major, 15 minor) — the serial's स तीरं तरति "He crosses to the bank" [blocker]; the riddle of a verb with नयति's steps; exercise 2 scored 7.3.79, a card rule; exercise 4 asked two of §13's model sentences word for word; §8 Step 5 printed the answers of exercise 5; "cells drilled: 30" counted nothing the lesson asks; the hook misquoted Volume 2; the penultimate defined as "the vowel before the last consonant"; Whitney's class ranges; शृणोति sorted among the athematic classes by its root; the ledger's ✓ "with the card" where lesson 3 asks from memory; the headwords' ✓ in both sets. Lesson 3: 22 (8 major, 14 minor) — ✓ claimed for every athematic laṅ and loṭ cell; review prompts asked the ◐ अशृणोत्, अगृह्णात् and शृणु; the augment of the 1st-person loṭ called pit (3.4.92 makes the ending pit); the Kāśikā's counter-examples under 1.2.4 cut to one; the anubandha card said less of क् than the 1.x card it corrects; the loṭ of शृणोति cited to the wrong line of the Laghusiddhāntakaumudī; 7.2.117 pointed to lesson 4; the rule of देहि missing. Lesson 4: 19 (9 major, 10 minor) — Q7 and Q9 assessed card rules; N1 joined तच्छ्रुत्वा; the two parts of the reading told as one king's story; ददौ's key called a swapped order the Kāśikā's; the Station 0 key asked D-tier sūtras by number; ✓ claimed for every 3rd person of every card verb; "most" and "commonest" in the corpus count; no word on why the perfect has no class sign; "only the first is asked", against Q8. Lesson 5: 18 (2 major, 16 minor) — the keys rejected the second futures Whitney records; "only 'According to Pāṇini …' is asked", against Q10. Lesson 6: 20 (1 blocker, 6 major, 13 minor) — 1.2.4 stated without its condition [blocker]; the Whitney column cited §734 for four rows; task C (6) printed its answer; the key to Q8 pointed to the wrong section; the end-of-chapter ledger made every athematic cell ✓; the retake D′ re-read N8 — this pass found and measured the passage D′ now reads, Hit 2, kathā 8, the prose after 2.123, 4 glossed of 22 words; the reel glossed बभूव "it was, long ago". | fixed; pass |
| B | Policy and load (35 confirmed: 20 major, 15 minor; none rejected; coverage record 18 lines). Seventeen of its majors were problems other passes found too (the editor's rulings the drafts had not yet followed, the scope of ✓ in lessons 2–4 and the exam, the riddle, the copied model sentences, the cells drilled, the chapter frame's goals and its task D, task A1's scoring of the use of the ◐ rows, lesson 3's pointer to lesson 4 for the class-3 present, which lesson 4 does not teach, and the lessons telling the learner what the quiz asks, wrongly — lesson 2 on the tenth class, lesson 4 on the perfect, lesson 5 on luṭ). The other three: Station 0 items of about eight lines written from memory, in lessons 1 and 3, timed at three minutes — re-timed, the minutes taken from the class plans (two findings); and two wrong options of lesson 1's quiz built on the class sign and the class number, which lesson 1's ledger marks ○. | fixed; pass |
| C, first round | Citations (24 confirmed: 5 major, 19 minor; 2 rejected; coverage record 22 lines). The majors were the editor's rulings the drafts had not yet followed: N1's तच्छ्रुत्वा and its incomplete list of printing changes; "most" and "commonest" in the DCS wording; D′ re-reading N8 — Pass C measured a passage of its own, Book 2, the prose after 2.58, which the adjudication set aside for the passage Pass A had proposed and checked, after 2.123; lesson 4's Q7 and Q9 on card rules; the serial's स तीरं तरति. Among the minors: Whitney §821b quoted to the end of its sentence; the FACT line of §529 added to lesson 1; Whitney's class ranges; four line ranges and a note on the adādi heading corrected against the e-text; the Kāśikā's *aham pacāmi* under 1.4.107; four statements of what the commentary's examples are; the words on the श् of शप् cited to 3.1.68; the loṭ of शृणोति cited to 6.4.107; two paraphrases of §935; the English line of 2.4.85; two homograph numbers of Monier-Williams; the date of the Laghusiddhāntakaumudī hedged; N2's printing changes listed and its header citing the Pañcatantra by tantra and story; the FACT callout on Hindi भविष्य rid of its derivation; the fact base's own corrections the editor had asked for. The two rejected: one asked to hedge the course's reading of the two futures of N2, which the verifier found to be the course's own reading in plain text, citing Whitney §948 for the use that section names; the other counted the joined Devanagari of N8 and the ॥ of the thread verse as unlisted printing changes, where both are the course's convention of transliteration. | fixed; pass |
| D | Coherence (24 confirmed: 13 major, 11 minor; none rejected; coverage record 15 lines). The chapter page described the exam as the fact base first planned it (Station 0 about 8 minutes; task D asking the lakāra of आह); "the stems Volume 3 called irregular", which Volume 3 never called them; three goals that promised more than the lessons open; 7.3.79 scored; the Station 0 keys asking D-tier sūtras by number; task A1 scoring the use of the ◐ rows; the exam's Teacher Note on what lessons 2 and 5 make ✓; ✓ claimed for every athematic cell and for every 3rd person of every card verb; the same futures scored two ways; the serial's तीरं तरति; N1's तच्छ्रुत्वा; the exam key's pointer to lesson 4 §5. Among the minors: the booking's parenthesis after a Devanagari word; the riddle; a quotation of v3.c06.l05 not word for word; the exam's Station 0 line on cards; the minutes of the exam's Station 0, which added to nine; the frame's passage labels N1 and N2, removed; the fact base's source of करिष्यामि and its table 0.H on 8.3.59; "Chapter 3, as delivered" added to the volume frame; the chapter's terms added to the GLOSSARY; seven rows added to the plan's §7.6. | fixed; pass |
| A–D, applied in two steps | The four passes ran side by side on the first drafts, so many found the same problem. First the 159 findings whose fixes applied cleanly: 481 fixes, 6 more found already made (commit ef44fbe, whose message counts them as 160 and the held ones as 61). Then the 62 findings whose fixes collided with an earlier fix, each adjudicated against the text as it then stood: 38 already resolved by the fix applied for the same problem, 24 given 62 new exact fixes, none rejected (commit 810b674). | fixed |
| C, second round | Citations again (2026-11-18), on the chapter as reviewed, with the whole checklist of the fact base's §7 (the sūtras, bracket lines and commentary lines by script, the HISTORY and TRADITION callouts clause by clause, Whitney, the DCS counts re-counted, the 1.x page images, the passages letter for letter, the headwords, the Station 0 bookings, the exam guard, the counts) and the text no round had seen (the new D′ passage, the new FACT lines and quotations, the DCS counts, the new quiz items, the GLOSSARY rows and the volume frame); round one's fixes re-checked; coverage record 24 lines. No finding. | ✅ no blocker or major finding: the citations rounds for this chapter end here (plan §7.6: a round is repeated until one returns no blocker or major finding). |

Totals: the four passes confirmed 221 findings (2 blockers, 82 major, 137 minor) and rejected 2.
They were applied in two steps: 481 fixes for the 159 findings whose fixes applied cleanly, 6 found
already made (commit ef44fbe, 2026-11-18); then 62 fixes for 24 of the 62 findings whose fixes
collided with an earlier one, the other 38 being resolved by the fix applied for the same problem
(commit 810b674, 2026-11-18). Coverage records: 101 lines (Pass A, lessons 1–5), 38 (Pass A on the
exam and Pass B), 37 (Passes C and D). The second citation round confirmed no finding (coverage
record 24 lines).

The editor's corrections outside the passes: the rulings on the drafters' questions, given after the
drafts and before the review, which several drafts did not yet follow and the review enforced; the
application in two steps and the adjudication of the 62 colliding findings; and, after the drafts,
31 notes that stood in parentheses directly after Devanagari words moved into square brackets (one
in lesson 1, 30 in lesson 6).

Post-fix verification: eleven files (the six lessons, chapter.md, the fact base,
curriculum/volume-4/volume.md, GLOSSARY.md and research/notes/vol4-plan.md) were re-read in six
runs against the commits before the review fixes — 23e5ae5 for lessons 1–5; 6094637 for lesson 6;
4ae76c6 for the fact base, chapter.md, the volume frame, GLOSSARY.md and the plan — with one
verifier and one challenger per file, every claimed leftover challenged: 69 follow-ups confirmed (6
major, 63 minor) and 5 claimed defects refuted. 62 fixes were applied, and 7 were the same change
found in two runs and applied once (commit 0a1db70). By file of the fix: the fact base 26, lesson 6
11, the plan 6, lesson 5 5, chapter.md 3, GLOSSARY.md 3, lessons 1, 3 and 4 2 each, volume.md 2. The
majors: lesson 5's Q6 offered देहि, a ◐ form, as a wrong option — now ददातु; the exam's Hindi, in two
places, still asked for the use of the four named rows; the exam's end-of-chapter ledger row on
class, sign and stem was out of step with lesson 2's corrected row (found by two runs, fixed once);
and the chapter frame's can-do list still promised more strong and weak cells than lesson 3's
tables print. The rest bring restatements in the fact base, the frame and the plan into line with
the fixed lessons; a note that two passes had added to lesson 1 §22 is now printed once. The 5
refuted: that the fact base still marked विद्वान् ◐ (the plan gives it that status at c05.l03); two
claims that the short keys of lesson 5's exercise 3 and the fact base's keys E-n lack the marker
rules of the इट् step (compressed keys name each step's main rule, as lesson 4's do); that the
model of the exam's E′ contradicts episode 1 (it puts episode 3's lines in the perfect); and that
STYLE_GUIDE §8 still gave 521 and 537 as the only exits reached — §8 changes at release, as it did
for Chapter 2.

Status change: v4.c03 chapter frame and lessons 01–06 `draft` → `reviewed`. The Volume 4 frame
(curriculum/volume-4/volume.md) stays `draft` until the volume's last chapter ships; its text
states what Chapter 3 delivered, as the fact base's §9 (c) says it must when the chapter ships,
with the cells ✓ as the lessons now print them. Volume 4 so far: 14 lessons, 57 ledger-new words,
565 readable words (508 → 565); of the canonical exits 521 · 537 · 565 · 591 · 617 · 627 the first
three are reached. The course has 105 reviewed lessons (91 in Volumes 1–3, 14 in Volume 4).

Decisions recorded with this chapter: an authentic passage keeps the e-text's words, its IAST line
the e-text's punctuation, and every printing change is listed; ✓ covers only the cells a lesson's
tables print and the cells owned since Volume 3, and a ledger line says so in those words; a ◐ form
is never offered as a wrong option, nor asked in a review prompt; 1.2.4 is always stated with its
condition (sārvadhātuka); every key accepts both forms where Whitney records both; a K rule is
never assessed, not even through an exercise's scoring of its result. They are entered after the
table of the Volume 4 plan's §7.6, where seven rows entered at release carry the points later
chapters must follow (among them an unseen-reading retake read from a passage of its own, and a
Station 0 timed from what it asks). The printing rule of the chapter — an authentic passage keeps
the e-text's words, its IAST line the e-text's hyphens and punctuation, every printing change
listed — is entered in STYLE_GUIDE §3.1.

The editor's nine decisions on the fact base (its §8), 2026-11-10: (1) the key `dcs` exists, so the
corpus counts print in learner text in one wording, with [REF:dcs] and their method — at review the
wording became the exact counts, without "most" and "commonest", re-counted from the corpus files;
(2) the retake's task D′ re-reads N8 with new questions — superseded at the review: an
unseen-reading retake must be unseen, and D′ reads Hit 2, kathā 8; (3) the quiz options ordered so
that `scripts/quizcheck.py` passes — outcome: it passes for all six lessons; (4) no Hindi parallel
for lessons 1–4 and 6, lesson 5 keeping its one — outcome: as decided, the callout rid of its
derivation at Pass C; (5) Apte's senses and the Whitney cells opened at Pass C — outcome: opened at
both rounds, two homograph numbers added, every cell agreeing; (6) a 1.x line printed in Devanagari
only after the page image is read — outcome: pp. 74–76, 93–95 and 127–128 read from page images at
both rounds, every quotation verbatim; (7) the erratum to v3.c03.l02 applied with that lesson's
quiz re-ordering — applied ("Erratum — v3.c03.l02 §8", below); (8) the Chapter 2 exam's §20 diffed against S0-dg
and S0-dh when it is drafted — diffed at both rounds of Pass C, identical; (9) the plan's §7.6
gains the nine rows of the fact base — entered on 2026-11-10, and checked at release against the
lessons as reviewed: all nine hold.

## Chapter v4.c04 — research verdicts (2026-11-18)

Fact base: research/notes/vol4-ch4-derivation-and-compounds.md, written from the Volume 4 plan (§0–§3,
§4.0–§4.0.6, the c03 block for what Chapter 3 leaves owned, the whole c04 block §4.4, the c05.l01
block for the Station 0 hand-over, §5.3, §5.9, §6 and §7.1–§7.6, with the rows entered at the v4.c03
release and the rules settled at the Chapter 3 review) and from sources opened locally — the
Aṣṭādhyāyī data file (174 sūtra numbers looked up by script, with their padaccheda, anuvṛtti and
adhikāra fields, and the chapter's bracket lines generated from them), the GRETIL e-texts of the
Kāśikā (the commentary lines K1–K59), of the Mahābhāṣya (M1–M2, the Paspaśāhnika lines on इन्द्रशत्रु
and स्थूलपृषती), of the Hitopadeśa and of the Pañcatantra, with the DCS text of the N3a sentence,
Whitney (the sections its header lists), Apte and Monier-Williams for the 26 headwords and the kṛt
forms the lessons print, the DCS lemma counts (fact base only), the entry ledger (1004 rows), and pp.
54, 79–80, 82, 96 and 104–108 of the 1.x book, read from page images — and checked before drafting by
three checkers (forms, facts, contract), every finding challenged: 96 findings confirmed (2 blockers,
27 major, 67 minor), 2 rejected; 207 fixes applied, 22 found already made by another checker's fix,
and 46 colliding fixes kept in one wording, 13 of them merged by hand (commit e4305e7). The blockers:
3.3.10's English line had the purpose backwards — तुमुन् goes after the root that names the purpose,
when another action is done for its sake — and a course-written joined line kept a visarga before a
voiced consonant (तावच्छात्राः लिखन्ति → तावच्छात्रा लिखन्ति). The editor's ten decisions after the
verification are in its §7, which also lists 20 deviations from the plan and the 13 corrections
entered in the plan's §7.6. (Recorded under 0.22.0 in CHANGELOG.md.)

The evidence rule recorded above applies as it did to v4.c01–v4.c03: a reading, a quotation, a verse
number or a locus prints only from a text the project opened itself; bibliographic data may rest on
search results that quote a title page, a library catalogue or the publisher's page; a hedged
statement of scholarship may rest on search results that quote the source's own page, is attributed
in the text and is marked "search-confirmed; page not opened"; anything else does not print. No
printed edition of the Kāśikā or the Mahābhāṣya could be opened, so every commentary quotation stands
under the source line "text of the GRETIL e-text", each slip of the e-text corrected only where it is
listed (the fact base's table 0.E, entered in the plan's §4.6 spelling list) — except the few readings
the review took from ashtadhyayi.com's text of the commentaries, the second witness, while the GRETIL
e-texts could not be opened in its session; each of them is marked so where it stands (the sources
paragraph below).

| Claim | Source checked | Verdict | Lands in |
|---|---|---|---|
| The status marks, one wording everywhere (✓ productive, ◐ recognition, ○ display); the tiers Q, B, D and K; a K card looked up and never assessed; a D sūtra never recalled by number; no objective, exercise, quiz item, Station 0 key or exam task demands, scores or offers a ◐ item or a non-form; a ✓ form printed in a lesson's table scored as a form whatever rule makes it, the K rule itself never asked (the editor's decision 1) | STYLE_GUIDE §8; plan §1.1 principle 9, §1.4.1; fact base rows 0.1–0.3 | ✅ policy; corrected at review: lesson 3's quiz offered two wrong options that a rule or a dictionary makes right — Q1's (c) "a verb ending", where 5.3.56 तिङश्च lets a taddhita follow a finite verb, and Q9's (a) "a god", a recorded meaning of the neuter दैवम् — both replaced by options no rule or dictionary makes true [blockers]; the -य shapes of verbs not on the learner's list (उपकृत्य, प्रदाय, उपगम्य, उपगत्य) made ◐ in lesson 2 and wherever they stand, and शक्नुवन्ति ✓, as the editor had ruled; lesson 4's exercise 2 (6) required the ◐ locative भूम्याम्, and asks पर्वते → पर्वतजः; task A's key credited the bare stems कृत, गत; lesson 3's objective 2 and exercise 2 asked a reason of Pāṇini's without "according to Pāṇini"; S0-fe's key now accepts every ✓ nominative singular lesson 3 prints [majors]; a table that sets a rule of 8.2–8.4 before the ending line scores the same in every key, that order resting on a rule read in c06.l03 | all |
| The printing: every course-written line joined, with its pause form beneath, a compound's members hyphenated in the pause form and a vigraha printed in pause form; a parenthesis directly after a Devanagari word holds that word's IAST and nothing else; a derivation a four-column table, a step that belongs to a later lesson one marked line | STYLE_GUIDE §3.1; fact base rows 0.4 and 0.5; the editor's rulings | ✅; corrected at review: the pause lines of lesson 4 hyphenated as the ruling asks (राज-पुरुषः, जल-जम्, स्व-भावः); parentheses that held a number, a pointer or a note after Devanagari words moved into square brackets (eleven in lesson 4, and in lessons 1, 2, 3 and 5 those the parenthesis sweep had missed after a line break or bold markup); two IAST words split at a line-final hyphen, which the site renders with a space, joined; a lesson cites another file of its own chapter by section, not by line number | all |
| Every sūtra number and text in the five lessons and the frame; the padaccheda case labels (3.4.21, 7.2.117); every bracket line (table 0.H) | the data file (`corp/ashd/sutraani/data.txt`), by script: its `s`, `pc`, `an` and `ad` fields, 174 numbers for the fact base; at every round of Pass C, the 254 distinct numbers of the five lessons and the frame | ✅ every text equal to the file's; every bracket line equal to the `an` and `ad` fields, the named exceptions apart — the headings भूते, 3.2.84, and भविष्यति, 3.3.3, printed by name where a rule's reading needs them, and a rule's own heading row printed with its number, as the file's `ad` field gives it (the fact base's table 0.H brought into line with the lessons); corrected at review: 3.4.114, re-read in lesson 1, given its bracket line; the headings behind "(further headings: Teacher Notes)" named in the Teacher Notes of all four teaching lessons by the file's `ad` field — lesson 2's six pointers to Teacher Notes had named none [major, post-fix verification] | l01–l05 |
| kṛt and the niṣṭhā: 3.1.93, 3.2.102, 1.1.26 (D); the k-marker's three jobs — 1.1.5 (Q, owned), 6.4.37 and 6.1.15 with 8.2.30 (D); the two frames of -त, with 3.4.72 on the card (K); the -तवत् form | [REF:kashika 3.1.93] (lines 15604–15606); [REF:kashika 3.2.102] (18698–18702); [REF:kashika 1.1.26] (856–862); [REF:kashika 6.4.37] (63932; 63941); [REF:kashika 6.1.15] (51504; 51508–51511; 51525); [REF:kashika 8.2.30] (78707; 78712–78713); [REF:kashika 3.4.72] (25002; 25004); [REF:whitney1889 §952]; §959; §960; §282a | ✅; corrected at review: 3.4.72's English line said the -त of those roots "is for the doer"; by its च, the Kāśikā says, it keeps the uses it had before — "for the doer as well" (the words *cakārād yathāprāptaṃ ca bhāvakarmaṇoḥ* read in the second witness and marked so); the Hindi extended व् → उ to यज्, whose samprasāraṇa is य् → इ; the instrumental doer of the -त frame cited to Whitney §282a, not §952; वाक् is the Kāśikā's own pada-end example under 8.2.30 (read in the second witness) [major]; मृत is explained, not made, its verb not being on the kṛt card, as the editor had ruled [major]; §960's sentence on the -तवत् of intransitive verbs printed as a FACT line beside the card, as the editor decided | l01, l05 |
| शतृ and शानच् in place of laṭ (3.2.124, D) with its condition; -मान after a stem in -अ by 7.2.82 (K); the -अत् stem by the 3rd plural without its -इ; ददत् ◐ | [REF:kashika 3.2.124] (19086–19091; 19093–19094: *kvacit prathamā-samānādhikaraṇe 'pi*); [REF:kashika 7.2.82] (71174–71176); [REF:whitney1889 §584]; §584b; §444 | ✅ as the fact base set it (its deviation 13; the plan's §7.6 row); corrected at review [major]: the condition — the participle agrees with a word not in the nominative; with a nominative, by a further rule — now stated wherever the rule is (lesson 1 §7, §8 and §20; lesson 5 §7; the chapter frame; the fact base's row 0.10 and its "one grammar point"); the shortcut holds for the parasmaipada verbs only, an Ā verb taking -मान or -आन | l01, l05 |
| The participle inventory card and IR-024; p. 104's "past passive participle" kept with its condition; IR-017's second half (8.2.39 and 8.4.53), with 8.2.40 on the card and झष् opened; p. 96's lines on 8.2.30 | `Sanskritam-Curriculum.pdf` pp. 96 and 104–105, page images; [REF:kashika 3.3.14] (20599–20606); [REF:kashika 8.2.40] (78961–78963); [REF:kashika 8.4.53] (83945–83947); [REF:whitney1889 §802]; §§961–962 | ✅ every 1.x line quoted verbatim, re-read at Pass C; corrected at review: lesson 1 §5 counts its 1.x corrections in full — p. 104, p. 105 and p. 96 twice — and its revision and the chapter frame list them so; 3.3.14's locator printed as the fact base gives it | l01, l05 |
| The absolutive: 3.4.21 (Q); -य by 7.1.37, as the Kāśikā reads it; 6.4.38; तुक् by 6.1.71; 1.1.40; the k-marker card completed | [REF:kashika 3.4.21] (24080; 24082–24087); [REF:kashika 7.1.37] (67711–67713; 67717–67720), and ashtadhyayi.com's text of the Kāśikā after *ahṛtvā*; [REF:laghukaumudi on 7.1.37] (the same site's text); [REF:kashika 6.4.38] (63986–63988; 63991); [REF:kashika 6.1.71] (52776 ff.); [REF:kashika 1.1.40] (1192–1194); [REF:whitney1889 §§989–993] | ✅; corrected at review [majors]: 7.1.37 stated as the Kāśikā reads it — the compound's first member an avyaya other than नञ्, so that *paramakṛtvā* keeps -त्वा — in its English line, the Hindi, derivation (a) and the box that corrects the 1.x gloss (the readings marked as the second witness's); तुक् is त् with one marker, क्, and the उ of तुमुन् is there to say the name (the Nyāsa on 3.3.10, read in the second witness), not two markers each; the four -य shapes of verbs not owned ◐; the nominal-base step (1.2.46, marked: lesson 4) printed in every -त्वा, -य and -तुम् derivation, the retake's included; among the minors: Whitney §991 and Monier-Williams s.v. paṅka quoted verbatim; the completed k-marker card prints the FACT side again, Whitney's §968 on the infinitive, beside the Pāṇinian account | l02, l04, l05 |
| The infinitive: 3.3.10 (D), and -तुम् with इच्छति and शक्नोति by 3.3.158 and 3.4.65 (Teacher Notes); 1.1.39; 8.3.24 and 8.4.58, with यय् opened; the 1.x use of 3.3.10 (p. 107) made exact | [REF:kashika 3.3.10] (20523–20526); [REF:kashika 1.1.39] (1168–1169); [REF:kashika 8.3.24] (80823); [REF:kashika 8.4.58] (84049–84051); [REF:whitney1889 §968]; the fourteen sūtras; `Sanskritam-Curriculum.pdf` pp. 106–107, page images | ✅ the fact base's blocker on 3.3.10 fixed before drafting, every restatement saying that तुमुन् goes after the root that names the purpose; corrected at review: 1.1.39's English line names avyaya the word that ends in such a kṛt, as the Kāśikā does, not the affix; the Kāśikā's स्वादुङ्कारं भुङ्क्ते under 1.1.39 is made by 3.4.26, not 3.4.22 (read in the second witness); Whitney §968f cited for the infinitive only | l02 |
| The agent noun in -तृ, the affix तृच्, its rule unseen until c06.l04, in T5's ✓ cells; स्नाता not printed | [REF:whitney1889 §943]; §1182; [REF:monierwilliams1899] and [REF:apte1890] under each -tṛ stem; T5 (v3.c02.l04) | ✅; corrected at review: objective 4 says four card verbs, in the cells of दाता; Pass C, second round [major]: "Monier-Williams has only a-snātṛ" was false — Monier-Williams lists snātṛ as a pointer to a-snātṛ "not fond of bathing" and has the -तृ noun "one who bathes, a bather" only with a prefix, pra-snātṛ, and Apte has no snātṛ; स्नाता stays unprinted, lesson 2 §14 saying that the opened dictionaries give it no meaning of its own (lesson 2, the fact base twice, the plan's §7.6 row); Whitney §943 cited only for the agent noun, and quoted whole in the fact base | l02 |
| The taddhitas: 4.1.76; the table (5.1.119; 5.2.94 with 8.2.9; 5.2.115; 4.1.4); vṛddhi before a ñ- or ṇ-marked one (7.2.117, Q; a k-marked one by 7.2.118, Teacher Notes); bha before an affix in a vowel or y (1.4.18) and 6.4.148; पाणिनीयम् "taught by Pāṇini" and लौकिकम्; दैवम्'s अञ् by the vārttika देवाद्यञञौ | [REF:kashika 4.1.76] (27717–27718); [REF:kashika 7.2.117] (71937–71940; 71942); [REF:kashika 6.4.148] (66327; 66332; 66338); [REF:kashika 4.2.114] (33228–33233); [REF:kashika 4.3.101] (35921–35922; 35924: *na tu kṛtam*); the Kāśikā under 4.1.85 (27947–27949); [REF:kashika 5.1.44] (40711–40712); [REF:whitney1889 §§1202–1245] | ✅; corrected at review: the two blockers of lesson 3's quiz (row 1); "तल् has no marker" — its ल् is a marker, and vṛddhi comes with a ञ् or ण् marker (or क्, by 7.2.118) [major]; with -तम the group stands in the genitive or the locative, the ablative only with -तर [major]; the exercise 1 key accepts the senses Monier-Williams gives पात्रता and पात्रत्वम्, "the being a vessel" first [major]; the sense of 4.1.92 is joined with the affixes before it too, the default अण् of the heading 4.1.83; बली is इनि's word (5.2.115) in 5.2.94's sense; mamátā is one of Whitney's three -tā words "of special formation"; the e-text's *ṣaṣṭhyārthe* and *maithili* corrected and listed; Pass C, fourth round: श्रेष्ठ is the superlative of प्रशस्य, formed with 5.3.55's इष्ठन्, and the -ईयस् comparatives and -इष्ठ superlatives are named so | l03, l05 |
| The card (5.3.57, 5.3.55, 4.3.143, 5.1.115, 5.2.39, K; -मात्र, -तः and -क by rules in Teacher Notes) and Hit 1.14, read on it | [REF:kashika 5.3.57] (46621; 46624); [REF:kashika 5.3.55] (46583; 46585); [REF:kashika 4.3.143] (36756–36757); [REF:kashika 5.1.115] (42086–42088); [REF:kashika 5.2.39] (43443–43445); [REF:whitney1889 §1222]; §1225; §1242; §1098a; `hitop_u.htm` lines 353–354 | ✅; three findings rejected at review: that 5.4.29's कन् may not be named for बालकः and कुटुम्बकम् — the tradition reads its list as open, for -क in the base's own sense; that the Kāśikā's next lines under 5.1.115, 42089–42090, are unrecorded (the second witness confirms their words); that लोष्ट्रवत् "like a clod" lacks a source (it is the e-text's word, rightly glossed) | l03, l05 |
| The compound: 2.1.3–4, 1.2.46, 2.4.71, with 8.2.7 for an n-stem first member; the upapada (3.2.97, 6.4.143, 1.1.64, 2.2.19); the samāsānta of -राज and -सख by 5.4.91, and महा- by 6.3.46; 2.2.18; Volume 3's kinds filed as Pāṇini files them | [REF:kashika 2.1.3] (7660); [REF:kashika 2.1.4] (7674–7675; 7678); [REF:kashika 2.4.71] (13489; 13493–13494); [REF:kashika 1.2.46] (2818; 2821–2825; 2827); [REF:kashika 3.2.97] (18606–18608); [REF:kashika 6.4.143] (66203; 66207; 66210); [REF:kashika 5.4.91] (49813–49814; 49818); [REF:kashika 2.2.18] (9625 ff.); [REF:kashika 2.2.19] (9676 ff.); [REF:whitney1889 §1249]; [REF:monierwilliams1899] s.v. the -ja compounds | ✅; corrected at review [majors]: the -सख samāsānta made ✓, exercise 1 (9) building राजसखः with lesson 3's 6.4.148, cells drilled 15, as the editor had ruled; the -ज item that asked the ◐ भूम्याम्, row 1; "most of today's eleven tools stand in Book 2" — five do; the minors: the bha base before टच् is राजसखि, not सखि, by 1.4.13 and 1.4.18; 8.2.7 stated with its condition in the assets; the Kāśikā's *svatī pūjāyām* under 2.2.18; Monier-Williams's abbreviation mark kept inside quotations (f˚-born, r˚-born, m˚-born, m˚-king); GLOSSARY.md's row उपपद — the word in the locative of a kṛt rule, the जल of जलज, not "a verb-noun as the second member" (the fact base's erratum, §8 (a)); one rejected: that राजपुरुषः is not the Kāśikā's one example (the lesson calls it its own example, as it is) | l04, l05 |
| The accent card (6.1.223, 6.2.1, K) and IR-026; M1 and M2, the Mahābhāṣya's verse on इन्द्रशत्रुः and its स्थूलपृषती; Whitney §1267 and §1295 | `pmbhassu.htm` lines 170–171 and 157–160; [REF:kashika 6.1.223] (55924; 55928–55929); [REF:kashika 6.2.1] (55955); [REF:whitney1889 §1267]; §1295; `Sanskritam-Curriculum.pdf` p. 82, page image | ✅ the verse printed with every seam the e-text leaves open, four pādas of eleven syllables once joined; corrected at review: "no accent mark is printed in this course before Volume 5" narrowed to the lesson, earlier lessons quoting Whitney's accented forms; the 1.x page credited only with what it says (it names no sacrifice) | l04, l05 |
| Commentary lines: K1–K59 and M1–M2 under the source line "text of the GRETIL e-text"; the readings taken at review from ashtadhyayi.com's text, marked so | the fact base's copies (table 0.E), verified against the GRETIL e-texts on 2026-11-18; at review, ashtadhyayi.com's texts of the Kāśikā, the Laghusiddhāntakaumudī, the Nyāsa and the Padamañjarī (the second witness), by script (`cm.py`) | ✅ every quotation as the fact base's verified copy prints it, with the listed corrections only (each in the plan's §4.6 spelling list, a row entered at review); a reading the copies do not hold prints only as the second witness's, marked where it stands and with no GRETIL line — the Kāśikā's *cakārād yathāprāptaṃ ca bhāvakarmaṇoḥ* under 3.4.72 (lesson 1), its pada-end examples under 8.2.30 (lesson 1), its *paramakṛtvā, uttamakṛtvā* and its reading of *anañ* under 7.1.37, its नानाकृत्य and द्विधाकृत्य, also under 7.1.37, its स्वादुङ्कारम् under 3.4.26 and its line on the उ of रुक् under 7.4.91 (lesson 2), the Laghusiddhāntakaumudī on 7.1.37 and the Nyāsa on 3.3.10 (lesson 2), the Padamañjarī on 1.1.56 (lesson 5); the chapter frame and the fact base's row 0.7 name the exception; the five "to be added" locators worded as finished text at Pass C's second round; rejected at its fourth: that the learner-text statements resting on these readings must be marked in learner text too | l01, l02, l05 |
| Registers: what the language does is FACT, with Whitney only where his section says it; what Pāṇini's rules say, and every derivation, is TRADITION, attributed and asked only in that frame; the Hitopadeśa's date is HISTORY, keyed and hedged; no Hindi parallel (the editor's decision 2) | STYLE_GUIDE §4; fact base rows 0.6 and 0.17 | ✅; corrected at review: each Whitney citation brought to what its section says — §282a for the instrumental doer, §968f for the infinitive, §943 for the agent noun, §956a listing the root paṭh among those that take -ita, §1203a and §1230 quoted verbatim; lesson 3's objective 2 framed "according to Pāṇini" (row 1); two learner-text sentences that cited "the editor's ruling" now point to the lessons that print the facts | all |
| The 26 headwords against Apte and Monier-Williams; their DCS counts (fact base only) | [REF:apte1890]; [REF:monierwilliams1899]; `hitlem.txt` | ✅ every gender and every quoted sense, at every round of Pass C; corrected at review: quotations made verbatim — Monier-Williams s.v. paścāt and paṅka with the dropped words marked, Apte's anusvāra kept in *kaṃkaṇasya*, fifteen fact-base quotations; the homograph numbers given wherever the dictionary has several (Monier-Williams 3. bhāgya and 1. daiva; for the kṛt and taddhita forms, 1. viś, 1. dātṛ and 2. mālīya); "सरः is your first s-stem headword" — false, मनः being a headword since v1.c03.l04 — cut [major] | l01–l05 |
| Ledger 565 → 573 → 580 → 586 → 591 → 591 (26 ledger-new; vocabulary_count 8 · 7 · 6 · 5 · 0; tools added 7 · 9 · 15 · 11 · 0, 131 in the toolbox; cells drilled 18 · 19 · 14 · 15 · 0) | STYLE_GUIDE §8 rules 1–23 (10, 17, 18 and 19 for compounds, denominatives, kṛt and taddhita products); plan §3; the entry ledger (`ledger-entry-v4c04.tsv`, 1004 rows); `work/hw.py`, `work/chk_ledger.py` | ✅ none of the 26 owned before; the participles, absolutives, infinitives and agent nouns of owned verbs, the transparent taddhitas and the compounds of owned members never count, and वृद्धः, आकर्णयति, दैवम्, स्वभावः and युद्धम् count once; corrected at review: lesson 4's cells drilled 14 → 15 with the राजसखः item; lesson 2's review list claimed a cell, गृहे, it does not drill | all |
| Station 0: three items arriving from Chapter 3 (S0-ej, S0-ek, S0-el); ten booked in the chapter (S0-fa … S0-fj), two of them for v4.c05.l01 and one for v4.c05.l02 | v4.c03.l05 §20 and v4.c03.l06 §20; [REF:cepeda2006]; table 0.I | ✅ every booking identical in its booking and its running lesson; corrected at review: S0-fe's key (row 1); lesson 4's Station 0 item 2 named one marked line of lesson 2's derivation (a), which has two [major, post-fix verification]; the exam's prompts 1 and 2 name their sentences and roots (the finding disputed between its verifiers, adjudicated); the S0-fg booking printed in pause form, its items after "·", by the editor's ruling at drafting (commit 6f827dd) | l01–l05 |
| The Chapter 4 exam: one closed-book 45-minute sitting, 2 of its minutes for instructions; five tasks (A 6, B 7, C 12, D 11, E 7 minutes; 30 + 20 + 18 + 12 + 14 = 94 marks); pass = every task at its pass mark and the §19 quiz at 7/10; the toolbox card of 131 open for task C only; Station 0 (about ten minutes) before the sitting and outside it, the room time about 55 minutes | plan §4.4 (the exam shape) and its §7.6 rows; the fact base's deviation 10 and the editor's decisions 6 and 7 | ✅; corrected at review [majors]: §9's drill said task A (4)'s दृष्टः and task C (2)'s लौकिकम् aloud — seven words now, अष्ट carrying ष्ट and कौतुकम् the औ; the booklet printed task C (1)'s heading while task B was open, and task D's page, in hand during tasks A and B, worked out items of both — tasks A and B on a leaf handed out alone at minute 2 and collected at minute 15, when the rest of the booklet is handed out with a sheet that prints task C's three items above the card, taken back at minute 27; task C's three derivations had ten minutes — the minutes re-cut; retake B′1 (4) shared its sentence and absolutive with lesson 2's exercise 1 (3), task B's remediation exercise — now मकरो वानरस्य कथां शृणोति → श्रुत्वा, the key saying why it asks श्रुत्वा as B′1 (2) does; retake C′ (1), प्रविश्य, gains the step that blocks guṇa (7.3.86 stopped by 1.1.5, ल्यप् counting as the k-marked क्त्वा, 1.1.56, labelled); task D's question (6) asks what happens to the traveller and what he then does; task A's key no longer credits bare stems; the remediation item of each task fits its five minutes | l05 |
| The passages: N3a, the first two sentences of Hit 1, kathā 1, the prose after 1.5; N3b, the prose after 1.16, unseen in the exam; the retake's D′, Hit 2, kathā 8, the prose after 2.123; Hit 1.14 on lesson 3's card; Hit 0.31, the source line of दैवम्; the thread verse, Hit 0.36; the serial, after the Pañcatantra's Book 4 frame story | `hitop_u.htm` lines 315, 365, 2050, 353–354, 215–216 and 234, and `vispancu.htm` lines 5261–5285, as the fact base copied them, verified against the e-texts on 2026-11-18; the DCS text of N3a (`Hitopadeśa-0001`), and at review the DCS Hitopadeśa, Book 4 (`Hitopadeśa-0004`, sent 354513–354517) | ✅ every passage as the verified copy prints it, every printing change listed, the counts 20/4, 8/1, 45/9 and 22/4; corrected at review: task D's passage is "a later part" of the old tiger's story, not "the next part"; D′ shares no sentence with Chapter 3's D′, though ततः, तम् and शशकः recur; the Pañcatantra cited by book and story in learner text, its e-text line numbers in Teacher Notes; Pass C, third round [major]: lesson 2 §13 supported "वदति takes the person spoken to in the accusative" with the Hitopadeśa's *taṃ maṇḍūka-nātham avadat* "he spoke to the lord of the frogs" (Book 4), where in the story the lord of the frogs is the speaker and the snake answers him — the e-text's accusative a slip and the gloss reversed; learner text now rests on Apte s.v. vad, and the Teacher Notes and the fact base say why the line is not cited; केनचित् of N3a listed (◐), not taught; Citragrīva's flock "the doves", as v3.c06.l02 names it | l01, l02, l03, l05 |
| Pointers to other lessons and to sources | each lesson named, opened | ✅ corrected at review: वाक् a headword since v1.c05.l01; चरन् read in lesson 1, not owned before it; उक्तम् met in तेन उक्तम् on v3.c02.l05's R2 card, and that lesson's उक्तं च named; v3.c05.l04 printed its vigrahas in pause form in its exercises and keys, not everywhere; lesson 4's Teacher Notes no longer say that lesson 3 is not on disk, nor that GLOSSARY.md's row उपपद is still to be corrected; the line numbers of other files of the chapter replaced by sections | l01–l05 |
| Class plans and minutes: every class plan sums to 45 with every exercise and the quiz placed; every §21 sums to its self_study_minutes | fact base checklist item 11; the editor's ruling on class plans | ✅; corrected at review [majors, Pass B and the post-fix verification]: slots of lessons 1–4 that could not hold what was put in them re-cut to what they hold, the overflow sent home (self-study 50 · 48 · 47 · 46 · 40 in the drafts, 57 · 53 · 55 · 56 · 40 after the review); lesson 3's 4.1.95 had no slot, and Step 4 is read at home; each drill line of lesson 4's §9 timed after the rule it drills | l01–l05 |

**Sources that could not be opened in this session, and what replaced them.** The fact base was
written on 2026-11-18 with the GRETIL e-texts open, and its copies of their lines (tables 0.E and 0.J)
were verified against them then. The review (2026-12-04 → 2026-12-06) ran in a later session, in which
the GRETIL e-texts could not be opened (downloads refused by the session's permissions), nor
archive.org, catalog.hathitrust.org, worldcat.org, en.wikipedia.org or www.sanskrit-lexicon.uni-koeln.de.
Opened locally instead: the Aṣṭādhyāyī data file (`sl.py`), ashtadhyayi.com's text of the Kāśikā and
of the other commentaries, the second witness (`cm.py`), Whitney (`wh.py`), Apte (ap90) and
Monier-Williams (mw), the DCS CoNLL-U files of the Hitopadeśa, the owned-word ledger, and the 1.x
book's pages as the fact base records them. Every commentary line and passage was checked against the
fact base's GRETIL copies, the commentary lines also against the second witness and the Hitopadeśa
passages against the DCS text; a reading the review took from the second witness alone is marked so where it stands
and cites no GRETIL line (the rule settled at this review). The one HISTORY statement, the Hitopadeśa's
date (c. 9th–12th century CE on the scholarly estimate; lesson 1 §4, lesson 5 §4), prints with the
date and the hedge v4.c03.l04 printed (its "is placed" read "is dated"), search-confirmed at that chapter's review (its row above, under v4.c03).

Open item: the GRETIL line numbers of the readings taken from ashtadhyayi.com's text could not be
given — the Kāśikā's *anañ* reading under 7.1.37 (*paramakṛtvā, uttamakṛtvā*; lesson 2's Teacher
Notes; the fact base's K15 and its L2 Step 3; its row 0.7) and the Kāśikā's *cakārād yathāprāptaṃ ca
bhāvakarmaṇoḥ* under 3.4.72 (the fact base's K9). Nothing is left to reword: each place already says
that the reading was taken from ashtadhyayi.com's text (the second witness) and cites no GRETIL line,
because the e-texts could not be reached from the session. When they can be opened, the line numbers
may be added at those places.

## Review-pass findings — v4.c04 (2026-12-04 → 2026-12-06)

| Pass | Finding | Resolution |
|---|---|---|
| A, lessons 1–4 | Accuracy, one reviewer per lesson, every finding checked by an evidence verifier and every blocker or major one also by an independent skeptic: a finding confirmed when no verifier refuted it (a minor one, when the evidence verifier did not refute it), rejected when every verifier that saw it refuted it, otherwise disputed and adjudicated; each reviewer returning a coverage record. Run on lessons 1–4 first (2026-12-04 → 2026-12-06), the exam being drafted after them: 65 confirmed (2 blockers, 16 major, 47 minor), 2 rejected, none disputed. Lesson 1: 19 (4 major, 15 minor) — 3.2.124 stated without its condition in the Hindi and the Revision; "सरः is your first s-stem headword", false (मनः, v1.c03.l04); the Kāśikā's pada-end example under 8.2.30 is वाक् itself; the editor's ruling that मृत is explained, not made, not carried out; among the minors: 3.4.72's English line; the 3rd-plural shortcut, for the parasmaipada verbs only; the Hindi's व् → उ said of यज्; Whitney §282a for the instrumental doer; the pointers to वाक्, चरन् and उक्तम्; the 1.x corrections counted in full; a seam missing from the join note. Lesson 2: 14 (4 major, 10 minor) — 7.1.37 stated without the Kāśikā's reading of अनञ्पूर्वे, an avyaya other than नञ्; the four -य shapes of verbs not owned still ✓ and शक्नुवन्ति still ◐, against the editor's rulings; तुक् and तुमुन् each given two markers, where the उ is there to say the name; among the minors: the nominal-base step (1.2.46) missing from the derivations; 1.1.39's English line; स्वादुङ्कारम् made by 3.4.26, not 3.4.22; केनचित् listed, not taught; objective 4's count; the 1.x lesson credited with more than it has; two quotations made verbatim. Lesson 3: 15 (2 blockers, 4 major, 9 minor), 1 rejected — the blockers, both of the quiz: Q1's (c) "a verb ending", which 5.3.56 तिङश्च makes defensible (the editor's ruling to replace it not yet carried out), and Q9's (a) "a god", a recorded meaning of the neuter दैवम् in both dictionaries the lesson cites; both replaced by options no rule or dictionary makes true (quizcheck PASS); the majors: the exercise 1 key's senses of पात्रता and पात्रत्वम्; "the thing surpassed stands in the ablative" said of -तम too; "तल् has no marker"; a six-minute slot holding two derivations, a Q sūtra and six D tools. Lesson 4: 17 (4 major, 13 minor), 1 rejected — the -सख ruling not carried out (exercise 1 (9) राजसखः added, cells drilled 15); S0-fe's key to accept every ✓ nominative singular; exercise 2 (6) required the ◐ भूम्याम्; "most of today's eleven tools stand in Book 2" — five do; among the minors: the pause lines hyphenated; 8.2.7's condition in the assets; eleven parentheses after Devanagari words; the Hindi's reason for the place of 8.2.7. The two rejected: A-l03#13 (5.4.29's कन् named for बालकः and कुटुम्बकम्, defensible because the tradition reads its list as open) and A-l04#14 (राजपुरुषः called the Kāśikā's own example, as it is). 271 fixes applied, all clean (commit 3ef9742). | fixed; pass |
| A, the exam | Pass A on lesson 5, drafted on 2026-12-06 and reviewed with Passes B, C and D: 12 confirmed (5 major, 7 minor), 1 rejected. The majors: the editor's ruling on §9's drill not carried out — दृष्टः and लौकिकम्, answers of tasks A and C, said aloud before the sitting; the ruling on retake B′1 (4) not carried out — its sentence and its absolutive those of lesson 2's exercise 1 (3), task B's remediation exercise; retake C′ (1)'s प्रविश्य derived without the step that blocks guṇa; task D's question (6) and its key out of step; task A's key crediting bare stems. Among the minors: two parentheses that held notes; the drill's व said with the lips close; task E's key naming a seam mark the task does not have; the accent card's pointer to a verse that §4 does not hold; D′ said to share none of the words of Chapter 3's D′; a Teacher-Notes heading that said learner text prints no number of its sūtras, where it prints 1.1.56; the remediation item for task A cut to five minutes. Rejected: A-l05#10 (the cells drilled already 18 · 19 · 14 · 15 · 0: Pass A on lesson 4 had made the change). | fixed; pass |
| B | Policy and load (10 confirmed, all major; 6 rejected, one of them a claimed blocker; 1 disputed between its verifiers, B#11). The class plans of lessons 1–4 (B#1–B#4): each slot that could not hold what was put in it re-cut to what it holds, the overflow sent home and the self-study minutes raised (50 · 48 · 47 · 46 · 40 → 57 · 53 · 52 · 56 · 40); the -य of verbs not owned ◐ wherever lesson 2 and the exam used it (B#6); retake B′1 (4) and §9's drill (B#8, B#9, held and adjudicated); the booklet, whose pages printed task C (1)'s heading while task B was open (B#10); task C's three derivations in ten minutes, the minutes re-cut to A 6, B 7, C 12, D 11, E 7 (B#12); lesson 3's objective 2 and exercise 2, which ask a reason of Pāṇini's, framed "according to Pāṇini" (B#13). Rejected: five because Pass A on lessons 1–4 had already made the change, the reviewers having read the drafts (B#0, the claimed blocker, lesson 3's Q1 option (c); B#5, the राजसखः item; B#7, शक्नुवन्ति ✓; B#14, "five of today's eleven tools"; B#15, objective 4's "four card verbs"), and one as defensible as written (B#16, "Secondary Suffixes", the plan's own title and the promises' wording). Disputed: B#11, Station 0's prompts 1 and 2, which invited sentences and forms the tasks ask (adjudicated, below). | fixed; pass |
| C, first round | Citations (11 confirmed: 2 major, 9 minor; 3 rejected). The majors: retake B′1 (4) and §9's drill, the editor's rulings not yet followed (C#0, C#1, held and adjudicated with B#8 and B#9). Among the minors: two learner-text sentences citing "the editor's ruling" point to lessons 2 and 4; fourteen parentheses after Devanagari words that held something other than IAST; Monier-Williams's homograph numbers (3. bhāgya, 2. mālīya); Apte's anusvāra kept in *kaṃkaṇasya*; Whitney §956 lists the root paṭh, not paṭhita; the exam's accent card pointed to a verse its §4 does not hold; the fact base's table 0.H prints a rule's own heading row with its number, as the data file and the lessons do; Whitney §1230 verbatim in the fact base. Rejected, as defensible as written: C#4 (the Kāśikā's next lines under 5.1.115, 42089–42090, which the second witness confirms), C#5 (लोष्ट्रवत् "like a clod", the e-text's word) and C#10 (the three absolutives of the e-text's chain under 3.4.21). | fixed; pass |
| D | Coherence (8 confirmed: 2 major, 6 minor; none rejected). The majors: retake B′1 (4), as above (D#0, two of its fixes held and adjudicated); GLOSSARY.md, where none of the fact base's §8 (c) duties had been done — twelve rows added (कृत्, निष्ठा, शतृ · शानच्, तुमुन्, तृच्, तुक्, तद्धित, वृद्ध, मतुप्, टि, समासान्त, गति) and six updated (अव्यय, समास, क्त्वा · ल्यप्, उपपद, प्रादि, प्रातिपदिकम्), the false row उपपद re-defined (D#1). The minors: a table that sets a rule of 8.2–8.4 before the ending line scores the same in every key, as lesson 4 had it; the pause lines of lesson 4's जलजम् and स्वभावः hyphenated; "Chapter 4, as delivered" added to the volume frame; four rows added to the plan's §7.6 — the -य of verbs not owned ◐, झष् and यय् opened, the -सख samāsānta ✓, N3b at line 365; "the doves", as v3.c06.l02 names Citragrīva's flock; lesson 1's card rules printed with their IAST, as lessons 3 and 4 print theirs. | fixed; pass |
| A (exam), B, C, D applied together; the held findings adjudicated | The reviewers of these passes read the drafts (commit 10de48e), while Pass A's fixes to lessons 1–4 were applied first (commit 3ef9742). 217 fixes were applied; 9 were found already made by a fix applied for the same problem; 17 fixes of four findings (B#8, B#9, C#0, C#1) and 2 of D#0's were superseded by the fix applied for the same problem (A-l05#0, A-l05#1); 2 of C#1's were held, because they contradict the text as fixed (commit 9dccf08). Six findings were held — five whose fixes collided with the fix already applied for the same problem (B#8, B#9, C#0, C#1 and D#0's two key notes) and one disputed between its verifiers (B#11) — and adjudicated in three groups against the text as it then stood, one adjudicator per group and a second reader for every fix decision: the §9 drill (B#9 resolved; C#1's fix) — seven words, not eight: श्रेष्ठः, applied first, carries ष्ठ, not the ष्ट the editor's ruling asks for; अष्ट, the only owned ष्ट word, is already item 3, and every other ष्ट form on the kṛt card is an answer; retake B′1 (4) (B#8 and C#0 resolved; D#0's fix) — the pair applied stands (मकरो वानरस्य कथां शृणोति → श्रुत्वा), and the key and the fact base now say why it asks श्रुत्वा as B′1 (2) does: the other ✓ absolutives are answers of lesson 2's exercise 1 or said before the sitting; Station 0's prompts 1 and 2 (B#11's fix, corrected by the second reader) — the prompts name their sentences and roots, so that no learner says aloud रामो वनं गतः or a form a task asks, and the editor's example सीता वनं गता and the lot condition stand. 12 fixes, one of them merged by hand: C#1's and B#11's fixes to the same guard sentence of §22 (commit d2c80fa, whose message counts seven findings). | fixed |
| C, second round | Citations again (2026-12-06), on the chapter as reviewed (commit 2d45820), with the fact base's whole 24-item checklist (the sūtras, bracket lines and commentary lines by script; Whitney; the dictionaries; the passages; the 1.x pages; the HISTORY and TRADITION callouts) and every citation-bearing hunk of the review's diff; coverage record 24 items. 10 confirmed (1 major, 9 minor), none rejected; 31 fixes applied (commit 47a446c). The major (C2#0): "Monier-Williams has only a-snātṛ" (lesson 2's Teacher Notes, the fact base twice, the plan's §7.6 row) was false — Monier-Williams lists the stem snātṛ as a pointer to a-snātṛ "not fond of bathing" and has the -तृ noun "one who bathes, a bather" only with a prefix, pra-snātṛ (Nir.); Apte has no snātṛ. The decision not to print स्नाता stands; lesson 2 §14 now says that the opened dictionaries give it no meaning of its own (in the drafts since eeecca9; in the fact base since e4305e7). The minors: the five "to be added" GRETIL locators worded as finished text (read in ashtadhyayi.com's text of the Kāśikā, the second witness; no GRETIL line cited); four more readings from that text marked where they stand (lesson 1 under 8.2.30; lesson 2 under 3.4.26 and 7.1.37), the chapter frame and the fact base's row 0.7 naming them; Whitney §1203a verbatim; the Kāśikā's *svatī pūjāyām* under 2.2.18; Monier-Williams's homograph numbers (1. daiva, 1. viś, 1. dātṛ); the Pañcatantra cited by book in learner text; lesson 2 §13's Hitopadeśa sentence cited by its book (4); two fact-base Whitney quotations given whole; Whitney §943 cited only for the agent noun. | fixed; a major finding: the rounds go on |
| C, third round | On the chapter after the second round's fixes (commit 47a446c): the whole checklist again, every citation changed since 10de48e first; refuted findings not re-raised. 5 confirmed (1 major, 4 minor), none rejected; 10 fixes applied (commit 0213081). The major (C3#0): lesson 2 §13 supported "वदति takes the person spoken to in the accusative" with the Hitopadeśa's *taṃ maṇḍūka-nātham avadat* "he spoke to the lord of the frogs" (Book 4); in the story the lord of the frogs is the speaker and the snake answers him (*sarpo brūte deva …*; DCS Hitopadeśa-0004, sent 354513–354517), so the e-text's accusative is a slip and the gloss reversed who speaks to whom. Learner text now rests on Apte s.v. vad ("address, speak to"); the Teacher Notes and the fact base say why the line is not cited (in the drafts since eeecca9). The minors: two pointers overstated v3.c05.l04's pause-form vigrahas (its exercises and keys, not everywhere); the serial's source line in learner text by book and story, the e-text line moved to Teacher Notes; two IAST words split at a line-final hyphen, which the site renders with a space, joined; lesson 2's flag on the 1.x pp. 106–107 lines records their re-reading. | fixed; a major finding: the rounds go on |
| C, fourth round | On the chapter after the third round's fixes (commit 0213081): the second and third rounds' diffs hunk by hunk, every citation-bearing hunk of the review's diff (from 10de48e), then the whole 24-item checklist; refuted findings not re-raised. 6 confirmed (all minor), 1 rejected; 43 fixes applied (commit 3734117): task D's passage (the prose after Hit 1.16) is "a later part" of the old tiger's story, not "the next part" — verses 1.6–1.16 and the prose around them stand between it and the two sentences lessons 1 and 2 read (six places: the chapter frame twice, the volume frame, lesson 5 three times; lesson 1 §4 already said "a later part"); श्रेष्ठ, "best" — with the ablative, "better than" — is the superlative of प्रशस्य, formed with 5.3.55's इष्ठन्, and the -ईयस् comparatives and -इष्ठ superlatives are named as such (lesson 3, the fact base, the plan); quotations made verbatim — Monier-Williams s.v. paścāt marks the words dropped inside its first parenthesis (lesson 2 §14, the fact base); Monier-Williams's abbreviation mark kept inside quotations — f˚-born, r˚-born, m˚-born, m˚-king — with what each letter stands for (lesson 4 §15 and its keys, lesson 5's retake key, the fact base); fifteen fact-base dictionary quotations (dropped words marked, sense and homograph numbers restored, Apte's SLP1 rendered in IAST), and mālīya's sense quoted whole; lesson 1's inventory-card pointer to Teacher Notes narrowed to the two cases the notes explain (पचति, अस्ति). Rejected (C4#0): that three learner-text statements resting on the second witness's readings must be marked in learner text too — the statements are true, the work is cited by sūtra, and the marks stand in Teacher Notes, as the second round's verifier had already weighed. | ✅ no blocker or major finding: the citations rounds for this chapter end here (plan §7.6: a round is repeated until one returns no blocker or major finding). |

Totals: the four passes confirmed 106 findings (2 blockers, 35 major, 69 minor) and rejected 12; one
more, B#11, was disputed between its verifiers and adjudicated. They were applied in three steps: 271
fixes for Pass A on lessons 1–4 (commit 3ef9742, 2026-12-06); 217 for Pass A on the exam with Passes
B, C and D, 9 found already made, 17 fixes of four findings and 2 of D#0's superseded by the fix
applied for the same problem, and 2 of C#1's held (commit 9dccf08, 2026-12-06); then 12 for the six
findings held and adjudicated (commit d2c80fa, 2026-12-06). Coverage records: Pass A, one for each of
the five lessons; Passes B, C and D, one each. The three citation rounds after the review (Pass C's
second, third and fourth) confirmed 21 more findings (2 major, 19 minor) and rejected 1, with 84 fixes
applied (commits 47a446c, 0213081 and 3734117); they are not counted in the totals of the four passes.

The editor's corrections outside the passes: the rulings on the drafters' questions, given after the
drafts and before the review — among them the -य of verbs not owned ◐, शक्नुवन्ति ✓, the -सख samāsānta
✓ with exercise 1 (9), the replacement of lesson 3's Q1 option (c), and the exam's drill and retake
B′1 (4) — which several drafts did not yet follow and the review enforced; the S0-fg booking printed in
pause form, its items after "·", at drafting (commit 6f827dd); the adjudication of the six held
findings, with one fix merged by hand; and, at the post-fix verification, the one intended change of a
quiz option's text, lesson 2's Q10 (c), "the king of the doves", its key and its spread unchanged.

Post-fix verification: every changed file re-read against the drafts (commit 10de48e), hunk by hunk,
in six jobs — one per lesson (V-l01 … V-l05) and one for the chapter frame, the fact base, the volume
frame, GLOSSARY.md and the plan (V-frame) — run in two batches (lessons 1–4 while the held findings
were adjudicated; then lesson 5 and the frame on the adjudicated text). Each job was told which
second-round fixes sat within two lines of a first-round edit (24 of them) and asked whether the two
agree; every claimed leftover was checked by an evidence verifier and, if major, by an independent
skeptic: 45 follow-ups confirmed (5 major, 40 minor), 5 claimed defects refuted, and 4 minors left
without a verdict (V-l04#3–#6). By job: V-l01 8 (all minor); V-l02 7 (1 major); V-l03 6 (1 major);
V-l04 3 (1 major) and the 4 without a verdict; V-l05 7 (1 major); V-frame 14 (1 major). 118 fixes were
applied, 3 found already made, and 9 superseded by the same change found in another job (V-l05#1,
V-frame#1 (two), V-frame#7 (three), V-frame#9 (two), V-frame#11) — each the same point stated the same
way (commit ae1c6ff). The majors: lesson 2's six pointers to Teacher Notes that named no heading (a
bullet now lists 3.1.3, 6.4.22, 8.1.16, 8.2.1 and 8.2.108 by the data file's `ad` field, and states
8.2.1); lesson 3's 4.1.95, read in no slot (Step 4, with derivation (c), read at home; self-study 52 →
55); lesson 4's Station 0 item 2 (two marked lines in lesson 2's derivation (a), not one); lesson 5's
booklet (the leaf of tasks A and B alone at minute 2, the rest with the task C sheet at minute 15, since
task D's page worked out B1 (3)'s आगम्य and A (4)'s दृष्ट-); the fact base's end-of-chapter ledger (the
rulings: the -य of verbs not owned ◐, शक्नुवन्ति ✓, ददत् ◐; N3b's उपगम्य L). The four follow-ups without
a verdict were adjudicated against the text with every other follow-up applied, one adjudicator and a
second reader: all four real, 8 fixes (commit 2d45820) — lesson 4 §6's pointer to §8 (the sentences
are read at home); the timing plan's "§15 (2) (3)"; each drill line of §9 timed after the rule it
drills (Drill 2's टच् line had stood before 5.4.91; Drill 1's items 2–5 had no slot); the bha base
before टच् is राजसखि, not सखि, by 1.4.13 and 1.4.18. In all, 49 follow-ups confirmed (5 major, 44 minor —
45 by the verifiers, 4 by adjudication) and 126 fixes. The 5 refuted, each defensible as written: on
lesson 2, Q10 (c) "the king of the pigeons" (कपोत is "dove, pigeon", and an option's text may change
only by the editor at commit, which V-frame#14 then asked for), Q4's key, and §13's choice of the
Kāśikā's counter-examples under 7.1.37 (V-l02#1, #2, #5); and two that asked for the "to be added"
GRETIL locators to be dropped or reworded (V-l02#9, V-frame#2), which the second citation round then
worded as finished text. Self-study after the review: 57 · 53 · 55 · 56 · 40 (50 · 48 · 47 · 46 · 40
in the drafts).

Status change: v4.c04 chapter frame and lessons 01–05 `draft` → `reviewed`. The Volume 4 frame
(curriculum/volume-4/volume.md) stays `draft` until the volume's last chapter ships; its text states
what Chapter 4 delivered, as the fact base's §8 (c) says it must when the chapter ships, with the ✓
sets as the lessons now print them. Volume 4 so far: 19 lessons, 83 ledger-new words, 591 readable
words (508 → 591); of the canonical exits 521 · 537 · 565 · 591 · 617 · 627 the first four are
reached. The course has 110 reviewed lessons (91 in Volumes 1–3, 19 in Volume 4).

Decisions recorded with this chapter: text read or said in the room before a sitting — Station 0's
prompts and their keys, a pronunciation drill — never works out a sitting item: a prompt whose free
answer could be a form or a sentence that a task, a retake or the quiz asks names its sentences or
roots, and a drill word is never a form that a task or a retake asks the learner to make, a word
already in the drill carrying a sound that no owned word answering nothing carries, or the drill
dropping it; the pages a learner holds while a task is open hold nothing that works out an item of
that task, a leaf of the tasks before it being handed out alone and collected before the next pages
are handed out; a retake item shares neither a sentence nor an answer form with the remediation
exercise its task sends the learner to, and where the closed set of ✓ forms is too small (the
Chapter 2 rule) a form may repeat inside the retake set, the key saying why; a lesson never cites a
line number of another file of its own chapter, but the section; a reading taken from a text other
than the one the policy names (here ashtadhyayi.com's text of the commentaries, the second witness,
while the GRETIL e-texts could not be opened) is marked so where it stands, and the chapter frame's
and the fact base's statement of the commentary source names the exception; when the review changes
a key, a table or a ledger that the fact base copies, the fact base's copy changes in the same commit.
They are entered after the table of the Volume 4 plan's §7.6, where three rows entered at release
carry the points later chapters must follow: 7.1.37 as the Kāśikā reads it; the plan's text amended
on the -ईयस् comparatives and -इष्ठ superlatives; the ✓ sets at the exit of Chapter 4, with ददत् ◐ and
the -इन् words ✓ in the nominative singular only. No rule is added to STYLE_GUIDE.md at this review.

The editor's ten decisions on the fact base (its §7), 2026-11-18: (1) the forms policy of row 0.2
stands — a ✓ form printed in a lesson's table is scored as a form whatever rule makes it, the K rule
itself never asked — and is entered as a row of the plan's §7.6; outcome: applied as written, the
-मान forms, लब्ध, the active गतः and the -तर/-तम forms scored as forms and their K rules never asked;
(2) no Hindi parallel prints in Chapter 4 — outcome: none prints; (3) the retake's D′ reads Hit 2,
kathā 8, line 2050 — outcome: as decided, its Teacher Note corrected at review (no sentence of Chapter
3's D′ recurs, though ततः, तम् and शशकः do); (4) स्वभावः — closed by the verification, both
dictionaries cited; (5) the -तवत् of every -त of the card stays ✓, with §960's sentence printed as a
FACT line beside the card — outcome: as decided; (6) all 131 rows print on the exam card, as Chapter 3's printed all 89, a row whose carried word a task
asks with no bracket — outcome: no row carries a bracket line, as on Chapter 3's card, and the card
shares its sheet with task C's three items since the review;
(7) the examiner draws task C (1) by lot, आगत्य or गत्वा — outcome: as decided, with the lot condition
on Station 0's prompt 2 kept at the adjudication; (8) the lessons print the Hitopadeśa's वार्ता and
every key accepts वार्त्ता — outcome: as decided; (9) M2 paraphrased on the accent card, its Sanskrit in
Teacher Notes — outcome: as decided; (10) the quiz options ordered so that `scripts/quizcheck.py`
passes — outcome: it passes for all five lessons, three option texts having been changed at review
(lesson 3's Q1 and Q9, lesson 2's Q10 (c)). The plan's §7.6 gained the
thirteen rows of the fact base on 2026-11-18; at review three of them were amended (the exam's minutes,
the reason स्नाता is not printed, शक्नुवन्ति ✓) and five rows were added (the §4.6 spelling list and four
of Pass D); checked at release against the lessons as reviewed: all hold.

## Erratum — v1.c01.l02 §4, the Māheśvara sūtras (2026-11-10)

Found by the v4.c01 fact base (its §8 and open item 4) and decided by the editor (its §7,
decision 4).

| Claim as shipped | Source | Verdict | Where |
|---|---|---|---|
| "The Aṣṭādhyāyī opens with fourteen little sound-lists" | the Aṣṭādhyāyī data file (3,983 numbered sūtras, the fourteen not among them); the Kāśikā's comment on the fourteen, which precedes 1.1.1 [REF:maheshvarasutras] [REF:kashika] | ✅ corrected: "is handed down with fourteen little sound-lists at its head" | v1.c01.l02 §4 |
| "arranged for maximum rule-writing efficiency" | STYLE_GUIDE §7 (no claim of scale without a number, a method and a source) | ✅ reworded to what the arrangement does: a rule can name a whole span of sounds with a two-letter abbreviation | v1.c01.l02 §4 |
| the legend told with "a verse ascribed to Nandikeśvara", "at the close of his cosmic dance" and "honoring the inventory's perfection" | Volume 4 plan §7.3 Q2 (no verse and no ascription without a citable edition) | ✅ reworded: "In a traditional telling, Śiva danced and sounded his two-headed drum … fourteen times"; still TRADITION, still never assessed for its content | v1.c01.l02 §4 |

The two Volume 1 exam cards that ask for the register of the legend (v1.c01.l05 task D, v1.c02.l07
task D) are unchanged: they test the label, not the wording.

## Volume 4 plan — how it was made and checked (2026-11-10)

`research/notes/vol4-plan.md` binds the six chapter fact bases of Volume 4 — पाणिनीयम् · The
Pāṇinian System (B1 → B2): 28 lessons in six chapters (4 · 4 · 6 · 5 · 5 · 4), 119
ledger-new headwords (508 → 627; planned exits 521 · 537 · 565 · 591 · 617 · 627), and 238
distinct Aṣṭādhyāyī sūtras in learner text. The plan's §7 records every stage below; the
scripts it names are kept in `research/evidence/vol4-plan/`.

| Stage | What it checked, and against which sources | Result | Recorded in the plan |
|---|---|---|---|
| Three candidate designs (derivation-first, reader-first, system-first), three judges (a Pāṇinian, a pedagogue, a house editor) | each design's sūtras, forms, derivations, load and texts | derivation-first ranked first (rank points 9, mean score 56.3 of 70), reader-first second (5; 52.0), system-first third (4; 49.3) | opening; §7.1, §7.2 |
| Synthesis on the derivation-first spine, with grafts from the other two | every error a judge found re-verified before it was changed: the sūtra in the local Aṣṭādhyāyī data file (`corp/ashd/sutraani/data.txt`, 3,983 entries), the commentary line in the GRETIL Kāśikā (`jvkasipu.htm`) and Laghusiddhāntakaumudī (`varlghku.htm`) e-texts, the form or statement in Whitney 1889, the passage by line in the GRETIL Hitopadeśa (`hitop_u.htm`), Pañcatantra (`vispancu.htm`) and Mahābhārata (`mbh_03_u.htm`) e-texts; headwords against the compiled ledger of Volumes 1–3 and Monier-Williams, Apte spot-checked; tense, form and lemma frequencies counted from the DCS corpus (Hitopadeśa, Viṣṇupurāṇa) | every judge's error fixed or kept with a reason; 8 more errors found at synthesis, among them one double-counted headword (प्रभातम्, owned since v2.c01.l03) | §7.1, §7.2 |
| Completeness critique | what the synthesis left wrong or unhomed; where a source decides a gap, its row cites it (Whitney sections, the data file, the Laghusiddhāntakaumudī e-text, the 1.x PDF, the ROADMAP's Volume 5 chapters, the IMPROVEMENT_REPORT's loci) | 46 gaps, each fixed | §7.4 |
| Check of the repair | the repaired text against the 46 fixes | 17 new problems, all fixed | §7.3 (the editor's confirmation) |
| The 19 open questions | decided by a deputy in a fixed order (correctness; the ROADMAP's chapters and lesson counts; one point per lesson and at most 8 headwords; later lesson or Volume 5 rather than overload; the ledger chain) | all 19 confirmed by the editor on 2026-11-10 | §7.3 |
| Line-by-line review by fourteen readers: for each chapter block a Pāṇinian checker (every form re-derived, every sūtra's number and text looked up in the data file, every derivation walked, every Kāśikā and Laghusiddhāntakaumudī line and every passage re-found in its e-text) and a course editor (order of teaching, headwords against the ledger and the dictionaries, joined lines against the printing rule, figures against their tables); for the volume frame one reader for the tables and arithmetic of §3 and §4.0, one for the principles, the exit profile and §5–§7; every finding challenged by a skeptic | the same sources | 215 confirmed (10 blockers, 72 major, 133 minor), 14 rejected; applied most severe first: 317 fixes as written, 11 already made by an earlier fix, 47 collisions merged in 41 clusters by a deputy and re-checked by a second reader (29 edits) | §7.5 |
| Post-check through four lenses (tables and arithmetic; restatements of every changed point, in two halves; the form and the Sanskrit of every added or changed line), each finding challenged | the edited text against itself and the sources above | 33 confirmed (14 major, 19 minor), 5 rejected; all applied | §7.5 |

The ten blockers of the review (the plan's §7.5 table): the अकः of 6.1.101 was filed as a
genitive in the case-code table (it is an ablative, "after an ak"); 8.3.34 was said to "keep"
the स् of नमस्ते, where it replaces a visarga with स्; शृण्वन्ति was derived by 6.1.77 (found by two
readers; its व् comes by 6.4.87); the steps of दा → ददौ stood in the wrong order; joined lines
were left unjoined (a space after a consonant-final word before a vowel in यण् आदेशः;
वानरी अस्ति for वानर्यस्ति; a cited root before इति); the intermediate string of कपोतराजः was
wrong; and the steps of भवान् stood in the wrong order (6.4.14 lengthens before नुम् is added).

Final arithmetic, re-run by script after the last edit: 119 new headwords, none owned
before, none counted twice; 508 → 627, chapter exits 521 · 537 · 565 · 591 · 617 · 627,
unchanged by the review, which swapped one headword (v4.c01.l02: सवर्णः for उच्चारणम्) and
moved one inside Chapter 6 (प्रकरणम्, c06.l01 → c06.l02). Sūtras in learner text: 238
(237 before the review), by tier B 26 · Q 25 · R 11 · D 121 · K 51, and 4 owned Volume 3
sūtras re-read; the fourteen Māheśvara sūtras are counted apart. Memory load at exit: 25 new
Q + 25 new B by gist (plan §4.0.3 Totals, §1.4.1).

Rules carried forward to the Volume 4 fact bases: a chapter fact base is checked against the
sources before its lessons are drafted and corrects the plan where the plan is wrong —
wrong Sanskrit, a wrong sūtra, a wrong statement about a source, or a contradiction in the
plan's own text — recording each correction in its own §7 and in the plan's §7.6, which a
later fact base follows instead of the lines it corrects; the plan's reviewed text is left
as it is. Every Kāśikā and Laghusiddhāntakaumudī line is checked against the e-text and,
where one can be opened, a printed edition; where the session's network policy lets no
printed edition or catalogue page be opened, the evidence rule recorded above under the
v3.c04 review applies to the Volume 4 fact bases as well, and the source line says "text of
the GRETIL e-text". No REFERENCES key is added for the Nandikeśvarakāśikā until a citable
edition is found (plan §7.3, Q2).

## Quiz keys spread over the option letters — all shipped lessons (2026-11-10)

Found by the editor while merging the v4.c01 review: the exam's key never stood at (d). A
count over the course showed the pattern everywhere.

| Claim | Source | Verdict | Where |
|---|---|---|---|
| The correct answers of the quizzes are spread over the option letters | `scripts/quizcheck.py` run on the 91 reviewed lessons as released at 0.18.0 (commit 0ea7b76): 81 lessons have multiple-choice questions, 668 keys in all — (a) 153, (b) 398, (c) 107, (d) 10; 73 lessons break the rule now in STYLE_GUIDE §5; in four quizzes every key is the same letter (v2.c04.l03, v2.c05.l02, v2.c05.l04: (a); v3.c04.l04: (b)) | ❌ a learner could score by position | 73 lessons of Volumes 1–3 |
| After the re-ordering | the same script on the same 91 lessons: 668 keys — (a) 168, (b) 202, (c) 169, (d) 129; no lesson breaks the rule; 260 questions re-ordered in 73 lessons | ✅ corrected | the same |

**Method.** One editor per lesson re-ordered options only; an independent reader compared the
old and the new quiz question by question (for 37 lessons, whose readers were cut off by a
usage limit, the editor's own checks below stand in their place). Three mechanical checks were
then run on every lesson by the editor: (1) `scripts/quizcheck.py` against the lesson's
committed version — the same option texts, the same stems, the keyed option the same text as
before, the letters named in each explanation moved with their options, the spread rule met;
(2) a character count of each diff — the added and the removed lines hold exactly the same
characters apart from the letters inside "(a)" … "(d)"; (3) a search for option letters named
outside the quiz — four lessons name one (v2.c04.l02, v3.c04.l05, v3.c05.l01, v3.c05.l03), and
in each the option named still has that letter. A last run of the script compared all 91
lessons with their 0.18.0 text: no option, stem or keyed answer differs.

**Not re-ordered on purpose:** a question one of whose options names another option ("both (a)
and (b)", "either (a) or (b)"); a question whose explanation speaks of the options by position
("the others … respectively"); items of several lettered parts, which are not multiple-choice.
Options with a natural order (dates, numbers, sūtra numbers, the sounds of a row) kept it
wherever the spread could be reached without them.

The fact bases of the shipped chapters keep their quiz listings in the drafting order; the
lesson is the binding copy.

## Erratum — v3.c03.l02 §8, verbs in both families (2026-11-10)

Found by the v4.c03 fact base (its §9 (a)) and decided by the editor (its §8, decision 7).

| Claim as shipped | Source | Verdict | Where |
|---|---|---|---|
| "the course teaches every verb in one family only, the one printed in its §14 row" | v4.c03.l01 teaches पचति / पचते and यजति / यजते in both sets (Volume 4 plan §4.3; the v4.c03 fact base) | ✅ limited in time: "until v4.c03.l01 the course teaches every verb in one family only" — true before and after Volume 4, Chapter 3 ships | v3.c03.l02 §8 |

## Erratum — v3.c04.l04 §15, भवति "the course's first verb" (2026-11-13)

Found by the post-fix verification of v4.c01 (lesson 3's Hook points to this line).

| Claim as shipped | Source | Verdict | Where |
|---|---|---|---|
| "भवति, the course's first verb, is भो + अति" | v1.c03.l02 (objective 3: "the course's first verb चलति"); v1.c04.l01 (भवति and वदति "join चलति and कूजति") | ✅ corrected: "भवति, one of the course's first verbs, is भो + अति" | v3.c04.l04 §15 |

The research notes of Volume 3 (the v3.c04 fact base and the Volume 3 plan) keep the drafting
wording; the lesson is the binding copy.

## Errata — v4.c01, Pass C fourth round (2026-11-17)

The citations pass of v4.c01 is repeated until a round returns no blocker or major finding (the
rule settled at the chapter's review; Volume 4 plan §7.6). The third round, whose fixes went
into 0.19.0, still found a major finding; the fourth ran on the chapter as released: 8
confirmed findings, all minor, none rejected; a coverage record of 31 lines. The citations
rounds of the chapter end here.

| Claim as shipped | Source | Verdict | Where |
|---|---|---|---|
| "You own two rules that use it" (a tapara letter) | 6.1.109 एङः पदान्तादति, quoted to the learner in v3.c04.l01, has one (data file: अति, locative of अत्); the Kāśikā under it, line 53614: *taparakaraṇam iti kim ? vāyavāyāhi* | ✅ corrected: three rules (7.3.101, 6.1.109, 1.1.11) | v4.c01.l02 §8 Step 3, §15; fact base row 0.17 |
| "the names of sounds in Pāṇini's rules are not a-stems" | the data file: 6.1.87 आद्गुणः (आत्, ablative of अ), 8.2.24 रात्सस्य (रात्, सस्य) — and the lesson's own key to exercise 4 (6) | ✅ corrected: "no genitive or ablative in the six rules of §15's table comes from an a-stem" | v4.c01.l03 §5 |
| Hindi: अ/आ and इ/ई differ "only in mātrā" | the lesson's own §5 and §9: अ and आ differ in openness as well, /ɐ/ against /ɑː/ (STYLE_GUIDE §2.1) | ✅ corrected | v4.c01.l02 §7 |
| Hindi: in Pāṇini's sūtras "every case's job is fixed"; the genitive line without a limit | 1.1.49 with the Kāśikā's limit (a genitive whose link is not otherwise fixed), as the lesson's English line has it; 8.4.40's instrumental is the lesson's own exception | ✅ corrected | v4.c01.l03 §7 |
| [REF:kachru2006] closing a sentence that also states how Sanskrit is taught in Hindi medium | the key is a grammar of Hindi: it supports the Hindi postpositions only | ✅ the teaching-practice sentence stands after the key, without one | v4.c01.l03 §7 |
| "the list files it with the throat so that every row has its vowel" (stated as fact) | Whitney §20 a, quoted just above it: "apparently only to give that series as well as the rest a vowel" | ✅ the hedge and the attribution restored | v4.c01.l02 §5 |
| "Hand on the throat for sūtras 8–10: the buzz never stops. For sūtras 11–12 it never starts." | sūtras 9 and 10 end in the voiceless markers ष् and श्; in 11–12 the helping अ and the markers व् and य् are voiced | ✅ corrected: the check speaks of the stops each sūtra lists | v4.c01.l01 §11 |
| "The 1.x book's chapter on Pāṇini printed three errors in today's territory" (and lesson 4 §15, the chapter frame) | lesson 1's own Teacher Notes name a fourth 1.x line in the territory, kept out of learner text | ✅ corrected: "three of the 1.x book's errors" | v4.c01.l01 §4, §5; v4.c01.l04 §15; chapter.md |

