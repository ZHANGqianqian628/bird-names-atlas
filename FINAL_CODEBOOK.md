# Bird Names Atlas — Final Coding Protocol / 鳥類名稱語料庫最終分類規範

**Version / 版本:** 1.0 (2026-12-03, evidence-based consolidation for student approval)

**Research question / 研究問題:** Which types of distinguishing information occur in the sampled English common names, and what non-orthographic differences can be examined between the corresponding Simplified and Traditional Chinese names? / 抽樣英語鳥類俗名包含哪些主要限定資訊？簡體及繁體中文對應名稱呈現哪些非字形差異？

**Important distinction / 重要界線:** The five-category coding is based on the **English name's selected primary descriptor**, not a statistical classification of Chinese naming differences. Existing Chinese names are compared as co-occurring published labels; direct translation history is **not assumed**. / 五類編碼依據英語鳥名的主要限定成分，**不是**對簡繁中文命名差異的整體分類或比率估計；不預設某套名稱曾直接譯自另一套。

## 1. Data and coding unit / 資料與編碼單位

- Source / 來源: World Bird Species **v2.3.1**; compiled English nomenclature/taxonomy associated with **AviList v2026**; multilingual names associated with **IOC World Bird List v15.2** (see `NOTICE.md`). Exact dataset commit not independently established. / 資料集具體commit尚未獨立核實。
- Universe: 11,011 records; 636 lacked at least one of the English, Simplified or Traditional name fields, leaving 10,375 eligible records. Pseudorandom 500-record selection without replacement, seed **2026**; random 50-record source-check selection within the 500, seed **2027**. / 以固定種子可重現抽樣，但應保留原資料版本與抽樣程式以確保完整重現。
- Coding unit: one species record, identified by a stable project `id`, `scientific_name`, English `source_text`, Simplified `target_text`, Traditional `name_zh_hant`. / 編碼單位為一條鳥種名稱記錄。
- Five primary categories: **COLOUR, MORPHOLOGY, GEOGRAPHY, HABITAT_ECOLOGY, OTHER**. Exactly one primary category per record. Additional descriptive elements belong in `secondary_cues`. / 每條只選一項主類；其餘線索記於次要欄。

## 2. Decision procedure / 判斷流程

1. Separate the generic bird-group name (e.g., *starling*, *warbler*, *weaver*) from distinguishing material. Identify the **earliest independently meaningful distinguishing descriptor** in the English common name. / 分開鳥類通名與前面的物種區別成分，選取最前方具有獨立意義的限定詞。
2. Treat compounds as one descriptor: *black-backed* denotes a colour-led descriptor; *wedge-rumped* denotes a shape/body-structure descriptor. If colour and body part co-occur in one compound, **COLOUR takes priority**. / 複合詞應合併判讀；顏色加部位的複合詞優先歸COLOUR。
3. If the first meaningful descriptor is a recognisable place name, classify GEOGRAPHY; if it denotes a habitat, behaviour or ecological relation, classify HABITAT_ECOLOGY; if it denotes size or non-colour form, classify MORPHOLOGY. / 清楚的地名、棲地與行為、大小與形態各歸其類。
4. If the descriptor refers to a person, cultural expression, general nonmatching attribute or remains opaque **after review**, retain OTHER and record a subtype. / 人名、傳統文化、一般性或未能釐清的限定詞歸OTHER並記下子類。
5. Never classify an unfamiliar automated token as OTHER **solely because the software does not recognise it**. Record uncertainty and consult a lexical, taxonomic or toponymic source where needed. / 自動程式未識別不等於OTHER；疑難案例須標記並尋找證據。
6. Do **not** infer a species' real plumage, distribution, habitat, or historical naming origin solely from the label. / 不可僅憑字面推定鳥類真實特徵與命名史。

## 3. Five categories with inclusion/exclusion and boundaries / 五類定義、正反例與邊界

