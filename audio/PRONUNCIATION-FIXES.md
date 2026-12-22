# Dutch pronunciation repairs

## bom / boom - 26 October 2026 - v105

The user reported that the long-O example sounded like a different word, especially with Dafna. The text/hash mapping was already distinct; the correction replaces the two minimal-pair clips for both existing teachers with explicitly constrained phonemes.

- `bom` (bomb), `7dc692a9`: IPA `bɔm` (short o).
- `boom` (tree), `c79493aa`: IPA `boːm` (long oo).
- Peter: Azure `nl-BE-ArnaudNeural`, folder `audio/nl/pronunciation-v105/`.
- Dafna: Azure `nl-BE-DenaNeural`, folder `audio/nl-f/pronunciation-v105/`.
- Azure SSML phoneme element, `alphabet="ipa"`, existing -10% synthesis rate and M4A AAC conversion. Existing client pitch preservation and playback rate retained.
- Reference: https://learn.microsoft.com/en-us/azure/ai-services/speech-service/speech-ssml-phonetic-sets#nl-nlnl-be . The documented oː example is boom. Replay tool: tools/repair-bom-boom.py. Credentials are read from the environment or an optional private temporary file, never committed.
- Azure returned HTTP 200 for all four requested syntheses. The recordings differ byte-for-byte, decode to non-silent PCM and contain measurable sound; bom has a shorter active span than boom in each voice. These are technical checks, not an independent human listening assessment. The agent cannot listen to audio input in this runtime; user listening verification remains necessary.
- Runtime routes only these two hashes to new versioned URLs for each voice. Other original audio/manifests and the user's pending recordings are untouched. All four fixed files are precached by SW v105. Old cached unversioned files cannot satisfy the corrected URLs.

## Варіанти вимови через паузу · кандидат 302

На 14 картках обидва голоси вимовляли слово «slash» між варіантами.
Перелік текстів і ключів міститься у `tests/lib/voice-variants-302.json`.
Записи перебудовано з фрагментів тих самих двох голосів LerenBe. Для іменників
повторено відповідний артикль перед другим словом. Тексти уроків та ідентифікатори
карток не змінено. Нові файли мають шлях `audio/{nl,nl-f}/pronunciation-v302/<hash>.m4a`.
Маніфести містять ті самі ключі. Старі файли збережено для попередніх версій.

- Усі 28 замін прослухано й декодовано. Для системного голосу роздільник із пробілами
  замінено на паузу, дроби на зразок 1/5 залишено без змін.
- Після першого встановлення кешуються чотири списки аудіо та 28 замін.
  Це додаткові файли. Недоступність одного з них не блокує встановлення.
- Перевірки запускаються по одній через Node.js. Для браузерних тестів потрібен Playwright.
  Запустити `tests/pronunciation.cjs`, `tests/audio-manager.cjs`, `tests/audio-recovery-302.cjs`,
  `tests/life-audio-queue-302.cjs`, `tests/voice-offline-302.cjs` і `tests/sw-install.cjs`.

### Межі перевірки

Для 13 581 початкового файлу перевірено декодування, тривалість, наявність звуку
й повноту читання. Фонетичну якість усіх записів не оцінено.
Для 6 984 входжень перевірено вибір джерела та змодельовано резервний синтез.
1 031 унікальний текст у цій вибірці залежить від системного синтезу.
Без встановленого голосу відповідної мови озвучування цих текстів офлайн не гарантоване.
Потрібна перевірка на фізичному Samsung з обома голосами, без мережі та при виході з уроку.
