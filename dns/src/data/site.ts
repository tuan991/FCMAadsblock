export const REPO = {
  owner: 'FCMA',
  repo: 'FCMA',
  branch: 'master',
  version: 'v3.2.6-apex',
  url: '#modules',
  raw: '/dl',
  license: 'AGPL-3.0',
  updated: '27.11.2026',
}

export type Category = 'entertainment' | 'photo' | 'tools' | 'study' | 'health'

export const CATEGORIES: { id: Category | 'all'; label: string; short: string }[] = [
  { id: 'all', label: 'Tất cả ứng dụng', short: 'Tất cả' },
  { id: 'entertainment', label: 'Giải trí & Âm nhạc', short: 'Giải trí' },
  { id: 'photo', label: 'Ảnh & Video', short: 'Ảnh/Video' },
  { id: 'tools', label: 'Công cụ & Năng suất', short: 'Công cụ' },
  { id: 'study', label: 'Học tập & Ngôn ngữ', short: 'Học tập' },
  { id: 'health', label: 'Sức khỏe & Widget', short: 'Sức khỏe' },
]

export interface AppItem {
  name: string
  category: Category
  note: string
  script: string
}

export const APPS: AppItem[] = [
  { name: 'Spotify', category: 'entertainment', note: 'Premium • HiFi 24-bit • chặn quảng cáo', script: 'spotify.js' },
  { name: 'YouTube', category: 'entertainment', note: 'Chặn video ads & midroll', script: 'youtube.response.js' },
  { name: 'SoundCloud', category: 'entertainment', note: 'Go+ • nghe offline', script: 'soundcloud.js' },
  { name: 'iTunes / App Store', category: 'entertainment', note: 'Gỡ giới hạn tải & quảng cáo search', script: 'iTunes.js' },
  { name: 'Emby', category: 'entertainment', note: 'Premiere • mở khoá server', script: 'emby.js' },
  { name: 'RoPhim', category: 'entertainment', note: 'VIP • không quảng cáo', script: 'rophim.js' },
  { name: 'WebFilm', category: 'entertainment', note: 'VIP trọn đời', script: 'webfilm_inject.js' },
  { name: 'djay', category: 'entertainment', note: 'Pro • mở toàn bộ công cụ mix', script: 'djay.js' },

  { name: 'BeautyPlus', category: 'photo', note: 'VIP • gỡ watermark', script: 'BeautyPlus.js' },
  { name: 'Snow', category: 'photo', note: 'Premium filter & sticker', script: 'Snow.js' },
  { name: 'Meitu', category: 'photo', note: 'VIP • xuất ảnh nét cao', script: 'meitu.js' },
  { name: 'Wink', category: 'photo', note: 'VIP • video nét, gỡ logo', script: 'Wink.js' },
  { name: 'PicsArt', category: 'photo', note: 'Gold • 100GB cloud', script: 'PicsArt.js' },
  { name: 'Photoshop', category: 'photo', note: 'Premium • mở công cụ AI', script: 'photoshop.js' },
  { name: 'VSCO', category: 'photo', note: 'Membership • full preset', script: 'VSCO.js' },
  { name: 'Darkroom', category: 'photo', note: 'Plus • mở khoá toàn bộ', script: 'darkroom.js' },
  { name: 'OldRoll', category: 'photo', note: 'Pro • full filter máy film', script: 'oldroll.js' },
  { name: 'Alight Motion', category: 'photo', note: 'Pro • gỡ watermark', script: 'AlightMotion.js' },
  { name: 'KineMaster', category: 'photo', note: 'Premium • gỡ watermark', script: 'Kinemaster.js' },
  { name: 'Funimate', category: 'photo', note: 'Pro • hiệu ứng full', script: 'funimate.js' },
  { name: 'Fimo', category: 'photo', note: 'Pro • full cuộn film', script: 'fimo.js' },
  { name: 'CamScanner', category: 'photo', note: 'Premium • gỡ watermark PDF', script: 'camScanner.js' },

  { name: 'WPS Office', category: 'tools', note: 'Premium • full công cụ PDF', script: 'wps.js' },
  { name: 'XMind', category: 'tools', note: 'Pro • toàn bộ template', script: 'xmind.js' },
  { name: 'Truecaller', category: 'tools', note: 'Premium • chặn spam call', script: 'TrueCaller.js' },
  { name: 'AdGuard', category: 'tools', note: 'Premium • chặn quảng cáo', script: 'adguard.js' },
  { name: 'RevenueCat (đa app)', category: 'tools', note: 'Mở cổng mua trong ứng dụng', script: 'revenuecat_multi.js' },

  { name: 'Duolingo', category: 'study', note: 'Super • không quảng cáo', script: 'duolingo.js' },
  { name: 'Busuu', category: 'study', note: 'Premium trọn gói', script: 'busuu.js' },
  { name: 'ELSA Speak', category: 'study', note: 'Pro • full lộ trình phát âm', script: 'elsa.js' },
  { name: 'Quizlet', category: 'study', note: 'Plus • học offline', script: 'quizlet.js' },
  { name: 'Photomath', category: 'study', note: 'Plus • giải từng bước', script: 'photomath.js' },
  { name: 'Grammarly', category: 'study', note: 'Premium • gợi ý nâng cao', script: 'grammarly.js' },

  { name: 'Calm', category: 'health', note: 'Premium • toàn bộ thư viện', script: 'calm.js' },
  { name: 'Headspace', category: 'health', note: 'Premium • full khoá học', script: 'headspace.js' },
  { name: 'Locket', category: 'health', note: 'Gold • video 45s • AI filter', script: 'Locket_30s.js' },
  { name: 'Cake', category: 'health', note: 'Premium • full bài học', script: 'cake.js' },
]

