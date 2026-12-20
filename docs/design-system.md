# Design System — PTH Furniture / Cội Nguồn

Tài liệu mô tả hệ thống thiết kế hiện tại của trang chủ "Cội Nguồn" (nhánh `layout-coi-nguon-homepage`, commit `b72cf83` tại thời điểm viết tài liệu). Đây là tài liệu **mô tả lại** (documentation-only), không phải spec để code chạy theo — giá trị lấy trực tiếp từ mã nguồn và từ 2 ảnh tham khảo Kiên gửi. Chỗ nào mã đang được đội khác (Codex) chỉnh sửa song song trên `layout-coi-nguon-homepage`, tài liệu ghi rõ **"đang được cập nhật"** và mô tả hướng thiết kế Kiên muốn, thay vì chốt trạng thái cũ như final.

> Phạm vi: trang chủ tại `app/[locale]/page.tsx` + `components/home/*`. Trang `(legacy)/home-preview` và `components/ui/parallax-scrolling.tsx` là bản mockup cũ, không còn lên trang chủ, nhưng là nguồn tham khảo cho hiệu ứng hero cuộn sắp làm.

---

## 1. Cảm giác thương hiệu & nguyên tắc

- **"Uống nước nhớ nguồn"** — gốc rễ, truyền thống gia đình Việt, tay nghề thợ mộc truyền đời (Đồng Nai), mang sang nhà Úc. Giọng điệu: trang trọng, ấm, hoài niệm, không ồn ào.
- Đối tượng chính: gia đình Việt tại Úc; đối tượng phụ: người Úc thích đồ chạm tay thủ công.
- Không hiện giá thật trên site production (`pth-furniture` / `pthfurniture.com.au`) — nhưng repo **`pth-furniture-next`** mà tài liệu này mô tả là bản mockup có giá mẫu kèm nhãn "Sample price" / "Giá tham khảo" (`home.samplePrice` trong `lib/i18n/messages`), chưa phải site thật.
- Màu chủ đạo là đỏ hoàng gia/vang (burgundy) đi với vàng đồng cổ (antique gold) và nền giấy kem — gợi bàn thờ sơn mài, không dùng màu neon/sáng chói.
- Ảnh sản phẩm luôn là ảnh thật đã xử lý (cắt nền, ghép), không dùng ảnh AI thuần — quy tắc này nằm ở brain vault, không nằm trong code, nhưng áp dụng cho mọi ảnh trong `public/images/`.
- Song ngữ Việt/Anh trên từng khối chữ: dòng chính một ngôn ngữ, dòng phụ (`lang` đảo lại) đi kèm, không tách hẳn 2 trang riêng cho nội dung chính.

## 2. Bảng màu

Token màu của riêng trang chủ nằm trong `components/home/home.module.css:2-9`, scope trong class `.home`:

| Token | Giá trị | Dùng ở đâu |
| --- | --- | --- |
| `--cream` | `#faf6ee` | Nền tổng thể trang (`.home`), chữ trên nền vang (`.lightButton`, `.redButton` text, `.story` text, hero text) |
| `--paper` | `#f4ebde` | Khai báo nhưng hiện **không thấy được dùng trực tiếp** trong `home.module.css` (có thể dự phòng cho khối giấy nhạt hơn `--cream`) |
| `--ink` | `#251a14` | Màu chữ mặc định (`.home { color: var(--ink) }`) |
| `--muted` | `#695b50` | Chữ phụ: `.categorySubtitle`, `.productSubtitle`, `.samplePrice` |
| `--wine` | `#511612` | `.lightButton` text, `.redButton` nền mặc định |
| `--red` | `#711e17` | `.redButton:hover` nền, `.category:hover .categoryName` |
| `--gold` | `#e5c49a` | Viền/điểm nhấn trên nền vang: `.header` box-shadow, `.brand`/`.seal`/`.language` màu chữ |
| `--line` | `#e2d7ca` | Viền mảnh: `.promises li + li`, `.dialogList li + li`, input viền phụ |

