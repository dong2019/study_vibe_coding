import csv
import io
from pathlib import Path

from ..models import Level, QuestionBank, QuizOption, QuizQuestion


def _load_csv_file(path: str) -> list[dict[str, str]]:
    p = Path(path)
    if not p.is_absolute():
        p = (Path(__file__).resolve().parents[2] / p).resolve()
    raw = p.read_bytes()
    text = raw.decode("utf-8-sig")
    reader = csv.DictReader(io.StringIO(text))
    return [{k.strip(): (v or "").strip() for k, v in row.items()} for row in reader]


def _opt_id_from_letter(letter: str) -> str:
    x = (letter or "").strip().lower()
    if x in {"a", "b", "c", "d"}:
        return x
    return x


def get_bank_from_local_csv(path: str, initial_lives: int) -> QuestionBank:
    rows = _load_csv_file(path)
    levels_by_id: dict[str, Level] = {}
    questions_by_id: dict[str, QuizQuestion] = {}

    for row in rows:
        level_id = row.get("level_id") or row.get("levelId")
        level_title = row.get("level_title") or row.get("levelTitle") or level_id
        question_id = row.get("question_id") or row.get("questionId")
        prompt = row.get("prompt") or row.get("question") or ""
        score_raw = row.get("score") or "10"
        explanation = row.get("explanation") or None

        if not level_id or not question_id:
            continue

        if level_id not in levels_by_id:
            levels_by_id[level_id] = Level(
                id=level_id,
                title=level_title or level_id,
                description=row.get("level_description") or row.get("levelDescription") or None,
                questionIds=[],
            )

        options = [
            QuizOption(id="a", label=row.get("option_a") or row.get("A") or ""),
            QuizOption(id="b", label=row.get("option_b") or row.get("B") or ""),
            QuizOption(id="c", label=row.get("option_c") or row.get("C") or ""),
            QuizOption(id="d", label=row.get("option_d") or row.get("D") or ""),
        ]
        options = [o for o in options if o.label]

        correct = _opt_id_from_letter(row.get("correct") or row.get("correct_option") or row.get("correctOption") or "")
        try:
            score = int(score_raw)
        except ValueError:
            score = 10

        q = QuizQuestion(
            id=question_id,
            levelId=level_id,
            prompt=prompt,
            options=options,
            correctOptionId=correct,
            score=max(0, score),
            explanation=explanation,
        )

        questions_by_id[q.id] = q
        levels_by_id[level_id].questionIds.append(q.id)

    levels = list(levels_by_id.values())
    if not levels or not questions_by_id:
        raise ValueError("empty bank from local csv")

    return QuestionBank(initialLives=initial_lives, levels=levels, questionsById=questions_by_id)
