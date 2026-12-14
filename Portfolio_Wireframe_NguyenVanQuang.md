# NGUYEN VAN QUANG — Portfolio Wireframe & Design Specification

**Concept:** SYSTEMS IN MOTION / Engineering in layers  
**Version:** 1.1 — Wireframe for approval, 11/12/2026  
**Status:** Design proposal, not a deployed website.  
**Source:** NguyenVanQuang_FullstackDeveloper_CV.pdf, page 1 (including embedded project links).  
**Language:** UI copy in English for international recruiters; notes in Vietnamese.  
**Format:** One-page responsive portfolio with optional statically exported project case-study pages.
**Architecture constraint:** FRONTEND-ONLY / static website. No backend service, database, server runtime, API routes, authentication, CMS or serverless functions. All portfolio content is local static data.

---

## 01 — Định hướng sáng tạo

Portfolio kể một câu chuyện từ **Interface → Application → Data → Infrastructure**, thể hiện thế mạnh Fullstack Java của Nguyễn Văn Quang. Các tầng này chỉ là nội dung giới thiệu năng lực và hình ảnh 3D minh họa; bản thân portfolio không triển khai các tầng backend, database hay infrastructure phía ứng dụng. Phong cách dark editorial / industrial engineering: nền graphite, chữ lớn, cấu trúc như bản vẽ kỹ thuật, điểm nhấn mint phát sáng nhẹ và burnt orange tạo chiều sâu. Không mô phỏng desktop OS, không biến toàn bộ website thành terminal, không dùng gradient tím/xanh đại trà.

- Người xem chính: recruiter, engineering lead, khách hàng freelance.
- 5 giây đầu: tên, vai trò, chuyên môn, CTA rõ ràng.
- 30–60 giây: đọc hai case study, kỹ năng và bằng chứng triển khai.
- Chuyển động phục vụ câu chuyện, không làm trì hoãn đọc hoặc click.
- Màu sắc phân bổ tham khảo: 80% graphite/surfaces, 15% neutral typography, 4% mint, 1% burnt orange. Accent không bắt buộc xuất hiện ở mọi section.
- Một vật thể nhận diện riêng: **Architecture Core** — 4 lớp hình vuông bo nhẹ xếp dọc trong không gian 3D; dòng dữ liệu đi xuyên qua các lớp. Không sử dụng logo của hãng làm vật thể 3D.
- Không dùng ảnh cá nhân AI giả, không tự bịa screenshot sản phẩm hay thành tích. Visual dự án giai đoạn này là sơ đồ minh họa có nhãn, thay bằng screenshot được phép công bố khi có.

## 02 — Sơ đồ trang và luồng chính

| ID | Điều hướng | Mục tiêu |
|---|---|---|
| home | Logo NQ. / Home | Giới thiệu và CTA |
| work | Work | Hai dự án tiêu biểu, đóng góp kỹ thuật |
| stack | Stack | Hệ kỹ năng theo tầng |
| about | About | Cá nhân, học vấn, học bổng, quy trình |
| contact | Contact | Email, GitHub và CV |
| /work/lms | Read case study (giai đoạn 2) | Kiến trúc, quyền truy cập, triển khai ở mức được phép tiết lộ |
| /work/gym | Read case study (giai đoạn 2) | Booking, payment, concurrency |

MVP: toàn bộ nội dung cần thiết nằm trên trang chủ; nút case study mở phần chi tiết inline (native details/summary) nếu route riêng chưa tồn tại. Logo về đầu trang, nav anchor scroll tới section; không yêu cầu đăng nhập.

## 03 — Wireframe tổng thể desktop (1440 px)

Các đường khung là ranh giới layout, không phải border thực tế của mọi thành phần. [M] mint, [O] burnt orange, [N] neutral. Kích thước chi tiết tại mục 06–07.

