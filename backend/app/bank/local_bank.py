from ..models import Level, QuestionBank, QuizOption, QuizQuestion


def get_local_bank(initial_lives: int) -> QuestionBank:
    levels = [
        Level(
            id="lv1",
            title="热身",
            description="快速进入状态",
            questionIds=["q1", "q2"],
        ),
        Level(
            id="lv2",
            title="进阶",
            description="开始有点意思了",
            questionIds=["q3"],
        ),
        Level(
            id="lv3",
            title="终章",
            description="最后一题",
            questionIds=["q4"],
        ),
    ]

    questions = [
        QuizQuestion(
            id="q1",
            levelId="lv1",
            prompt="React 中用于保存组件局部状态的 Hook 是？",
            options=[
                QuizOption(id="a", label="useState"),
                QuizOption(id="b", label="useFetch"),
                QuizOption(id="c", label="useCookie"),
                QuizOption(id="d", label="useRoute"),
            ],
            correctOptionId="a",
            score=10,
            explanation="useState 用于在函数组件中声明状态。",
        ),
        QuizQuestion(
            id="q2",
            levelId="lv1",
            prompt="在单页应用中，以下哪个更适合表示“屏幕切换”的状态？",
            options=[
                QuizOption(id="a", label="一堆互相排斥的 boolean"),
                QuizOption(id="b", label="一个枚举/字符串状态机"),
                QuizOption(id="c", label="把 JSX 存进 localStorage"),
                QuizOption(id="d", label="把状态写死在 CSS"),
            ],
            correctOptionId="b",
            score=10,
            explanation="用枚举/字符串做状态机可避免 boolean 组合爆炸。",
        ),
        QuizQuestion(
            id="q3",
            levelId="lv2",
            prompt="题库与 UI 解耦的最小可行做法是？",
            options=[
                QuizOption(id="a", label="把题目 hardcode 在组件里"),
                QuizOption(id="b", label="用数据结构描述题目，组件只渲染数据"),
                QuizOption(id="c", label="把题目放进图片里"),
                QuizOption(id="d", label="把题库写进 URL hash"),
            ],
            correctOptionId="b",
            score=15,
            explanation="题库作为数据输入，UI 作为纯渲染输出，后续换数据源最轻松。",
        ),
        QuizQuestion(
            id="q4",
            levelId="lv3",
            prompt="首版要把闭环做顺，核心流程最合理的顺序是？",
            options=[
                QuizOption(id="a", label="结算 → 开始 → 答题"),
                QuizOption(id="b", label="开始 → 答题 → 反馈 → 结算"),
                QuizOption(id="c", label="分享 → 充值 → 排行榜"),
                QuizOption(id="d", label="登录 → 邀请好友 → 答题"),
            ],
            correctOptionId="b",
            score=20,
            explanation="先保证可玩与反馈闭环，其他都是后续迭代。",
        ),
    ]

    questions_by_id = {q.id: q for q in questions}
    return QuestionBank(initialLives=initial_lives, levels=levels, questionsById=questions_by_id)