| Code | Definition / 定義 | Positive / 正例 | Exclusion / 反例 | Boundary / 邊界案例 |
|---|---|---|---|---|
| **COLOUR** | First descriptor denotes a colour, shade or colour pattern / 首要限定詞表示顏色或色紋 | **Emerald Starling** — *Emerald* evokes a green colour / 祖母綠色 | **Medium Egret** — *Medium* denotes size, not colour / 大小非顏色 | **Black-backed Cisticola**: *black* + body part → COLOUR (back is a secondary body cue) / 黑背為顏色優先，背部另記 |
| **MORPHOLOGY** | Size, non-colour body form, structure or shape / 大小、形狀及非顏色身體特徵 | **Medium Egret** — *Medium* denotes relative size / 相對體型 | **Emerald Starling** — colour rather than size / 顏色非大小 | **Wedge-rumped Storm Petrel**: *wedge-rumped* refers to shape/structure; don't mistake its geographical Chinese alternatives for English-category evidence / 根據英語形態詞判斷 |
| **GEOGRAPHY** | Recognisable place, island, region or geographic direction / 地名、島嶼、地域或地理方位 | **Sulawesi Pygmy Woodpecker** — *Sulawesi* / 蘇拉威西 | **Swinhoe's Pheasant** — possessive surname-style term / 人名所有格非地名 | **Eurasian Golden Oriole**: the first cue *Eurasian* is GEOGRAPHY even though *Golden* is colour; record colour as a secondary cue / 地理優先、顏色次要 |
| **HABITAT_ECOLOGY** | Explicit environment, habitat, behaviour, food or sociality / 明確環境、棲地、行為、食性或群居詞 | **Sociable Weaver** — *Sociable* describes sociality / 社會性 | **Medium Egret** — relative size / 大小非生態 | **Forest Double-collared Sunbird**: first English descriptor *Forest* is habitat, while *double-collared* is secondary; do not infer actual habitat without evidence / 棲地詞不等於實地生態調查 |
| **OTHER** | Person-related, culturally inherited, general or opaque descriptor not covered above / 人名、文化、一般或語義不透明限定詞 | **Swinhoe's Pheasant** — surname-style eponym candidate / 人名式限定 | **Sulawesi Pygmy Woodpecker** — known place name / 已知地名 | **Vega Gull**: do not automatically infer geography from a capitalised word; verify a naming origin before selecting its OTHER subtype / 專名須核實 |

**Examples are operational readings of naming words.** A surname-style label may be lexically apparent without its commemorative history being independently proven. / 例子說明詞面編碼規則；涉及具體歷史人物時仍需另核詞源。

## 4. OTHER subtypes / OTHER 子分類

Only use a subtype if `category = OTHER`; never leave the final subtype as `PENDING`. / 僅OTHER填寫子類，最終不保留PENDING。

| Subtype | Meaning / 定義 | Example or decision boundary / 例子與邊界 |
|---|---|---|
| **EPONYM** | Person-name or commemorative surname-style qualifier / 人名或紀念性姓氏限定 | *Swinhoe's Pheasant*; distinguish person names from place names, and verify the biographical attribution before claiming a particular honouree. |
| **CULTURAL** | Conventional or inherited cultural/vernacular expression / 文化性、傳統或地方俗名 | *Baya Weaver*: where lexical origin has evidence of an inherited vernacular label; a common noun's mere unfamiliarity is insufficient. |
| **GENERAL** | Recognisable non-colour/size/geography/ecology general evaluation or abstract qualifier / 其他四類不涵蓋的一般、抽象或評價詞 | Keep a concise note explaining why it does not satisfy the four descriptive classes. / 記錄排除其他四類的理由。 |
| **OPAQUE** | Lexical meaning or name origin remains unclear after attempts at review / 查核後仍不透明 | Explain what was checked and what remains uncertain; do not assert a transliteration or person without evidence. / 說明已核與未解。 |
| **UNKNOWN** | Reserved for unresolved evidence that cannot yet support a more specific subtype / 僅在仍無法細分時使用 | **Not present in the current final 55 records.** Do not silently replace OPAQUE with UNKNOWN. / 目前55條未使用此子類。 |

