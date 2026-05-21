# OnlyFan 🌀

Web FE-only kiểu parody **OnlyFans → Only *Fan*** — bật quạt & điều hoà ảo cho mát mùa hè.

## Tính năng

- Quạt: bật/tắt, 3 mức tốc độ → cánh quạt SVG quay nhanh dần, giấy/lá bay ngang màn hình, có loop tiếng quạt.
- Điều hoà: bật/tắt, slider nhiệt độ 16–30°C → overlay xanh lạnh đậm dần khi hạ nhiệt độ, có loop tiếng AC.
- Layout: 2 remote điều khiển trông giống remote thật.

## Stack

Vite + React 18 + TailwindCSS · không backend, chạy hoàn toàn trong browser.

## Chạy

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # build production
npm run preview  # preview bundle build
```

## Âm thanh

Xem `public/audio/README.md`. Cần đặt `fan.mp3` và `ac.mp3` vào đó. Không có file thì web vẫn chạy, chỉ thiếu tiếng.