```text
┌──────────────────────────────────────────────────────────────────────────────────────┐
│ NQ. / PORTFOLIO 2026       Work     Stack     About        [Contact ↗]               │ 72
├──────────────────────────────────────────────────────────────────────────────────────┤
│  01 / INTRO                                                                          │
│  FULLSTACK DEVELOPER                       ┌──── ARCHITECTURE CORE ────────────────┐ │
│                                            │   . . . technical grid . . .          │ │
│  NGUYEN VAN                                │          ╱────────────╲  UI           │ │
│  QUANG. [M]                                │         ╱──────────────╲              │ │
│                                            │             ↓  [M]                    │ │
│  Building interfaces.                      │        ╱────────────────╲ API         │ │
│  Engineering systems.                     │             ↓                         │ │
│                                            │       ╱──────────────────╲ DATA       │ │
│  Java / Spring Boot / Next.js               │             ↓                         │ │
│  Short introduction                        │      ╱────────────────────╲ INFRA [O] │ │
│  [View selected work ↘] [Download CV ↓]     │       01  / 01  SYSTEM MODEL          │ │
│                                            └────────────────────────────────────────┘ │
│  ↓ SCROLL TO EXPLORE                     BASED IN VIETNAM · SOFTWARE ENGINEERING    │
├──────────────────────────────────────────────────────────────────────────────────────┤
│  JAVA / SPRING BOOT / REACT / NEXT.JS / POSTGRESQL / DOCKER / CLOUDFLARE                │
├──────────────────────────────────────────────────────────────────────────────────────┤
│  02 / SELECTED WORK                           Real projects. Real engineering.      │
│  Selected work. [M]                                                                  │
│  ┌─────────────────────────────────────────┐ ┌────────────────────────────────────┐  │
│  │ 01 / CASE STUDY                         │ │ LMS INTERNAL PLATFORM              │  │
│  │ ┌─────────────┐    ┌─────────────────┐ │ │ May – Jul 2026                     │  │
│  │ │ Instructor  │───▶│ Spring Boot API │ │ │ Access control · Submissions       │  │
│  │ │ Student/TA  │    └───────┬─────────┘ │ │ Notifications · CI/CD               │  │
│  │ └─────────────┘   PostgreSQL / R2 / FCM │ │ [Read case study ↗] [Live site ↗]  │  │
│  │ Conceptual architecture / no private UI │ │ Private source · Client confidential│  │
│  └─────────────────────────────────────────┘ └────────────────────────────────────┘  │
│                                                                                      │
│  ┌────────────────────────────────────┐ ┌─────────────────────────────────────────┐  │
│  │ 02 / CASE STUDY                    │ │  WEB ADMIN + ANDROID                  │  │
│  │ GYM MANAGEMENT PLATFORM            │ │  ┌──────────┐       ┌──────────────┐   │  │
│  │ March – April 2026                 │ │  │ Booking  │──────▶│ Spring Boot  │   │  │
│  │ Booking · VNPay · Scheduling       │ │  └──────────┘       └────┬─────────┘   │  │
│  │ Fullstack / Team of 4               │ │       ↳ Refund         Payment [O]     │  │
│  │ [Read case study ↗] [GitHub ↗]      │ │  Conceptual transaction flow           │  │
│  └────────────────────────────────────┘ └─────────────────────────────────────────┘  │
├──────────────────────────────────────────────────────────────────────────────────────┤
│  03 / TOOLKIT                  Built across the stack.                               │
│  ┌─────────────────────┐ ┌────────────────────┐ ┌─────────────────────────────────┐ │
│  │ 01 BACKEND [M]      │ │ 02 FRONTEND        │ │ 03 DATA & INFRA [O]             │ │
│  │ Java / Spring Boot  │ │ React / Next.js    │ │ PostgreSQL / MySQL / Redis       │ │
│  │ Security / JPA      │ │ TypeScript         │ │ Docker / GitHub Actions / VPS    │ │
│  │ REST API / Testing  │ │                    │ │ Nginx / Cloudflare              │ │
│  └─────────────────────┘ └────────────────────┘ └─────────────────────────────────┘ │
│  ENGINEERING TOOLS: Git · Postman · VS Code · JUnit · Mockito                         │
├──────────────────────────────────────────────────────────────────────────────────────┤
│  04 / ABOUT                                                                          │
│  A developer who builds                   ┌── EDUCATION ────────────────────────────┐│
│  beyond the interface.                    │ UTH · Information Technology            ││
│  Summary + Engineering interests          │ 2022–2026 (expected, per CV)              ││
│  [Download CV ↓]                          │ GPA 3.54 / 4.0 [M]                       ││
│                                           │ Two academic excellence scholarships    ││
│                                           └──────────────────────────────────────────┘│
├──────────────────────────────────────────────────────────────────────────────────────┤
│  05 / CONTACT                                                                        │
│  Let's build something                         [Email me ↗]                        │
│  that works. [M]                               [GitHub ↗]                          │
│  nguyen.v.quangtp@gmail.com                     [Download CV ↓]                     │
├──────────────────────────────────────────────────────────────────────────────────────┤
│  © 2026 Nguyen Van Quang                 Fullstack Developer              Back to ↑  │
└──────────────────────────────────────────────────────────────────────────────────────┘
```

### Hero — first viewport (1440 × 900)

- Sticky navbar y=0–72; container x=80…1360. Hero min-height: calc(100svh - 72px), nhưng giới hạn tối thiểu 680px trên desktop.
- Hàng nội dung: 7 cột text (x=80), 5 cột 3D (x≈844). Đặt visual hero bên phải; model nằm trong khung 520 × 540px tối đa, không đè chữ.
- Text H1 hai dòng, không tự động marquee. Caption phía dưới, hai CTA cạnh nhau.
- Overlay kỹ thuật: đường grid 48px, opacity 0.045, 4 corner ticks; không đặt texture phía sau đoạn văn.
- Scroll hint cách mép dưới 32px; không có loader khóa trang. H1/CTA render ngay trước khi WebGL tải.

### Work — hai case study

Layout xấp xỉ 7/5 cột rồi đảo 5/7. Visual 16:10; phần text align center theo chiều dọc. Khoảng giữa 2 case 100px. Số thứ tự 01, 02 ở font mono. Vùng diagram có vùng label, legend và caption cố định. Không phải screenshot ứng dụng thật.

**LMS visual (conceptual):** Client roles → frontend → Spring Boot REST API → PostgreSQL, R2, FCM. Các đường kết nối mint; đường phụ orange. Không đưa schema DB, endpoint riêng tư, tài khoản hay dữ liệu khách hàng vào visual.

**Gym visual (conceptual):** Web Admin/Android → Booking API → scheduling + payment/refund; đường nhánh payment màu orange, không mô tả cơ chế thanh toán ngoài thông tin CV.

## 04 — Wireframe iPad / tablet (768–1279 px)