**Observed 500-entry distribution after category review / 500條分類複核後：** COLOUR 241; MORPHOLOGY 39; GEOGRAPHY 121; HABITAT_ECOLOGY 44; OTHER 55. Within OTHER: EPONYM 33; CULTURAL 11; GENERAL 8; OPAQUE 3. / 統計數字依據現有人工複核記錄，並不等於所有詞源都獲獨立文獻驗證。

## 5. Quality assurance and annotation audit / 品質控管與標註稽核

- `coding_reviewed = yes`: classification review is recorded for **500** entries. / 500條完成類別複核記錄。
- `human_checked = yes`: original-source name verification is recorded for **50** selected entries; **450** have `no`. Do not use this flag as a synonym for coding review. / 50條原始來源核驗與500條類別複核是不同工作。
- `ai_initial_confidence`: historical label from automated first pass; **not** a calibrated confidence level for final human-reviewed decisions. / AI初始信心值不可當最終準確度。
- `decision_note`: concise evidence-oriented justification for the selected English descriptor. If a historical etymology is uncertain, say so. / 分類理由應具體並標明不確定處。
- Revision record: initial OTHER = **211**; after review **156** moved to another category; final OTHER = **55**. / 修訂過程已保存在紀錄中。
- Earlier Codebook v0.3 and its 30-row pilot notes are **historical documents**, not the final count sheet. / 舊版草稿為歷史版本，不應與現行分類統計混用。

## 6. Chinese-name contrast analysis / 簡繁名稱差異分析

The 40 contrast cases were **purposively selected** because they show a range of non-orthographic differences. They are not another random draw and do not estimate population prevalence. / 40條案例屬目的性選取，**不可**由案例類型數量推論500條母體比例。

Suggested qualitative lenses / 建議質性觀察面向:
- Colour or body-part focus / 顏色或身體部位焦點
- Description added, narrowed or left implicit / 描述資訊增減或粒度變化
- Geographic designation and scope / 地理指稱與範圍
- Person-style label, place name or traditional generic bird term / 人名式、地名式及傳統通名
- Ecology, behaviour and inherited conventional labels / 生態、行為與慣用名稱

Compare **primary name** and **bracketed aliases** separately where both occur (e.g., Japanese Cormorant). / 對含括號別名的繁體名稱須分辨主名與別名。

The existing `alignment_hans` and `alignment_hant` fields for 500 records remain **UNRESOLVED**. The 40 case explanations now have English and Chinese versions, but the recorded `semantic_review_status` is still **pending student review**; translating an AI draft does not constitute human verification. / 500條語義對應仍未逐條判定；40條說明雖已雙語化，人工語義複核狀態仍為待完成。

## 7. Theoretical and ethical references / 理論及資料來源

- ISO 704:2022, *Terminology work — Principles and methods*. For terminology-focused operational definitions; the five category labels are **project-defined**, not an ISO classification. / 五類為本研究操作性分類，非ISO原有分類法。
- Morrison et al. (2025), avian common-name descriptor research; the project's broad groupings are an adaptation, not a verbatim reproduction. / 鳥名描述詞研究作參考，分類方式經本研究調整。
- World Bird Species v2.3.1, <https://huggingface.co/datasets/yunfeichen/world-bird-species>; AviList v2026, <https://www.avilist.org/>; IOC World Bird List v15.2, <https://www.worldbirdnames.org/ioc-lists/master-list-2/>. See `NOTICE.md` for source attribution and licences. / 原始資料及授權詳見NOTICE。

**Student sign-off / 學生最終確認欄:** Confirm that this protocol matches your actual 500-row review, that disputed place/eponym decisions have been treated cautiously, and that AI-origin interpretations are not represented as independently checked without evidence. / 提交前請本人確認實際審核過程及仍未核實的詞源事項。
