from pydantic import BaseModel, Field


Id = str


class QuizOption(BaseModel):
    id: Id
    label: str


class QuizQuestion(BaseModel):
    id: Id
    levelId: Id
    prompt: str
    options: list[QuizOption]
    correctOptionId: Id
    score: int = Field(ge=0)
    explanation: str | None = None


class Level(BaseModel):
    id: Id
    title: str
    description: str | None = None
    questionIds: list[Id]


class QuestionBank(BaseModel):
    initialLives: int = Field(ge=1, le=99)
    levels: list[Level]
    questionsById: dict[Id, QuizQuestion]
