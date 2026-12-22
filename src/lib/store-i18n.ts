import { StoreConfig } from '@/types/store';

export type StoreLang = 'ko' | 'en' | 'zh' | 'ja';

export const STORE_LANG_OPTIONS: { code: StoreLang; label: string }[] = [
  { code: 'ko', label: '한국어' },
  { code: 'en', label: 'EN' },
  { code: 'zh', label: '中文' },
  { code: 'ja', label: '日本語' },
];

export interface StoreUiText {
  cart: string;
  bag: string;
  login: string;
  signup: string;
  editProfile: string;
  logout: string;
  adminLink: string;
  couponBtnMinimal: string;
  couponBtnEditorial: string;
  couponBtnShowroom: string;
  allCategory: string;
  searchPlaceholder: string;
  clearSearch: string;
  inStockOnly: string;
  productCount: (count: number) => string;
  sortRecommended: string;
  sortPriceAsc: string;
  sortDiscountDesc: string;
  emptyFilterTitle: string;
  emptyFilterDesc: string;
  resetFilterBtn: string;
  addToCart: string;
  addShort: string;
  buyNow: string;
  buyShort: string;
  soldOut: string;
  soldOutShort: string;
  originalPriceLabel: string;
  currencySuffix: string;
  compareEyebrow: string;
  compareTitle: string;
  compareBadge: string;
  colItem: string;
  colNormal: string;
  colGodani: string;
  compareRows: [string, string, string][];
  rolesTitle: string;
  roles: string[];
  companyNameLabel: string;
  ceoLabel: string;
  bizNoLabel: string;
  tourismRegLine: string;
  emailTrustLine: string;
  csTitle: string;
  kakaoBtn: string;
  blogBtn: string;
  lineBtn: string;
  bizCheckBtn: string;
  storeAdminBtn: string;
  floatingKakao: string;
  floatingBlog: string;
  faqKakaoBadge: string;
  faqKakaoTitle: string;
  faqKakaoCta: string;
  callConsult: string;
  menuOpen: string;
  menuClose: string;
  languageLabel: string;
  cartTitle: (count: number) => string;
  cartEmptyTitle: string;
  cartEmptyDesc: string;
  cartTotalLabel: string;
  cartCheckoutCta: (count: number) => string;
  cartFloatingTitle: string;
  cartFloatingDesc: string;
  addedToCartToast: (name: string) => string;
  loggedOutToast: string;
  soldOutToast: string;
  writePhotoReview: string;
  emptyPhotoReview: string;
  allTab: string;
  freeTab: string;
  noticeTab: string;
  inquiryTab: string;
  writePost: string;
  writeInquiry: string;
  noPosts: string;
  pinnedNoticeBadge: string;
  noticeBadge: string;
  freeBadge: string;
  answeredBadge: string;
  waitingBadge: string;
  authorLabel: string;
  commentWrite: string;
  commentCount: (count: number) => string;
}

