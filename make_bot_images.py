# Рисует настоящие картинки PLkisaBot модулем бота (ничего не пишет в папку бота)
import sys
from pathlib import Path
sys.dont_write_bytecode = True  # не создавать __pycache__ в папке бота
sys.path.insert(0, r"D:\Projects\bots\plkisa")
from plkisa_images import lesson_sheet, task_card

OUT = Path(__file__).parent / "assets"
OUT.mkdir(parents=True, exist_ok=True)

family = [  # образец из самого plkisa_images.py
    {"pl": "rodzina", "gender": "ż", "pron": "родзина", "ru": "семья", "syn": ["familia", "bliscy"]},
    {"pl": "mieć", "gender": "гл.", "pron": "мечь", "ru": "иметь", "syn": ["posiadać"],
     "conj": {"ja": "mam", "ty": "masz", "on/ona": "ma", "my": "mamy", "wy": "macie", "oni": "mają"}},
    {"pl": "brat", "gender": "m", "pron": "брат", "ru": "брат", "syn": ["braciszek (ласк.)"]},
    {"pl": "mieszkać", "gender": "гл.", "pron": "мешкачь", "ru": "жить, проживать", "syn": ["żyć", "przebywać"],
     "conj": {"ja": "mieszkam", "ty": "mieszkasz", "on/ona": "mieszka", "my": "mieszkamy", "wy": "mieszkacie", "oni": "mieszkają"}},
]
# Как в боте: урок грамматики — 6 слов по теме из plkisa_program.json, среди них 1–2 глагола;
# у глагола совершенного вида в спряжении простое будущее (WORD_SPEC в plkisa_bot.py).
shop = [  # A1-08 «В магазине»: тема «еда и покупки», biernik (kupuję kawę)
    {"pl": "sklep", "gender": "m", "pron": "склеп", "ru": "магазин", "syn": ["sklepik (уменьш.)"]},
    {"pl": "kupować", "gender": "гл.", "pron": "куповачь", "ru": "покупать", "syn": ["nabywać"],
     "conj": {"ja": "kupuję", "ty": "kupujesz", "on/ona": "kupuje", "my": "kupujemy", "wy": "kupujecie", "oni": "kupują"}},
    {"pl": "chleb", "gender": "m", "pron": "хлеп", "ru": "хлеб"},
    {"pl": "kawa", "gender": "ż", "pron": "кава", "ru": "кофе"},
    {"pl": "reszta", "gender": "ż", "pron": "решта", "ru": "сдача"},
    {"pl": "płacić", "gender": "гл.", "pron": "пуачичь", "ru": "платить", "syn": ["opłacać"],
     "conj": {"ja": "płacę", "ty": "płacisz", "on/ona": "płaci", "my": "płacimy", "wy": "płacicie", "oni": "płacą"}},
]
office = [  # B1-14 «Жизнь в Польше»: тема «банк, urząd, karta pobytu, аренда»
    {"pl": "urząd", "gender": "m", "pron": "ужонт", "ru": "учреждение, ведомство", "syn": ["instytucja"]},
    {"pl": "wniosek", "gender": "m", "pron": "вньосек", "ru": "заявление", "syn": ["podanie"]},
    {"pl": "złożyć", "gender": "гл.", "pron": "зуожычь", "ru": "подать (заявление, документы)", "syn": ["przedłożyć"],
     "conj": {"ja": "złożę", "ty": "złożysz", "on/ona": "złoży", "my": "złożymy", "wy": "złożycie", "oni": "złożą"}},
    {"pl": "karta pobytu", "gender": "ż", "pron": "карта побыту", "ru": "вид на жительство"},
    {"pl": "konto", "gender": "n", "pron": "конто", "ru": "счёт в банке", "syn": ["rachunek bankowy"]},
    {"pl": "umowa najmu", "gender": "ż", "pron": "умова найму", "ru": "договор аренды", "syn": ["umowa wynajmu"]},
]

files = {
    "sheet-a1-05.png": lesson_sheet("Урок A1-05 · уровень A1", "Моя семья", family, step=5, total=15),
    "sheet-a1-08.png": lesson_sheet("Урок A1-08 · уровень A1", "В магазине", shop, step=8, total=15),
    "sheet-b1-14.png": lesson_sheet("Урок B1-14 · уровень B1", "Жизнь в Польше", office, step=14, total=15),
    # в уроке грамматики 3 задания
    "task-a1-08.png": task_card("Задание 3 из 3 · A1-08", "Переведи на польский:\nМне, пожалуйста, хлеб и кофе.",
                                [("poproszę", "прошу, дайте"), ("chleb", "хлеб"), ("kawa", "кофе")]),
    # настоящее задание 1 из урока A2-01 (bots\plkisa\data\plkisa_lessons.json), «skleпе» исправлено на «sklepie»;
    # слова-помощники — слова урока, которые есть в задании или ответе (как helpers_for в боте)
    "task-a2-01.png": task_card("Задание 1 из 3 · A2-01",
                                "Раскройте скобки, поставив глагол być в прошедшее время для мужского рода: "
                                "Ja (być) wczoraj w sklepie.",
                                [("wczoraj", "вчера")]),
}
for name, data in files.items():
    (OUT / name).write_bytes(data)
    print(name, len(data))
