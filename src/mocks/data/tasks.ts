import type { Rubric, Task } from '@/lib/types';

export const SEED_RUBRICS: Rubric[] = [
  {
    id: 'rubric-backend-default',
    title: 'Backend Kod Review Rubrikası',
    criteria: [
      {
        id: 'crit-correctness',
        label: 'Düzgünlük və kənar hallar',
        weight: 35,
        description:
          'Null yoxlamaları, boş kolleksiyalar, sərhəd dəyərləri və biznes məntiqinin bütövlüyü.',
      },
      {
        id: 'crit-readability',
        label: 'Oxunaqlılıq və struktur',
        weight: 20,
        description:
          'Adlandırma aydınlığı, erkən qayıdış (early return), metodun tək məsuliyyəti.',
      },
      {
        id: 'crit-performance',
        label: 'Performans və resurs idarəetməsi',
        weight: 25,
        description:
          'Asinxron icra, lazımsız yaddaş ayrılması, N+1 sorğular və disposables.',
      },
      {
        id: 'crit-safety',
        label: 'Təhlükəsizlik və xəta idarəetməsi',
        weight: 20,
        description:
          'İstisnaların düzgün tutulması, SQL injection və həssas məlumatların qorunması.',
      },
    ],
  },
];

export const SEED_TASKS: Task[] = [
  {
    id: 'task-1',
    kind: 'mcq',
    topicId: 'topic-1',
    difficulty: 1,
    title: 'Nullable reference tipində təhlükəsiz yoxlama',
    promptMarkdown:
      'C# 12 layihəsində `<Nullable>enable</Nullable>` aktivdir. `User? user` obyektinin `Email` sahəsini təhlükəsiz oxumaq və null olduqda standart dəyər qaytarmaq üçün ən təmiz ifadə hansıdır?',
    language: 'csharp',
    estimatedMinutes: 2,
    payload: {
      options: [
        { id: 'opt-a', text: 'user!.Email' },
        { id: 'opt-b', text: 'user?.Email ?? "namelum@reviewlab.az"' },
        { id: 'opt-c', text: 'user.Email.ToString()' },
        { id: 'opt-d', text: '(string)user.Email' },
      ],
      correctOptionId: 'opt-b',
    },
  },
  {
    id: 'task-2',
    kind: 'mcq',
    topicId: 'topic-2',
    difficulty: 2,
    title: 'async void metodunun əsas riski',
    promptMarkdown:
      'ASP.NET Core API controller və ya servis qatında `async void` metod yazmaq niyə təhlükəli hesab olunur?',
    language: 'csharp',
    estimatedMinutes: 3,
    payload: {
      options: [
        {
          id: 'opt-a',
          text: 'Çünki kompilyator async void metodları ümumiyyətlə dəstəkləmir.',
        },
        {
          id: 'opt-b',
          text: 'Çünki atılan istisnalar çağıran tərəfdə try/catch ilə tutula bilmir və prosesi dayandıra bilər.',
        },
        {
          id: 'opt-c',
          text: 'Çünki async void yalnız static siniflərdə işləyir.',
        },
        {
          id: 'opt-d',
          text: 'Çünki async void həmişə yeni OS thread-i yaradır.',
        },
      ],
      correctOptionId: 'opt-b',
    },
  },
  {
    id: 'task-3',
    kind: 'mcq',
    topicId: 'topic-3',
    difficulty: 3,
    title: 'IEnumerable və IQueryable fərqi',
    promptMarkdown:
      'Entity Framework Core ilə verilənlər bazasından 100 000 sətir arasından yalnız aktiv istifadəçilərin ilk 20-ni çəkmək istəyirik. Hansı davranış `IEnumerable<User>` istifadəsində performans problemi yaradar?',
    language: 'csharp',
    estimatedMinutes: 3,
    payload: {
      options: [
        {
          id: 'opt-a',
          text: 'IEnumerable filtrasiyanı SQL-də deyil, məlumatları yaddaşa çəkdikdən sonra tətbiq edir.',
        },
        {
          id: 'opt-b',
          text: 'IEnumerable `Take(20)` metodunu dəstəkləmir.',
        },
        {
          id: 'opt-c',
          text: 'IEnumerable avtomatik olaraq bazada cədvəli kilidləyir.',
        },
        {
          id: 'opt-d',
          text: 'IEnumerable yalnız sinxron əməliyyatlarda işləyir.',
        },
      ],
      correctOptionId: 'opt-a',
    },
  },
  {
    id: 'task-4',
    kind: 'fill_blank',
    topicId: 'topic-1',
    difficulty: 2,
    title: 'ArgumentNullException.ThrowIfNull ilə müdafiəçi yoxlama',
    promptMarkdown:
      'Müasir .NET kodunda `order` parametrini null-a qarşı yoxlamaq və null olduqda standart istisna atmaq üçün boşluqları doldur.',
    language: 'csharp',
    estimatedMinutes: 3,
    payload: {
      template:
        'public void ProcessOrder(Order order)\n{\n    {{1}}.{{2}}(order);\n    // davamı...\n}',
      blanks: 2,
      correctAnswers: ['ArgumentNullException', 'ThrowIfNull'],
    },
  },
  {
    id: 'task-5',
    kind: 'fill_blank',
    topicId: 'topic-2',
    difficulty: 2,
    title: 'İki müstəqil sorğunu paralel gözləmək',
    promptMarkdown:
      'İstifadəçi profilini və bildiriş sayını ardıcıl deyil, paralel şəkildə gözləmək üçün uyğun `Task` metodunu və açar sözünü yaz.',
    language: 'csharp',
    estimatedMinutes: 4,
    payload: {
      template:
        'var profileTask = _profileClient.GetAsync(userId, ct);\nvar countTask = _notificationClient.CountAsync(userId, ct);\n{{1}} Task.{{2}}(profileTask, countTask);',
      blanks: 2,
      correctAnswers: ['await', 'WhenAll'],
    },
  },
  {
    id: 'task-6',
    kind: 'fill_blank',
    topicId: 'topic-4',
    difficulty: 3,
    title: 'Scoped xidmətin DI konteynerində qeydiyyatı',
    promptMarkdown:
      'Hər HTTP sorğusu üçün yeni `IOrderRepository` instansiyası yaradılsın, amma sorğu daxilində paylaşılsın. Qeydiyyat metodunu tamamla.',
    language: 'csharp',
    estimatedMinutes: 3,
    payload: {
      template:
        'builder.Services.{{1}}<IOrderRepository, {{2}}>();',
      blanks: 2,
      correctAnswers: ['AddScoped', 'OrderRepository'],
    },
  },
  {
    id: 'task-7',
    kind: 'code_review',
    topicId: 'topic-1',
    difficulty: 3,
    title: 'Sifariş endirimi hesablamasında kod review',
    promptMarkdown:
      'Aşağıdakı C# metodunda gizli xətaları və müdafiəçi proqramlaşdırma pozuntularını tap. Problemli sətirləri seç və səbəbini yaz.',
    language: 'csharp',
    estimatedMinutes: 6,
    payload: {
      code: `public decimal CalculateDiscount(Customer customer, List<OrderItem> items)
{
    var total = items.Sum(x => x.Price * x.Quantity);
    if (customer.Tier == "VIP")
    {
        return total * 0.2m;
    }
    if (items.Count == 0)
        return 0;
    return total * 0.05m;
}`,
      issues: [
        {
          id: 'iss-1',
          line: 3,
          severity: 'critical',
          hint: '`items` null olarsa `items.Sum(...)` NullReferenceException atacaq; boş/null yoxlaması əvvəldə olmalıdır.',
        },
        {
          id: 'iss-2',
          line: 4,
          severity: 'critical',
          hint: '`customer` null ola bilər; istifadə etməzdən əvvəl null yoxlaması yoxdur.',
        },
        {
          id: 'iss-3',
          line: 8,
          severity: 'warning',
          hint: '`items.Count == 0` yoxlaması `Sum` və VIP budağından sonra yazılıb — ölü/gecikmiş yoxlama.',
        },
      ],
    },
  },
  {
    id: 'task-8',
    kind: 'code_review',
    topicId: 'topic-2',
    difficulty: 4,
    title: 'Ödəniş servisində async/await kod review',
    promptMarkdown:
      'Bu controller metodunu icra mühiti performansı, deadlock və resurs ləğvetməsi baxımından nəzərdən keçir.',
    language: 'csharp',
    estimatedMinutes: 7,
    payload: {
      code: `[HttpPost("pay")]
public IActionResult Pay([FromBody] PaymentRequest request)
{
    var result = _paymentGateway.ChargeAsync(request).Result;
    _auditLogger.LogAsync(request.OrderId);
    if (!result.Success)
    {
        return BadRequest(result.Error);
    }
    return Ok(result);
}`,
      issues: [
        {
          id: 'iss-4',
          line: 4,
          severity: 'critical',
          hint: '`.Result` thread-i bloklayır və thread pool starvation/deadlock yarada bilər; metod `async Task<IActionResult>` olmalıdır.',
        },
        {
          id: 'iss-5',
          line: 5,
          severity: 'warning',
          hint: 'Fire-and-forget `LogAsync` await edilməyib; xəta atarsa görünməyəcək və sorğu bitdikdə yarımçıq qala bilər.',
        },
        {
          id: 'iss-6',
          line: 2,
          severity: 'info',
          hint: 'Controller action `CancellationToken ct` qəbul edib `ChargeAsync`-ə ötürməlidir.',
        },
      ],
    },
  },
  {
    id: 'task-9',
    kind: 'code_review',
    topicId: 'topic-3',
    difficulty: 4,
    title: 'Hesabat generatorunda LINQ kod review',
    promptMarkdown:
      'Aşağıdakı hesabat metodunda verilənlər bazası və yaddaş performansı baxımından problemli sətirləri müəyyən et.',
    language: 'csharp',
    estimatedMinutes: 7,
    payload: {
      code: `public async Task<ReportDto> BuildReportAsync(CancellationToken ct)
{
    var orders = await _db.Orders.ToListAsync(ct);
    var paid = orders.Where(o => o.Status == OrderStatus.Paid);
    var count = paid.Count();
    var sum = paid.Sum(o => o.TotalAmount);
    return new ReportDto(count, sum);
}`,
      issues: [
        {
          id: 'iss-7',
          line: 3,
          severity: 'critical',
          hint: 'Bütün `Orders` cədvəli `ToListAsync` ilə yaddaşa çəkilir; filtrasiya və aqreqasiya SQL tərəfində edilməlidir.',
        },
        {
          id: 'iss-8',
          line: 5,
          severity: 'warning',
          hint: '`paid` IEnumerable iki dəfə (`Count` və `Sum`) iterasiya olunur (multiple enumeration).',
        },
      ],
    },
  },
  {
    id: 'task-10',
    kind: 'fix_code',
    topicId: 'topic-2',
    difficulty: 3,
    title: 'Bloklayıcı HTTP sorğusunu tam asinxron hala gətir',
    promptMarkdown:
      'Aşağıdakı metod `.Result` istifadə etdiyi üçün thread-i bloklayır və `CancellationToken` dəstəkləmir. Kodu düzgün asinxron formaya gətir.',
    language: 'csharp',
    estimatedMinutes: 8,
    payload: {
      brokenCode: `public string FetchExchangeRate(HttpClient client, string currency)
{
    var response = client.GetAsync($"https://api.example.com/rates/{currency}").Result;
    response.EnsureSuccessStatusCode();
    return response.Content.ReadAsStringAsync().Result;
}`,
      testsDescription:
        '1) Metod `Task<string>` qaytarmalı və `CancellationToken` qəbul etməlidir.\n2) `.Result` istifadəsi tamamilə çıxarılmalıdır.\n3) Boş `currency` göndərildikdə `ArgumentException` atılmalıdır.',
      expectedBehavior:
        'Bloklama olmadan HTTP sorğusu göndərilir, ləğvetmə tokeni `GetAsync` və `ReadAsStringAsync`-ə ötürülür.',
    },
  },
  {
    id: 'task-11',
    kind: 'fix_code',
    topicId: 'topic-4',
    difficulty: 4,
    title: 'Singleton içində Scoped DB konteksti xətasını düzəlt',
    promptMarkdown:
      '`MetricsWorker` Singleton kimi qeydiyyatdadır, lakin konstruktorunda Scoped `AppDbContext` qəbul edir. Captive Dependency xətasını `IServiceScopeFactory` ilə düzəlt.',
    language: 'csharp',
    estimatedMinutes: 10,
    payload: {
      brokenCode: `public sealed class MetricsWorker
{
    private readonly AppDbContext _db;

    public MetricsWorker(AppDbContext db)
    {
        _db = db;
    }

    public Task<int> CountActiveAsync(CancellationToken ct)
    {
        return _db.Users.CountAsync(u => u.IsActive, ct);
    }
}`,
      testsDescription:
        '1) Konstruktor `IServiceScopeFactory` qəbul etməlidir.\n2) `CountActiveAsync` hər çağırışda yeni async/sync scope yaratmalı və `using` ilə bağlamalıdır.\n3) Scope daxilindən `AppDbContext` resolve edilməlidir.',
      expectedBehavior:
        'Singleton servis Scoped `DbContext`-i əsir saxlamır; hər icrada təmiz scope açılıb bağlanır.',
    },
  },
  {
    id: 'task-12',
    kind: 'own_code_review',
    topicId: null,
    difficulty: 3,
    title: 'Öz kodunu rubrik əsasında yoxla',
    promptMarkdown:
      'İstədiyin C#, Java və ya Python funksiyasını və ya servis metodunu yerləşdir. ReviewLab kodu 4 meyar üzrə analiz edib səbəbli rəy verəcək.',
    language: 'csharp',
    estimatedMinutes: 10,
    payload: {
      language: 'csharp',
      maxLines: 200,
      rubricId: 'rubric-backend-default',
    },
  },
];