export const STORE_UI_TEXT: Record<StoreLang, StoreUiText> = {
  ko: {
    cart: '장바구니',
    bag: 'BAG',
    login: '로그인',
    signup: '회원가입',
    editProfile: '정보수정',
    logout: '로그아웃',
    adminLink: '스토어 관리실',
    couponBtnMinimal: '단골 쿠폰 받기',
    couponBtnEditorial: '프라이빗 단골 혜택 받기',
    couponBtnShowroom: '단골 혜택 알림받기',
    allCategory: '전체',
    searchPlaceholder: '상품명, 설명, 키워드 검색...',
    clearSearch: '검색어 지우기',
    inStockOnly: '품절 제외',
    productCount: (count) => `${count}개 상품`,
    sortRecommended: '추천순',
    sortPriceAsc: '낮은가격순',
    sortDiscountDesc: '할인율순',
    emptyFilterTitle: '검색 · 필터 조건에 맞는 상품이 없습니다.',
    emptyFilterDesc: '다른 검색어를 입력하시거나 필터를 초기화해 전체 상품을 둘러보세요.',
    resetFilterBtn: '전체 상품 다시 보기',
    addToCart: '장바구니',
    addShort: '담기',
    buyNow: '바로구매',
    buyShort: '구매하기',
    soldOut: '일시품절',
    soldOutShort: '품절',
    originalPriceLabel: '정상가',
    currencySuffix: '원',
    compareEyebrow: 'WHY GODANI TOUR?',
    compareTitle: '일반 여행사 vs 고다니투어 (3無 약속)',
    compareBadge: '출발 전 금액 = 최종 금액',
    colItem: '비교 항목',
    colNormal: '일반 여행사',
    colGodani: '고다니투어 (GODANI)',
    compareRows: [
      ['파는 것', '단순 관광 일정표 (패키지)', '목적이 선명한 여정 & 진정한 동행'],
      ['현장에 있는 사람', '하청 현지 가이드 (외주)', '기획한 대표 본인 전 일정 인솔'],
      ['계약이 끝나는 때', '출발할 때 (공항 배웅 후 끝)', '무사히 집에 돌아왔을 때'],
      ['수익원 & 비용', '옵션 · 팁 · 의무 쇼핑 수수료', '투명한 여행 대금만 (옵션·팁·쇼핑 0원)'],
      ['돌발 상황 대응', '현지 가이드 자율 처리 / 본사 지연', '대표의 즉문즉답 & 24h 전문 케어'],
    ],
    rolesTitle: '대표 1인 6대 직접 수행 기능 (외주 하청 없음)',
    roles: [
      '기획 (직접 설계)',
      '컨설팅 (즉문즉답)',
      '인솔 (공항부터 동행)',
      '가이드 (전문 해설)',
      'VIP의전 (전용 의전케어)',
      '건강케어 (중의사 케어)',
    ],
    companyNameLabel: '상호명',
    ceoLabel: '대표자',
    bizNoLabel: '사업자등록번호',
    tourismRegLine: '관광사업 등록번호: 종합여행업 26004 2025 000003 | 통신판매업 신고번호: 2025-대구수성구-0871',
    emailTrustLine: '대표 이메일: daifudaniel@naver.com | 신뢰 보증: 영업·기획여행 보증보험 2.5억원 (서울보증보험 가입)',
    csTitle: '대표 직접 상담 · 예약문의',
    kakaoBtn: '카카오톡 1:1 대표 상담',
    blogBtn: '네이버 블로그',
    lineBtn: 'LINE 1:1 상담',
    bizCheckBtn: '사업자정보확인',
    storeAdminBtn: '스토어 관리',
    floatingKakao: '카톡 1:1 상담',
    floatingBlog: '공식 블로그',
    faqKakaoBadge: '💬 100% 대표 직접 답변',
    faqKakaoTitle: '궁금하신 점이 있으신가요? 카톡으로 바로 물어보세요!',
    faqKakaoCta: '카카오톡 1:1 대표 상담하기',
    callConsult: '전화 상담',
    menuOpen: '메뉴 열기',
    menuClose: '메뉴 닫기',
    languageLabel: '언어 선택',
    cartTitle: (count) => `장바구니 (${count})`,
    cartEmptyTitle: '장바구니가 비어 있습니다.',
    cartEmptyDesc: '마음에 드는 상품을 담아 한 번에 주문해 보세요!',
    cartTotalLabel: '총 결제 예정 금액',
    cartCheckoutCta: (count) => `총 ${count}개 상품 한 번에 주문하기 →`,
    cartFloatingTitle: '장바구니에 상품이 담겨 있어요',
    cartFloatingDesc: '눌러서 바로 결제 & 포인트·쿠폰 적용',
    addedToCartToast: (name) => `🛒 [${name}] 장바구니에 담겼습니다.`,
    loggedOutToast: '로그아웃되었습니다.',
    soldOutToast: '현재 일시 품절된 상품입니다.',
    writePhotoReview: '포토 후기 올리기',
    emptyPhotoReview: '아직 등록된 포토 리뷰가 없습니다. 첫 번째 포토 후기의 주인공이 되어보세요!',
    allTab: '전체',
    freeTab: '🗣️ 단골 자유게시판',
    noticeTab: '📢 매장 공지사항',
    inquiryTab: '💬 1:1 고객 문의',
    writePost: '단골 자유글 쓰기',
    writeInquiry: '1:1 문의하기',
    noPosts: '등록된 게시글이 없습니다. 첫 번째 글을 남겨 단골분들과 소통해 보세요!',
    pinnedNoticeBadge: '필독공지',
    noticeBadge: '공지',
    freeBadge: '단골라운지',
    answeredBadge: '답변완료',
    waitingBadge: '답변대기',
    authorLabel: '작성자',
    commentWrite: '댓글 쓰기',
    commentCount: (count) => `댓글 ${count}`,
  },
  en: {
    cart: 'Cart',
    bag: 'BAG',
    login: 'Log In',
    signup: 'Sign Up',
    editProfile: 'Profile',
    logout: 'Log Out',
    adminLink: 'Admin',
    couponBtnMinimal: 'Get Member Coupon',
    couponBtnEditorial: 'Private Member Benefits',
    couponBtnShowroom: 'Member Alerts',
    allCategory: 'All',
    searchPlaceholder: 'Search tours, keywords...',
    clearSearch: 'Clear search',
    inStockOnly: 'Available only',
    productCount: (count) => `${count} tours`,
    sortRecommended: 'Recommended',
    sortPriceAsc: 'Price: Low to High',
    sortDiscountDesc: 'Best Discount',
    emptyFilterTitle: 'No tours match your search or filters.',
    emptyFilterDesc: 'Try another keyword or reset filters to browse all programs.',
    resetFilterBtn: 'View All Tours',
    addToCart: 'Add to Cart',
    addShort: 'Add',
    buyNow: 'Book Now',
    buyShort: 'Book',
    soldOut: 'Sold Out',
    soldOutShort: 'Sold Out',
    originalPriceLabel: 'Regular',
    currencySuffix: ' KRW',
    compareEyebrow: 'WHY GODANI TOUR?',
    compareTitle: 'Typical Agency vs GODANI TOUR (3-ZERO Promise)',
    compareBadge: 'Price Before Departure = Final Price',
    colItem: 'Comparison',
    colNormal: 'Typical Travel Agency',
    colGodani: 'GODANI TOUR',
    compareRows: [
      ['What They Sell', 'Generic sightseeing itinerary', 'Purpose-driven journey & genuine companionship'],
      ['Who Escorts You', 'Outsourced local guide', 'The CEO & planner in person, full itinerary'],
      ['When Service Ends', 'At departure (airport drop-off)', 'When you return home safely'],
      ['Revenue & Fees', 'Optional tours, tips, forced shopping', 'Transparent tour fee only (0 Option · 0 Tip · 0 Shopping)'],
      ['Unexpected Issues', 'Local guide discretion / HQ delay', 'Instant CEO response & 24h care'],
    ],
    rolesTitle: '6 Roles Handled Directly by the CEO (Zero Outsourcing)',
    roles: [
      'Planning (Custom Design)',
      'Consulting (Instant Q&A)',
      'Escorting (Airport to Airport)',
      'Guiding (Expert Commentary)',
      'VIP Protocol (Private Care)',
      'Health Care (TCM Doctor)',
    ],
    companyNameLabel: 'Company',
    ceoLabel: 'CEO',
    bizNoLabel: 'Business Reg. No.',
    tourismRegLine: 'Tourism License: General Travel Agency 26004 2025 000003 | E-Commerce Reg.: 2025-DaeguSuseong-0871',
    emailTrustLine: 'Email: daifudaniel@naver.com | Guarantee Insurance: KRW 250M (Seoul Guarantee Insurance)',
    csTitle: 'Direct CEO Consultation & Booking',
    kakaoBtn: 'KakaoTalk 1:1',
    blogBtn: 'Naver Blog',
    lineBtn: 'LINE 1:1',
    bizCheckBtn: 'Verify Business',
    storeAdminBtn: 'Store Admin',
    floatingKakao: 'Kakao 1:1',
    floatingBlog: 'Official Blog',
    faqKakaoBadge: '💬 100% Direct CEO Reply',
    faqKakaoTitle: 'Have questions? Ask the CEO directly on KakaoTalk!',
    faqKakaoCta: 'Chat 1:1 on KakaoTalk',
    callConsult: 'Call CEO',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
    languageLabel: 'Language',
    cartTitle: (count) => `Cart (${count})`,
    cartEmptyTitle: 'Your cart is empty.',
    cartEmptyDesc: 'Add your favorite tour programs to book them together!',
    cartTotalLabel: 'Estimated Total',
    cartCheckoutCta: (count) => `Checkout ${count} Item(s) →`,
    cartFloatingTitle: 'Items in your cart',
    cartFloatingDesc: 'Tap to checkout & apply points/coupons',
    addedToCartToast: (name) => `🛒 Added [${name}] to cart.`,
    loggedOutToast: 'You have been logged out.',
    soldOutToast: 'This tour is currently unavailable.',
    writePhotoReview: 'Write Photo Review',
    emptyPhotoReview: 'No photo reviews yet. Be the first to share your journey!',
    allTab: 'All',
    freeTab: '🗣️ Community',
    noticeTab: '📢 Notices',
    inquiryTab: '💬 1:1 Inquiry',
    writePost: 'Write Post',
    writeInquiry: '1:1 Inquiry',
    noPosts: 'No posts yet. Leave the first message to connect with fellow travelers!',
    pinnedNoticeBadge: 'Pinned',
    noticeBadge: 'Notice',
    freeBadge: 'Lounge',
    answeredBadge: 'Answered',
    waitingBadge: 'Pending',
    authorLabel: 'Author',
    commentWrite: 'Comment',
    commentCount: (count) => `${count} comments`,
  },
  zh: {
    cart: '购物车',
    bag: '购物袋',
    login: '登录',
    signup: '注册',
    editProfile: '资料修改',
    logout: '退出',
    adminLink: '管理后台',
    couponBtnMinimal: '领取会员券',
    couponBtnEditorial: '领取专属礼遇',
    couponBtnShowroom: '会员通知',
    allCategory: '全部',
    searchPlaceholder: '搜索行程、关键词...',
    clearSearch: '清除搜索',
    inStockOnly: '仅看可订',
    productCount: (count) => `${count}个行程`,
    sortRecommended: '推荐排序',
    sortPriceAsc: '价格由低到高',
    sortDiscountDesc: '优惠力度',
    emptyFilterTitle: '没有符合搜索或筛选条件的行程。',
    emptyFilterDesc: '请尝试其他关键词或重置筛选查看全部行程。',
    resetFilterBtn: '查看全部行程',
    addToCart: '加入购物车',
    addShort: '加入',
    buyNow: '立即预订',
    buyShort: '预订',
    soldOut: '已满员',
    soldOutShort: '满员',
    originalPriceLabel: '原价',
    currencySuffix: '韩元',
    compareEyebrow: 'WHY GODANI TOUR?',
    compareTitle: '普通旅行社 vs 高达尼旅行 (3无承诺)',
    compareBadge: '出发前金额 = 最终金额',
    colItem: '对比项目',
    colNormal: '普通旅行社',
    colGodani: '高达尼旅行 (GODANI)',
    compareRows: [
      ['销售内容', '普通观光行程表 (套餐)', '目标明确的旅程 & 真诚同行'],
      ['现场人员', '外包当地导游', '策划代表本人全程亲自领队'],
      ['服务结束', '出发时 (送机即止)', '平安回到家中为止'],
      ['费用与收益', '自费 · 小费 · 强制购物返佣', '仅收透明团费 (无自费·无小费·无购物)'],
      ['突发应对', '当地导游自行处理 / 总部延迟', '代表即问即答 & 24小时专业照护'],
    ],
    rolesTitle: '代表1人亲自履行6大核心职能 (绝无外包)',
    roles: [
      '策划 (亲自设计)',
      '咨询 (即问即答)',
      '领队 (机场全程同行)',
      '导游 (专业讲解)',
      'VIP礼宾 (专属照护)',
      '健康管理 (中医师照护)',
    ],
    companyNameLabel: '公司名称',
    ceoLabel: '代表人',
    bizNoLabel: '营业执照号',
    tourismRegLine: '旅游经营许可: 综合旅行社 26004 2025 000003 | 电商备案: 2025-大邱寿城区-0871',
    emailTrustLine: '代表邮箱: daifudaniel@naver.com | 保证保险: 2.5亿韩元 (首尔保证保险)',
    csTitle: '代表直接咨询 · 预订热线',
    kakaoBtn: 'KakaoTalk 1对1',
    blogBtn: 'Naver 博客',
    lineBtn: 'LINE 1对1',
    bizCheckBtn: '工商信息查询',
    storeAdminBtn: '后台管理',
    floatingKakao: 'Kakao 咨询',
    floatingBlog: '官方博客',
    faqKakaoBadge: '💬 100% 代表亲自回复',
    faqKakaoTitle: '有疑问吗？欢迎通过KakaoTalk直接咨询！',
    faqKakaoCta: 'KakaoTalk 1对1 代表咨询',
    callConsult: '电话咨询',
    menuOpen: '打开菜单',
    menuClose: '关闭菜单',
    languageLabel: '选择语言',
    cartTitle: (count) => `购物车 (${count})`,
    cartEmptyTitle: '购物车为空。',
    cartEmptyDesc: '将心仪的行程加入购物车，一键统一预订吧！',
    cartTotalLabel: '预计应付总额',
    cartCheckoutCta: (count) => `共${count}项 立即合并预订 →`,
    cartFloatingTitle: '购物车中有待订行程',
    cartFloatingDesc: '点击立即结算并抵扣积分/优惠券',
    addedToCartToast: (name) => `🛒 已将 [${name}] 加入购物车。`,
    loggedOutToast: '已退出登录。',
    soldOutToast: '该行程目前暂不可预订。',
    writePhotoReview: '发布图文评价',
    emptyPhotoReview: '暂无图文评价，欢迎成为第一位分享旅程的旅友！',
    allTab: '全部',
    freeTab: '🗣️ 旅友自由交流',
    noticeTab: '📢 官方公告',
    inquiryTab: '💬 1对1 咨询',
    writePost: '发布交流帖',
    writeInquiry: '1对1 咨询',
    noPosts: '暂无帖子，欢迎发布第一条内容与大家交流！',
    pinnedNoticeBadge: '置顶',
    noticeBadge: '公告',
    freeBadge: '旅友交流',
    answeredBadge: '已回复',
    waitingBadge: '待回复',
    authorLabel: '作者',
    commentWrite: '评论',
    commentCount: (count) => `评论 ${count}`,
  },
  ja: {
    cart: 'カート',
    bag: 'バッグ',
    login: 'ログイン',
    signup: '会員登録',
    editProfile: '会員情報',
    logout: 'ログアウト',
    adminLink: '管理画面',
    couponBtnMinimal: '会員クーポン受取',
    couponBtnEditorial: '会員限定特典',
    couponBtnShowroom: '特典通知を受取る',
    allCategory: 'すべて',
    searchPlaceholder: 'ツアー名・キーワード検索...',
    clearSearch: '検索をクリア',
    inStockOnly: '受付中のみ',
    productCount: (count) => `${count}件のツアー`,
    sortRecommended: 'おすすめ順',
    sortPriceAsc: '価格が安い順',
    sortDiscountDesc: '割引率順',
    emptyFilterTitle: '条件に合うツアーが見つかりませんでした。',
    emptyFilterDesc: '別のキーワードを入力するかフィルターをリセットしてください。',
    resetFilterBtn: 'すべてのツアーを見る',
    addToCart: 'カートに入れる',
    addShort: '追加',
    buyNow: '今すぐ予約',
    buyShort: '予約する',
    soldOut: '満席',
    soldOutShort: '満席',
    originalPriceLabel: '通常価格',
    currencySuffix: 'ウォン',
    compareEyebrow: 'WHY GODANI TOUR?',
    compareTitle: '一般旅行会社 vs ゴダニツアー (3無の約束)',
    compareBadge: '出発前の金額 = 最終金額',
    colItem: '比較項目',
    colNormal: '一般の旅行会社',
    colGodani: 'ゴダニツアー (GODANI)',
    compareRows: [
      ['提供するもの', '一般的な観光日程表 (パッケージ)', '目的が明確な旅 & 真の同行'],
      ['現地にいる人', '下請け現地ガイド (外注)', '企画した代表本人が全日程同行'],
      ['契約終了の時点', '出発時 (空港見送りまで)', '無事ご自宅に帰られた時まで'],
      ['収益源・費用', 'オプション・チップ・義務ショッピング', '透明な旅行代金のみ (3無保証)'],
      ['トラブル対応', '現地ガイド任せ / 本社対応遅延', '代表の即問即答 & 24h専門ケア'],
    ],
    rolesTitle: '代表1人が直接担う6つの機能 (外注一切なし)',
    roles: [
      '企画 (直接設計)',
      '相談 (即問即答)',
      '添乗 (空港から同行)',
      'ガイド (専門解説)',
      'VIP儀典 (専用ケア)',
      '健康ケア (中医師ケア)',
    ],
    companyNameLabel: '会社名',
    ceoLabel: '代表者',
    bizNoLabel: '事業者登録番号',
    tourismRegLine: '観光事業登録番号: 総合旅行業 26004 2025 000003 | 通信販売業届出: 2025-大邱寿城区-0871',
    emailTrustLine: 'メール: daifudaniel@naver.com | 保証保険: 2.5億ウォン加入 (ソウル保証保険)',
    csTitle: '代表直接相談・予約案内',
    kakaoBtn: 'カカオトーク 1:1',
    blogBtn: 'Naver ブログ',
    lineBtn: 'LINE 1:1',
    bizCheckBtn: '事業者情報確認',
    storeAdminBtn: 'ストア管理',
    floatingKakao: 'カカオ 1:1',
    floatingBlog: '公式ブログ',
    faqKakaoBadge: '💬 100% 代表が直接回答',
    faqKakaoTitle: '気になる点がありますか？カカオトークでお気軽にどうぞ！',
    faqKakaoCta: 'カカオトーク 1:1 代表相談',
    callConsult: '電話相談',
    menuOpen: 'メニューを開く',
    menuClose: 'メニューを閉じる',
    languageLabel: '言語選択',
    cartTitle: (count) => `カート (${count})`,
    cartEmptyTitle: 'カートは空です。',
    cartEmptyDesc: 'ご希望のツアーを追加してまとめてご予約ください。',
    cartTotalLabel: 'お支払い予定総額',
    cartCheckoutCta: (count) => `合計${count}件をまとめて予約 →`,
    cartFloatingTitle: 'カートにツアーが入っています',
    cartFloatingDesc: 'タップして決済・ポイント／クーポン適用',
    addedToCartToast: (name) => `🛒 [${name}] をカートに追加しました。`,
    loggedOutToast: 'ログアウトしました。',
    soldOutToast: '現在満席のツアーです。',
    writePhotoReview: '写真レビュー投稿',
    emptyPhotoReview: 'まだ写真レビューがありません。最初の投稿者になってみませんか？',
    allTab: 'すべて',
    freeTab: '🗣️ 旅行者ラウンジ',
    noticeTab: '📢 お知らせ',
    inquiryTab: '💬 1:1 お問い合わせ',
    writePost: '投稿する',
    writeInquiry: '1:1 お問い合わせ',
    noPosts: '投稿がありません。最初のメッセージを残してみてください。',
    pinnedNoticeBadge: '重要',
    noticeBadge: 'お知らせ',
    freeBadge: 'ラウンジ',
    answeredBadge: '回答済',
    waitingBadge: '回答待ち',
    authorLabel: '投稿者',
    commentWrite: 'コメント',
    commentCount: (count) => `コメント ${count}`,
  },
};

