# FCMA — Source code trang web

Trang module/rule cho iOS (Shadowrocket, Loon, Surge, Quantumult X, Stash, Egern, LanceX).

## Cấu trúc

```
.
├─ index.html              # Trang gốc
├─ package.json            # Danh sách thư viện
├─ vite.config.ts / tailwind.config.js / postcss.config.js
├─ src/
│  ├─ main.tsx             # Điểm khởi động
│  ├─ App.tsx              # Bố cục trang (ghép các section)
│  ├─ index.css            # Style toàn cục + biến màu
│  ├─ data/site.ts         # ★ TOÀN BỘ NỘI DUNG: tên app, nhóm, link tải, rules, FAQ
│  └─ components/          # Thành phần giao diện (Hero, Apps, Sections, ui/*)
└─ public/
   └─ dl/                  # ★ TOÀN BỘ FILE PHÁT HÀNH (được phục vụ tại /dl/...)
      ├─ FCMA_Shadowrocket.module, FCMA_Loon.plugin, FCMA_Surge.sgmodule,
      │  FCMA_Stash.stoverride, FCMA_Egern.yaml, FCMA_LanceX.module, FCMA_Premium.module
      ├─ js/               # 37 script con (patch app)
      └─ rules/            # 9 bộ rules (.list)
```

## Chạy thử trên máy

```bash
npm install
npm run dev          # mở http://localhost:5173
```

## Build ra bản tĩnh

```bash
npm run build        # kết quả trong thư mục dist/
```

Sau đó upload nội dung thư mục `dist/` lên hosting / máy chủ của bạn (thư mục web root).

## Sửa nội dung

| Muốn đổi gì | Sửa ở đâu |
|---|---|
| Tên trang, logo, mô tả, số liệu ở hero | `src/components/site/Hero.tsx`, `src/components/site/Header.tsx` |
| Danh sách app, nhóm, link tải, rules, FAQ | `src/data/site.ts` |
| Màu chủ đạo, font, hiệu ứng | `tailwind.config.js` + `src/index.css` |
| Nội dung file module (`#!name=`, script, rule) | `public/dl/*.module`, `*.plugin`, `*.sgmodule` |
| Script patch từng app | `public/dl/js/*.js` |
| Bộ chặn quảng cáo / rules | `public/dl/rules/*.list` |

Đường dẫn trong module dùng dạng tương đối trên cùng tên miền (`/dl/js/...`, `/dl/rules/...`),
nên khi đổi domain chỉ cần sửa domain trong các file module.

> Lưu ý: các script patch app trong `public/dl/js/` là bản sao tự host, gốc do cộng đồng
> (app2smile, BigDargon, Sub-Store…) phát hành. Bạn giữ bản copy ở đây và sửa trực tiếp được,
> nhưng khi các app đó cập nhật API thì phải cập nhật lại script tương ứng.
