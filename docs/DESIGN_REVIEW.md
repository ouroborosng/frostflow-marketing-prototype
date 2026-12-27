# FrostFlow Design Review｜設計審閱與決策紀錄

**狀態：待設計審閱（0 / 56 頁核准）** · [八站總覽](https://ouroborosng.github.io/frostflow-marketing-prototype/) · [逐頁審閱](#pages) · [意見追蹤](#feedback) · [決策紀錄](#decision)

本輪要決定：正式站採用哪種視覺風格、如何呈現原計劃規格與當前實作規格，以及哪些頁面或元件需要調整。產品規格、品牌承諾與圖片授權已由專案方確認，本輪只審閱呈現方式。

**規格版本用語：** 原計劃規格（Originally Planned Specification）對應現有 Touch Panel 原型；當前實作規格（Current Implementation Specification）對應現有 Button Panel 原型。面板形式與 RS‑485 僅用於硬體說明，不作為版本名稱；既有網址不變。

## 先確認審閱版本

| 輪次 | 審閱版本（commit SHA 或本機快照） | 審閱人 | 決策人 | 日期 |
| --- | --- | --- | --- | --- |
| R1 | 待填 | 待填 | 待填 | 待填 |

**下方連結指向 GitHub Pages 最新部署，不會鎖定版本。** 審閱前請從 [GitHub Pages 部署紀錄](https://github.com/ouroborosng/frostflow-marketing-prototype/actions/workflows/deploy-gh-pages.yml) 確認最近一次成功部署的 commit SHA，並填入上表，勿混用本機與線上結果。要查看本機版，請在專案根目錄執行 `npm run build:gh-pages`、`npx serve dist`，再開啟終端顯示的網址。也可直接開啟 `apps/portal-index.html`。

1. 先固定同一個規格版本，比較四個首頁，避免把硬體偏好誤當成風格偏好。
2. 再固定同一種風格，對照原計劃規格與當前實作規格的圖片、規格與操作說明。至少各看一次手機直向、橫向和桌面版。
3. 在逐頁表更新狀態。需修改的項目請填意見編號；同一問題若跨站出現，記一筆並列出適用範圍即可。

## 四種風格如何取捨

| 視覺風格 | 首頁主要呈現 | 審閱時請確認 |
| --- | --- | --- |
| Gunmetal Athletic | 深色背景、黃色標題與面板近照 | 不讀內文能否分辨兩種面板？桌面文案與面板是否各自清楚？ |
| Arctic Architectural | 淺色分欄、淋浴空間與建築整合 | 能否理解設備如何融入空間？手機版是否太晚才看到產品？ |
| Thermal Biosync | 產品照片、心率與 HRV 示意圖並列 | 第一眼看到的是設備還是數據？示意圖是否容易被誤認為實測結果？ |
| Cinematic Elements | 瀑布人物攝影、大標題與產品摘要 | 手機裁切是否保留人物？看完首屏能否說出 FrostFlow 提供什麼？ |

### 比較評分

每欄填 **1–5 分**：1＝妨礙理解或操作，3＝能完成但需要尋找，5＝一眼清楚、操作直覺。`—` 表示尚未評分，不算零分。分數用來定位分歧，不代表核准。請在最後一欄列出具體頁面或意見編號。

| 風格 | 品牌識別 | 視覺吸引力 | 產品辨識 | 資訊層級 | 行動體驗 | 詢問引導 | 偏好理由／疑慮 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Gunmetal Athletic | — | — | — | — | — | — | — |
| Arctic Architectural | — | — | — | — | — | — | — |
| Thermal Biosync | — | — | — | — | — | — | — |
| Cinematic Elements | — | — | — | — | — | — | — |

<a id="pages"></a>
## 逐頁審閱｜8 站 × 7 頁

點選狀態即可開啟該頁。編輯時只改連結文字，保留網址，例如 `待審` → `需修改 DR-01` → `待複審 DR-01` → `核准`。若決定不採用某版，標為 `不採用` 並在決策紀錄註明原因，不計入核准數。

| 風格 | 規格版本 | Home | Why Cold | Spaces | Device | Support |
| --- | --- | --- | --- | --- | --- | --- |
| Gunmetal Athletic | 原計劃規格 | [待審][gt-h] | [待審][gt-w] | [待審][gt-s] | [待審][gt-d] | [待審][gt-q] |
| Gunmetal Athletic | 當前實作規格 | [待審][gb-h] | [待審][gb-w] | [待審][gb-s] | [待審][gb-d] | [待審][gb-q] |
| Arctic Architectural | 原計劃規格 | [待審][at-h] | [待審][at-w] | [待審][at-s] | [待審][at-d] | [待審][at-q] |
| Arctic Architectural | 當前實作規格 | [待審][ab-h] | [待審][ab-w] | [待審][ab-s] | [待審][ab-d] | [待審][ab-q] |
| Thermal Biosync | 原計劃規格 | [待審][tt-h] | [待審][tt-w] | [待審][tt-s] | [待審][tt-d] | [待審][tt-q] |
| Thermal Biosync | 當前實作規格 | [待審][tb-h] | [待審][tb-w] | [待審][tb-s] | [待審][tb-d] | [待審][tb-q] |
| Cinematic Elements | 原計劃規格 | [待審][ct-h] | [待審][ct-w] | [待審][ct-s] | [待審][ct-d] | [待審][ct-q] |
| Cinematic Elements | 當前實作規格 | [待審][cb-h] | [待審][cb-w] | [待審][cb-s] | [待審][cb-d] | [待審][cb-q] |

### 頁尾子頁｜Legal & Privacy

| 風格 | 規格版本 | Wellness & Non-Medical Disclaimer | Strict Privacy Boundary |
| --- | --- | --- | --- |
| Gunmetal Athletic | 原計劃規格 | [待審][gt-l] | [待審][gt-p] |
| Gunmetal Athletic | 當前實作規格 | [待審][gb-l] | [待審][gb-p] |
| Arctic Architectural | 原計劃規格 | [待審][at-l] | [待審][at-p] |
| Arctic Architectural | 當前實作規格 | [待審][ab-l] | [待審][ab-p] |
| Thermal Biosync | 原計劃規格 | [待審][tt-l] | [待審][tt-p] |
| Thermal Biosync | 當前實作規格 | [待審][tb-l] | [待審][tb-p] |
| Cinematic Elements | 原計劃規格 | [待審][ct-l] | [待審][ct-p] |
| Cinematic Elements | 當前實作規格 | [待審][cb-l] | [待審][cb-p] |

### 每頁看什麼

| 頁面 | 建議審閱任務 |
| --- | --- |
| Home | 看首屏後，說出產品用途、面板類型和下一步。檢查標題是否遮住主體。 |
| Why Cold | 找出品牌理念與 Recovery Context，確認視覺能區分示意趨勢和實測資料。 |
| Spaces | 比較 1:1 Single-Zone Setup 與 1:N Multi-Zone Setup；在手機卡片中確認每段比較文字屬於哪個方案。 |
| Device | 找出面板、容量與安裝規格；開啟兩張工程圖確認標示可讀，並找到索取規格表的郵件入口。 |
| Support | 找到對應面板的 FAQ、展開答案，再找出如何透過 Email 詢問安裝條件；不必寄出郵件。 |
| Legal & Privacy | 從 Navigation 後方的頁尾連結分別開啟免責聲明與隱私說明，確認內容分開、返回首頁後仍在同一版本。 |
| 全站共用 | 核對完整 Logo、標語、導覽順序與頁尾。橫向開啟選單，確認能捲到最後一項並使用 Email CTA。 |

<a id="feedback"></a>
## 意見追蹤

每項意見記錄「在哪裡、看到了什麼、影響哪個操作、怎樣算改善」。若不同審閱人意見相反，保留兩方理由，交由決策人裁定。

| 編號 | 輪次／審閱人 | 站點／頁面／視窗尺寸 | 觀察與影響 | 建議與驗收條件 | 負責人 | 狀態／複審版本 |
| --- | --- | --- | --- | --- | --- | --- |
| — | — | — | — | — | — | — |

### 技術驗收背景（不代表設計核准）

上一輪本機 Chrome 檢查涵蓋 41 頁、9 種視窗尺寸。下列調整已實作並通過該輪技術檢查，請審閱人確認實際觀感。

| 先前問題 | 本輪複審重點 |
| --- | --- |
| QA-01 手機表格直排 | 640px 以下為卡片，641px 以上保留表格；核對比較欄標示。 |
| QA-02／03 選單裁切、頁首過高 | 320px 直向確認單行頁首，568 × 320 橫向確認捲動及 Email CTA。 |
| QA-04 Cinematic 人物被裁掉 | 在手機和平板確認人物與文字的相對位置。 |
| QA-05 Gunmetal 文案遮住面板 | 在 1081px、1440px 確認兩款面板與左側文案分離。 |

<a id="decision"></a>
## 設計決策紀錄

**目前未選定正式站設計。** 決策人應確認採用版本的七頁均已核准，或逐項列明接受的例外。保留先前輪次，變更決策時新增一列。

| 輪次／版本 | 採用風格與理由 | 規格版本呈現方式 | 保留／淘汰的元素 | 例外或待辦編號 | 決策人／日期 | 結論 |
| --- | --- | --- | --- | --- | --- | --- |
| R1／待填 | 待決定 | 待決定 | — | — | — | 待審 |

參考：[站點連結總表](../READMED.md) · [實作指南](../AGENT_IMPLEMENTATION_GUIDE.md) · [產品術語](../GLOSSARY.md)

[gt-l]: https://ouroborosng.github.io/frostflow-marketing-prototype/gunmetal-athletic-touch-panel/wellness-disclaimer.html
[gt-p]: https://ouroborosng.github.io/frostflow-marketing-prototype/gunmetal-athletic-touch-panel/privacy.html
[gb-l]: https://ouroborosng.github.io/frostflow-marketing-prototype/gunmetal-athletic-button-panel/wellness-disclaimer.html
[gb-p]: https://ouroborosng.github.io/frostflow-marketing-prototype/gunmetal-athletic-button-panel/privacy.html
[at-l]: https://ouroborosng.github.io/frostflow-marketing-prototype/arctic-architectural-touch-panel/wellness-disclaimer.html
[at-p]: https://ouroborosng.github.io/frostflow-marketing-prototype/arctic-architectural-touch-panel/privacy.html
[ab-l]: https://ouroborosng.github.io/frostflow-marketing-prototype/arctic-architectural-button-panel/wellness-disclaimer.html
[ab-p]: https://ouroborosng.github.io/frostflow-marketing-prototype/arctic-architectural-button-panel/privacy.html
[tt-l]: https://ouroborosng.github.io/frostflow-marketing-prototype/thermal-biosync-touch-panel/wellness-disclaimer.html
[tt-p]: https://ouroborosng.github.io/frostflow-marketing-prototype/thermal-biosync-touch-panel/privacy.html
[tb-l]: https://ouroborosng.github.io/frostflow-marketing-prototype/thermal-biosync-button-panel/wellness-disclaimer.html
[tb-p]: https://ouroborosng.github.io/frostflow-marketing-prototype/thermal-biosync-button-panel/privacy.html
[ct-l]: https://ouroborosng.github.io/frostflow-marketing-prototype/cinematic-elements-touch-panel/wellness-disclaimer.html
[ct-p]: https://ouroborosng.github.io/frostflow-marketing-prototype/cinematic-elements-touch-panel/privacy.html
[cb-l]: https://ouroborosng.github.io/frostflow-marketing-prototype/cinematic-elements-button-panel/wellness-disclaimer.html
[cb-p]: https://ouroborosng.github.io/frostflow-marketing-prototype/cinematic-elements-button-panel/privacy.html
[gt-h]: https://ouroborosng.github.io/frostflow-marketing-prototype/gunmetal-athletic-touch-panel/
[gt-w]: https://ouroborosng.github.io/frostflow-marketing-prototype/gunmetal-athletic-touch-panel/why-cold.html
[gt-s]: https://ouroborosng.github.io/frostflow-marketing-prototype/gunmetal-athletic-touch-panel/spaces.html
[gt-d]: https://ouroborosng.github.io/frostflow-marketing-prototype/gunmetal-athletic-touch-panel/device.html
[gt-q]: https://ouroborosng.github.io/frostflow-marketing-prototype/gunmetal-athletic-touch-panel/support.html
[gb-h]: https://ouroborosng.github.io/frostflow-marketing-prototype/gunmetal-athletic-button-panel/
[gb-w]: https://ouroborosng.github.io/frostflow-marketing-prototype/gunmetal-athletic-button-panel/why-cold.html
[gb-s]: https://ouroborosng.github.io/frostflow-marketing-prototype/gunmetal-athletic-button-panel/spaces.html
[gb-d]: https://ouroborosng.github.io/frostflow-marketing-prototype/gunmetal-athletic-button-panel/device.html
[gb-q]: https://ouroborosng.github.io/frostflow-marketing-prototype/gunmetal-athletic-button-panel/support.html
[at-h]: https://ouroborosng.github.io/frostflow-marketing-prototype/arctic-architectural-touch-panel/
[at-w]: https://ouroborosng.github.io/frostflow-marketing-prototype/arctic-architectural-touch-panel/why-cold.html
[at-s]: https://ouroborosng.github.io/frostflow-marketing-prototype/arctic-architectural-touch-panel/spaces.html
[at-d]: https://ouroborosng.github.io/frostflow-marketing-prototype/arctic-architectural-touch-panel/device.html
[at-q]: https://ouroborosng.github.io/frostflow-marketing-prototype/arctic-architectural-touch-panel/support.html
[ab-h]: https://ouroborosng.github.io/frostflow-marketing-prototype/arctic-architectural-button-panel/
[ab-w]: https://ouroborosng.github.io/frostflow-marketing-prototype/arctic-architectural-button-panel/why-cold.html
[ab-s]: https://ouroborosng.github.io/frostflow-marketing-prototype/arctic-architectural-button-panel/spaces.html
[ab-d]: https://ouroborosng.github.io/frostflow-marketing-prototype/arctic-architectural-button-panel/device.html
[ab-q]: https://ouroborosng.github.io/frostflow-marketing-prototype/arctic-architectural-button-panel/support.html
[tt-h]: https://ouroborosng.github.io/frostflow-marketing-prototype/thermal-biosync-touch-panel/
[tt-w]: https://ouroborosng.github.io/frostflow-marketing-prototype/thermal-biosync-touch-panel/why-cold.html
[tt-s]: https://ouroborosng.github.io/frostflow-marketing-prototype/thermal-biosync-touch-panel/spaces.html
[tt-d]: https://ouroborosng.github.io/frostflow-marketing-prototype/thermal-biosync-touch-panel/device.html
[tt-q]: https://ouroborosng.github.io/frostflow-marketing-prototype/thermal-biosync-touch-panel/support.html
[tb-h]: https://ouroborosng.github.io/frostflow-marketing-prototype/thermal-biosync-button-panel/
[tb-w]: https://ouroborosng.github.io/frostflow-marketing-prototype/thermal-biosync-button-panel/why-cold.html
[tb-s]: https://ouroborosng.github.io/frostflow-marketing-prototype/thermal-biosync-button-panel/spaces.html
[tb-d]: https://ouroborosng.github.io/frostflow-marketing-prototype/thermal-biosync-button-panel/device.html
[tb-q]: https://ouroborosng.github.io/frostflow-marketing-prototype/thermal-biosync-button-panel/support.html
[ct-h]: https://ouroborosng.github.io/frostflow-marketing-prototype/cinematic-elements-touch-panel/
[ct-w]: https://ouroborosng.github.io/frostflow-marketing-prototype/cinematic-elements-touch-panel/why-cold.html
[ct-s]: https://ouroborosng.github.io/frostflow-marketing-prototype/cinematic-elements-touch-panel/spaces.html
[ct-d]: https://ouroborosng.github.io/frostflow-marketing-prototype/cinematic-elements-touch-panel/device.html
[ct-q]: https://ouroborosng.github.io/frostflow-marketing-prototype/cinematic-elements-touch-panel/support.html
[cb-h]: https://ouroborosng.github.io/frostflow-marketing-prototype/cinematic-elements-button-panel/
[cb-w]: https://ouroborosng.github.io/frostflow-marketing-prototype/cinematic-elements-button-panel/why-cold.html
[cb-s]: https://ouroborosng.github.io/frostflow-marketing-prototype/cinematic-elements-button-panel/spaces.html
[cb-d]: https://ouroborosng.github.io/frostflow-marketing-prototype/cinematic-elements-button-panel/device.html
[cb-q]: https://ouroborosng.github.io/frostflow-marketing-prototype/cinematic-elements-button-panel/support.html