type ProductTranslation = {
  badge: string;
  categoryTag: string;
  name: string;
  summary: string;
  description: string;
};

type LocaleContent = {
  brand: {
    name: string;
    slogan: string;
    category: string;
    heroBadge: string;
    heroTitle: string;
    heroSubtitle: string;
    ctaText: string;
    productSectionBadge: string;
    productSectionTitle: string;
    productSectionSubtitle: string;
    navLabels: {
      products: string;
      usp: string;
      about: string;
      photoReviews: string;
      community: string;
    };
  };
  products: Record<string, ProductTranslation>;
  usp: {
    title: string;
    subtitle: string;
    items: { title: string; desc: string }[];
  };
  about: {
    badge: string;
    title: string;
    description: string;
    stats: { label: string; value: string }[];
  };
  reviews: {
    title: string;
    subtitle: string;
    items: { author: string; tag: string; content: string }[];
  };
  photoReviews: {
    badge: string;
    title: string;
    subtitle: string;
    items: { author: string; productName: string; content: string }[];
  };
  community: {
    badge: string;
    title: string;
    subtitle: string;
  };
  faq: {
    title: string;
    items: { question: string; answer: string }[];
  };
  company: {
    companyName: string;
    ceoName: string;
    address: string;
    hours: string;
  };
};

