export type ErrorCategory = '4xx' | '5xx';

export interface ErrorPageSpec {
  code: number;
  englishName: string;
  category: ErrorCategory;
  persianTitle: string;
  slogan: string;
  description: string;
  primaryCtaLabel: string;
  secondaryAction: 'back' | 'reload' | 'home';
  sampleUri: string;
}

export const ERROR_PAGES: ErrorPageSpec[] = [
  {
    code: 400,
    englishName: 'Bad Request',
    category: '4xx',
    persianTitle: 'درخواست نامعتبر',
    slogan: 'انگار حرف هم رو درست نفهمیدیم!',
    description:
      'درخواستی که مرورگر شما ارسال کرده ساختار درستی ندارد و سرور نتوانست آن را پردازش کند. آدرس صفحه را یک‌بار بررسی کنید یا دوباره تلاش کنید.',
    primaryCtaLabel: 'بازگشت به صفحه اصلی',
    secondaryAction: 'back',
    sampleUri: '/search?q=%invalid_syntax%%',
  },
  {
    code: 401,
    englishName: 'Authorization Required',
    category: '4xx',
    persianTitle: 'نیاز به احراز هویت',
    slogan: 'رمز شب یادت نره؛ بدون کارت شناسایی راه نمی‌دیم!',
    description:
      'برای مشاهده این بخش ابتدا باید وارد حساب کاربری خود شوید یا نام کاربری و رمز عبور معتبر وارد کنید.',
    primaryCtaLabel: 'بازگشت به صفحه اصلی',
    secondaryAction: 'back',
    sampleUri: '/account/private-dashboard',
  },
  {
    code: 402,
    englishName: 'Payment Required',
    category: '4xx',
    persianTitle: 'نیاز به پرداخت یا اشتراک',
    slogan: 'اول حساب‌کتاب، بعد ادامه مسیر!',
    description:
      'دسترسی به این محتوا یا سرویس نیازمند فعال‌سازی اشتراک یا تکمیل فرایند پرداخت است. وضعیت حساب خود را بررسی کنید.',
    primaryCtaLabel: 'بازگشت به صفحه اصلی',
    secondaryAction: 'back',
    sampleUri: '/pro/billing/unlock',
  },
  {
    code: 403,
    englishName: 'Forbidden',
    category: '4xx',
    persianTitle: 'دسترسی غیرمجاز',
    slogan: 'ورود متفرقه ممنوع؛ اینجا منطقه حفاظت‌شده است!',
    description:
      'شما مجوز لازم برای مشاهده این صفحه یا پوشه را ندارید. اگر مطمئن هستید که باید دسترسی داشته باشید، با پشتیبانی سایت تماس بگیرید.',
    primaryCtaLabel: 'بازگشت به صفحه اصلی',
    secondaryAction: 'back',
    sampleUri: '/admin/config/',
  },
  {
    code: 404,
    englishName: 'Not Found',
    category: '4xx',
    persianTitle: 'صفحه پیدا نشد',
    slogan: 'گشتیم نبود، نگرد نیست؛ این صفحه آب شده و رفته توی زمین!',
    description:
      'صفحه‌ای که دنبال آن بودید ممکن است حذف شده، تغییر نام داده یا آدرس آن اشتباه وارد شده باشد. از صفحه اصلی دوباره مسیر خود را پیدا کنید.',
    primaryCtaLabel: 'بازگشت به صفحه اصلی',
    secondaryAction: 'back',
    sampleUri: '/blog/missing-article-404',
  },
  {
    code: 405,
    englishName: 'Method Not Allowed',
    category: '4xx',
    persianTitle: 'روش درخواست مجاز نیست',
    slogan: 'در رو درست اومدی، ولی با کلید اشتباهی اومدی!',
    description:
      'آدرس مورد نظر وجود دارد، اما متد HTTP ارسال‌شده برای این مسیر پشتیبانی نمی‌شود. لطفاً از طریق لینک‌ها و فرم‌های خود سایت اقدام کنید.',
    primaryCtaLabel: 'بازگشت به صفحه اصلی',
    secondaryAction: 'back',
    sampleUri: '/api/v1/profile',
  },
  {
    code: 406,
    englishName: 'Not Acceptable',
    category: '4xx',
    persianTitle: 'قالب درخواست قابل پذیرش نیست',
    slogan: 'سلیقه‌هامون این‌بار به هم نخورد!',
    description:
      'سرور نتوانست پاسخی مطابق با فرمت، زبان یا نوع محتوای درخواستی مرورگر شما تولید کند. تنظیمات مرورگر یا آدرس درخواست را بررسی کنید.',
    primaryCtaLabel: 'بازگشت به صفحه اصلی',
    secondaryAction: 'back',
    sampleUri: '/export/report.xml',
  },
  {
    code: 407,
    englishName: 'Proxy Authentication Required',
    category: '4xx',
    persianTitle: 'نیاز به احراز هویت پراکسی',
    slogan: 'پراکسی وسط راه جلوی در رو گرفته!',
    description:
      'برای عبور از سرور پراکسی شبکه خود، ابتدا باید اطلاعات احراز هویت پراکسی را تایید کنید یا اتصال شبکه را بررسی نمایید.',
    primaryCtaLabel: 'تلاش مجدد',
    secondaryAction: 'reload',
    sampleUri: '/gateway/connect',
  },
  {
    code: 408,
    englishName: 'Request Timeout',
    category: '4xx',
    persianTitle: 'پایان زمان انتظار درخواست',
    slogan: 'چقدر معطلت کردیم؟ صبر سرور لبریز شد!',
    description:
      'ارسال درخواست از سمت شما بیش از حد مجاز طول کشید و سرور اتصال را بست. اتصال اینترنت خود را بررسی کنید و یک‌بار دیگر امتحان کنید.',
    primaryCtaLabel: 'تلاش مجدد',
    secondaryAction: 'reload',
    sampleUri: '/upload/session',
  },
  {
    code: 409,
    englishName: 'Conflict',
    category: '4xx',
    persianTitle: 'تداخل در درخواست',
    slogan: 'دو تا درخواست هم‌زمان شاخ به شاخ شدند!',
    description:
      'درخواست شما با وضعیت فعلی اطلاعات روی سرور تداخل دارد؛ ممکن است همین بخش هم‌زمان تغییر کرده باشد. صفحه را تازه‌سازی کنید و دوباره تلاش کنید.',
    primaryCtaLabel: 'تلاش مجدد',
    secondaryAction: 'reload',
    sampleUri: '/orders/checkout/sync',
  },
  {
    code: 410,
    englishName: 'Gone',
    category: '4xx',
    persianTitle: 'صفحه برای همیشه حذف شده',
    slogan: 'رفت که رفت؛ بار و بندیلش رو بست و دیگه برنمی‌گرده!',
    description:
      'این صفحه یا فایل به صورت دائمی از سرور حذف شده است و آدرس جایگزینی برای آن ثبت نشده. می‌توانید محتوای جدیدتر را از صفحه اصلی ببینید.',
    primaryCtaLabel: 'بازگشت به صفحه اصلی',
    secondaryAction: 'home',
    sampleUri: '/archive/2021-campaign',
  },
  {
    code: 411,
    englishName: 'Length Required',
    category: '4xx',
    persianTitle: 'تعیین اندازه محتوا الزامی است',
    slogan: 'بسته رو آوردی ولی وزنش رو روش ننوشتی!',
    description:
      'سرور برای پذیرش این درخواست به هدر Content-Length نیاز دارد. اگر از ابزار یا برنامه خاصی استفاده می‌کنید، اندازه بدنه درخواست را مشخص کنید.',
    primaryCtaLabel: 'بازگشت به صفحه اصلی',
    secondaryAction: 'back',
    sampleUri: '/submit/data-stream',
  },
  {
    code: 412,
    englishName: 'Precondition Failed',
    category: '4xx',
    persianTitle: 'پیش‌شرط درخواست برقرار نیست',
    slogan: 'شرط و شروط اول کار جور درنیومد!',
    description:
      'یک یا چند پیش‌شرط موجود در هدرهای درخواست شما با وضعیت فعلی سرور مطابقت نداشت. صفحه را بارگذاری مجدد کرده و دوباره اقدام کنید.',
    primaryCtaLabel: 'تلاش مجدد',
    secondaryAction: 'reload',
    sampleUri: '/docs/revision/42',
  },
  {
    code: 413,
    englishName: 'Request Entity Too Large',
    category: '4xx',
    persianTitle: 'حجم درخواست بیش از حد مجاز است',
    slogan: 'این بار برای شونه‌های سرور خیلی سنگینه!',
    description:
      'حجم فایل یا اطلاعاتی که ارسال کرده‌اید از سقف مجاز سرور بیشتر است. لطفاً حجم فایل را کاهش دهید یا آن را در بخش‌های کوچک‌تر ارسال کنید.',
    primaryCtaLabel: 'بازگشت به صفحه قبل',
    secondaryAction: 'back',
    sampleUri: '/media/upload-video',
  },
  {
    code: 414,
    englishName: 'Request URI Too Large',
    category: '4xx',
    persianTitle: 'آدرس اینترنتی بیش از حد طولانی است',
    slogan: 'این آدرس انقدر بلنده که تهش پیدا نیست!',
    description:
      'طول نشانی URL درخواستی بیشتر از حدی است که سرور بتواند آن را تفسیر کند. پارامترهای اضافی آدرس را کم کنید یا به صفحه اصلی برگردید.',
    primaryCtaLabel: 'بازگشت به صفحه اصلی',
    secondaryAction: 'home',
    sampleUri: '/filter?params=very_long_query_string...',
  },
  {
    code: 415,
    englishName: 'Unsupported Media Type',
    category: '4xx',
    persianTitle: 'فرمت فایل یا رسانه پشتیبانی نمی‌شود',
    slogan: 'این یکی زبانش با زبان ما فرق داره!',
    description:
      'نوع فایل یا قالب داده ارسال‌شده (Media Type) برای سرور قابل قبول نیست. لطفاً فایل را با یکی از فرمت‌های مجاز دوباره ارسال کنید.',
    primaryCtaLabel: 'بازگشت به صفحه قبل',
    secondaryAction: 'back',
    sampleUri: '/attachments/import',
  },
  {
    code: 416,
    englishName: 'Request Range Not Satisfiable',
    category: '4xx',
    persianTitle: 'بازه درخواستی فایل نامعتبر است',
    slogan: 'از کتاب صد صفحه‌ای، صفحه دویستم رو خواستی!',
    description:
      'بازه بایتی که مرورگر یا دانلود منیجر از این فایل درخواست کرده خارج از اندازه واقعی فایل است. دانلود را از ابتدا شروع کنید.',
    primaryCtaLabel: 'تلاش مجدد',
    secondaryAction: 'reload',
    sampleUri: '/downloads/bundle.zip',
  },
  {
    code: 417,
    englishName: 'Expectation Failed',
    category: '4xx',
    persianTitle: 'انتظار درخواست برآورده نشد',
    slogan: 'توقع درخواستت از توان این مرحله بیشتر بود!',
    description:
      'سرور نتوانست شرط تعیین‌شده در هدر Expect درخواست شما را برآورده کند. درخواست را بدون هدرهای سفارشی دوباره ارسال کنید.',
    primaryCtaLabel: 'بازگشت به صفحه اصلی',
    secondaryAction: 'back',
    sampleUri: '/api/upload/expect',
  },
  {
    code: 422,
    englishName: 'Unprocessable Entity',
    category: '4xx',
    persianTitle: 'اطلاعات قابل پردازش نیست',
    slogan: 'فرم رو خوندم ولی بعضی فیلدهاش با عقل جور درنمیاد!',
    description:
      'ساختار درخواست درست بود، اما برخی مقادیر یا داده‌های ارسالی اعتبارسنجی سرور را رد کردند. اطلاعات واردشده را بازبینی کنید.',
    primaryCtaLabel: 'بازگشت به صفحه قبل',
    secondaryAction: 'back',
    sampleUri: '/forms/register',
  },
  {
    code: 423,
    englishName: 'Locked',
    category: '4xx',
    persianTitle: 'منبع مورد نظر قفل شده است',
    slogan: 'قفل کتابی زدیم روش؛ فعلاً دست نزن!',
    description:
      'فایل یا صفحه‌ای که قصد دسترسی به آن را دارید موقتاً قفل شده است تا از تداخل تغییرات جلوگیری شود. چند لحظه بعد دوباره امتحان کنید.',
    primaryCtaLabel: 'تلاش مجدد',
    secondaryAction: 'reload',
    sampleUri: '/workspace/document/lock',
  },
  {
    code: 424,
    englishName: 'Failed Dependency',
    category: '4xx',
    persianTitle: 'وابستگی قبلی ناموفق بود',
    slogan: 'چون کار قبلی لنگ موند، این یکی هم جلو نرفت!',
    description:
      'انجام این درخواست به موفقیت یک عملیات پیش‌نیاز وابسته بود که با خطا متوقف شده است. ابتدا مرحله قبلی را بررسی و تکمیل کنید.',
    primaryCtaLabel: 'بازگشت به صفحه قبل',
    secondaryAction: 'back',
    sampleUri: '/workflow/step-2',
  },
  {
    code: 500,
    englishName: 'Internal Server Error',
    category: '5xx',
    persianTitle: 'خطای داخلی سرور',
    slogan: 'تقصیر شما نیست؛ سرورمون یه لحظه سرش گیج رفت!',
    description:
      'مشکل غیرمنتظره‌ای در سمت سرور رخ داده است و امکان نمایش صفحه وجود ندارد. چند لحظه صبر کنید و صفحه را دوباره بارگذاری نمایید.',
    primaryCtaLabel: 'تلاش مجدد',
    secondaryAction: 'reload',
    sampleUri: '/dashboard/analytics',
  },
  {
    code: 501,
    englishName: 'Not Implemented',
    category: '5xx',
    persianTitle: 'قابلیت پیاده‌سازی نشده است',
    slogan: 'این یکی هنوز توی منوی سرور اضافه نشده!',
    description:
      'سرور هنوز از متد یا قابلیتی که برای پاسخ به این درخواست لازم است پشتیبانی نمی‌کند. لطفاً از صفحه اصلی به سایر بخش‌ها بروید.',
    primaryCtaLabel: 'بازگشت به صفحه اصلی',
    secondaryAction: 'home',
    sampleUri: '/beta/experimental-action',
  },
  {
    code: 502,
    englishName: 'Bad Gateway',
    category: '5xx',
    persianTitle: 'دروازه ارتباطی نامعتبر',
    slogan: 'پیک سرور جواب درستی از انبار نیاورد!',
    description:
      'سرور میانی هنگام ارتباط با سرور اصلی پاسخ نامعتبری دریافت کرد. این اختلال معمولاً موقتی است؛ چند ثانیه دیگر صفحه را رفرش کنید.',
    primaryCtaLabel: 'تلاش مجدد',
    secondaryAction: 'reload',
    sampleUri: '/shop/cart',
  },
  {
    code: 503,
    englishName: 'Service Unavailable',
    category: '5xx',
    persianTitle: 'سرویس موقتاً در دسترس نیست',
    slogan: 'یه نفس تازه می‌کنیم و خیلی زود برمی‌گردیم!',
    description:
      'سایت به دلیل شلوغی موقت یا به‌روزرسانی فنی چند دقیقه‌ای در دسترس نیست. لطفاً کمی بعد دوباره سر بزنید.',
    primaryCtaLabel: 'تلاش مجدد',
    secondaryAction: 'reload',
    sampleUri: '/',
  },
  {
    code: 504,
    englishName: 'Gateway Timeout',
    category: '5xx',
    persianTitle: 'پایان زمان پاسخ دروازه',
    slogan: 'خیلی منتظر جواب سرور بالادستی موندیم، اما خبری نشد!',
    description:
      'ارتباط بین سرورهای ما بیش از زمان استاندارد طول کشید و پاسخ به موقع نرسید. چند لحظه دیگر مجدداً صفحه را بارگذاری کنید.',
    primaryCtaLabel: 'تلاش مجدد',
    secondaryAction: 'reload',
    sampleUri: '/reports/generate-yearly',
  },
  {
    code: 505,
    englishName: 'HTTP Version Not Supported',
    category: '5xx',
    persianTitle: 'نسخه پروتکل HTTP پشتیبانی نمی‌شود',
    slogan: 'با این نسخه قدیمی یا ناشناخته نمی‌تونیم گپ بزنیم!',
    description:
      'نسخه پروتکل HTTP استفاده‌شده در درخواست مرورگر شما توسط این سرور پشتیبانی نمی‌شود. مرورگر خود را به‌روزرسانی کرده و دوباره امتحان کنید.',
    primaryCtaLabel: 'بازگشت به صفحه اصلی',
    secondaryAction: 'home',
    sampleUri: '/legacy/endpoint',
  },
  {
    code: 506,
    englishName: 'Variant Also Negotiates',
    category: '5xx',
    persianTitle: 'تداخل در تنظیمات داخلی سرور',
    slogan: 'سرور افتاد توی دور باطل انتخاب نسخه!',
    description:
      'یک خطای پیکربندی در انتخاب نسخه مناسب محتوا روی سرور رخ داده است. در صورت تکرار، موضوع را به مدیر سایت اطلاع دهید.',
    primaryCtaLabel: 'بازگشت به صفحه اصلی',
    secondaryAction: 'home',
    sampleUri: '/content/localized-view',
  },
  {
    code: 507,
    englishName: 'Insufficient Storage',
    category: '5xx',
    persianTitle: 'فضای ذخیره‌سازی سرور کافی نیست',
    slogan: 'انبار سرور پر شده و دیگه جای سوزن انداختن نیست!',
    description:
      'فضای دیسک سرور برای ذخیره یا تکمیل درخواست شما کافی نیست. لطفاً کمی بعد تلاش کنید یا به مدیر سایت اطلاع دهید.',
    primaryCtaLabel: 'بازگشت به صفحه اصلی',
    secondaryAction: 'home',
    sampleUri: '/files/save',
  },
  {
    code: 510,
    englishName: 'Not Extended',
    category: '5xx',
    persianTitle: 'نیاز به افزونه‌های بیشتر در درخواست',
    slogan: 'یه تیکه از پازل درخواستت کمه تا سرور قبولش کنه!',
    description:
      'برای تکمیل این درخواست، وجود افزونه‌ها یا سیاست‌های تکمیلی بیشتری در درخواست الزامی است. از مسیر عادی سایت دوباره اقدام کنید.',
    primaryCtaLabel: 'بازگشت به صفحه اصلی',
    secondaryAction: 'home',
    sampleUri: '/services/extended-api',
  },
];

