# Data-status addendum (2026-12-03)

The text below preserves the **Codebook v0.3 working documentation** as historical source material. For the current 500-entry corpus, all 500 category labels have a recorded manual review, and initial OTHER has been revised from 211 to 55 entries. The four retained OTHER subcategories are EPONYM (33), CULTURAL (11), GENERAL (8) and OPAQUE (3). An unrecognized automatic descriptor should trigger human review, never automatic OTHER. The website uses these current reviewed-category totals; the 50 `human_checked=yes` items indicate **source verification only**. If a historical statement below says “provisional”, it describes an earlier stage, not the current dataset.

---

# Bird Name Corpus — Codebook v0.3

**Working title:** English–Chinese Bird Naming Patterns: A Corpus-Based Comparison of Simplified and Traditional Chinese Names  
**Status:** AI-assisted **revised pilot draft**; categories and sample classifications **await the student's own adjudication**.  
**Unit:** One species record with English (`source_text`), Simplified Chinese (`target_text`), Traditional Chinese (`name_zh_hant`) and scientific name / species ID. **Do not describe a correspondence as a proven translator's decision.**

## 1. Research questions / 研究问题

- **RQ1.** What types of distinctive information are foregrounded in the English common names of the sampled bird species? / 英语鸟名的主要限定信息属于哪些类别？
- **RQ2.** To what extent is that *selected information* semantically preserved in the Simplified and Traditional Chinese names? / 相同信息在简体、繁体鸟名中的对应程度如何？
- **RQ3.** In what cases do the two Chinese naming systems foreground different information? / 哪些记录体现了简繁中文名称的命名焦点差异？

**Scope restriction:** Analysis concerns published common names within specified checklist versions, NOT the historical provenance of a translation or an inference about a bird's real biological traits from its name alone.

## 2. Corpus and provenance

- Inputs: user-provided `species.csv` and `names.csv` (11,011 rows each), dataset **World Bird Species v2.3.1**, scientific names/English names mainly from **AviList v2026** (CC BY 4.0), multilingual names mainly from **IOC World Bird List v15.2** (CC BY 3.0); Simplified Chinese names for modified taxon concepts may be chosen by the compiling project. Inspect `README.md`, `FIELDS.md`, `NOTICE.md` for the specific field origins.
- Eligibility for trilingual comparison: English, Simplified Chinese and Traditional Chinese non-empty, 10,375 records according to the previous pilot validation. Document missingness and ensure comparisons are by species ID and scientific name.
- Current pilot: 30 entries selected without replacement using `pandas.DataFrame.sample(n=30, random_state=2026)`. Keep the same pilot sample to preserve a reproducible audit trail.
- Repository commit / exact downloaded file revision **not yet verified**. Manual source checks **not yet performed**: keep `human_checked=no` until the user personally verifies each entry against the primary checklist sources and logs the result.
- Never use sample-level proportions to claim population results before formally coding the 500-record corpus.

## 3. Conceptual framework / 理论依据

1. **Terminology and concept-oriented analysis.** ISO 704:2022, *Terminology work — Principles and methods*, establishes general principles for terms, proper names and definitions. It supports defining categories at the level of standardized designations; it does **not** specifically prescribe our five bird-name categories. <https://www.iso.org/standard/79077.html>
2. **Bird-name descriptors.** Morrison et al. (2025), *AvianLexiconAtlas*, classified unique descriptive elements in English bird names into ten categories grouped under physical traits, natural history and human-centered terminology. Our five categories are a **simplified adaptation**, not a replication of its ten classes. <https://doi.org/10.1371/journal.pone.0325890>
3. **Standardized names are not direct translation records.** Names may have separate historical origins; a semantic mismatch is evidence of different *naming emphasis*, not proof of a specific translation technique. AvianLexiconAtlas used a different taxonomy/English nomenclature version, so do not merge its species IDs by name without validation.

## 4. General coding rules / 总体规则