export const MODULES = [
  {
    name: 'Shadowrocket',
    file: 'FCMA_Shadowrocket.module',
    price: '$2.99',
    badge: 'Khuyên dùng',
    note: 'Ổn định nhất, hỗ trợ đầy đủ 37 script',
    url: '/dl/FCMA_Shadowrocket.module',
  },
  {
    name: 'Loon',
    file: 'FCMA_Loon.plugin',
    price: '$5.99',
    badge: 'Plugin',
    note: 'Cú pháp plugin, tự cập nhật khi mở app',
    url: '/dl/FCMA_Loon.plugin',
  },
  {
    name: 'Surge',
    file: 'FCMA_Surge.sgmodule',
    price: '$49.99',
    badge: 'Desktop + iOS',
    note: 'Bản .sgmodule cho cả Mac và iPhone',
    url: '/dl/FCMA_Surge.sgmodule',
  },
  {
    name: 'Quantumult X',
    file: 'FCMA_QuantumultX.snippet',
    price: '$7.99',
    badge: 'Snippet',
    note: 'Dán vào profile Quantumult X',
    url: '/dl/FCMA_QuantumultX.snippet',
  },
  {
    name: 'Stash',
    file: 'FCMA_Stash.stoverride',
    price: '$5.99',
    badge: 'Override',
    note: 'Bản override cho Stash iOS & Mac',
    url: '/dl/FCMA_Stash.stoverride',
  },
  {
    name: 'Egern',
    file: 'FCMA_Egern.yaml',
    price: '$2.99',
    badge: 'YAML',
    note: 'Định dạng YAML cho Egern',
    url: '/dl/FCMA_Egern.yaml',
  },
  {
    name: 'LanceX',
    file: 'FCMA_LanceX.module',
    price: '$1.99',
    badge: 'Rẻ nhất',
    note: 'Định dạng module tương thích, nhẹ pin',
    url: '/dl/FCMA_LanceX.module',
  },
  {
    name: 'FCMA Premium (all-in-one)',
    file: 'FCMA_Premium.module',
    price: 'Gộp toàn bộ',
    badge: 'Bản đầy đủ',
    note: 'Một file chứa toàn bộ script và rules, cài nhanh không cần chọn lẻ',
    url: '/dl/FCMA_Premium.module',
  },
]

export const RULES = [
  { file: 'Ads.list', note: 'Chặn quảng cáo toàn hệ thống', count: 'lớn nhất' },
  { file: 'Tracking.list', note: 'Chặn tracker & analytics', count: '~1.2k rule' },
  { file: 'Direct.list', note: 'Traffic Việt Nam đi thẳng, giảm ping', count: 'theo vùng' },
  { file: 'Proxy.list', note: 'Danh sách domain bắt buộc qua proxy', count: 'theo app' },
  { file: 'Streaming_Proxy.list', note: 'Netflix, Disney+, HBO, Prime, Hulu', count: '8 nền tảng' },
  { file: 'Gaming_Direct.list', note: 'Game & platform đi trực tiếp', count: '20+ game' },
  { file: 'Banking_VN.list', note: 'Ngân hàng Việt Nam không bị chặn', count: '27+ bank' },
  { file: 'AI_Proxy.list', note: 'Cursor, Sora, Gemini, Coze...', count: 'AI tools' },
  { file: 'Gambling.list', note: 'Chặn domain cờ bạc', count: 'blocklist' },
]