Các mảng màu khác xuất hiện rải rác trong `home.module.css` (không phải custom property, viết tay từng chỗ):

- Header: nền gradient `radial-gradient(ellipse at 50% 0%, #612219 0%, transparent 80%)` chồng `linear-gradient(90deg, #47100e, #521411 55%, #48100d)` — dải vang đậm có ánh sáng tâm.
- Hero: nền tạm `#332117` (nâu gỗ tối) phía sau ảnh phòng; lớp phủ tối góc dưới trái `radial-gradient(ellipse 76% 79% at 0% 100%, #281910e8 5%, #281910b5 34%, #28191065 55%, transparent 93%)`.
- Băng "Uống nước nhớ nguồn" (`.story`): `radial-gradient(ellipse at 42% 35%, #7c2519, #581510 82%)`.
- Thẻ danh mục (`.category`): nền `radial-gradient(ellipse at 48% 22%, #faf2e7, #f3e9db 85%)`; vòm phía sau ảnh (`.categoryPhoto::before`): `linear-gradient(150deg, #e6d4bb, #eee1ce)`.
- Badge sản phẩm (`.badge`): nền `#ebd6bb`, chữ `#533724`.
- Nút outline: viền `#cbbdab`, hover nền `#efe3d1`; biến thể trong hero: viền `#f6eadcb8`, nền `#2f1d1540`, hover nền `#faf6ee24`.

**Antique gold #C2913F** — đây là màu chữ "Cội Nguồn" vàng trong hero cũ, lấy từ `app/[locale]/(legacy)/home-preview/page.tsx:63` (`text-[#C2913F]`, text-shadow nâu ấm). Màu này **chưa có trong trang chủ hiện tại** — nó là màu Kiên muốn dùng cho tiêu đề vàng sắp thêm phía sau bàn thờ (xem mục 9). Lưu ý: #C2913F khác với `--gold` (#e5c49a) của header và khác luôn `gold.DEFAULT` (#C9A96E) của Tailwind — ba sắc vàng khác nhau đang tồn tại song song (xem mục 12).

Bộ token thứ hai — **hệ thống cũ/song song**, định nghĩa ở `app/globals.css:17-23` và `tailwind.config.ts:14-48`, dùng cho site 3D/parallax cũ (`(legacy)` routes), không áp dụng cho trang chủ Cội Nguồn:

| Token | Giá trị |
| --- | --- |
| `--color-ink` / `ink.DEFAULT` | `#000000` |
| `--color-linen` / `linen.DEFAULT` | `#E9E6E3` (có biến thể `90` `#F2F0EE`, `80` `#F7F5F3`, `pure` `#FAFAF9`) |
| `--color-jade` / `jade.DEFAULT` | `#4A7C6F` (`light` `#6B9E90`, `dark` `#2E5C51`, `mist` `#E8F0EE`) |
| `--color-gold` / `gold.DEFAULT` | `#C9A96E` (`light` `#DFC18A`, `dark` `#A07840`) |
| `--color-lacquer` / `lacquer.DEFAULT` | `#8B1A1A` (`bright` `#C0392B`, `muted` `#A0453A`) |
| `ash.DEFAULT` | `#6B6B6B` (`light` `#9A9A9A`, `50` `#F5F4F3`) |

## 3. Chữ (Typography)

Font nạp qua Google Fonts `@import` trong `app/globals.css:2` (không dùng `next/font`):

- **Serif (tiêu đề, cả 2 ngôn ngữ):** `Cormorant` (var `--font-cormorant`), weight 300/400/500/600, italic 300/400. Trang chủ dùng weight 600 cho h1/h2 (`home.module.css:25-33`).
- **Sans EN:** `Inter` (`--font-inter`), weight 300/400/500.
- **Sans VI:** `Be Vietnam Pro` (`--font-be-vietnam-pro`), weight 300/400/500 — áp dụng tự động cho mọi phần tử `:lang(vi)` trong `.home` (`home.module.css:21-23`) và toàn site (`globals.css:72-76`).
- Hệ cũ còn có `Cormorant Infant` (`--font-cormorant-infant`, dùng tên `display` trong Tailwind) và `DM Mono` (`--font-dm-mono`), không thấy dùng trong trang chủ.