**Coding target:** The **first meaningful specific descriptor** of the English common name (often an adjective, hyphenated phrase, geographic term, eponym or culturally derived qualifier), **excluding the generic bird group head** such as *warbler, rail, plover, finch*. Preserve the full English name in data.

**Primary category:** exactly one code (COLOUR / MORPHOLOGY / GEOGRAPHY / HABITAT_ECOLOGY / OTHER). This keeps the main category filter and treemap mutually exclusive. A multiword expression counts as one descriptor (e.g., *large-billed*, *red-capped*). If two independent descriptors appear, code the **leftmost meaningful descriptor** and record the others in `secondary_cues`. This is a **pre-specified operational convention**, not a claim that the first word always carries the most meaningful biology.

**Exceptions / ambiguity:** If the apparent first descriptor cannot be interpreted without external etymological evidence (e.g., opaque *Pictorella*), choose OTHER provisionally and flag `needs_review=yes`. Do not invent the origin of an eponym or proper name. If the lexical evidence is insufficient to decide the class, retain a working code and note `provisional_class=...`; never treat an uncertain class as verified.

**Secondary cues:** optional multiple values separated by `|`; do not count them in the main distribution unless explicitly producing a separate multi-label analysis. This prevents double-counting of birds in primary-category figures.

**Human checking:** `human_checked=yes` means the student independently checked the exact original names and taxonomy against a traceable primary source, not merely reviewed an AI explanation. Track coding review separately with `coding_reviewed=yes/no`.

## 5. Primary category definitions (5 categories)