export const FEATURES = [
  {
    icon: 'unlock',
    title: 'Không cần Jailbreak',
    desc: 'Chạy hoàn toàn ở tầng proxy, chỉ cần một app như Shadowrocket là đủ. Máy giữ nguyên, không can thiệp hệ thống.',
  },
  {
    icon: 'zap',
    title: '37 script độc lập',
    desc: 'Mỗi ứng dụng một script riêng, bật tắt từng cái. App nào lỗi thời chỉ cần sửa đúng file đó.',
  },
  {
    icon: 'shield',
    title: '9 bộ rules đi kèm',
    desc: 'Chặn quảng cáo, tracker, cờ bạc; ngân hàng Việt Nam và game đi trực tiếp để không tụt ping.',
  },
  {
    icon: 'layers',
    title: '8 định dạng proxy',
    desc: 'Shadowrocket, Loon, Surge, Quantumult X, Stash, Egern và LanceX — mỗi app một file riêng, cùng một nội dung.',
  },
  {
    icon: 'refresh',
    title: 'Cập nhật liên tục',
    desc: 'Nguồn raw cố định, mở app là tự lấy bản mới. Không phải tải lại file thủ công mỗi lần.',
  },
  {
    icon: 'wallet',
    title: 'Miễn phí hoàn toàn',
    desc: 'Module miễn phí, giấy phép AGPL-3.0. Chi phí duy nhất là app proxy bạn tự mua trên App Store.',
  },
]

export const STEPS = [
  {
    n: '01',
    title: 'Cài app proxy',
    desc: 'Chọn một trong bốn app ở trên (Shadowrocket là ổn định nhất). Mua và cài từ App Store.',
  },
  {
    n: '02',
    title: 'Thêm module từ URL',
    desc: 'Mở app → mục Module / Plugin → Add from URL → dán link raw của module tương ứng.',
  },
  {
    n: '03',
    title: 'Bật HTTPS Decrypt',
    desc: 'Bật MITM, cài chứng chỉ vào Settings → General → VPN & Device Management, rồi bật Trust hoàn toàn.',
  },
  {
    n: '04',
    title: 'Mở app và dùng',
    desc: 'Bật VPN của app proxy, sau đó mở ứng dụng cần dùng. Nếu chưa ăn, thoát hẳn app rồi mở lại.',
  },
]

export const FAQ = [
  {
    q: 'Có cần Jailbreak máy không?',
    a: 'Không. Toàn bộ hoạt động ở tầng proxy HTTPS, máy không bị can thiệp gì. Xoá app proxy là về nguyên trạng.',
  },
  {
    q: 'Vì sao bắt buộc phải cài chứng chỉ MITM?',
    a: 'Module cần đọc và sửa phản hồi HTTPS để thay nội dung trả về. Không cài chứng chỉ thì app proxy chỉ thấy dữ liệu mã hoá và module không làm được gì.',
  },
  {
    q: 'Đã thêm module mà app vẫn như cũ?',
    a: 'Kiểm tra theo thứ tự: module đã bật chưa → HTTPS Decrypt đã bật chưa → chứng chỉ đã Trust chưa → thoát hẳn app (vuốt lên tắt) rồi mở lại. Ba bước đầu thiếu một là không có tác dụng.',
  },
  {
    q: 'Có tốn pin không?',
    a: 'Chênh lệch không đáng kể vì chỉ xử lý phần traffic của các domain trong module. Nếu thấy hao pin, tắt bớt các script không dùng.',
  },
  {
    q: 'Module miễn phí thật không, có phí ẩn gì?',
    a: 'Module và toàn bộ script miễn phí, giấy phép AGPL-3.0. Chi phí duy nhất là app proxy bạn mua trên App Store — khoản đó trả cho nhà phát triển app, không liên quan tới module.',
  },
  {
    q: 'App Store Việt Nam không có Shadowrocket thì sao?',
    a: 'Bạn cần một Apple ID vùng Mỹ để tải. Hoặc dùng LanceX ($1.99) nếu tài khoản của bạn tải được — cùng một nguồn module, chỉ khác định dạng file.',
  },
]