Cỡ chữ heading (desktop → mô tả `clamp(min, preferred, max)`, giá trị mobile lấy từ khối `@media (max-width: 700px)` khi có override):

| Vị trí | Desktop | Mobile | Line-height | Weight |
| --- | --- | --- | --- | --- |
| H1 hero (`.heroCopy h1`) | `clamp(34px, 3.02vw, 46px)` | `clamp(28px, 7.65vw, 38px)` | `1.02` | 600, uppercase |
| H2 "Curated Categories" (`.catalogue h2`) | `clamp(29px, 2.2vw, 35px)` | không override riêng | `1.1` | 600 |
| Tên danh mục (`.categoryName`) | `clamp(23px, 1.95vw, 31px)` | cố định `23px` | `1.05` | 600 |
| H2 băng "Uống nước..." (`.story h2`) | `clamp(33px, 3.15vw, 47px)` | không override riêng | `1.1` | 600, italic |
| H2 workshop (`.workshopCopy h2`) | `clamp(34px, 3vw, 48px)` | không override riêng | `1`, `text-wrap: balance` | 600 |
| H2 dialog giỏ/menu (`.dialogHeading h2`) | `32px` cố định | — | `1.1` | 600 |

Cỡ chữ thân/nhỏ: gốc `.home` đặt `font-size: 14px` cho toàn khối. Các override cụ thể: `.heroCopy p` 15px/line 1.5 (365px max-width); `.product h3` 13px/weight 600; `.productSubtitle` 12px; `.price` 13px, `.samplePrice` 11px; `.eyebrow` 12px uppercase, letter-spacing `.035em`; `.nav a` 13px; brand name 23px desktop / 19px mobile; `.viewAll` 12px underline.

## 4. Spacing, container, grid, bo góc

- **Container:** `.home { max-width: 1536px; margin-inline: auto }` — toàn trang chủ nằm trong khung này.
- **Gutter ngang dùng chung:** `--gutter: clamp(20px, 3.65vw, 56px)`, mobile override `14px` (≤700px), `9px` (≤370px) — áp cho padding ngang header, hero copy, catalogue, story, workshop.
- **Grid danh mục:** `repeat(4, minmax(0,1fr))`, gap `clamp(12px, 1.3vw, 20px)` — giữ 4 cột từ desktop xuống đến 701px, chuyển 2 cột ở ≤700px.
- **Rail sản phẩm:** 5 thẻ hiển thị mặc định (`--card-width` tính theo 5 cột), còn 4 ở ≤1050px, còn 2 ở ≤700px. Chế độ "Xem tất cả" (`.expanded`) dùng cùng số cột, xếp nhiều hàng thay vì cuộn ngang.
- **Workshop:** grid 2 cột tỉ lệ `61fr 39fr` (ảnh/chữ), chuyển `1fr` (xếp chồng) ở ≤700px.
- **Bo góc:** thẻ danh mục `12px`; ảnh sản phẩm `8px`; nút (`.lightButton/.outlineButton/.redButton`) `5px`; dialog (modal menu/giỏ) `12px`; số lượng giỏ hàng (`.cartCount`) `20px` (dạng viên tròn); con dấu logo (`.seal`) `39%` (hình khiên/giọt nước).
- Ở màn hình ≥1560px, `.home` được bọc như một "thẻ nổi": `margin-block: 28px; border-radius: 18px; overflow: hidden; box-shadow: 0 15px 55px #6b4b3220`.

## 5. Header