const LOCALE_CONTENT: Record<Exclude<StoreLang, 'ko'>, LocaleContent> = {
  en: {
    brand: {
      name: 'GODANI TOUR',
      slogan: 'The CEO Travels With You · A Premium Purpose-Driven Journey',
      category: 'Licensed Travel Agency · Direct CEO Escort · 3-ZERO Tours',
      heroBadge: '63 Countries · 600+ Flights · 0 Options · 0 Tips · 0 Shopping',
      heroTitle: 'At GODANI TOUR, the CEO travels with you.\nA premium purpose-driven experience.',
      heroSubtitle:
        'Backed by 63 countries visited and 600+ flights (130+ departures/year in 2024–2025). From planning, consulting, escorting, guiding, and VIP protocol to TCM health care — CEO Minwoo Song accompanies you from airport departure to safe return with zero outsourcing.',
      ctaText: 'Explore Signature Tours',
      productSectionBadge: 'GODANI SIGNATURE LINEUP',
      productSectionTitle: 'Purpose-Driven Signature Programs',
      productSectionSubtitle:
        '5 signature themes and 2027 CEO-scouted tours. Book online or request a 1:1 custom itinerary.',
      navLabels: {
        products: 'Tours',
        usp: '3-ZERO',
        about: 'CEO Story',
        photoReviews: 'Gallery',
        community: 'Lounge',
      },
    },
    products: {
      'prod-gd-ivy': {
        badge: 'Small Group (10)',
        categoryTag: 'Top Universities',
        name: "Korea's No.1 US East Coast Ivy League Tour 10 Days (IB League Tour)",
        summary: 'Harvard, Yale, Princeton, UPenn, Columbia + MIT student-led tours · NYC, DC & Boston · Six Flags',
        description:
          'Direct Asiana Incheon–NYC flight plus domestic flight from Washington DC to Boston (no exhausting bus rides). World-chain hotels, all meals & admissions (Six Flags Flash Pass), TCM health care & herbal tonic, and daily NTB vocabulary challenge for up to 10 students (parents welcome). Excludes personal expenses, drinks, ESTA.',
      },
      'prod-gd1': {
        badge: 'CEO Escorted',
        categoryTag: 'Top Universities',
        name: 'Tokyo Dream Camp — Top University Tour 5 Days',
        summary: 'UTokyo, Waseda, Keio, Institute of Science Tokyo & Sophia Univ. + 1:1 Career Mentoring',
        description:
          'A motivation-focused tour for elementary to college students to compare global education pathways. Includes student mentoring and 1:1 life coaching by our former academy-director CEO. (Final tour price quoted per group / 3-ZERO guaranteed)',
      },
      'prod-gd2': {
        badge: 'AI & Big Tech',
        categoryTag: 'Top Universities',
        name: 'China AI & Big Tech Future Career Camp 5 Days',
        summary: 'Alibaba HQ · Unitree Robotics · Zhejiang Univ. Engineering + Disneyland',
        description:
          'Experience the next decade of AI and robotics firsthand in the field. Directly escorted by the CEO with our 0 Options · 0 Tips · 0 Shopping policy.',
      },
      'prod-gd3': {
        badge: 'Spring 2027 Special',
        categoryTag: 'Classic & Cruise',
        name: '2027 Beethoven 200th Anniversary Europe Classic Tour',
        summary: 'Vienna Musikverein Golden Hall · Kunsthistorisches Museum · Former KBS Announcer Sung-gon Kang',
        description:
          'Pre-scouted personally by the CEO. Enjoy world-class orchestral performances in Vienna with renowned classical expert Sung-gon Kang. Beginners warmly welcomed.',
      },
      'prod-gd4': {
        badge: 'May 2027 Confirmed',
        categoryTag: 'Classic & Cruise',
        name: 'Northern Japan Adora Mediterranea Cruise 6 Days',
        summary: 'May 12–17, 2027 · Hakodate & Aomori Ports · Full CEO Escort',
        description:
          'Discover exotic Hakodate harbor and historic northern Aomori in one seamless cruise journey, personally escorted from start to finish.',
      },
      'prod-gd5': {
        badge: '3-ZERO Premium',
        categoryTag: 'Gourmet & Onsen',
        name: 'Kagoshima Onsen & Summer Hokkaido Gourmet Tour',
        summary: 'Kagoshima Hot Springs (Feb) · Cool Summer Hokkaido 4D3N (Jul, Busan dep.)',
        description:
          'Curated local dining insights from 9 countries visited 10+ times, paired with TCM wellness monitoring for a slow, restorative getaway.',
      },
      'prod-gd6': {
        badge: 'Summer Signature',
        categoryTag: 'Gourmet & Onsen',
        name: '2027 Premium Mt. Baekdu 4 Days & Silk Road 9 Days',
        summary: 'Mt. Baekdu (Jun–Aug) · Central Asia 3 Countries (Kazakhstan, Kyrgyzstan, Uzbekistan)',
        description:
          'Following 3 successful departures in 2026, 2027 booking is open with 3-ZERO assurance. Private group departures available.',
      },
      'prod-gd7': {
        badge: 'TCM Doctor Care',
        categoryTag: 'Medical & Wellness',
        name: 'Medical & Beauty Wellness · Cochin Authentic Ayurveda VIP',
        summary: 'Daily wellness check by TCM-licensed CEO · Verified medical spas & authentic Ayurveda',
        description:
          'Tailored anti-aging and deep stress-relief retreats including personally vetted authentic Ayurveda resorts in Cochin, Kerala.',
      },
      'prod-gd8': {
        badge: '100% Private VIP',
        categoryTag: 'Private Bespoke',
        name: 'Private Luxury Bespoke & K-Culture Exclusive',
        summary: 'Single-group private tour · VIP chauffeur vehicle · Exclusive K-Culture curation',
        description:
          'Completely customized for families, executives, VIP delegations, and inbound guests — dynamically optimized around weather and energy.',
      },
    },
    usp: {
      title: '3 Reasons GODANI TOUR Is Different',
      subtitle: 'Responsibility over commission. Substance over forced options.',
      items: [
        {
          title: 'ZERO 3-NO Promise (0 Options · 0 Tips · 0 Shopping)',
          desc: 'Zero forced optional tours, zero guide/driver tips, zero mandatory shopping stops. Your pre-departure price is final.',
        },
        {
          title: '63-Country Travel Expert: Direct Planning, Escorting & Unmatched Experience',
          desc: 'Direct planning and escorting by a travel expert with 600+ flights across 63 countries — featuring optimal routes and authentic local restaurants tailored to Korean palates instead of tourist-trap package eateries.',
        },
        {
          title: 'TCM Health Care & Education Mentoring',
          desc: 'Attentive wellness care monitoring your health throughout the entire journey, alongside powerful motivation for growing students through US & Japan top university tours.',
        },
      ],
    },
    about: {
      badge: "FOUNDER'S STORY · CEO MINWOO SONG",
      title: '"People began asking me:\n\'CEO, could you come along with us?\'"',
      description:
        'After 63 countries and 600+ flights (130+ per year in 2024–2025), travelers relied on my instant, firsthand answers. GODANI TOUR never just puts guests on a plane — the CEO plans, consults, escorts, guides, provides VIP protocol, and monitors wellness directly with KRW 250M Seoul Guarantee Insurance coverage.',
      stats: [
        { label: 'Countries Explored', value: '63+' },
        { label: 'Total Flights Logged', value: '600+' },
        { label: 'Guarantee Insurance', value: '₩250M' },
      ],
    },
    reviews: {
      title: 'Proven by Records & Real Transformations',
      subtitle: 'Dated field journals and genuine voices from parents and travelers.',
      items: [
        {
          author: 'Parent, Ivy/Top Univ. Tour',
          tag: 'Student reached out 1 year later',
          content:
            'Even a year after the trip ended, my child still contacts CEO Song directly. It was not just sightseeing — they met a true life mentor who broadened their values.',
        },
        {
          author: 'Parent, Vision Camp Program',
          tag: 'Visible shift in student attitude',
          content:
            'From the moment my child returned, their eyes and attitude changed completely. GODANI TOUR is the first travel agency that created real growth, not just satisfaction.',
        },
        {
          author: '2026 Mt. Baekdu & Onsen Guest',
          tag: '3-ZERO · Direct CEO Escort',
          content:
            'With zero shopping stops or forced options, the entire journey felt peaceful. My parents loved having the CEO check everyone’s comfort and answer every question instantly.',
        },
      ],
    },
    photoReviews: {
      badge: 'FIELD GALLERY · 63 COUNTRIES',
      title: '63-Country Field Gallery & Tour Notes',
      subtitle: 'Real journeys scouted on the ground and walked together with our guests.',
      items: [
        {
          author: 'Field Record',
          productName: 'Tokyo Dream Camp — Top University Tour 5 Days',
          content:
            'Students explored UTokyo, Waseda, Keio, Institute of Science Tokyo, and Sophia University to compare global futures firsthand.',
        },
        {
          author: 'Pre-Scout Report',
          productName: '2027 Beethoven 200th Anniversary Europe Classic Tour',
          content:
            'Personally scouted Vienna Musikverein Golden Hall sightlines and the Kunsthistorisches Museum for April 2027.',
        },
        {
          author: 'Pre-Scout Report',
          productName: 'Kagoshima Onsen & Summer Hokkaido Gourmet Tour',
          content:
            'Mild 9.9°C February weather in Kagoshima — combining volcano landscapes, hot springs, and trusted local cuisine.',
        },
        {
          author: '2026 Guest Review',
          productName: '2027 Premium Mt. Baekdu 4 Days',
          content:
            'Three successful departures in 2026! Enjoyed clear views of Heaven Lake comfortably with zero tips, options, or shopping.',
        },
      ],
    },
    community: {
      badge: 'GODANI LOUNGE',
      title: 'Traveler Lounge · 1:1 Custom Quote',
      subtitle: '2027 tour announcements, scouting updates, and private family/group inquiries.',
    },
    faq: {
      title: 'Frequently Asked Questions (FAQ)',
      items: [
        {
          question: 'What makes GODANI TOUR different from typical package agencies?',
          answer:
            'Typical agencies hand guests off to outsourced local guides. At GODANI TOUR, the CEO who planned the trip escorts you from departure to return, handling guiding, VIP protocol, and health care personally.',
        },
        {
          question: 'Are optional tours, tips, and mandatory shopping really zero?',
          answer:
            'Yes. The price confirmed before departure is your final price — zero forced options, zero guide/driver tips, and zero shopping stops.',
        },
        {
          question: 'Can guests with health concerns or lower stamina join comfortably?',
          answer:
            'Yes. Our CEO holds a Traditional Chinese Medicine doctor license and monitors guests’ pace and wellness continuously so every day stays safe and comfortable.',
        },
        {
          question: 'Who is the Top University / Ivy League Tour best suited for?',
          answer:
            'It is a motivation and vision-building program designed by a former academy director to inspire students’ purpose, confidence, and study mindset.',
        },
        {
          question: 'How do cancellations and refunds work?',
          answer:
            'We follow the Korea Fair Trade Commission Standard Overseas Travel Terms (No. 10021) and hold KRW 250M in guarantee insurance with Seoul Guarantee Insurance.',
        },
      ],
    },
    company: {
      companyName: 'GODANI TOUR',
      ceoName: 'Minwoo Song',
      address: 'Agora #11, B1, Bldg 108, 95 Dongdaegu-ro, Suseong-gu, Daegu, South Korea',
      hours: '09:00 ~ 18:00 KST (Open year-round · Direct CEO Consultation)',
    },
  },
  zh: {
    brand: {
      name: '高达尼旅行 (GODANI TOUR)',
      slogan: '代表亲自同行 · 与众不同的高端目的型旅行',
      category: '综合旅行社 · 代表全程领队 · 3无高端旅行',
      heroBadge: '探访63国 · 飞行600+次 · 无自费·无小费·无购物(3无承诺)',
      heroTitle: '高达尼旅行，由代表亲自陪您出发。\n体验截然不同的高端目的型旅行。',
      heroSubtitle:
        '累计探访63国、飞行600次以上(2024·2025年年均飞行130+班)。从策划、咨询、领队、导游、VIP礼宾到中医师健康照护，绝无外包，由宋敏宇代表从机场出发至平安返程全程亲自陪同。',
      ctaText: '查看代表亲带精选行程',
      productSectionBadge: 'GODANI SIGNATURE LINEUP',
      productSectionTitle: '目标清晰的高达尼精选行程',
      productSectionSubtitle:
        '五大主题线路与2027年代表亲自踩点领队行程。可在线预订或1对1咨询定制专属方案。',
      navLabels: {
        products: '精选行程',
        usp: '3无·优势',
        about: '代表介绍',
        photoReviews: '现场画廊',
        community: '交流·咨询',
      },
    },
    products: {
      'prod-gd-ivy': {
        badge: '10人精品小团',
        categoryTag: '名校·企业探访',
        name: '韩国No.1 美东常春藤名校游学 10日 (IB League Tour)',
        summary: '哈佛·耶鲁·普林斯顿·宾大·哥大+MIT 6校留学生导览 · 纽约/华盛顿/波士顿 · 六旗乐园',
        description:
          '韩亚航空仁川-纽约直飞 + 华盛顿至波士顿美国内陆航班(减少长途大巴疲惫)。国际连锁酒店、全程餐食及门票(六旗快速通行证)、中医师健康照护与特配中药、每日NTB英语单词挑战。限10人小团(家长可同行)。不含个人消费/饮品/ESTA。',
      },
      'prod-gd1': {
        badge: '代表全程领队',
        categoryTag: '名校·企业探访',
        name: '东京梦想营 · 名校探访 5日',
        summary: '东京大学·早稻田·庆应·东京科学大·上智大学 5校参观 + 1对1升学激励辅导',
        description:
          '面向中小学生及大学生的未来愿景探索之旅，通过名校对比与前补习班院长代表的1对1辅导，激发学习动力。(尾款依人数与日程定制报价 / 3无保证)',
      },
      'prod-gd2': {
        badge: 'AI·科技前沿',
        categoryTag: '名校·企业探访',
        name: '中国AI·科技巨头未来职业营 5日',
        summary: '阿里巴巴总部 · 宇树科技(Unitree) · 浙江大学工学院 + 迪士尼乐园',
        description:
          '实地走进未来十年的AI与机器人产业现场，代表全程亲自领队，严格执行无自费·无小费·无购物3无原则。',
      },
      'prod-gd3': {
        badge: '2027春季特企',
        categoryTag: '古典·邮轮',
        name: '2027贝多芬逝世200周年 欧洲奢华古典音乐之旅',
        summary: '维也纳金色大厅 · 艺术史博物馆 · 前KBS主播姜成坤全程同行讲解',
        description:
          '代表亲自提前踩点维也纳金色大厅与博物馆，携手古典音乐名家姜成坤老师共同欣赏顶级演出，初学者也热烈欢迎。',
      },
      'prod-gd4': {
        badge: '5月出发确认',
        categoryTag: '古典·邮轮',
        name: '日本北部阿朵拉地中海号邮轮 6日',
        summary: '2027.5.12~17 · 北海道函馆 & 本州最北端青森靠港 · 代表全程领队',
        description:
          '一次邮轮之旅尽享异国港城函馆与日本北部传统名城青森，出发至返程代表亲自贴心陪同。',
      },
      'prod-gd5': {
        badge: '3无高端精选',
        categoryTag: '美食·温泉疗愈',
        name: '鹿儿岛温泉 & 北海道夏季美食疗愈之旅',
        summary: '2月九州鹿儿岛温泉 · 7月清爽夏季北海道4天3晚(釜山出发)',
        description:
          '融合代表10次以上深度探访9国的地道美食经验与中医师健康照护，远离购物与赶行程，回归真正休养。',
      },
      'prod-gd6': {
        badge: '夏季王牌',
        categoryTag: '美食·温泉疗愈',
        name: '2027高端长白山天池4日 & 丝绸之路9日',
        summary: '长白山天池(6~8月) · 中亚三国(哈萨克斯坦·吉尔吉斯斯坦·乌兹别克斯坦)',
        description:
          '继2026年3期圆满成团后开启2027年招募！全程3无保证，支持家庭与团体独立成团定制。',
      },
      'prod-gd7': {
        badge: '中医师照护',
        categoryTag: '医疗·康养',
        name: '医疗美容康养 · 印度科钦正宗阿育吠陀VIP',
        summary: '中医师资质代表全程监测身心状态 · 严选高端疗愈中心与正宗阿育吠陀',
        description:
          '专为注重身心解压与抗衰保养的VIP贵宾定制，直连代表亲自考察的印度喀拉拉邦正宗阿育吠陀机构。',
      },
      'prod-gd8': {
        badge: '100%独立VIP',
        categoryTag: '私人·高端定制',
        name: '私人奢华定制 & K-Culture尊享之旅',
        summary: '仅限一团100%私密独立 · VIP专属礼宾用车 · 访韩贵宾K-Culture定制',
        description:
          '为家庭聚会、企业CEO、VIP商务团及海外贵宾提供专属策划、礼宾、讲解与健康照护，灵活适配天气与体能。',
      },
    },
    usp: {
      title: '不同于普通旅行社的3大坚持',
      subtitle: '重责任轻佣金，重本质弃自费。',
      items: [
        {
          title: 'ZERO 3无承诺 (无自费·无小费·无购物)',
          desc: '当地强制自费0%、导游司机小费0元、强制购物店0次，出发前确认的价格即为最终价格。',
        },
        {
          title: '踏足63国旅行专家亲自策划、领队，呈现与众不同的体验',
          desc: '由踏足63国、飞行600余次的旅行专家亲自策划与领队，规划最优动线，摒弃团队定点餐厅，严选契合味蕾的地道本地美食，带来与众不同的体验。',
        },
        {
          title: '中医师健康照护 & 院长级升学辅导',
          desc: '全程细心照护您的健康康养服务，并为成长中的孩子通过美·日名校探访带来强大动力。',
        },
      ],
    },
    about: {
      badge: '创始人故事 · 代表 宋敏宇',
      title: '“大家开始问我：\n‘代表，那您能不能陪我们一起去？’”',
      description:
        '踏足63国、飞行600次以上(2024·2025年均130+班)，让我能对旅途中的任何问题即问即答。高达尼旅行绝不只把客人送上飞机，而是由代表亲自完成策划、咨询、领队、导游、VIP礼宾与中医师健康照护6大职能(已投保首尔保证保险2.5亿韩元)。',
      stats: [
        { label: '亲自探访国家', value: '63国' },
        { label: '累计飞行次数', value: '600次+' },
        { label: '保证保险金额', value: '2.5亿韩元' },
      ],
    },
    reviews: {
      title: '用记录与真实改变来证明',
      subtitle: '带日期的现场游记，以及家长与旅友的真实反馈。',
      items: [
        {
          author: '名校探访学生家长',
          tag: '一年后主动联系代表的学生',
          content:
            '行程结束一年后，孩子还会主动联系宋代表问候。这不只是观光，而是遇到了一位拓宽人生眼界的真正导师。',
        },
        {
          author: '愿景营参与家长',
          tag: '归国后态度明显蜕变',
          content:
            '孩子回来后眼神和态度焕然一新。不只是“满意”，而是真正带来成长“改变”的旅行，高达尼旅行是第一次。',
        },
        {
          author: '2026长白山·温泉旅友',
          tag: '3无承诺 · 代表亲自领队',
          content:
            '全程没有任何购物和自费推销，父母非常轻松舒心。代表亲自照看大家的身体状态并即问即答，全家都很满意。',
        },
      ],
    },
    photoReviews: {
      badge: 'FIELD GALLERY · 63国现场记录',
      title: '全球63国现场画廊与行程记录',
      subtitle: '绝非纸上谈兵，而是代表亲自踩点并与客人一同走过的真实画面。',
      items: [
        {
          author: '现场记录',
          productName: '东京梦想营 · 名校探访 5日',
          content:
            '深入探访东京大学、早稻田、庆应、东京科学大与上智大学，帮助孩子拓展全球升学与人生视野。',
        },
        {
          author: '踩点报告',
          productName: '2027贝多芬逝世200周年 欧洲奢华古典音乐之旅',
          content:
            '代表亲自前往维也纳金色大厅核实座位视野与动线，为2027年4月演出之旅做好万全准备。',
        },
        {
          author: '踩点报告',
          productName: '鹿儿岛温泉 & 北海道夏季美食疗愈之旅',
          content:
            '2月平均9.9°C的温暖“东方那不勒斯”鹿儿岛，悠闲体验活火山、温泉与地道美食。',
        },
        {
          author: '2026参团好评',
          productName: '2027高端长白山天池4日',
          content:
            '2026年成功举办3期！选择最易见到清澈天池的6~8月，无小费、无自费、无购物轻松成行。',
        },
      ],
    },
    community: {
      badge: 'GODANI LOUNGE',
      title: '旅友交流区 · 1对1 定制咨询',
      subtitle: '2027年新行程公告、踩点动态及家庭/团体定制咨询。',
    },
    faq: {
      title: '常见问题 (FAQ)',
      items: [
        {
          question: '与普通跟团旅行社最大的区别是什么？',
          answer:
            '普通旅行社将客人交由当地外包导游接待；高达尼旅行由策划代表从出发到返程全程亲自陪同，负责领队、讲解、VIP礼宾与健康照护。',
        },
        {
          question: '真的没有任何自费、小费和购物吗？',
          answer:
            '是的！出发前确认的价格即为最终价格，绝无强制自费项目、导游小费或购物店行程。',
        },
        {
          question: '担心体力或健康状况的旅客也能参加吗？',
          answer:
            '代表持有中医师资格，全程持续关注每位旅伴的状态与体能，以舒适安全的节奏安排行程。',
        },
        {
          question: '名校探访行程适合哪些孩子？',
          answer:
            '由前补习班院长代表亲自打造，旨在唤醒孩子的学习目标与自信心，带来态度的积极改变。',
        },
        {
          question: '取消与退款规则如何执行？',
          answer:
            '严格遵循韩国公正交易委员会国外旅行标准条款(第10021号)，并已投保首尔保证保险2.5亿韩元。',
        },
      ],
    },
    company: {
      companyName: '高达尼旅行 (Godani Tour)',
      ceoName: '宋敏宇',
      address: '韩国大邱广域市寿城区东大邱路95 108栋 B1 Agora 11号',
      hours: '09:00 ~ 18:00 (全年无休 · 代表直接咨询)',
    },
  },
  ja: {
    brand: {
      name: 'ゴダニツアー (GODANI TOUR)',
      slogan: '代表が直接同行します · 経験が違うプレミアム目的旅',
      category: '総合旅行業 · 代表直接添乗 · 3無プレミアム旅行',
      heroBadge: '63ヵ国踏破 · 600回+搭乗 · オプション/チップ/ショッピング 0円',
      heroTitle: 'ゴダニツアーは代表が一緒に旅立ちます。\n経験が違うプレミアム目的旅。',
      heroSubtitle:
        '63ヵ国・600回以上のフライト実績(2024・25年は年間130便以上)。企画・相談・添乗・ガイド・VIP儀典・中医師による健康ケアまで、外注一切なしで宋敏宇(ソン・ミヌ)代表が出発から帰国まで全日程同行します。',
      ctaText: '代表同行ツアーを見る',
      productSectionBadge: 'GODANI SIGNATURE LINEUP',
      productSectionTitle: '目的が明確なゴダニツアー代表プログラム',
      productSectionSubtitle:
        '5大目的テーマと2027年代表直接下見・添乗ツアー。オンライン予約または1:1相談でオーダーメイド日程を始められます。',
      navLabels: {
        products: 'ツアー一覧',
        usp: '3無・特長',
        about: '代表紹介',
        photoReviews: '現地ギャラリー',
        community: 'ラウンジ・相談',
      },
    },
    products: {
      'prod-gd-ivy': {
        badge: '少人数10名限定',
        categoryTag: '名門大・企業探訪',
        name: '韓国No.1 米東海岸アイビーリーグツアー 10日間 (IB League Tour)',
        summary: 'ハーバード・イェール・プリンストン・ペン・コロンビア+MIT 6校案内 · NY/DC/ボストン · シックスフラッグス',
        description:
          'アシアナ仁川-NY直行便＆ワシントンDC→ボストン国内線移動(長距離バス最小化)。ワールドチェーンホテル、全食事・入場料(フラッシュパス付)、中医師ケア＆漢方提供、毎日NTB英単語チャレンジ含む。少人数10名(保護者同伴可)。別途：個人費用・飲料・ESTA。',
      },
      'prod-gd1': {
        badge: '代表直接添乗',
        categoryTag: '名門大・企業探訪',
        name: '東京ドリームキャンプ 名門大探訪 5日間',
        summary: '東大・早稲田・慶應・東京科学大・上智大 5校キャンパスツアー + 1:1進路メンタリング',
        description:
          '小中高大学生向けのモチベーション向上プログラム。現地学生との交流や元塾長代表による1:1コーチングを実施します。(最終代金は個別見積 / 3無保証)',
      },
      'prod-gd2': {
        badge: 'AI・ビッグテック',
        categoryTag: '名門大・企業探訪',
        name: '中国AI・ビッグテック未来進路キャンプ 5日間',
        summary: 'アリババ本社 · ロボット企業Unitree · 浙江大工学部 + ディズニーランド',
        description:
          '10年後のAI・ロボット産業を現場で体感する特別進路キャンプ。代表直接添乗・3無ポリシー適用。',
      },
      'prod-gd3': {
        badge: '2027年春特別企画',
        categoryTag: 'クラシック・クルーズ',
        name: '2027 ベートーヴェン没後200周年 欧州名品クラシックツアー',
        summary: 'ウィーン楽友協会黄金ホール · 美術史美術館 · 元KBSアナウンサー姜成坤氏同行解説',
        description:
          '代表が直接下見した黄金ホールと世界的名演をクラシック専門家と共に鑑賞。初心者の方も大歓迎です。',
      },
      'prod-gd4': {
        badge: '2027年5月催行',
        categoryTag: 'クラシック・クルーズ',
        name: '北日本アドラ・メディテラニア号クルーズ 6日間',
        summary: '2027.5.12~17 · 函館＆青森寄港 · 代表全日程直接添乗',
        description:
          '異国情緒あふれる函館と歴史深い青森を一度のクルーズで満喫。出発から帰国まで代表が同行します。',
      },
      'prod-gd5': {
        badge: '3無プレミアム',
        categoryTag: '美食・温泉ヒーリング',
        name: '鹿児島温泉＆夏北海道 美食ヒーリングツアー',
        summary: '鹿児島温泉(2月) · 涼しい夏の北海道3泊4日(7月 釜山発)',
        description:
          '10回以上訪れた9ヵ国のローカル美食と中医師代表の体調ケアを組み合わせたスロートラベルです。',
      },
      'prod-gd6': {
        badge: '夏シグネチャー',
        categoryTag: '美食・温泉ヒーリング',
        name: '2027 プレミアム白頭山4日間＆シルクロード9日間',
        summary: '白頭山天池(6~8月) · 中央アジア3ヵ国(カザフ・キルギス・ウズベク)',
        description:
          '2026年3回成功開催に続き2027年募集開始！3無保証で、ご家族・団体貸切の個別手配も可能です。',
      },
      'prod-gd7': {
        badge: '中医師代表ケア',
        categoryTag: 'メディカル・ウェルネス',
        name: 'メディカル＆ビューティー · インド・コチン正統アーユルヴェーダVIP',
        summary: '中医師資格代表の全日程体調チェック · 厳選スパ＆正統アーユルヴェーダ',
        description:
          '深い休息とアンチエイジングを求めるVVIP向け。代表が直接視察した信頼できる施設のみ連携します。',
      },
      'prod-gd8': {
        badge: '100%貸切VIP',
        categoryTag: 'プライベート・個別',
        name: 'プライベートラグジュアリー＆K-Cultureエクスクルーシブ',
        summary: '1組限定の完全プライベート · VIP専用車 · 訪韓VIP向けK-カルチャー',
        description:
          'ご家族・企業CEO・ビジネスVIP向けに企画・儀典・ガイド・健康ケアを代表が100%直接担当します。',
      },
    },
    usp: {
      title: '一般旅行会社と違うゴダニツアー3つの基準',
      subtitle: '利益より責任を、オプションより本質を選びます。',
      items: [
        {
          title: 'ZERO 3無の約束 (オプション・チップ・買物 0円)',
          desc: '強制オプション0%、チップ0円、義務ショッピング0回。出発前に確定した金額が最終金額です。',
        },
        {
          title: '63ヵ国を旅した旅行専門家の企画・添乗、格別な体験を提供',
          desc: '63ヵ国・600便以上の飛行実績を持つ旅行専門家による直接企画と添乗、最適な移動動線に加え、パッケージ専用店ではない本場の厳選ローカルグルメで格別な体験を提供します。',
        },
        {
          title: '中医師の健康ケア＆元塾長の進路メンタリング',
          desc: '全日程きめ細かく健康を見守るウェルネスケアと、成長期のお子様へ米・日名門大ツアーを通じた力強い動機付けをともに提供します。',
        },
      ],
    },
    about: {
      badge: '創業ストーリー · 代表 宋敏宇',
      title: '「皆さんから聞かれ始めました。\n『代表、一緒に行ってくれませんか？』」',
      description:
        '63ヵ国・600回以上のフライト経験により、現場のどんな質問にも即問即答してきました。ゴダニツアーはお客様だけを送らず、代表本人が企画・相談・添乗・ガイド・VIP儀典・健康ケアの6役を直接遂行します(ソウル保証保険2.5億ウォン加入)。',
      stats: [
        { label: '踏破した国数', value: '63ヵ国' },
        { label: '累計フライト数', value: '600回+' },
        { label: '営業・企画保証保険', value: '2.5億ウォン' },
      ],
    },
    reviews: {
      title: '記録と変化で証明します',
      subtitle: '日付入りの現地旅行記と、参加されたご家族・お客様のリアルな声です。',
      items: [
        {
          author: '名門大探訪 参加保護者',
          tag: '1年後に連絡をくれた生徒',
          content:
            '旅から1年経っても子どもが自ら代表へ連絡するほど。単なる観光ではなく、価値観を広げる人生のメンターに出会えました。',
        },
        {
          author: 'ビジョン探訪 参加保護者',
          tag: '帰国後の子どもの変化',
          content:
            '帰国後の目の輝きと姿勢が変わりました。単なる「満足」を超えた「変化」を生む旅はゴダニツアーが初めてです。',
        },
        {
          author: '2026 白頭山・温泉参加者',
          tag: '3無の約束 · 代表直接添乗',
          content:
            '買い物やオプションの強要が一切なく、両親も心から楽しめました。代表が体調を気遣ってくださり大満足です。',
        },
      ],
    },
    photoReviews: {
      badge: 'FIELD GALLERY · 63ヵ国記録',
      title: '世界63ヵ国 現地ギャラリー＆体験記',
      subtitle: '机上の空論ではなく、代表が直接下見しお客様と歩いたリアルな記録です。',
      items: [
        {
          author: '現地記録',
          productName: '東京ドリームキャンプ 名門大探訪 5日間',
          content:
            '東大・早稲田・慶應・東京科学大・上智大の5校を訪れ、国内外の進路を比較しながら未来を描いた現場です。',
        },
        {
          author: '事前下見',
          productName: '2027 ベートーヴェン没後200周年 欧州名品クラシックツアー',
          content:
            'ウィーン楽友協会黄金ホールの座席視界と美術史美術館を代表が自ら確認し、2027年4月の最適動線を完成。',
        },
        {
          author: '事前下見',
          productName: '鹿児島温泉＆夏北海道 美食ヒーリングツアー',
          content:
            '2月平均9.9°Cの温暖な鹿児島で、活火山と温泉、厳選ローカル美食をゆったり堪能する癒やしの旅です。',
        },
        {
          author: '2026年参加者声',
          productName: '2027 プレミアム白頭山4日間',
          content:
            '2026年に3回成功開催！澄んだ天池を望める6~8月、3無の約束で快適に満喫できました。',
        },
      ],
    },
    community: {
      badge: 'GODANI LOUNGE',
      title: '旅行者ラウンジ · 1:1 個別見積相談',
      subtitle: '2027年最新ツアー募集、現地レポート、ご家族・団体貸切のご相談窓口です。',
    },
    faq: {
      title: 'よくある質問 (FAQ)',
      items: [
        {
          question: '一般のパッケージ旅行会社と一番違う点は何ですか？',
          answer:
            '一般社は現地ガイドへ外注しますが、ゴダニツアーは企画した代表が出発から帰国まで全日程同行し、添乗・ガイド・VIP儀典・健康ケアを直接担当します。',
        },
        {
          question: 'オプション・チップ・買い物は本当に0円ですか？',
          answer:
            'はい！出発前に確定した金額が最終金額です。強制オプション・チップ・義務ショッピングは一切ありません。',
        },
        {
          question: '体力や健康に不安がある方も参加できますか？',
          answer:
            '代表は中医師資格を保有しており、全日程を通じて体調とペースに配慮しながら安全にサポートいたします。',
        },
        {
          question: '名門大探訪ツアーはどのようなお子様に向いていますか？',
          answer:
            '元塾長の代表が将来へのビジョンと学ぶ目的を引き出すプログラムです。単なる観光ではなく自信と姿勢の変化を目指します。',
        },
        {
          question: 'キャンセル・返金規定はどうなりますか？',
          answer:
            '韓国公正取引委員会の海外旅行標準約款(第10021号)を遵守し、ソウル保証保険2.5億ウォンに加入しています。',
        },
      ],
    },
    company: {
      companyName: 'ゴダニ(Godani)ツアー',
      ceoName: '宋敏宇 (Minwoo Song)',
      address: '大韓民国 大邱広域市寿城区東大邱路95 108棟 B1 アゴラ11号',
      hours: '09:00 ~ 18:00 (年中無休 · 代表直接相談)',
    },
  },
};