Thiết kế cho cả hai hướng cầm iPad phổ biến:
- **iPad Portrait (768–1023 px; chuẩn 768 × 1024, iPad Air 820 × 1180, iPad Pro 11" 834 × 1194):** 8 columns, gap 20px, side inset 32px (vùng nội dung 704–959px).
- **iPad Landscape & iPad Pro 12.9" Portrait (1024–1279 px; chuẩn 1024 × 768, 1180 × 820, 1024 × 1366):** 12 columns, gap 24px, side inset 40px.

### iPad Portrait (768 × 1024)

```text
┌──────────────────────────────────────────────────────────────────────┐
│ NQ. | PORTFOLIO / 2026              Work   Stack   About  [Contact ↗]│ 72
├──────────────────────────────────────────────────────────────────────┤
│ 01 / INTRODUCTION                                                    │
│ — FULLSTACK DEVELOPER                                                │
│ NGUYEN VAN                                                           │
│ QUANG. [M]                                                           │
│ Building interfaces. Engineering systems.                            │
│ Short introduction (max 56ch)...                                     │
│ [View selected work ↘] [GitHub ↗]                                    │
│                                                                      │
│ ┌── FIG. 01 / SYSTEM MODEL ────────────────────────────────────────┐ │
│ │                   ╱────────────╲   L01 Interface                 │ │
│ │                  ╱──────────────╲  L02 API                       │ │
│ │                 ╱────────────────╲ L03 Data                      │ │
│ │                ╱──────────────────╲L04 Infrastructure [O]        │ │
│ │   Architecture Core (centered 460px stage)        EXPLODED VIEW  │ │
│ └──────────────────────────────────────────────────────────────────┘ │
│ ↓ SCROLL TO EXPLORE           BASED IN VIETNAM / SOFTWARE ENGINEERING│
├──────────────────────────────────────────────────────────────────────┤
│ * JAVA  * SPRING BOOT  * REACT  * NEXT.JS  * POSTGRESQL  * ...  [||] │
├──────────────────────────────────────────────────────────────────────┤
│ 02 / SELECTED WORK                                                   │
│ Selected work. [M]                                                   │
│ ┌──────────────────────────────────────────────────────────────────┐ │
│ │ FIG. 01                                  APPLICATION ARCHITECTURE │ │
│ │  [Class roles] ──▶ [Spring Boot] ──▶ PostgreSQL / R2 / FCM       │ │
│ │  Class access & submissions                          CONCEPTUAL  │ │
│ └──────────────────────────────────────────────────────────────────┘ │
│ 01 / MAY – JULY 2026                 [Java 17] [Spring Boot]         │
│ LMS INTERNAL PLATFORM                [Next.js] [PostgreSQL]          │
│ Private client project               [Visit learnenglishsoeasy.com ↗]│
│ Summary paragraph...                                                 │
│ ▸ Read case study ⌄ (full width when expanded)                       │
│                                                                      │
│ ┌──────────────────────────────────────────────────────────────────┐ │
│ │ FIG. 02                                        TRANSACTION FLOW  │ │
│ │  [Web / app] ──▶ [Booking API] ──▶ Schedule / VNPay / Refunds [O]│ │
│ │  Booking & transaction flow                          CONCEPTUAL  │ │
│ └──────────────────────────────────────────────────────────────────┘ │
│ 02 / MARCH – APRIL 2026              [Spring Boot] [PostgreSQL]      │
│ GYM MANAGEMENT PLATFORM              [Redis] [React] [Kotlin]        │
│ Fullstack Developer · Team of 4      [View code on GitHub ↗]         │
│ Summary paragraph...                                                 │
│ ▸ Read case study ⌄ (full width when expanded)                       │
├──────────────────────────────────────────────────────────────────────┤
│ 03 / TOOLKIT                                                         │
│ Built across         ── Backend (Java / Spring Boot / Security...)   │
│ the stack. [M]       ── Frontend (React / Next.js / TypeScript)      │
│                      ── Database (PostgreSQL / MySQL / Redis)        │
│                      ── Infrastructure & DevOps (Docker / CI/CD...)  │
│                      ── Engineering tools (Git / Postman / VS Code)  │
├──────────────────────────────────────────────────────────────────────┤
│ 04 / ABOUT                           │ EDUCATION                     │
│ A developer who builds               │ University of Transport HCMC  │
│ beyond the interface. [M]            │ Information Technology        │
│ Summary + Engineering interests...   │ 2022 – 2026 (expected)        │
│                                      │ 3.54 [M] / 4.0 GPA            │
│                                      │ Academic Excellence...        │
├──────────────────────────────────────────────────────────────────────┤
│ 05 / CONTACT                                                         │
│ Let's build something                                                │
│ that works. [M]                                                      │
│ nguyen.v.quangtp@gmail.com ↗         [GitHub ↗]                      │
├──────────────────────────────────────────────────────────────────────┤
│ © 2026 Nguyen Van Quang     Fullstack Developer         Back to top ↑│
└──────────────────────────────────────────────────────────────────────┘
```

### iPad Landscape & iPad Pro 12.9" Portrait (1024–1279 px)

```text
┌────────────────────────────────────────────────────────────────────────────────┐
│ NQ. | PORTFOLIO / 2026                    Work    Stack    About   [Contact ↗] │ 72
├────────────────────────────────────────────────────────────────────────────────┤
│ 01 / INTRO                                ┌── FIG. 01 / SYSTEM MODEL ────────┐ │
│ — FULLSTACK DEVELOPER                     │        ╱────────╲  L01 Interface │ │
│ NGUYEN VAN                                │       ╱──────────╲ L02 API       │ │
│ QUANG. [M]                                │      ╱────────────╲L03 Data      │ │
│ Building interfaces.                      │     ╱──────────────╲L04 Infra [O]│ │
│ Engineering systems.                      │  Architecture Core EXPLODED VIEW │ │
│ [View selected work ↘] [GitHub ↗]         └──────────────────────────────────┘ │
│ ↓ SCROLL TO EXPLORE                     BASED IN VIETNAM / SOFTWARE ENGINEERING│
├────────────────────────────────────────────────────────────────────────────────┤
│ 02 / SELECTED WORK                                                             │
│ [ Diagram 01 (7 cols, wide-flow) ]        [ Info 01: LMS Platform (5 cols) ]   │
│ [ Info 02: Gym Platform (5 cols) ]        [ Diagram 02 (7 cols, wide-flow) ]   │
├────────────────────────────────────────────────────────────────────────────────┤
│ 03 / TOOLKIT (5 cols title / 7 cols list) │ 04 / ABOUT (6 cols / 5 cols edu)   │
├────────────────────────────────────────────────────────────────────────────────┤
│ 05 / CONTACT: Heading left · Email + GitHub right · Footer 3 columns           │
└────────────────────────────────────────────────────────────────────────────────┘
```

Quy tắc responsive riêng cho iPad:
- **Header:** Từ `≥ 768px` hiển thị inline nav đầy đủ (`Work`, `Stack`, `About`, `Contact`), touch target tối thiểu `44px`. Tự động đóng mobile menu nếu xoay/mở rộng cửa sổ iPad Split View từ `< 768px` lên `≥ 768px`.
- **Hero:**
  - Portrait `768–1023px`: xếp dọc Copy → Architecture Core; panel Architecture Core kéo full 8 cột để khớp lề lưới trái/phải, stage `520:420` căn giữa với `max-width: 460px` nhằm giữ toàn bộ Hero + Core + `SCROLL TO EXPLORE` gọn trong khung nhìn đầu tiên `768 × 1024`.
  - Landscape `1024–1279px` & iPad Pro 12.9" portrait `1024 × 1366`: giữ 2 cột `1.08fr / 1fr`; giới hạn `min-height` của Hero ở ngưỡng `clamp(680px, calc(100svh - 72px), 900px)` (và `820px` khi portrait `1024px`) để không tạo khoảng trống dọc quá lớn trên màn hình `1024 × 1366`.
  - Nhãn tầng `L01–L04` trong `.core-stage` dùng container query unit (`cqw`) và lề phải an toàn để `"Infrastructure"` không chạm viền khung ở bề rộng `442px` (`1024 × 768`).
- **Selected Work:**
  - Portrait `768–1023px`: bỏ chia đôi 50/50 chật hẹp (vốn ép sơ đồ xuống compact view 340px); chuyển sang **Diagram full 8 cột** (hiện đầy đủ sơ đồ ngang `.wide-flow` ở `704–756px`) phía trên **Info 2 cột** (cột trái: mốc thời gian, tiêu đề, vai trò, tóm tắt; cột phải: tech chips + CTA), phần `Read case study` mở rộng full width bên dưới.
  - Landscape `1024–1279px`: giữ 2 cột `7/5` đảo chiều `5/7` với `wide-flow`.
- **Touch & Safe Area:** Các hiệu ứng `:hover` chỉ kích hoạt trên `@media (hover: hover) and (pointer: fine)` để tránh kẹt trạng thái hover sau thao tác chạm trên iPadOS; container tôn trọng `env(safe-area-inset-left/right)` khi ở chế độ landscape toàn màn hình. Với thiết bị cảm ứng thuần không có chuột/trackpad (`pointer: coarse`), Hero dùng poster SVG nhẹ thay cho WebGL để đảm bảo tốc độ và pin.
- **iPad Mini (`744 × 1133`) & Split View (`520–767px`):** Dùng drawer menu (`< 768px`) để thanh điều hướng không bị chật, nhưng không kéo giãn nút chính thành thanh dài như điện thoại nhỏ (`< 520px`) và vẫn giữ Architecture Core cân đối theo lề container.

## 05 — Wireframe mobile (390 × 844)

Container x=20…370, 4 columns, gap 12px. Nội dung theo thứ tự đọc, không cuộn ngang.

```text
┌─────────────────────────────────┐
│ NQ.                         ☰   │ 64
├─────────────────────────────────┤
│ 01 / INTRO                      │
│ FULLSTACK DEVELOPER             │
│ NGUYEN VAN                      │
│ QUANG.                          │
│ Building interfaces.            │
│ Engineering systems.            │
│ Short introduction...           │
│ [View selected work       ↘]    │
│ [Download CV              ↓]    │
│ ┌──── STATIC / LIGHT 3D ──────┐ │
│ │      UI / API / DATA       │ │ 280
│ │      / INFRA   ◇           │ │
│ └────────────────────────────┘ │
│ SCROLL TO EXPLORE ↓              │
├─────────────────────────────────┤
│ JAVA · SPRING BOOT · NEXT.JS     │
│ POSTGRESQL · DOCKER · ...        │
├─────────────────────────────────┤
│ 02 / SELECTED WORK              │
│ Selected work.                  │
│ 01 / May – Jul 2026             │
│ [ LMS architecture visual ]     │
│ LMS INTERNAL PLATFORM           │
│ Key features / tech / links     │
│ [Read case study] [Live site]   │
│                                 │
│ 02 / Mar – Apr 2026             │
│ [ Gym transaction visual ]      │
│ GYM MANAGEMENT PLATFORM         │
│ Key features / tech / links     │
│ [Read case study] [GitHub]      │
├─────────────────────────────────┤
│ 03 / TOOLKIT                    │
│ Built across the stack.         │
│ [Backend]                       │
│ [Frontend]                      │
│ [Data & Infrastructure]         │
├─────────────────────────────────┤
│ 04 / ABOUT                      │
│ A developer who builds          │
│ beyond the interface.           │
│ [UTH · GPA · Scholarships]      │
├─────────────────────────────────┤
│ 05 / CONTACT                    │
│ Let's build something           │
│ that works.                     │
│ [Email me] [GitHub]              │
│ [Download CV]                   │
│ © 2026 NQ.           Back to ↑   │
└─────────────────────────────────┘
```

Mobile menu: panel dưới navbar, link Work/Stack/About/Contact theo chiều dọc; mở/đóng bằng button 44×44, Escape đóng và focus quay về button; không ẩn nội dung trang nếu JS lỗi. Không ép hero đúng một màn hình nhỏ. Mọi diagram thu gọn label, vẫn có text alternatives.

## 06 — Design system / color tokens

| Token | HEX | Vai trò |
|---|---|---|
| --bg | #171717 | Background chính (yêu cầu) |
| --surface | #1E1E1E | Cards, visual panels |
| --surface-raised | #252525 | Expanded details, hover surfaces |
| --surface-deep | #101010 | Nền diagram có chiều sâu |
| --text | #F4F2E9 | Headings, body chính |
| --muted | #B5B5AD | Mô tả, secondary text |
| --subtle | #92928B | Captions, metadata |
| --border | #363636 | Border trang trí, divider |
| --border-control | #777773 | Outline controls khi cần phân biệt |
| --accent | #88F9C0 | Primary CTA, link, layer highlight (yêu cầu) |
| --accent-hover | #A8FFD2 | Hover CTA |
| --accent-pressed | #6BDAA4 | Active CTA |
| --warm | #A13C18 | Accent phụ, surfaces, gradient/glyph trang trí (yêu cầu) |
| --warm-readable | #F1A58D | Orange text/accessory nếu cần đọc trên nền tối |
| --on-accent | #171717 | Text trên mint button |
| --on-warm | #FFFFFF | Text trên solid burnt orange |
| --focus | #88F9C0 | Focus ring 2px + offset 4px |
| --error | #FF9C9C | Error text nếu có form |

Contrast đo theo WCAG formula: mint trên graphite 13.97:1; off-white trên graphite 15.98:1; muted trên graphite 8.69:1; white trên burnt orange 6.61:1; burnt orange trên graphite chỉ 2.71:1. **Không dùng #A13C18 cho chữ nhỏ hoặc focus/border có ý nghĩa trên nền #171717.** Dùng màu warm-readable cho text hoặc ghép white trên warm. Không biểu đạt trạng thái chỉ bằng màu.

Visual effects:
- Hero radial glow: rgba(136,249,192,0.10) → transparent ở 60% bán kính; warm glow rgba(161,60,24,0.16) góc dưới phải, không ảnh hưởng độ tương phản chữ.
- Hairline divider 1px. Border radius 8px (button), 12px (card), 16px (visual panel), 999px (tag/status).
- Shadow panel: 0 16px 48px rgba(0,0,0,0.22); không dùng shadow ở mọi khối.
- Grain nhẹ tùy chọn opacity ≤0.035, CSS/SVG procedural, không tải texture dung lượng lớn.
- Icon: outline 1.5–2px, 16/20/24px; arrow ↗ cho link ngoài, ↓ cho download, ↘ cho anchor. Icon không thay thế accessible label.

## 07 — Typography, grid, spacing

Google Fonts đề xuất (self-host bằng next/font hoặc WOFF2):
- **Space Grotesk** — display, headings, wordmark; 500/600/700. Latin display.
- **Manrope** — body, navigation, buttons; 400/500/600/700.
- **IBM Plex Mono** — serial labels, metadata, code/tool labels; 400/500.
- Fallback display/body: system-ui, sans-serif; mono: ui-monospace, monospace. Nếu bổ sung tiếng Việt, kiểm tra glyph trên cả 3 font và fallback; không uppercase đoạn dài.
- Dùng font-display swap, tối ưu 2–3 file variable cần thiết; không tải cả thư viện font.

| Style | Font | Weight | Desktop size / line | Tablet | Mobile | Letter-spacing |
|---|---|---:|---|---|---|---|
| Hero H1 | Space Grotesk | 700 | 90/88px | 64/64px | 48/48px | -0.055em |
| Hero tagline | Space Grotesk | 500 | 32/39px | 28/35px | 25/32px | -0.025em |
| H2 | Space Grotesk | 600 | 58/62px | 46/52px | 36/41px | -0.045em |
| Contact H2 | Space Grotesk | 600 | 76/80px | 54/60px | 40/45px | -0.045em |
| H3 | Space Grotesk | 600 | 32/38px | 28/34px | 24/30px | -0.025em |
| H4 | Space Grotesk | 600 | 21/28px | 20/26px | 18/25px | -0.015em |
| Body large | Manrope | 400 | 18/29px | 17/28px | 16/26px | 0 |
| Body standard | Manrope | 400 | 16/26px | 16/26px | 16/26px | 0 |
| Nav / button | Manrope | 700 | 14/20px | 14/20px | 14/20px | 0.005em |
| Label / kicker | IBM Plex Mono | 500 | 12/18px | 12/18px | 11/17px | 0.10em |
| Caption / tag | IBM Plex Mono | 400 | 12/18px | 12/18px | 12/18px | 0.01em |
| GPA number | Space Grotesk | 700 | 48/52px | 40/44px | 36/40px | -0.04em |

Typographic rules: only one H1, section heading H2, project H3. H1 desktop CSS clamp(4rem, 6.25vw, 5.625rem); tablet 64px; mobile clamp(2.5rem, 12.3vw, 3rem); line-height .98–1.05; manually break after VAN at desktop and mobile when room permits. At 320px allow additional line (no clipping). Text body max-width 62ch; labels uppercase, paragraph sentence case. Do not put essential text in canvas.

| Token | Value |
|---|---|
| spacing scale (px) | 4, 8, 12, 16, 20, 24, 32, 40, 48, 56, 64, 80, 96, 120, 144 |
| container max width | 1280px |
| ≥ 1280 viewport | 12 cols, 24px gap, centered 1280px max + min 48px inset; 1440 => 80px |
| 1024–1279 (iPad landscape / Pro 12.9" portrait) | 12 cols, 24px gap, 40px side |
| 768–1023 (iPad portrait) | 8 cols, 20px gap, 32px side |
| 520–767 (iPad Mini / Split View) | 4 cols, 12px gap, 20px side; inline wrap CTA, mobile nav drawer |
| < 520 (Mobile) | 4 cols, 12px gap, 20px side (16px at ≤360) |
| vertical section padding | 112px desktop / 96px iPad landscape / 80px iPad portrait / 64px mobile |
| navbar height | 72px desktop & iPad / 64px mobile |
| project visual | 16:10 desktop & iPad, 4:3 mobile; min 240px height |
| section header → content | 48px desktop / 36px iPad / 32px mobile |
| card padding | 28px desktop / 20px mobile |
| CTA height | 48px desktop / 48px mobile; min tap area 44px |
| CTA inline padding | 20px; gap 10px icon/text |
| tags | 6×10px; wrap; gap 8px |
| paragraph gap | 16px |

At tablet <1024, hero stacks text then art (full-width panel, centered 460px stage), and work rows switch to full-width wide-flow diagram over a 2-column info layout. At ≥1024 work rows use 7/5 spans; mobile (<768) uses 1 column. CSS grid minmax(0,1fr), all long links wrap.

## 08 — Components and states

| Component | Default | Hover / focus / active |
|---|---|---|
| Navbar | semi-opaque #171717, bottom 1px divider, sticky top, z=40 | Current section via mint underline + aria-current; focus outlined |
| Primary button | mint fill, graphite text, radius 8 | hover #A8FFD2; active #6BDAA4; focus 2px offset; disabled only if unavailable, labeled |
| Secondary button | transparent, text off-white, 1px #777773 | mint border and text, focus ring; no layout shift |
| Project visual | surface + 1px border, diagram, caption | only linked elements clickable, no misleading full-card hover |
| Project link | mint text with arrow | underline on hover/focus; external link icon; new tab only if marked |
| Tech chip | surface raised, neutral text, no implied click | static; do not animate cursor or role=button |
| Section marker | mono mint number / muted descriptor | static |
| Details disclosure | native summary and chevron | Enter/Space expands; readable with JS disabled, focus visible |
| Mobile menu | button with accessible name | aria-expanded, Escape, item click closes; no focus trap unless true modal |
| CV download | actual PDF link with label | if asset unpublished, omit link or show explicit placeholder in prototype |
| Contact | mailto + email in selectable text | visible hover/focus; no fake success action |

No modal or contact form needed for MVP. Contact uses mailto, external links and static PDF only. No artificial skill-level percentages, availability status, years of experience, client count or metrics without verified data.

## 09 — Copy and CV content (English)

### Hero
- Eyebrow: FULLSTACK DEVELOPER
- H1: NGUYEN VAN / QUANG.
- Tagline: Building interfaces. Engineering systems.
- Intro: Final-year IT student with hands-on experience building production-oriented web applications using Java, Spring Boot, React, Next.js, and PostgreSQL.
- CTA: View selected work · Download CV.
- Footer hint: Based in Vietnam · Software engineering.

### Project 01 — LMS Internal Platform
**May 2026 – July 2026 | Private client project**
- Developed a class-scoped role and permission system.
- Built assignment file submissions with version history and weekly performance tracking.
- Implemented push notifications via Firebase Cloud Messaging and file storage via Cloudflare R2.
- Wrote unit and integration tests using JUnit and Mockito.
- Deployed Next.js frontend on Cloudflare Pages and Spring Boot on a self-hosted VPS with Nginx.
- Configured GitHub Actions CI/CD, SSH key access, Fail2Ban, Nginx security, technical SEO and indexing.
- Tech: Spring Boot 3.x, Java 17 (per supplied CV), PostgreSQL, R2, Firebase FCM, Next.js 14, TypeScript, Nginx, VPS, GitHub Actions.
- Live site: https://learnenglishsoeasy.com/ (embedded in CV; validate availability and permission before publishing).
- Source: Private repository — client confidential. No link to private repo, no proprietary UI. Case-study copy and diagrams must be approved for public use.

### Project 02 — Gym Management Platform
**March 2026 – April 2026 | Fullstack Developer · Team of 4 · Jira**
- Managed booking and VNPay payment/refund workflows for Web/Admin and Android.
- Built concurrency-safe scheduling with transactional consistency.
- Tech: Spring Boot, PostgreSQL, Redis, React, Kotlin.
- Public project link from CV: https://github.com/nguyentrungcongduong/LT_Mobile (verify visibility and permission).
- Clearly distinguish own contributions from team outcomes.

### Stack
Backend: Java, Spring Boot, Spring Security, JPA/Hibernate, REST API, JUnit, Mockito.  
Frontend: React, Next.js, TypeScript.  
Data: PostgreSQL, MySQL, Redis.  
DevOps: Docker, GitHub Actions, Nginx, VPS, Cloudflare.  
Tools: Git, Postman, VS Code.

### About
I am a final-year Information Technology student focused on fullstack development. My project experience spans authentication, access control, payments, file storage, testing, and deployment. I focus on building practical, maintainable applications, from the interface to the underlying infrastructure.
- UTH — University of Transport Ho Chi Minh City, 2022 – expected 2026 (CV wording).
- GPA 3.54 / 4.0.
- Academic Excellence Scholarship (Excellent), semester 1 of sophomore year.
- Academic Excellence Scholarship (High Distinction), semester 2 of freshman year.
- English: Reading technical documentation.

### Contact
- Heading: Let's build something that works.
- Email: nguyen.v.quangtp@gmail.com (mailto link).
- GitHub: https://github.com/Nvanquang
- CV: /cv/NguyenVanQuang_FullstackDeveloper_CV.pdf (proposed asset path, not currently deployed).
- Không hiển thị số điện thoại trên web mặc định; cho phép chủ portfolio quyết định sau. Kiểm tra bản PDF public vì CV gốc chứa số điện thoại và có thể có thông tin riêng tư. Không tự động công bố file nguồn.
- Footer: © 2026 Nguyen Van Quang · Fullstack Developer.

## 10 — Motion storyboard / GSAP + Three.js

Thông số bên dưới là target design, không phải kết quả benchmark. Dùng CSS cho micro-interactions, GSAP cho timeline có nhiều bước, Three.js chỉ cho 3D hero. Native scrolling; không scroll hijack, custom cursor hay loading screen cưỡng bức.

| ID / Trigger | Animation | Start → end | Duration / easing | Responsive / fallback |
|---|---|---|---|---|
| M01 Page load | Kicker / tagline fade; H1 remains readable | opacity .65→1, y 12→0 | .55s power2.out, stagger .06 | reduced motion: instant |
| M02 Hero art | model assemble around central axis | layers y separated by 0.6 units → target, rotation y -12°→0° | 1.1s power3.out | static poster if WebGL unavailable |
| M03 Pointer hero | restrained perspective response | rotY ±8°, rotX ±5° | .35s power2.out | fine pointer only; exit resets; off on mobile |
| M04 Hero progress | modest tilt + layers spacing | initial yaw 0° → 18°, spacing +8% | scrub .65, hero top→bottom | off on reduced motion/mobile |
| M05 Section enter | reveal wrappers | y 20→0, opacity .75→1 | .55s power2.out; stagger .07; once | start top 85%; visible even if fail |
| M06 Work diagram | animate connector path drawing | dashoffset length→0 | .8s power2.inOut | once, final diagram static on mobile |
| M07 Work info | card visual/text subtle offset | y 16→0 | .5s power2.out | no pin, no horizontal scroll |
| M08 Button | arrow shift + color change | x 0→3px, y 0→-2px for external icon | 160ms ease-out | no motion for reduced; keyboard focus still clear |
| M09 Stack | underline reveal per category | scaleX 0→1 | .45s power2.out, stagger .08 | no reflow, 1 event per group |
| M10 Contact | simple line reveal and CTA focus | opacity .75→1, y 12→0 | .5s power2.out | all content always readable |
| M11 Anchor navigation | native scroll to section | current offset→target, scroll-margin-top 96px | browser smooth scrolling | reduced: instant |
| M12 Mobile menu | slide/fade panel | y -8→0, opacity 0→1 | 180ms ease-out | reduced: instant |

### Three.js scene specification (proposed)
- Canvas container aspect ratio 1:1 approx; use alpha=true so background matches #171717.
- Model: four rounded rectangular slabs or bevel-box primitives, widths 2.6/2.8/3.0/3.2, depth ~1.6 units, thickness 0.12, y positions 1.1/0.35/-0.4/-1.15. Thin wireframe edges + matte materials. Data trace small mint connector dots, warm bottom slab edge; labels HTML overlay or adjacent list.
- Camera PerspectiveCamera fov 38°, near .1/far 50, position (5.5,4.2,7.5), target (0,0,0); test crop on resized canvas.
- Group default orientation authored to render all four layers; camera stays fixed while model group rotates subtly. Ambient/hemisphere fill + directional key, no expensive dynamic shadows or bloom by default.
- Idle scene: static after intro; optional subtle light pulse only on interaction, no constant spinning. Render on invalidation / while animation active. IntersectionObserver pauses render offscreen; visibilitychange stops animation loop.
- Desktop pixel ratio cap 1.5; low-power cap 1.0; target ≤25k triangles, ≤25 draw calls; procedural geometry, no huge GLB asset. Dispose geometry/materials/textures/renderer on unmount; release event listeners.
- Mobile default static SVG/poster depicting same architecture; optional lightweight 3D only after feature/performance check. Reduced-motion uses same static image. Canvas decorative aria-hidden with nearby visible accessible explanation.
- Three.js renderer failure should switch to fallback without layout shift. Reserve width/height from start. Layer labels in HTML not rasterized.
- No automatic audio/video. No fake system metrics.

### GSAP implementation notes
- Register ScrollTrigger in client component; gsap.matchMedia() separates desktop/reduced-motion setup. Use scoped gsap.context() or @gsap/react useGSAP; cleanup on unmount and breakpoint change.
- Initial essential content visible in build-time generated static HTML; enhancement only after JS ready. Avoid hiding H1 until timeline completes.
- CSS transforms/opacity rather than animating width/top/height; no excessive will-change.
- Disable all nonessential animations if prefers-reduced-motion: reduce. If any later animation loops longer than 5s, provide pause/stop control; this design avoids looping by default.
- ScrollTrigger start/end chosen after actual layout, refresh after fonts/assets loaded; do not pin mobile content. Keep skip link and browser history functioning.

## 11 — Technical implementation proposal (after design approval)

| Technology | Role |
|---|---|
| Next.js App Router + TypeScript | Frontend framework with static export (output: "export"); HTML generated at build time, no Node.js runtime on hosting |
| CSS variables + Tailwind CSS or CSS Modules | Tokens and layout; choose one main styling system. No mandatory UI kit |
| GSAP + ScrollTrigger + optional @gsap/react | Coordinated DOM motion |
| Three.js | Procedural 3D hero; lazy-loaded client-only module |
| Google Fonts / next/font | Self-hosted fonts and layout-stable typography |
| Lucide icons or inline SVG | Lightweight consistent icons; no icon fonts |
| Cloudflare Pages | Static hosting only: build at CI time, deploy the generated out/ directory; no Pages Functions or Workers |
| GitHub Actions | Build/lint/typecheck checks |
| Playwright | Desktop/mobile, motion, keyboard navigation, links and fallback tests |
| Lighthouse / Chrome DevTools | Performance, layout shift, accessibility audits |

**Hard constraint — frontend-only.** No Java/Spring Boot service, backend repository, REST API, database, API routes, Server Actions, request-time SSR, authentication, CMS, serverless functions, or Docker backend. No contact form submission endpoint. Static CV/project/skill data is stored directly in TypeScript constants or local JSON at build time; no network fetch required for content. All interactions and animations run in the browser. Next.js is used solely to generate static pages (next.config.ts: output: "export"); use static-compatible components, local optimized assets, and unoptimized images or a static image loader rather than the default runtime optimizer. Case-study routes, if added, must be generated at build time. Deploy out/ to Cloudflare Pages. No OAuth, reCAPTCHA, API keys or analytics required. If Google Search Console is used after deployment, it is separate from runtime UI. Backend-related skills and projects remain portfolio content, not dependencies.

Suggested page component tree:
```text
app/
  layout.tsx       # metadata, font setup
  page.tsx         # semantic main, anchors
  globals.css      # CSS design tokens
data/
  portfolio.ts     # static, local CV/project/skill content
components/
  Header.tsx
  Hero.tsx
  ArchitectureCore.client.tsx
  HeroPoster.tsx
  TechStrip.tsx
  SelectedWork.tsx
  LmsDiagram.tsx
  GymDiagram.tsx
  Stack.tsx
  About.tsx
  Contact.tsx
  Footer.tsx
  MotionProvider.client.tsx
public/
  visuals/         # local SVG / approved assets
  cv/              # only approved public CV
```

SEO: title "Nguyen Van Quang | Fullstack Developer", description reflecting real experience; canonical URL after user selects domain; Open Graph image original 1200×630; sitemap and robots for final deployment; Person structured data only with approved public fields. Project metadata no client secrets.

## 12 — Acceptance criteria

- [ ] Desktop 1440×900, iPad landscape 1024×768 & 1180×820, iPad Pro 1024×1366, iPad portrait 768×1024 & 820×1180, iPad Mini 744×1133, mobile 390×844 and narrow 320px: no overlap, clipped text or horizontal overflow.
- [ ] At 200% zoom, content usable and nav accessible; touch targets min 44px; keyboard focus visible; skip-to-content link.
- [ ] Heading hierarchy correct; all controls and diagram descriptions accessible; no essential info solely in color/3D.
- [ ] Static export builds successfully and out/ works under a static web server without API routes, server runtime, database or serverless functions.
- [ ] All copy matches CV; links validated, graduation status and public CV reconfirmed; confidential LMS material excluded unless approved.
- [ ] Reduced-motion mode and WebGL-disabled mode fully usable; no essential content hidden before JS.
- [ ] Performance targets (validate after building): mobile LCP ≤2.5s, INP ≤200ms, CLS ≤0.1; lazy 3D, no blocking loader; initial compressed JS budget goal ≤200KB excluding deferred Three.js chunk.
- [ ] On lower-powered device, fallback or reduce detail; no continuous heavy render in inactive tab.
- [ ] Primary CTA scrolls to actual work; links work; download serves actual approved PDF; mobile menu toggles and closes.
- [ ] No stock template appearance, no fake project images, no copied course layout, no fabricated metrics.
- [ ] Verify font licensing and asset permissions, and run visual/keyboard tests before publishing.

## 13 — Reference material / skills

Tham khảo các nguồn công khai; chưa cài đặt/chạy third-party skill và chưa truy cập bài học tính phí. Các layout, motion values và design tokens phía trên là thiết kế đề xuất riêng cho portfolio.

| Reference | How to use |
|---|---|
| [Skills.sh — frontend-design](https://www.skills.sh/anthropics/skills/frontend-design) | Art direction, typography, spatial composition and distinctive identity |
| [Skills.sh — web-design-guidelines](https://www.skills.sh/vercel-labs/agent-skills/web-design-guidelines) | Post-build UI review; accessibility, interaction and responsive check |
| [JavaScript Mastery — GSAP Animations Course](https://jsmastery.com/course/gsap-animations-course) | Public course outline: timeline-driven storytelling, easing and scroll motion |
| [JavaScript Mastery — Vanilla Three.js Course](https://jsmastery.com/course/vanilla-three-js-course) | Learning reference for 3D browser implementation |
| [GSAP ScrollTrigger docs](https://gsap.com/docs/v3/Plugins/ScrollTrigger/) | Scroll-triggered timelines |
| [GSAP matchMedia docs](https://www.gsap.com/docs/v3/GSAP/gsap.matchMedia%28%29/) | Breakpoint/reduced-motion setups |
| [Three.js WebGLRenderer](https://threejs.org/docs/pages/WebGLRenderer) | Renderer lifecycle and sizing |
| [Google Fonts](https://fonts.google.com/) | Proposed font families |
| [Chrome Lighthouse](https://developer.chrome.com/docs/lighthouse/) | Runtime validation |

## 14 — Decisions for approval before implementation

1. Approve concept **SYSTEMS IN MOTION**, dark graphite, mint + burnt orange; 3D layered architecture as key visual.
2. Approve English-first UI and one-page structure (case studies inline in MVP).
3. Decide if public portfolio includes real project screenshots, profile photo, phone, downloadable unredacted CV; default currently no public phone, no synthetic portrait, no private screenshots.
4. Confirm project links and permission, email and graduation wording prior to publishing.
5. Approve mobile static scene rather than sacrificing page speed for 3D.

**Deliverable scope:** This is a wireframe and implementation-ready design spec for a strictly frontend-only, statically hosted portfolio. No website has been built or deployed yet; all performance and interaction budgets are requirements to verify during implementation.