- Chiều cao tối thiểu `70px` (desktop), `61px` (≤700px), gutter riêng theo breakpoint.
- Nền: `radial-gradient(ellipse at 50% 0%, #612219 0%, transparent 80%)` chồng lên `linear-gradient(90deg, #47100e, #521411 55%, #48100d)`; viền dưới mảnh `box-shadow: inset 0 -1px #e5c49a20`.
- Chữ/icon mặc định màu `--cream`; hover (link, button) chuyển `--gold` (`#e5c49a`).
- **Logo:** chữ Hán "源" trong khối `.seal` (viền đôi `3px double currentColor`, bo `39%`, outline phụ `1px solid #e5c49a80` cách `2px`) + tên thương hiệu "Cội Nguồn" (chữ to, serif, uppercase) với "PTH Furniture" là dòng phụ nhỏ (7px, letter-spacing `.18em`, có gạch ngang hai bên bằng `::before`/`::after`).
- **Menu:** danh sách ngang `Collections / Altar Tables / Shrines & Cabinets / Wooden Statues / Our Story / Workshop / Contact`, ẩn thành nút hamburger dưới `1120px`.
- **Icon bên phải:** search / account / cart (SVG inline 20×20, stroke `currentColor`), nút `36×42px`; số lượng giỏ hiện bằng badge tròn vàng trên icon cart; sau cùng là "AUD ($)" và nút đổi ngôn ngữ (viền trái mảnh, chữ vàng).
- Tất cả panel (menu/search/account/cart/chi tiết sản phẩm) hiện qua 1 `<dialog>` dùng chung (`styles.dialog`), không phải trang riêng.

## 6. Nút bấm

Ba biến thể dùng chung khung (`home.module.css:254-304`): `min-height: 39px` (desktop) / `42px` (mobile ≤700px), `padding: 8px 15px`, `border-radius: 5px`, `font-size: 12px` (`11px` mobile), uppercase, `font-weight: 500`.

| Biến thể | Nền | Chữ | Hover | Dùng ở |
| --- | --- | --- | --- | --- |
| **Primary sáng** (`.lightButton`) | `--cream` | `--wine` | nền `#ead9c1` | CTA chính trên nền tối (hero "Explore Collections", quick view sản phẩm) |
| **Primary đỏ** (`.redButton`) | `--wine` | `--cream` | nền `--red` | Hành động mạnh (Add to cart) |
| **Outline** (`.outlineButton`) | trong suốt | kế thừa | viền `#cbbdab`, nền `#efe3d1` | CTA phụ trên nền sáng (Workshop "Read Our Story") |
| **Outline trên hero** (`.hero .outlineButton`) | `#2f1d1540` | `--cream` | nền `#faf6ee24` | CTA phụ trên ảnh hero tối (hero "Our Craftsmanship") |

Không có biến thể "disabled" hay "ghost" riêng trong code hiện tại.

## 7. Thẻ sản phẩm (Product card)

- Ảnh: khung vuông `aspect-ratio: 1`, bo `8px`, nền dự phòng `#eadec9` (hoặc gradient `radial-gradient(ellipse at 52% 40%, #fffaf3 12%, #ede2d5 100%)` cho thẻ trong rail). `object-fit: cover`, `object-position: center bottom`, `mix-blend-mode: multiply` để ảnh hoà vào nền giấy.
- **Badge** (ví dụ "New"/"Bestseller", chỉ 2 sản phẩm đầu có badge trong `catalogue.ts`): góc trên-trái, nền `#ebd6bb`, chữ `#533724` `11px`, bo `20px` (pill).
- **Nút hành động** (`Quick view` outline sáng + `Add to cart` đỏ): neo đáy ảnh, ẩn mặc định (`opacity: 0`) và chỉ hiện khi hover/focus trên desktop có con trỏ (`@media (hover: hover) and (min-width: 1051px)`); thẻ đầu tiên trong rail luôn hiện sẵn để gợi ý tương tác. Trên mobile, nút luôn hiện.
- Tên sản phẩm: `h3` 13px/600; dòng phụ song ngữ (`lang` đảo) 12px màu `--muted`.
- **Giá (nhãn tạm):** `.price` hiển thị giá đã format theo locale (`Intl.NumberFormat`, format `"$X,XXX AUD"` ở EN, `"X.XXX AUD"` kiểu VN ở VI — xem `catalogue.ts:22-25`) **kèm nhãn phụ `.samplePrice`** ("Sample price" / tương đương VI, `11px`, màu `--muted`) ngay cạnh giá — đánh dấu rõ đây là giá mẫu minh hoạ, không phải giá bán thật. Đây là cơ chế hiện có để tạm hiện giá trong bản mockup `pth-furniture-next` dù site thật không hiện giá.