export const SSI_VARIABLES = [
  {
    key: 'REDIRECT_STATUS' as const,
    tag: '<!--#echo var="REDIRECT_STATUS" -->',
    label: 'کد وضعیت خطا',
    englishLabel: 'REDIRECT_STATUS',
    description: 'کد واقعی خطای برگشتی از وب‌سرور',
  },
  {
    key: 'HTTP_HOST' as const,
    tag: '<!--#echo var="HTTP_HOST" -->',
    label: 'دامنه سایت',
    englishLabel: 'HTTP_HOST',
    description: 'نام دامنه فعلی شما در سی‌پنل',
  },
  {
    key: 'REQUEST_URI' as const,
    tag: '<!--#echo var="REQUEST_URI" -->',
    label: 'مسیر درخواستی',
    englishLabel: 'REQUEST_URI',
    description: 'آدرس دقیق صفحه‌ای که خطا داده',
  },
  {
    key: 'REMOTE_ADDR' as const,
    tag: '<!--#echo var="REMOTE_ADDR" -->',
    label: 'آی‌پی بازدیدکننده',
    englishLabel: 'REMOTE_ADDR',
    description: 'نشانی IP کاربر برای عیب‌یابی پشتیبانی',
  },
  {
    key: 'HTTP_REFERER' as const,
    tag: '<!--#echo var="HTTP_REFERER" -->',
    label: 'صفحه ارجاع‌دهنده',
    englishLabel: 'HTTP_REFERER',
    description: 'صفحه‌ای که کاربر از آن به اینجا رسیده',
  },
  {
    key: 'HTTP_USER_AGENT' as const,
    tag: '<!--#echo var="HTTP_USER_AGENT" -->',
    label: 'مشخصات مرورگر',
    englishLabel: 'HTTP_USER_AGENT',
    description: 'نام و نسخه مرورگر و سیستم‌عامل کاربر',
  },
] as const;