### COLOUR — 顏色／色紋
- **Definition:** The first distinctive English descriptor explicitly denotes a hue, shade or colour pattern (e.g., *red, white, scarlet, slaty, pied, russet*).
- **Decision rule:** Include a body-part reference inside a colour compound (*Red-capped*) but classify by the **colour** semantics; the body part can be tagged as secondary MORPHOLOGY. Do not infer colour from a Chinese name if the English descriptor does not name colour.
- **Positive:** *Red-capped Plover* — 红顶鸻 / 紅帽鴴 (pilot #6).
- **Negative:** *Bare-eyed Rail* — 裸眼秧鸡 / 裸眼秧雞 (#5): *bare* indicates physical exposure rather than a colour.
- **Boundary:** *Turquoise-winged Parrotlet* (#11) — turquoise versus 綠: colour class, but **PARTIAL** rather than PRESERVED for cross-language alignment; *Pink-eared Duck* (#22) versus 红耳 / 紅耳 also requires nuanced colour matching.
- **Theory:** Morrison et al. (2025), physical-trait descriptors; our colour subclass is an operational refinement.

### MORPHOLOGY — 形態／大小
- **Definition:** The first distinctive English descriptor denotes size, shape, exposed body structure, bill, tail, crest or other non-colour physical features.
- **Decision rule:** Examples include *large-billed, bare-eyed, long-tailed, greater, capped* when not colour-led. Explicit hue outranks embedded body-part wording within a *single compound*.
- **Positive:** *Large-billed Reed Warbler* — 大嘴苇莺 / 巨嘴葦鶯 (#1).
- **Negative:** *White-bearded Helmetcrest* (#8): first descriptor colour-led, COLOUR.
- **Boundary:** *Greater Prairie Chicken* (#4): **Greater** → size (primary MORPHOLOGY), **Prairie** → habitat (secondary HABITAT_ECOLOGY). *Capped White-eye* (#12): semantic basis of *capped* needs checking; do not confuse the head term *White-eye* with the species-specific descriptor.
- **Theory:** Morrison et al. (2025), size and physical traits; combined here because the project permits 3–6 broad categories.

### GEOGRAPHY — 地理限定
- **Definition:** The first distinctive English descriptor identifies a location, region, island, national designation or direction tied to a recognized place.
- **Decision rule:** Include clear proper geographic forms (*Venezuelan, Madagascar, Sunda, Guadalupe*). Verify unfamiliar proper names using an authoritative gazetteer before making an etymological claim.
- **Positive:** *Venezuelan Sylph* — 南美长尾蜂鸟 / 委內瑞拉長尾蜂鳥 (#3).
- **Negative:** *Fox's Weaver* (#16): a possessive name must **not** be recoded as geography simply because the Chinese name says 乌干达.
- **Boundary:** *Sunda Pied Fantail* (#7): primary geographic *Sunda*, secondary colour pattern *pied*. Geographic scope changes (Venezuela → South America) are typically **PARTIAL** rather than a complete shift: a broader region retains part of the same geographic information.
- **Theory:** Morrison et al. (2025), geographic-location descriptors.

### HABITAT_ECOLOGY — 栖息地／生態及行為
- **Definition:** The first distinctive English descriptor directly denotes a habitat, ecological niche, typical behaviour, food source or social pattern.
- **Decision rule:** Use explicit terms such as *marsh, forest, river, prairie* when first; use *social* for directly stated behaviour. Do not infer a bird's real habitat merely from its genus or common-name head.
- **Positive pilot candidate:** *Social Flycatcher* — 群栖短嘴霸鹟 / 群居短嘴霸鶲 (#9): *Social* is first, behaviour-based; propose moving from OTHER to HABITAT_ECOLOGY **subject to student adjudication**.
- **Negative:** *Greater Prairie Chicken* (#4), whose **first** descriptor is size; habitat appears as a secondary cue.
- **Boundary:** *Buckley's Forest Falcon* (#20): first descriptor is possessive *Buckley's* (OTHER), *Forest* is only secondary. A *Reed Warbler* head may be a lexicalized bird group label and should not automatically be treated as the species-specific descriptor.
- **Theory:** Morrison et al. (2025), behaviour and natural history, merged into one class in this study.

### OTHER — 人名、歷史稱謂及暫無法確定者
- **Definition:** First descriptor is an eponym, culturally inherited label, nontransparent term, or a recognizable descriptor that does not satisfy the preceding four classes.
- **Decision rule:** Include possessives (*Fox's, Kemp's, Cabanis's, Whyte's*), names (*Alexandrine* pending historical attribution), and opaque forms (*Pictorella* pending external verification). Attach `other_subtype=EPONYM | CULTURAL | OPAQUE | GENERAL | UNKNOWN` where justified.
- **Positive:** *Kemp's Longbill* — 肯氏长嘴莺 / 肯波氏長嘴鶯 (#21).
- **Negative:** *Madagascar Nightjar* (#10) is geographic, even though Madagascar is a proper noun.
- **Boundary:** *Brahminy Starling* (#18) has a cultural/colour-associated history that cannot be resolved from surface form alone; avoid unsupported etymology. *Pictorella Mannikin* (#30) should be flagged OPAQUE pending verification; **do not** assert transliteration merely because the Chinese sounds similar.
- **Theory:** Morrison et al. (2025), eponyms and miscellaneous/human-centered terms, grouped for study practicality.

## 6. Cross-language correspondence / 英—简—繁信息对应

**Compare the single selected English primary descriptor separately** with the Simplified and Traditional Chinese *whole species-specific distinguishing material*. General bird group words may differ without changing alignment of the descriptor. Maintain two fields: `alignment_hans` and `alignment_hant`.

| Code | Operational meaning | Worked pilot example |
|---|---|---|
| PRESERVED | Same named feature, referent or information at a similar level of specificity | *Bare-eyed* → 裸眼 / 裸眼 (#5) |
| PARTIAL | Part of the feature is retained, but hue, intensity, body part, geographic specificity or sense differs | *Venezuelan* → 南美 (#3), the place is generalized; *Turquoise* → 绿 (#11) |
| SHIFTED | Selected descriptor absent from the Chinese name or displaced by a **different focal feature** | *Sunda* → 斑扇尾 (#7); *Fox's* → 乌干达 (#16) |
| UNRESOLVED | No reliable evidence to determine lexical sense or precise correspondence | *Pictorella* → 皮克托拉 (#30) pending origin verification |

**Decision tree:** (a) Can the English cue's intended referent be identified? If no: UNRESOLVED. (b) Is the same feature/referent named in Chinese? If yes, similar specificity = PRESERVED; broader/narrower/approximate = PARTIAL. (c) Otherwise: SHIFTED. Give the exact cue-to-cue gloss and rationale in `alignment_evidence_hans/hant`; use UNRESOLVED only with a stated cause.

**Special cases:**
- *Venezuelan → 南美* should change **SHIFTED → PARTIAL** after review: South America is broader but still geographic. This is a proposed **review correction**, not an automatically confirmed historical origin.
- *Slaty-headed → 灰颏*: similar colour family but different body part; code PARTIAL only if the coder defines a stable partial-overlap rule. Otherwise SHIFTED. Record the discrepancy explicitly.
- *Russet-naped → 斯氏*: no preservation of the English hue/body-part descriptor; SHIFTED.
- Name differences in generic bird-group terms (e.g., 榛鸡 / 松鸡) should be analysed in a separate `generic_term_difference` field, not folded into the primary descriptor alignment.
- Transliteration `phonetic_similarity` should not be treated as a proven translation procedure unless independently sourced.

## 7. Review checklist for the existing 30-entry pilot (proposals, not silent recoding)

| Pilot # | Existing coding | Proposed review / reasoning |
|---|---|---|
| 3 Venezuelan Sylph | GEOGRAPHY; Hans SHIFTED / Hant PRESERVED | **Change Hans to PARTIAL**: 南美 generalizes 委內瑞拉 geographically; log as v0.3 decision if accepted. |
| 9 Social Flycatcher | OTHER | **Propose HABITAT_ECOLOGY (behaviour)**: social/群栖/群居 is a transparent behavior descriptor. This supplies a genuine positive pilot case for this category. |
| 2 Slaty-headed Longbill | COLOUR; SHIFTED both | **Hold for review**: slaty/灰 partly similar, but head/颏 differ. State whether colour alone is sufficient for PARTIAL. |
| 4 Greater Prairie Chicken | MORPHOLOGY; Hans SHIFTED / Hant PARTIAL | Check whether `大草原` encodes *greater* (bird size) or simply *big prairie*; don't infer. Preserve habitat secondary. |
| 12 Capped White-eye | MORPHOLOGY; SHIFTED | Establish what species-specific *capped* denotes, ideally from an authoritative ornithological source. |
| 13 Alexandrine Parakeet | OTHER; PRESERVED | Check origin of Alexandrine; surface naming resemblance does not itself verify an eponym. |
| 18 Brahminy Starling | OTHER; SHIFTED | Check cultural/lexical origin; Chinese 黑冠 highlights different trait. |
| 20 Buckley's Forest Falcon | OTHER; Hans UNRESOLVED / Hant SHIFTED | Validate Buckley's name and whether 巴氏 abbreviates person; avoid assuming different people refer to same person. |
| 27 Bay Wren | COLOUR; PRESERVED | Verify *bay* is colour descriptor (reddish-brown) for this particular naming convention. |
| 30 Pictorella Mannikin | OTHER; Hans SHIFTED / Hant UNRESOLVED | Verify opaque English term; do not assert that 皮克托拉 is a documented transliteration without supporting source. |

**Pilot v0.2 counts (unchanged until approved re-annotation):** COLOUR 12, MORPHOLOGY 4, GEOGRAPHY 4, HABITAT_ECOLOGY 0, OTHER 10.  
**If only proposal #9 is adopted:** COLOUR 12, MORPHOLOGY 4, GEOGRAPHY 4, HABITAT_ECOLOGY 1, OTHER 9. This **conditional** breakdown is NOT the final 30-row classification.

## 8. Workflow: two-stage annotation and independent verification

1. Freeze `pilot_v0.2_original.csv` for audit; in a *separate working copy*, implement approved category/alignment changes with one decision note per row.
2. Student reviews 30 coding decisions; record `coding_reviewed`, `review_date`, `coder`, `decision`, `reason`, and `evidence_url` (blank when no external evidence).
3. Prepare final 3–6 classes (five proposed here); record category/decision-rule changes in the change log. Optional: after a break, blindly re-code 10–15 rows and report exact-match agreement; do not claim inter-annotator agreement unless an independent second coder actually participates.
4. Randomly sample **500 eligible rows** using documented fixed seed and filtering/rejection steps; do not select based on whether the label is convenient.
5. Apply the codebook and flag uncertain cases rather than fabricating etymology; validate spelling, ID and name against primary AviList / IOC sources.
6. Independently spot-check **50 random rows minimum**, with fixed random seed; set `human_checked=yes` only after the student's own source comparison. Count and report every discrepancy and correction.
7. In Analysis, chart primary categories, simplified/traditional alignment, and cross-tabulations. All chart counts must agree with the currently filtered data grid. Include limitations: versions, taxonomic concept changes, difference between English descriptor and Chinese name, broad OTHER group.

### Suggested machine-readable columns

`id,scientific_name,source_text,target_text,name_zh_hant,family,source,unit,key_term,category,secondary_cues,other_subtype,alignment_hans,alignment_hant,alignment_evidence_hans,alignment_evidence_hant,confidence,needs_review,coding_reviewed,human_checked,notes`

`source` should contain version + original species identifier + collection date + repository revision once verified. Do not infer that cross-reference within two files of the same compilation constitutes independent primary-source verification.

## 9. Change log

| Version | Change | Rationale | Status |
|---|---|---|---|
| v0.1 → v0.2 | Same random pilot; primary/secondary labels; separate Hans/Hant alignment | Preserve sample and avoid false translation-method claims | Existing pilot |
| v0.2 → v0.3 | Added verifiable conceptual references, full definitions, decision rules, positive/negative/boundary cases for all five classes | Meet assignment Codebook requirements | **This document** |
| v0.2 → v0.3 | Defined first-descriptor hierarchy, compound colour rule, general-name exclusion, review flag, and distinction between source checking and coding checking | Improve repeatability | Proposed; student review required |
| v0.2 → v0.3 | Recommended moving Social Flycatcher OTHER → HABITAT_ECOLOGY; Venezuelan Sylph Hans SHIFTED → PARTIAL | Test semantic consistency, repair the missing positive habitat/behaviour example | **Not yet applied to source CSV** |
| Pending | Resolve uncertain cases; revise original pilot in working copy; report actual changed values | Researcher-led adjudication | Outstanding |

## 10. References / 参考文献

- International Organization for Standardization. (2022). *Terminology work—Principles and methods* (ISO Standard No. 704:2022). https://www.iso.org/standard/79077.html
- Morrison, E. S., Pandolfi, G. P., Aguillon, S. M., Ali, J. R., Archard, O., Baldassarre, D. T., et al. (2025). AvianLexiconAtlas: A database of descriptive categories of English-language bird names around the world. *PLOS ONE, 20*(6), e0325890. https://doi.org/10.1371/journal.pone.0325890
- AviList Core Team. (2026). *AviList: The global avian checklist (v2026)*. https://doi.org/10.2173/avilist.v2026
- Gill, F., Donsker, D., & Rasmussen, P. (Eds.). *IOC World Bird List (v15.2)*. https://www.worldbirdnames.org/
- *World Bird Species* project: see supplied `README.md` / `FIELDS.md` / `NOTICE.md` for exact derivative-data terms and provenance. Hugging Face repository: https://huggingface.co/datasets/yunfeichen/world-bird-species

**Student note:** Before submitting, rewrite the definition and decision-rule wording in your own academic English, add your actual independent source-check URLs, and state all annotation changes honestly. This is an AI-assisted method draft, not completed human verification.