## 8. Thẻ danh mục (Category card) — vòm ảnh

**Trạng thái hiện tại trong code** (`home.module.css:344-391`): thẻ `.category` là khối bo góc `12px`, nền gradient giấy nhạt, bên trong có khung ảnh vuông gần-vuông (`aspect-ratio: 1/1.13`) với một **vòm giả** vẽ bằng `::before` (`border-radius: 50% 50% 0 0 / 42% 42% 0 0`, gradient be-vàng `#e6d4bb → #eee1ce`) nằm *dưới* ảnh sản phẩm; ảnh sản phẩm phủ `mix-blend-mode: multiply` + `mask-image` làm mờ viền trên/dưới, tên danh mục + dòng phụ song ngữ nằm dưới ảnh, căn giữa.

**Hướng thiết kế Kiên muốn (đang được cập nhật)** — theo ảnh tham khảo thứ 2 (`kien-categories-ref.png`), Kiên mô tả: *"mình thích cái bài trí hình như này, phông format ảnh của cái này á, nhìn không bị nhàm chán"*. Khác biệt chính so với trạng thái hiện tại:
  - Vòm (arch) phía sau **nhỏ hơn** và nằm hẳn phía sau vật thể, không ôm sát theo khung ảnh như hiện tại.
  - Mỗi vật thể là **ảnh cắt nền (cut-out)** đặt chồng lên trên vòm, và được phép **tràn ra ngoài vòm** ở các điểm nhô ra tự nhiên của vật thể (hai đầu bàn thờ, bờm/chân ngựa tượng phi) — tạo cảm giác vật thể "đứng trước" một hậu cảnh kiến trúc, không bị gói gọn trong khung.
  - Thẻ nhìn **gọn/compact** hơn, 4 thẻ cùng hàng, khoảng trống quanh vật thể ít hơn so với kiểu vòm-ôm-khung hiện tại.
  - Đây là việc Codex đang chỉnh trực tiếp trên `layout-coi-nguon-homepage` cùng lúc với tài liệu này được viết — tên class/biến có thể đổi; chưa có hex hậu cảnh vòm mới trong code tại thời điểm viết tài liệu, nên không bịa số.

## 9. Hero

**Bố cục hiện tại (ảnh tham khảo 1 khớp với code):**
- `.hero` cao `clamp(470px, 44.7vw, 686px)` (desktop), nền dự phòng `#332117`.
- `.heroArt` (ảnh phòng `furnished-room.webp`, `object-position: center bottom`) phủ kín section, lớp phủ tối góc dưới-trái bằng gradient (mục 2) để chữ hero luôn đọc được.
- `.heroAltar` (ảnh bàn thờ cắt nền `altar-cut-nano.webp`) đặt tuyệt đối, canh giữa ngang lệch nhẹ (`left: 51.5%`), neo đáy (`bottom: 6%`), rộng `min(36%, 545px)`, có bóng đổ mềm phía sau chân bàn (`::before`, gradient toả + `skewX(-16deg)`) và `drop-shadow` trên ảnh.
- Chữ hero (`.heroCopy`, góc dưới-trái): H1 2 dòng song ngữ (`heroTitle` / `heroTitleSecondary`, dòng phụ đảo `lang`), đoạn mô tả `heroDescription` (max-width 365px), 2 nút (`Explore Collections` sáng, `Our Craftsmanship` outline-trên-hero).
- Nội dung chữ hero này **giữ nguyên như hiện tại** theo yêu cầu của Kiên — không đổi text, không đổi vị trí khối `.heroCopy`.