export type SsiVariableKey = (typeof SSI_VARIABLES)[number]['key'];

export type PalettePresetId = 'sunset-plum' | 'coral-dusk' | 'midnight-violet';

export interface PalettePreset {
  id: PalettePresetId;
  name: string;
  subtitle: string;
  swatches: [string, string, string, string];
  skyTop: string;
  skyUpperMid: string;
  skyLowerMid: string;
  skyHorizon: string;
  cloudBack: string;
  cloudMid: string;
  skylineFarTop: string;
  skylineFarBottom: string;
  skylineNearTop: string;
  skylineNearBottom: string;
  foliage: string;
  groundBase: string;
  accentPrimary: string;
  accentHover: string;
  headingColor: string;
  sloganColor: string;
  bodyColor: string;
  cardBg: string;
  cardBorder: string;
  cardText: string;
  cardMuted: string;
}

export const PALETTE_PRESETS: Record<PalettePresetId, PalettePreset> = {
  'sunset-plum': {
    id: 'sunset-plum',
    name: 'غروب بنفش (طرح مرجع)',
    subtitle: 'دقیقاً مطابق عکس ارسالی شما',
    swatches: ['#FDFBE8', '#F5B5C0', '#7164A4', '#6E247C'],
    skyTop: '#FDFBE8',
    skyUpperMid: '#FBE5D4',
    skyLowerMid: '#F5B5C0',
    skyHorizon: '#D595B9',
    cloudBack: '#C38BBC',
    cloudMid: '#A674AF',
    skylineFarTop: '#8C75B4',
    skylineFarBottom: '#5B4B8A',
    skylineNearTop: '#6A5B9B',
    skylineNearBottom: '#3B2C68',
    foliage: '#24163D',
    groundBase: '#190E2E',
    accentPrimary: '#6E247C',
    accentHover: '#581B64',
    headingColor: '#6E247C',
    sloganColor: '#4A1D57',
    bodyColor: '#5B3468',
    cardBg: 'rgba(28, 16, 51, 0.78)',
    cardBorder: 'rgba(213, 149, 185, 0.28)',
    cardText: '#F8EEF9',
    cardMuted: '#D6BEDB',
  },
  'coral-dusk': {
    id: 'coral-dusk',
    name: 'شفق مرجانی',
    subtitle: 'گرم‌تر با طیف هلویی و ارغوانی',
    swatches: ['#FFF7EB', '#F9B49B', '#7B548B', '#8E285E'],
    skyTop: '#FFF7EB',
    skyUpperMid: '#FDE0C7',
    skyLowerMid: '#F8AE9B',
    skyHorizon: '#CE7E9E',
    cloudBack: '#BC759C',
    cloudMid: '#9B5C8E',
    skylineFarTop: '#87578D',
    skylineFarBottom: '#57366E',
    skylineNearTop: '#6B437B',
    skylineNearBottom: '#392051',
    foliage: '#241235',
    groundBase: '#180B24',
    accentPrimary: '#8E285E',
    accentHover: '#741E4C',
    headingColor: '#8E285E',
    sloganColor: '#5A1C3E',
    bodyColor: '#6A2F4F',
    cardBg: 'rgba(30, 14, 44, 0.8)',
    cardBorder: 'rgba(248, 174, 155, 0.28)',
    cardText: '#FFF3F0',
    cardMuted: '#E4C1C8',
  },
  'midnight-violet': {
    id: 'midnight-violet',
    name: 'گرگ‌ومیش نیلی',
    subtitle: 'خنک‌تر با افق یاسی و سرمه‌ای',
    swatches: ['#F4F6FC', '#C8C2E8', '#515A99', '#4A2B82'],
    skyTop: '#F4F6FC',
    skyUpperMid: '#E3E2F5',
    skyLowerMid: '#C5BAE5',
    skyHorizon: '#988BC9',
    cloudBack: '#8D82C1',
    cloudMid: '#7368AD',
    skylineFarTop: '#6462A5',
    skylineFarBottom: '#3D3E78',
    skylineNearTop: '#4C4E8E',
    skylineNearBottom: '#292858',
    foliage: '#1A183B',
    groundBase: '#110F2A',
    accentPrimary: '#4A2B82',
    accentHover: '#3A2069',
    headingColor: '#4A2B82',
    sloganColor: '#311D5C',
    bodyColor: '#45346E',
    cardBg: 'rgba(20, 18, 46, 0.82)',
    cardBorder: 'rgba(197, 186, 229, 0.28)',
    cardText: '#F1F2FA',
    cardMuted: '#C5C6E3',
  },
};

export interface StudioConfig {
  siteName: string;
  homeUrl: string;
  supportEmail: string;
  palette: PalettePresetId;
  includeGoogleFont: boolean;
  showTechnicalPanel: boolean;
  showEnglishSubtitle: boolean;
  enabledSsi: Record<SsiVariableKey, boolean>;
}

export interface PageCopyOverride {
  persianTitle?: string;
  slogan?: string;
  description?: string;
  primaryCtaLabel?: string;
}

export const DEFAULT_STUDIO_CONFIG: StudioConfig = {
  siteName: '',
  homeUrl: '/',
  supportEmail: '',
  palette: 'sunset-plum',
  includeGoogleFont: true,
  showTechnicalPanel: true,
  showEnglishSubtitle: true,
  enabledSsi: {
    REDIRECT_STATUS: true,
    HTTP_HOST: true,
    REQUEST_URI: true,
    REMOTE_ADDR: true,
    HTTP_REFERER: true,
    HTTP_USER_AGENT: true,
  },
};
