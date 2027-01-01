# TEM 與 FIB 手動修改指南

從 TEM V8.2.6 和 FIB V8.1.2 開始，兩份 HTML 的檔頭都有「手動修改索引」。每個區塊都有固定名稱，行號改變後仍可用名稱搜尋。兩份教具都能單檔離線開啟。

## 只改一個地方

以調整 FIB 混合柱的 M 字槽深度為例。

1. 備份 `FIB.html`，用純文字編輯器開啟副本，核對檔頭版本。
2. 按 Ctrl + F 或 ⌘ + F 搜尋 `BEGIN [FIB.GRID_PROFILE]`。
3. 若只改數值，找到 `mixed` 裡的 `grooveDepth`。例如將 `1.8` 改成 `1.5` 會使槽變淺，這裡使用模型相對尺寸。
4. 若拿到整段替換內容，選取開始行與 `END [FIB.GRID_PROFILE]` 之間的內容再貼上。**保留上下兩行標記，各一行。** 若有多個區塊，逐一替換。
5. 以 UTF-8 儲存，保留 `.html` 副檔名。用瀏覽器開啟副本，切到 Grid，選混合柱並放大 M 字槽，檢查試片底邊和兩個焊點。離線副本的修改只會影響該檔案。

只想取得局部改動時，可以這樣描述需求。

> 我用 FIB V8.1.2。請把混合柱的 M 字槽改淺，保留兩側柱頂高度。請列出要搜尋的 BEGIN 和 END，分別提供每一段可直接覆蓋的完整內容，程式碼內省略兩行標記，再告訴我怎麼確認結果。

如果副本已經改過，附上目前的對應區塊，方便保留原有調整。

## TEM 常用位置

| 想改的地方 | 直接複製搜尋 | 相關區塊 |
| --- | --- | --- |
| 鏡筒、電子槍、透鏡、Stage 外形 | `BEGIN [TEM.LENSES]` | `TEM.COLUMN` 組裝 |
| 物鏡光圈的通光半徑 | `BEGIN [TEM.OPTICS]` | `TEM.APERTURE` 孔形、`TEM.MOVE_APERTURE` 移動 |
| 對比頁試片寬高與彎曲程度 | `BEGIN [TEM.FILM_SHAPE]` | `TEM.SAMPLE` 建立模型 |
| 試片厚度預設值 | `BEGIN [TEM.FILM_DEFAULTS]` | `TEM.BRIGHTNESS` 影像亮度 |
| 繞射點大小 | `BEGIN [TEM.DOT_SIZE]` | `TEM.DOUBLE` 雙重繞射 |
| 平行與垂直 AA | `BEGIN [TEM.AA]` | |
| EELS 元素與材料 | `BEGIN [TEM.ELEMENTS]` | `TEM.LOSS_CONTROLS` 能譜控制 |

## FIB 常用位置

| 想改的地方 | 直接複製搜尋 | 相關區塊 |
| --- | --- | --- |
| 腔體、極靴和載台 | `BEGIN [FIB.CHAMBER]` | `FIB.POLES`、`FIB.STAGE` |
| 膜層界面和材質 | `BEGIN [FIB.LAYERS]` | `FIB.MATERIAL` 材料顏色 |
| 切片、目標點與保護層 | `BEGIN [FIB.SIZE]` | `FIB.CUT_BOUNDS` 尺寸邊界 |
| 粗挖階梯層數與寬度 | `BEGIN [FIB.TRENCH]` | `FIB.ROUGH_DEPTH` 深度、`FIB.SIZE_DRAW` 尺寸圖 |
| Ucut 與 Jcut | `BEGIN [FIB.UNDERCUT]` | `FIB.PROFILE` 截面、`FIB.POLISH` 拋光 |
| Grid 柱寬、圓弧、M 字槽 | `BEGIN [FIB.GRID_PROFILE]` | `FIB.GRID_POST` 柱身、`FIB.GRID_SEAT` 貼合位置 |
| Grid 本體與 ABCD 挖孔 | `BEGIN [FIB.GRID_BODY]` | |
| Grid 上的試片大小 | `BEGIN [FIB.GRID_SIZE]` | `FIB.GRID_XS` 直立、`FIB.GRID_PV` 平貼 |
| 試片焊點 | `BEGIN [FIB.GRID_WELD]` | |

完整索引也收錄版面與操作。找按鈕請看 `UI_`，找間距與顏色請看 `CSS_`。調整教具形狀時可直接略過內嵌 3D 函式庫 `ENGINE` 和名稱對照 `THREE`。

## 公司內網信箱傳檔與手改注意事項

兩份 HTML 的每一行都少於 900 字元，且以 UTF-8 儲存時少於 900 bytes。所有 `<script>` 內都沒有裸露的 `http://` 或 `https://`，需要的網址會在執行時組回原字串。這樣可降低郵件閘道強制斷行、改寫網址而破壞程式的風險。手改中文段落時也要檢查位元組數。保留字型授權與延伸閱讀中的原始連結。

### 純文字分段傳送與還原

若閘道擋下 HTML 檔頭或 `<script>`，先確認公司允許以純文字傳送原始碼。若禁止傳送或仍被攔截，請改用公司核准的檔案交換管道。

1. 在副本上按完整行分段，把檔頭、各段程式與其餘內容依原順序存成純文字檔。每行只收錄一次，保留原換行及縮排。使用 UTF-8，後續分段不可帶 BOM。不要在分段內加入段號或郵件簽名。
2. 例如把 FIB 分成三份，以 `FIB.01.txt`、`FIB.02.txt`、`FIB.03.txt` 為檔名，分封作為純文字附件傳送。收件人將各段存到同一個空資料夾。
3. 在該資料夾開啟 Windows 命令提示字元（cmd.exe），依實際段數逐一列出檔名。TEM 同理，將所有 FIB 換成 TEM。

```bat
copy /b FIB.01.txt+FIB.02.txt+FIB.03.txt FIB.html
```

`copy /b` 只串接位元組，不會補換行。建議寄件與收件雙方分別對原檔與合併檔執行 `certutil -hashfile FIB.html SHA256`，確認雜湊值相同再開啟。

### 舊版 Edge 的 Canvas 相容處理

若 F12 的 Console 顯示 `roundRect is not a function`，可在內網副本的 `<body>` 開始標籤前加入下列一行。它只在缺少原生方法時補上教具使用的單一圓角半徑畫法。**公開版不內建此墊片。**

```html
<script>if(!CanvasRenderingContext2D.prototype.roundRect)CanvasRenderingContext2D.prototype.roundRect=function(x,y,w,h,r){r=Math.min(r,w/2,h/2);this.moveTo(x+r,y);this.arcTo(x+w,y,x+w,y+h,r);this.arcTo(x+w,y+h,x,y+h,r);this.arcTo(x,y+h,x,y,r);this.arcTo(x,y,x+w,y,r);this.closePath()};</script>
```

### 改完後的最小驗證步驟

1. 離線雙擊開啟修改後的 HTML，確認首頁按鈕、字型與畫面正常。
2. 按 F12 打開 Console，重新載入，確認沒有紅字錯誤。
3. 切到改動的分頁，操作相關控制項並與備份比對。FIB 可切換直立與 PV 檢查焊點，TEM 可切換 STEM 偵測器檢查膜層界面。
4. 用開發人員工具切到手機寬度（例如 375 px），確認按鈕可操作、文字與插圖標籤沒有被裁切，再看一次 Console。