**Đang được cập nhật — thêm tiêu đề vàng "Cội Nguồn" phía sau bàn thờ, hoạt ảnh theo cuộn:**
Kiên muốn thêm chữ "Cội Nguồn" lớn, màu vàng cổ `#C2913F` (lấy từ hero cũ `app/[locale]/(legacy)/home-preview/page.tsx:63`, kèm text-shadow nâu ấm `0 2px 0 rgba(90,55,15,.35), 0 6px 24px rgba(50,28,6,.45)`), đặt **phía sau** ảnh bàn thờ cắt nền (giữa lớp ảnh phòng và lớp cắt-nền bàn thờ, tương tự thứ tự lớp `data-parallax-layer="1"` → `"3"` (title) → `"4"/"5"` (product) trong `components/ui/parallax-scrolling.tsx:16-24`), và **hoạt ảnh theo cuộn trang** giống hero cũ:
  - Cơ chế: GSAP `ScrollTrigger` (`scrub: 0`, gắn vào một box cao `120svh` bao quanh hero) dịch chuyển từng lớp với tốc độ khác nhau — nền phòng + cắt-nền bàn thờ dịch theo `SCENE_SHIFT = 0.7` × chiều cao box, riêng lớp tiêu đề dịch `TITLE_SHIFT_PERCENT = 25%` theo chiều dọc của chính nó, tạo cảm giác tiêu đề "trôi" chậm hơn/khác nhịp so với ảnh — xem `parallax-scrolling.tsx:70-146`.
  - Thư viện cần (`gsap`, `@gsap/react`, `lenis`) đã có sẵn trong `package.json`, nhưng `SmoothScrollProvider` (Lenis) hiện **chưa được gắn** vào layout của trang chủ Cội Nguồn (`app/[locale]/layout.tsx`) — nó chỉ bọc route `(legacy)`. Cần ghi nhận khi nối lại hiệu ứng.
  - **Reduced motion:** hiệu ứng cuộn phải tắt hẳn khi `prefers-reduced-motion: reduce` — code cũ kiểm tra bằng `window.matchMedia("(prefers-reduced-motion: reduce)").matches` và `return` sớm trong `useEffect`, nghĩa là GSAP không set bất kỳ transform nào, tiêu đề/ảnh giữ nguyên vị trí tĩnh mặc định (không có fallback "tĩnh khác" — vị trí tĩnh chính là vị trí ban đầu trước khi animate). `app/globals.css:181-188` cũng có khối `@media (prefers-reduced-motion: reduce)` ép mọi `animation`/`transition` CSS về gần như tức thời — không ảnh hưởng tới transform set bằng JS của GSAP, nhưng đồng bộ ý định.
  - Việc này đang được Codex triển khai song song trên `layout-coi-nguon-homepage`; tài liệu mô tả **hướng thiết kế dự kiến**, không phải code đã tồn tại trong `components/home/*` tại thời điểm viết.

## 10. Băng "Uống nước nhớ nguồn" và khối Workshop (giữ nguyên)

- **Băng heritage** (`.story`, `#story` section): nền `radial-gradient(ellipse at 42% 35%, #7c2519, #581510 82%)`, chữ `--cream`, căn giữa. Thứ tự: eyebrow vàng uppercase ("Heritage & Philosophy") → H2 in nghiêng màu vàng, song ngữ 2 dòng ("Uống nước nhớ nguồn." / "When you drink water, remember its source.") → đoạn mô tả (max-width 505px).
- **Khối Workshop** (`#workshop`): grid `61fr 39fr`, ảnh thợ chạm gỗ bên trái (`object-position: center 59%`, `scale(1.75)` phóng to để lấy chi tiết tay nghề), chữ bên phải (eyebrow → H2 "Carved in Vietnam, Kept in Australia" → mô tả → nút outline "Read Our Story"). Mobile: xếp chồng, ảnh còn `aspect-ratio: 1.6`.
- Hai khối này Kiên xác nhận **giữ nguyên**, không nằm trong phạm vi Codex đang sửa.

