export const az = {
  brand: {
    name: 'ReviewLab',
    tagline:
      'Kodunu təqdim et — rubrik əsaslı, səbəbli kod review al. Interview-a Azərbaycan dilində hazırlaş.',
    shortDescription: 'Kod review və texniki interview hazırlıq platforması',
  },
  nav: {
    panel: 'Panel',
    oyren: 'Öyrən',
    mesq: 'Məşq',
    ozKod: 'Öz kodum',
    interview: 'Interview',
    proqres: 'Proqres',
    ayarlar: 'Ayarlar',
    openMenu: 'Menyunu aç',
    closeMenu: 'Menyunu bağla',
    collapseSidebar: 'Yan paneli yığ',
    expandSidebar: 'Yan paneli aç',
  },
  topbar: {
    activeTrack: 'Aktiv istiqamət',
    themeLabel: 'Görünüş rejimi',
    themeDark: 'Tünd',
    themeLight: 'İşıqlı',
    signIn: 'Daxil ol',
    signOut: 'Çıxış',
    guest: 'Qonaq sessiyası',
    demoUser: 'Demo istifadəçi',
  },
  common: {
    comingSoon: 'Tezliklə',
    comingSoonDescription:
      'Bu bölmə növbəti mərhələdə aktiv ediləcək. Naviqasiya və API müqaviləsi artıq hazırdır.',
    loading: 'Yüklənir...',
    emptyTitle: 'Məlumat tapılmadı',
    emptyDescription: 'Hazırda göstəriləcək heç bir qeyd yoxdur.',
    errorTitle: 'Xəta baş verdi',
    errorDescription: 'Məlumatlar yüklənərkən gözlənilməz xəta yarandı.',
    retry: 'Yenidən cəhd et',
    back: 'Geri qayıt',
    continue: 'Davam et',
    next: 'Növbəti',
    start: 'Başla',
    close: 'Bağla',
    minutesSuffix: 'dəqiqə',
    scoreLabel: 'bal',
    betaBadge: 'MVP',
    openPanel: 'Panelə keç',
  },
  taskKinds: {
    mcq: 'Test sualı',
    fill_blank: 'Boşluğu doldur',
    code_review: 'Kod review',
    fix_code: 'Kodu düzəlt',
    own_code_review: 'Öz kodun',
  },
  topicState: {
    locked: 'Bağlıdır',
    available: 'Açıqdır',
    practiced: 'Məşq edilir',
    mastered: 'Mənimsənilib',
  },
  pathKinds: {
    continue: 'Davam et',
    gap: 'Boşluq',
    review: 'Təkrar',
  },
  evaluationStatus: {
    pending: 'Gözləmədə',
    ready: 'Hazırdır',
    needs_review: 'Əlavə baxış tələb edir',
    failed: 'Uğursuz oldu',
  },
  auth: {
    nameLabel: 'Ad',
    namePlaceholder: 'Əli Məmmədov',
    emailLabel: 'E-poçt',
    emailPlaceholder: 'ad@numune.az',
    passwordLabel: 'Parol',
    passwordPlaceholder: '••••••••',
    showPassword: 'Parolu göstər',
    hidePassword: 'Parolu gizlət',
    loginSubmit: 'Daxil ol',
    registerSubmit: 'Hesab yarat',
    googleCta: 'Google ilə davam et',
    googleUnavailable: 'Bu üsul hazırda əlçatan deyil',
    noAccount: 'Hesabın yoxdur?',
    hasAccount: 'Artıq hesabın var?',
    goToRegister: 'Qeydiyyatdan keç',
    goToLogin: 'Daxil ol',
    dividerOr: 'və ya',
    asideTitle: 'Rubrik əsaslı, səbəbli kod review',
    asideDescription:
      'ReviewLab kodunu sətir-sətir yoxlayır, hər balı konkret səbəblə əsaslandırır və texniki interview prosesinə Azərbaycan dilində hazırlaşdırır.',
    asidePoints: [
      'Kodunu təqdim et və 4 əsas meyar üzrə aydın rəy al.',
      'Zəif mövzularını real cəhdlər və inam göstəricisi ilə izlə.',
      'Vaxt məhdudiyyətli interview simulyasiyası ilə özünü sına.',
    ],
    validation: {
      nameRequired: 'Ad tələb olunur',
      emailRequired: 'E-poçt tələb olunur',
      emailInvalid: 'Düzgün e-poçt ünvanı daxil et',
      passwordRequired: 'Parol tələb olunur',
      passwordMin: 'Parol ən azı 6 simvoldan ibarət olmalıdır',
    },
  },
  onboarding: {
    stepLabel: 'Addım',
    step1Title: 'Hansı istiqamətdə irəliləmək istəyirsən?',
    step1Subtitle:
      'Əsas texniki istiqaməti seç. Digər sahələr növbəti mərhələlərdə açılacaq.',
    step2Title: 'Səviyyəni təxmin edək',
    step2Subtitle:
      '3 qısa suala cavab ver — mövzular üzrə ilkin təxmin hazırlayaq.',
    questionLabel: 'Sual',
    estimateHeading: 'Mövzular üzrə ilkin təxmin',
    estimateHint: 'Bu təxmindir, istəsən dəyiş:',
    presets: {
      beginner: 'Başlanğıc',
      intermediate: 'Orta',
      advanced: 'İrəli',
      challenge: 'Məni çətinlə sına',
    },
    step3Title: 'Məqsədin nədir?',
    step3Subtitle: 'Hazırlıq məqsədini seç.',
    step3Note: 'Bu yalnız tövsiyə sırasını dəyişir.',
    goals: {
      interviewTitle: 'Interview-a hazırlaşıram',
      interviewDescription:
        'Vaxt məhdudiyyətli simulyasiyalar, kod review və praktiki düzəlişlər önə çəkilir.',
      generalTitle: 'Ümumi təkmilləşmə',
      generalDescription:
        'Mövzu materialları və təməl mühəndislik vərdişləri ardıcıl şəkildə gücləndirilir.',
    },
    topicBars: {
      nullSafety: 'Null təhlükəsizliyi',
      asyncAwait: 'async/await',
      oop: 'OOP və DI',
      collections: 'Kolleksiyalar və LINQ',
    },
    questions: [
      {
        id: 'onb-q1',
        prompt:
          'Asinxron metodun içindən `.Result` çağırmaq ASP.NET Core servisində nəyə səbəb ola bilər?',
        options: [
          {
            id: 'a',
            text: 'Thread pool tükənməsi və ya deadlock riski yaradır',
            correct: true,
          },
          {
            id: 'b',
            text: 'Yaddaş istifadəsini avtomatik azaldır',
            correct: false,
          },
          {
            id: 'c',
            text: 'Sorğunu paralel iki thread-də icra edir',
            correct: false,
          },
        ],
      },
      {
        id: 'onb-q2',
        prompt:
          'Entity Framework Core-da `ToListAsync()` etdikdən sonra `.Where(...)` yazmağın təsiri nədir?',
        options: [
          {
            id: 'a',
            text: 'Filtrasiya SQL-də yox, tətbiq yaddaşında aparılır',
            correct: true,
          },
          {
            id: 'b',
            text: 'Sorğu bazada indeks yaradır',
            correct: false,
          },
          {
            id: 'c',
            text: 'Heç bir fərqi yoxdur, SQL eyni qalır',
            correct: false,
          },
        ],
      },
      {
        id: 'onb-q3',
        prompt:
          'Singleton kimi qeydiyyatda olan servis konstruktorunda Scoped `DbContext` qəbul edərsə nə baş verir?',
        options: [
          {
            id: 'a',
            text: 'Captive Dependency yaranır və kontekst ömrü pozulur',
            correct: true,
          },
          {
            id: 'b',
            text: 'Hər sorğuda avtomatik yeni Singleton yaradılır',
            correct: false,
          },
          {
            id: 'c',
            text: 'DI konteyneri onu avtomatik Transient edir',
            correct: false,
          },
        ],
      },
    ],
  },
  panel: {
    continueTitle: 'Davam et',
    continueCta: 'Davam et',
    firstTaskReady: 'İlk tapşırığın hazırdır',
    firstTaskDescription:
      'İlk kod review və ya nəzəri tapşırıqdan başlayaraq bacarıq xəritəni qur.',
    startFirstTask: 'Tapşırığa başla',
    metrics: {
      completedTasks: 'Tamamlanmış tapşırıq',
      averageScore: 'Orta bal (%)',
      masteredTopics: 'Mənimsənilmiş mövzu',
    },
    weakTopics: {
      title: 'Zəif mövzular',
      empty: 'Hələ kifayət qədər məlumat yoxdur',
      practiceLink: 'Məşq et',
      estimatedBadge: 'təxmini',
      questionsSuffix: 'sual',
    },
    weeklyActivity: {
      title: 'Həftəlik aktivlik',
      empty: 'Bu həftə hələ aktivlik qeydə alınmayıb',
      tasksSuffix: 'tapşırıq',
      dayLabels: ['B.e', 'Ç.a', 'Ç', 'C.a', 'C', 'Ş', 'B'],
    },
    nextStep: {
      title: 'Növbəti addım',
      openTopic: 'Mövzunu aç',
      empty: 'Hal-hazırda bütün açıq mövzular üzrə təməl addımlar hazırdır.',
    },
  },
  pages: {
    marketing: {
      title: 'ReviewLab — Kod review və texniki interview platforması',
      subtitle:
        'Kodunu təqdim et — rubrik əsaslı, səbəbli kod review al. Interview-a Azərbaycan dilində hazırlaş.',
      startCta: 'Panelə keç',
      loginCta: 'Daxil ol',
      registerCta: 'Qeydiyyatdan keç',
    },
    login: {
      title: 'Daxil ol',
      subtitle: 'ReviewLab hesabına daxil ol və hazırlığa davam et.',
    },
    register: {
      title: 'Qeydiyyat',
      subtitle: 'Yeni hesab yarat və sənə uyğun öyrənmə yolunu qur.',
    },
    onboarding: {
      title: 'Başlanğıc tənzimləmə',
      subtitle: '3 qısa addımla öyrənmə yolunu fərdiləşdir.',
    },
    panel: {
      title: 'Panel',
      subtitle: 'Gündəlik plan, bacarıq göstəriciləri və növbəti addımlar.',
    },
    oyren: {
      title: 'Öyrən',
      subtitle: 'İstiqamət üzrə strukturlaşdırılmış mövzular və oxu materialları.',
    },
    topicDetail: {
      title: 'Mövzu materialı',
      subtitle: 'Nəzəri material, kod nümunələri və interview qeydləri.',
    },
    topicTest: {
      title: 'Mövzu testi',
      subtitle: 'Mövzunu möhkəmləndirmək üçün bilik yoxlaması.',
    },
    mesq: {
      title: 'Məşq',
      subtitle: 'Kod review, səhv düzəlişi və praktiki tapşırıqlar kataloqu.',
    },
    taskDetail: {
      title: 'Tapşırıq',
      subtitle: 'Tapşırığı həll et və rubrik əsaslı rəy al.',
    },
    ozKod: {
      title: 'Öz kodum',
      subtitle: 'Öz kodunu yerləşdir və rubrik əsasında detallı kod review al.',
    },
    interview: {
      title: 'Interview',
      subtitle: 'Vaxt məhdudiyyətli texniki interview simulyasiyası.',
    },
    interviewSession: {
      title: 'Aktiv interview sessiyası',
      subtitle: 'Sualları cavablandır və vaxt bitməzdən əvvəl təqdim et.',
    },
    interviewReport: {
      title: 'Interview hesabatı',
      subtitle: 'Meyarlar üzrə bal bölgüsü, güclü və zəif tərəflər.',
    },
    proqres: {
      title: 'Proqres',
      subtitle: 'Mövzular üzrə bacarıq balı, zəif nöqtələr və həftəlik aktivlik.',
    },
    ayarlar: {
      title: 'Ayarlar',
      subtitle: 'Profil, istiqamət seçimi və görünüş tənzimləmələri.',
    },
  },
  errors: {
    validation: 'Server cavabı gözlənilən formata uyğun deyil.',
    network: 'Şəbəkə xətası baş verdi. Bağlantını yoxla.',
    notFound: 'Axtarılan məlumat tapılmadı.',
    unauthorized: 'Davam etmək üçün hesabına daxil ol.',
    genericSubmit: 'Əməliyyat yerinə yetirilə bilmədi. Yenidən cəhd et.',
  },
} as const;

export type AzDictionary = typeof az;
