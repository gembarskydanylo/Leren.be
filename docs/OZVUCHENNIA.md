# Озвучення: що записати й як

Списки створює `node tools/collect-missing-audio.cjs` (ключ Azure не потрібен, нічого не надсилає). Запускай його знову після кожної зміни навчальних текстів.

| Файл в `audio/nl/` | Текстів | Символів для оплати |
|---|---:|---:|
| `missing-1-arnaud.tsv` | 4 877 | 276 680 |
| `missing-1-dena.tsv` | 1 108 | 66 790 |
| **Коло 1 разом** | **5 985** | **343 470** |
| `missing-2-arnaud.tsv` | 1 108 | 66 790 |
| `missing-2-dena.tsv` | 4 877 | 276 680 |

- **Коло 1:** кожен текст один раз. У розмовах другу людину (роль учня) читає Dena, решту — Arnaud. Якщо запису обраним голосом немає, застосунок бере інший.
- **Коло 2:** ті самі тексти другим голосом. Його можна зробити іншого місяця або не робити.
- `missing-overview.tsv` — той самий список для читання: група, текст, голос.
- Безкоштовний тариф F0 дає 500 000 символів на місяць, тож коло 1 вміщується. Близько 20 записів за хвилину — приблизно 5 годин.
- Очікуваний розмір: коло 1 ≈ 115 МБ, обидва кола ≈ 230 МБ (зараз `audio/` — 245 МБ).

Перевірено 31.12.2026: під час 16 запусків браузерних тестів застосунок попросив вимовити 1 839 різних нідерландських текстів, і всі вони є серед зібраних. Відповіді Lexi створює ШІ, їх наперед записати не можна.

## Запис на Mac (коло 1)

```bash
git clone --depth 1 -b claude/test-review-thursday-l5thwk https://github.com/gembarskydanylo/Leren.be.git ~/leren-audio
cd ~/leren-audio
read -rs "AZURE_SPEECH_KEY?Ключ Azure: " && export AZURE_SPEECH_KEY
export AZURE_SPEECH_REGION=westeurope   # регіон твого ресурсу Speech

# спершу 10 текстів на пробу
LIMIT=10 TEXTS=audio/nl/missing-1-arnaud.tsv bash tools/make-audio-azure.sh

# потім усе; можна перервати Ctrl+C і запустити знову, готове не записується вдруге
caffeinate -i bash -c 'TEXTS=audio/nl/missing-1-arnaud.tsv bash tools/make-audio-azure.sh && VOICE=nl-BE-DenaNeural OUT=audio/nl-f TEXTS=audio/nl/missing-1-dena.tsv bash tools/make-audio-azure.sh'

git add audio && git commit -m "Audio: round 1" && git push
```

Ключ вводь лише в Terminal: його не видно на екрані, він не потрапляє в історію команд і репозиторій. Після `git push` записи треба перевірити й випустити окремим релізом (новий `CACHE_NAME`).