## 11. Quy tắc mobile & breakpoint

Toàn bộ breakpoint dùng `max-width` (mobile-first ngược — base style là desktop, override dần xuống nhỏ), định nghĩa cuối `home.module.css`:

| Breakpoint | Thay đổi chính |
| --- | --- |
| `≤1120px` | Ẩn menu ngang, hiện nút hamburger; header chuyển `justify-content: flex-start` |
| `≤1050px` | Rail sản phẩm còn 4 thẻ/hàng thay vì 5 |
| `≤700px` | Mobile đầy đủ: header co gutter `14px`/cao `61px`; hero chuyển `display: block` (hết absolute), `.heroArt` cao `clamp(225px, 64vw, 400px)`; bàn thờ căn giữa `left: 50%`, rộng `min(60%, 305px)`, cao `86%`, đáy `9%`; gradient phủ hero đổi hướng dọc; H1 hero co còn `clamp(28px, 7.65vw, 38px)`; `.promises` chuyển 2 cột; `.categories` chuyển 2 cột; rail/expanded chuyển 2 cột; `.workshop` xếp chồng |
| `≤370px` | Header co gutter `9px`, logo/icon nhỏ lại thêm |
| `≤350px` | Ẩn hẳn phần chữ "($)" cạnh AUD, chỉ còn số |
| `≥1560px` | `.home` được bọc thành thẻ nổi giữa nền (margin, bo góc `18px`, đổ bóng) |

Không thấy breakpoint tablet riêng (768–1050px dùng chung style desktop, chỉ có rail co 4 cột ở ≤1050px).

## 12. Điểm chưa nhất quán / cần hỏi lại Kiên

1. **Ba sắc vàng khác nhau đang tồn tại song song:** `--gold: #e5c49a` (trang chủ, viền/header), `gold.DEFAULT: #C9A96E` (Tailwind, site 3D cũ), `#C2913F` (antique gold trong hero cũ — màu Kiên thích cho chữ "Cội Nguồn" sắp thêm). Chưa rõ có nên gộp thành 1 token vàng chuẩn cho toàn site hay cố tình để mỗi khu vực một sắc riêng.
2. **Hai hệ token màu song song không giao nhau:** `home.module.css` (`--cream/--wine/--red/--gold...`) chỉ scope trong `.home`, còn `app/globals.css` + `tailwind.config.ts` định nghĩa bộ màu khác hẳn (`ink/linen/jade/lacquer/gold` kiểu Tailwind) cho các route `(legacy)`. Nếu sau này gộp lại 1 trang, cần quyết định bộ nào là chuẩn.
3. **Token `--paper: #f4ebde`** khai báo trong `home.module.css:3` nhưng không thấy được tham chiếu ở bất kỳ rule nào khác trong file — có thể là token dự phòng chưa dùng, hoặc sót lại từ bản trước.
4. **`SmoothScrollProvider` (Lenis) chưa được gắn** vào `app/[locale]/layout.tsx` của trang chủ Cội Nguồn — cần thêm khi nối lại hiệu ứng cuộn tiêu đề vàng ở mục 9, nếu không `ScrollTrigger` vẫn chạy được (dùng scroll gốc của trình duyệt) nhưng sẽ không có cảm giác "mây và sóng" như bản mockup cũ.
5. **Vòm ảnh danh mục (mục 8)** đang được Codex sửa cùng lúc trên nhánh gốc `layout-coi-nguon-homepage` — giá trị cụ thể (kích thước vòm, hex nền mới) chưa tồn tại trong code tại thời điểm viết tài liệu nên chưa đưa vào đây; cần cập nhật lại tài liệu này sau khi nhánh đó merge.
6. **Badge sản phẩm** chỉ có 2 biến thể cứng trong dữ liệu mẫu (`new`, `bestseller`, xem `catalogue.ts:11-12`) — chưa có quy tắc chọn badge nào hiển thị khi sản phẩm thật được nhập, và chưa có style riêng cho từng loại badge (cả 2 dùng chung 1 class `.badge`).