export function getLocalizedStoreConfig(base: StoreConfig, lang: StoreLang): StoreConfig {
  if (lang === 'ko') return base;
  const loc = LOCALE_CONTENT[lang];

  return {
    ...base,
    brand: {
      ...base.brand,
      name: loc.brand.name,
      slogan: loc.brand.slogan,
      category: loc.brand.category,
      heroBadge: loc.brand.heroBadge,
      heroTitle: loc.brand.heroTitle,
      heroSubtitle: loc.brand.heroSubtitle,
      ctaText: loc.brand.ctaText,
      productSectionBadge: loc.brand.productSectionBadge,
      productSectionTitle: loc.brand.productSectionTitle,
      productSectionSubtitle: loc.brand.productSectionSubtitle,
      navLabels: {
        ...base.brand.navLabels,
        ...loc.brand.navLabels,
      },
    },
    products: base.products.map((prod) => {
      const t = loc.products[prod.id];
      return t
        ? {
            ...prod,
            badge: t.badge,
            categoryTag: t.categoryTag,
            name: t.name,
            summary: t.summary,
            description: t.description,
          }
        : prod;
    }),
    sections: {
      ...base.sections,
      usp: {
        ...base.sections.usp,
        title: loc.usp.title,
        subtitle: loc.usp.subtitle,
        items: base.sections.usp.items.map((item, idx) =>
          loc.usp.items[idx] ? { ...item, ...loc.usp.items[idx] } : item
        ),
      },
      about: {
        ...base.sections.about,
        badge: loc.about.badge,
        title: loc.about.title,
        description: loc.about.description,
        stats: base.sections.about.stats.map((st, idx) =>
          loc.about.stats[idx] ? loc.about.stats[idx] : st
        ),
      },
      reviews: {
        ...base.sections.reviews,
        title: loc.reviews.title,
        subtitle: loc.reviews.subtitle,
        items: base.sections.reviews.items.map((rev, idx) =>
          loc.reviews.items[idx] ? { ...rev, ...loc.reviews.items[idx] } : rev
        ),
      },
      photoReviews: base.sections.photoReviews
        ? {
            ...base.sections.photoReviews,
            badge: loc.photoReviews.badge,
            title: loc.photoReviews.title,
            subtitle: loc.photoReviews.subtitle,
            items: base.sections.photoReviews.items.map((pr, idx) =>
              loc.photoReviews.items[idx] ? { ...pr, ...loc.photoReviews.items[idx] } : pr
            ),
          }
        : undefined,
      community: base.sections.community
        ? {
            ...base.sections.community,
            badge: loc.community.badge,
            title: loc.community.title,
            subtitle: loc.community.subtitle,
          }
        : undefined,
      faq: {
        ...base.sections.faq,
        title: loc.faq.title,
        items: base.sections.faq.items.map((f, idx) =>
          loc.faq.items[idx] ? { ...f, ...loc.faq.items[idx] } : f
        ),
      },
    },
    company: {
      ...base.company,
      companyName: loc.company.companyName,
      ceoName: loc.company.ceoName,
      address: loc.company.address,
      hours: loc.company.hours,
    },
  };
}
