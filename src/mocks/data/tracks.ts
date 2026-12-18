import type { Topic, Track } from '@/lib/types';

export const SEED_TRACKS: Track[] = [
  {
    id: 'track-csharp',
    slug: 'csharp-dotnet',
    title: 'C# / .NET Backend',
    language: 'csharp',
    isAvailable: true,
  },
  {
    id: 'track-java',
    slug: 'java-spring',
    title: 'Java / Spring Boot',
    language: 'java',
    isAvailable: false,
  },
  {
    id: 'track-python',
    slug: 'python-backend',
    title: 'Python / FastAPI',
    language: 'python',
    isAvailable: false,
  },
  {
    id: 'track-ai-ml',
    slug: 'ai-ml-engineering',
    title: 'AI / ML Mühəndisliyi',
    language: 'ai_ml',
    isAvailable: false,
  },
];

export const SEED_TOPICS: Topic[] = [
  {
    id: 'topic-1',
    slug: 'null-tehlukesizliyi-ve-mudafieci-kod',
    trackId: 'track-csharp',
    title: 'Null təhlükəsizliyi və müdafiəçi proqramlaşdırma',
    order: 1,
    prereqSlugs: [],
    summary:
      'Nullable reference tipləri, erkən qayıdış (early return) və NullReferenceException risklərinin qarşısının alınması.',
    estimatedMinutes: 20,
    materialId: 'mat-2',
    levelEstimate: 1,
  },
  {
    id: 'topic-2',
    slug: 'async-await-ve-deadlock-riskleri',
    trackId: 'track-csharp',
    title: 'Asinxron proqramlaşdırma: async/await və Deadlock riskləri',
    order: 2,
    prereqSlugs: ['null-tehlukesizliyi-ve-mudafieci-kod'],
    summary:
      'Task əsaslı asinxron icra, SynchronizationContext, .Result/.Wait() tələləri və CancellationToken istifadəsi.',
    estimatedMinutes: 30,
    materialId: 'mat-2',
    levelEstimate: 3,
  },
  {
    id: 'topic-3',
    slug: 'linq-performans-ve-deferred-execution',
    trackId: 'track-csharp',
    title: 'LINQ performansı və təxirə salınmış icra',
    order: 3,
    prereqSlugs: ['null-tehlukesizliyi-ve-mudafieci-kod'],
    summary:
      'IEnumerable vs IQueryable fərqləri, çoxsaylı iterasiya (multiple enumeration) və N+1 sorğu problemləri.',
    estimatedMinutes: 25,
    materialId: 'mat-2',
    levelEstimate: 3,
  },
  {
    id: 'topic-4',
    slug: 'dependency-injection-ve-omur-dovru',
    trackId: 'track-csharp',
    title: 'Dependency Injection və xidmət ömür dövrləri',
    order: 4,
    prereqSlugs: [
      'async-await-ve-deadlock-riskleri',
      'linq-performans-ve-deferred-execution',
    ],
    summary:
      'Transient, Scoped və Singleton xidmətlərin düzgün seçimi və Captive Dependency səhvlərinin diaqnostikası.',
    estimatedMinutes: 35,
    materialId: 'mat-2',
    levelEstimate: 4,
  },
];
