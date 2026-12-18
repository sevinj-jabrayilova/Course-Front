import type { Material } from '@/lib/types';

export const SEED_MATERIALS: Material[] = [
  {
    id: 'mat-2',
    topicId: 'topic-2',
    sections: [
      {
        id: 'sec-1',
        heading: 'Niyə async/await bloklayıcı olmamalıdır?',
        bodyMarkdown:
          'Backend servislərində I/O əməliyyatları (verilənlər bazası sorğusu, HTTP çağırışı, fayl oxuma) zamanı thread-i `.Result` və ya `.Wait()` ilə bloklamaq thread pool tükənməsinə (thread pool starvation) səbəb olur.\n\nAsinxron metod `await` nöqtəsinə çatdıqda cari thread sərbəst buraxılır və digər gələn sorğuları emal edir. Əməliyyat tamamlandıqda davam etmə hissəsi yenidən planlaşdırılır.',
      },
      {
        id: 'sec-2',
        heading: 'Deadlock necə yaranır?',
        bodyMarkdown:
          'Sinxron metodun içindən asinxron metodu `.Result` və ya `.GetAwaiter().GetResult()` ilə çağırdıqda, əgər aktiv `SynchronizationContext` varsa, davam bloku (continuation) əsas thread-in boşalmasını gözləyir, əsas thread isə `.Result` bitənə qədər bloklanır. Nəticədə proqram sonsuz gözləməyə düşür.',
      },
      {
        id: 'sec-3',
        heading: 'CancellationToken və icra mühitində ləğvetmə',
        bodyMarkdown:
          'İstifadəçi HTTP sorğusunu yarımçıq bağladıqda və ya timeout baş verdikdə, `CancellationToken` vasitəsilə bazaya və xarici servislərə gedən işi dayandırmaq lazımdır. Bu, resurs sızmasının və lazımsız CPU yükünün qarşısını alır.',
      },
    ],
    codeSamples: [
      {
        language: 'csharp',
        caption: 'Səhv (bloklayıcı) və düzgün (asinxron) yanaşma',
        code: `// Səhv: Thread bloklanır və deadlock riski yaradır
public UserDto GetUserSync(Guid id)
{
    return _userRepository.GetByIdAsync(id).Result;
}

// Düzgün: Tam asinxron zəncir və CancellationToken ötürülməsi
public async Task<UserDto?> GetUserAsync(Guid id, CancellationToken ct)
{
    return await _userRepository.GetByIdAsync(id, ct);
}`,
      },
      {
        language: 'csharp',
        caption: 'async void yerinə async Task istifadəsi',
        code: `// Səhv: İstisnalar (exception) tutula bilmir və prosesi çökdürə bilər
public async void ProcessOrder(Order order)
{
    await _orderService.SaveAsync(order);
}

// Düzgün: Task qaytarılır ki, çağıran tərəf await və try/catch edə bilsin
public async Task ProcessOrderAsync(Order order, CancellationToken ct)
{
    await _orderService.SaveAsync(order, ct);
}`,
      },
    ],
    bestPractices: [
      'Event handler istisna olmaqla heç vaxt `async void` yazma; həmişə `Task` və ya `Task<T>` qaytar.',
      'Asinxron zənciri pozma: "async all the way" prinsipinə əməl et.',
      'Bütün I/O metodlarına `CancellationToken` parametri qəbul et və aşağı qatlara ötür.',
      'Kitabxana kodunda kontekstə ehtiyac yoxdursa `ConfigureAwait(false)` istifadə et.',
    ],
    interviewNotes: [
      'Müsahibədə "Task və Thread arasındakı fərq nədir?" sualı tez-tez verilir — Task işi təmsil edir, Thread isə icra resursudur.',
      '`.Result` ilə `await` arasındakı əsas fərqi thread pool starvation və deadlock kontekstində izah et.',
      'Birdən çox müstəqil I/O çağırışını ardıcıl `await` etmək yerinə `Task.WhenAll` ilə paralelləşdirməyi qeyd et.',
    ],
    nextTasks: ['task-2', 'task-5', 'task-8', 'task-10'],
  },
];
