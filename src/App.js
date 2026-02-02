import React, { useState, useEffect } from "react";
import {
  BookOpen,
  Check,
  X,
  ArrowRight,
  RefreshCw,
  Trophy,
  Brain,
  ChevronRight,
  ChevronLeft,
  List,
  ExternalLink,
} from "lucide-react";

/**
 * ⚙️ НАЛАШТУВАННЯ ДЛЯ КОРИСТУВАЧА
 */
const GOOGLE_DOC_URL = "#"; // Посилання на ваші правила
const NEXT_APP_URL = "#"; // Посилання на ТЕМУ 9
const PREV_APP_URL = "#"; // Посилання на ТЕМУ 7 (Czasownik)
const MENU_APP_URL = "#"; // Посилання на ГОЛОВНЕ МЕНЮ

// --- БАЗА ПИТАНЬ (50 шт) - CZASOWNIKI MODALNE ---
const QUESTIONS_DB = [
  // --- CHCIEĆ (Хотіти) - Група III (-ę/-esz) ---
  {
    text: "Ja ______ (chcieć) spać.",
    options: ["chcę", "chcesz", "chce"],
    correct: 0,
    explanation: "Ja chcę.",
  },
  {
    text: "Co ty ______ (chcieć) robić?",
    options: ["chcesz", "chcę", "chce"],
    correct: 0,
    explanation: "Ty chcesz.",
  },
  {
    text: "On ______ (chcieć) kawę.",
    options: ["chce", "chcą", "chcesz"],
    correct: 0,
    explanation: "On chce.",
  },
  {
    text: "My ______ (chcieć) wyjechać.",
    options: ["chcemy", "chcecie", "chcą"],
    correct: 0,
    explanation: "My chcemy.",
  },
  {
    text: "Czy wy ______ (chcieć) jeść?",
    options: ["chcecie", "chcemy", "chcesz"],
    correct: 0,
    explanation: "Wy chcecie.",
  },
  {
    text: "One ______ (chcieć) grać.",
    options: ["chcą", "chce", "chcemy"],
    correct: 0,
    explanation: "One chcą.",
  },
  {
    text: "Nie ______ (chcieć - ja) tego.",
    options: ["chcę", "chcesz", "chcemy"],
    correct: 0,
    explanation: "Ja nie chcę.",
  },
  {
    text: "Czy pan ______ (chcieć) herbaty?",
    options: ["chce", "chcesz", "chcą"],
    correct: 0,
    explanation: "Pan chce (3 особа).",
  },
  {
    text: "Dziecko ______ (chcieć) loda.",
    options: ["chce", "chcą", "chcesz"],
    correct: 0,
    explanation: "Dziecko (Ono) chce.",
  },
  {
    text: "Rodzice ______ (chcieć) spokoju.",
    options: ["chcą", "chcemy", "chcecie"],
    correct: 0,
    explanation: "Rodzice (Oni) chcą.",
  },

  // --- MÓC (Могти) - УВАГА! Чергування g/ż ---
  {
    text: "Ja ______ (móc) to zrobić.",
    options: ["mogę", "możesz", "może"],
    correct: 0,
    explanation: "Ja mogę (g!).",
  },
  {
    text: "Czy ty ______ (móc) mi pomóc?",
    options: ["możesz", "mogę", "może"],
    correct: 0,
    explanation: "Ty możesz (ż!).",
  },
  {
    text: "On nie ______ (móc) przyjść.",
    options: ["może", "mogę", "mogą"],
    correct: 0,
    explanation: "On może (ż!).",
  },
  {
    text: "My ______ (móc) poczekać.",
    options: ["możemy", "mogą", "możecie"],
    correct: 0,
    explanation: "My możemy (ż!).",
  },
  {
    text: "Czy wy ______ (móc) otworzyć okno?",
    options: ["możecie", "możemy", "mogą"],
    correct: 0,
    explanation: "Wy możecie (ż!).",
  },
  {
    text: "Oni ______ (móc) tam wejść.",
    options: ["mogą", "może", "możemy"],
    correct: 0,
    explanation: "Oni mogą (g!).",
  },
  {
    text: "Nie ______ (móc - ja) tego znaleźć.",
    options: ["mogę", "możesz", "może"],
    correct: 0,
    explanation: "Ja mogę.",
  },
  {
    text: "Czy Pani ______ (móc) powtórzyć?",
    options: ["może", "możesz", "mogą"],
    correct: 0,
    explanation: "Pani może.",
  },
  {
    text: "Czy ______ (móc - ty) zadzwonić?",
    options: ["możesz", "mogę", "może"],
    correct: 0,
    explanation: "Ty możesz.",
  },
  {
    text: "Studenci ______ (móc) wejść.",
    options: ["mogą", "może", "możecie"],
    correct: 0,
    explanation: "Studenci (Oni) mogą.",
  },

  // --- MUSIEĆ (Мусити) - Група II (-ę/-isz) ---
  {
    text: "Ja ______ (musieć) iść.",
    options: ["muszę", "musisz", "musi"],
    correct: 0,
    explanation: "Ja muszę.",
  },
  {
    text: "Ty ______ (musieć) się uczyć.",
    options: ["musisz", "muszę", "musi"],
    correct: 0,
    explanation: "Ty musisz.",
  },
  {
    text: "Ona ______ (musieć) pracować.",
    options: ["musi", "muszą", "musimy"],
    correct: 0,
    explanation: "Ona musi.",
  },
  {
    text: "My ______ (musieć) kończyć.",
    options: ["musimy", "musicie", "muszą"],
    correct: 0,
    explanation: "My musimy.",
  },
  {
    text: "Wy ______ (musieć) poczekać.",
    options: ["musicie", "musimy", "musisz"],
    correct: 0,
    explanation: "Wy musicie.",
  },
  {
    text: "Oni ______ (musieć) zapłacić.",
    options: ["muszą", "musi", "musimy"],
    correct: 0,
    explanation: "Oni muszą.",
  },
  {
    text: "Niestety, ______ (musieć - ja) wracać.",
    options: ["muszę", "musisz", "musi"],
    correct: 0,
    explanation: "Ja muszę.",
  },
  {
    text: "Czy Pan ______ (musieć) to robić?",
    options: ["musi", "musisz", "muszą"],
    correct: 0,
    explanation: "Pan musi.",
  },
  {
    text: "Dlaczego ______ (musieć - ty) wstawać?",
    options: ["musisz", "muszę", "musicie"],
    correct: 0,
    explanation: "Ty musisz.",
  },
  {
    text: "Autobusy ______ (musieć) jeździć.",
    options: ["muszą", "musi", "musimy"],
    correct: 0,
    explanation: "Autobusy (One) muszą.",
  },

  // --- POTRAFIĆ / UMIEĆ (Вміти) ---
  {
    text: "Ja ______ (umieć) pływać.",
    options: ["umiem", "umiesz", "umie"],
    correct: 0,
    explanation: "Umieć -> Ja umiem (Група I).",
  },
  {
    text: "Ty ______ (potrafić) gotować.",
    options: ["potrafisz", "potrafię", "potrafi"],
    correct: 0,
    explanation: "Potrafić -> Ty potrafisz (Група II).",
  },
  {
    text: "On ______ (umieć) czytać.",
    options: ["umie", "umiem", "umieją"],
    correct: 0,
    explanation: "On umie.",
  },
  {
    text: "My ______ (potrafić) to naprawić.",
    options: ["potrafimy", "potrafię", "potrafią"],
    correct: 0,
    explanation: "My potrafimy.",
  },
  {
    text: "Czy wy ______ (umieć) tańczyć?",
    options: ["umiecie", "umiemy", "umie"],
    correct: 0,
    explanation: "Wy umiecie.",
  },
  {
    text: "Oni ______ (potrafić) śpiewać.",
    options: ["potrafią", "potrafi", "potrafimy"],
    correct: 0,
    explanation: "Oni potrafią.",
  },
  {
    text: "Nie ______ (umieć - ja) grać w tenisa.",
    options: ["umiem", "umiesz", "umieją"],
    correct: 0,
    explanation: "Ja umiem.",
  },
  {
    text: "Czy ty ______ (umieć) prowadzić auto?",
    options: ["umiesz", "umiem", "umie"],
    correct: 0,
    explanation: "Ty umiesz.",
  },
  {
    text: "Ona świetnie ______ (gotować - modalnie: вміє).",
    options: ["potrafi", "może", "musi"],
    correct: 0,
    explanation: "Potrafi - навичка.",
  },
  {
    text: "My nie ______ (umieć) kłamać.",
    options: ["umiemy", "umiecie", "umieją"],
    correct: 0,
    explanation: "My umiemy.",
  },

  // --- WOLEĆ (Надавати перевагу / Воліти) ---
  {
    text: "Ja ______ (woleć) kawę niż herbatę.",
    options: ["wolę", "wolisz", "woli"],
    correct: 0,
    explanation: "Ja wolę.",
  },
  {
    text: "Co ty ______ (woleć)?",
    options: ["wolisz", "wolę", "woli"],
    correct: 0,
    explanation: "Ty wolisz.",
  },
  {
    text: "On ______ (woleć) kino.",
    options: ["woli", "wolą", "wolimy"],
    correct: 0,
    explanation: "On woli.",
  },
  {
    text: "My ______ (woleć) zostać w domu.",
    options: ["wolimy", "wolicie", "wolą"],
    correct: 0,
    explanation: "My wolimy.",
  },
  {
    text: "Oni ______ (woleć) pizzę.",
    options: ["wolą", "woli", "wolimy"],
    correct: 0,
    explanation: "Oni wolą.",
  },

  // --- Конструкції з інфінітивом ---
  {
    text: "Muszę ______ (iść) do domu.",
    options: ["iść", "idę", "chodzić"],
    correct: 0,
    explanation: "Після 'Muszę' -> Інфінітив (iść).",
  },
  {
    text: "Chcę ______ (kupić) bilet.",
    options: ["kupić", "kupię", "kupować"],
    correct: 0,
    explanation:
      "Після 'Chcę' -> Інфінітив (kupić - результат, або kupować - процес).",
  },
  {
    text: "Możesz ______ (wejść).",
    options: ["wejść", "wchodzisz", "wchodzić"],
    correct: 0,
    explanation: "Після 'Możesz' -> Інфінітив.",
  },
  {
    text: "Musimy ______ (uczyć się).",
    options: ["uczyć się", "uczymy się", "uczę się"],
    correct: 0,
    explanation: "Інфінітив.",
  },
  {
    text: "Oni chcą ______ (spać).",
    options: ["spać", "śpią", "spię"],
    correct: 0,
    explanation: "Інфінітив.",
  },
];

const PolishTrainerT8 = () => {
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [shuffledQuestions, setShuffledQuestions] = useState([]);
  const [score, setScore] = useState(0);
  const [showFeedback, setShowFeedback] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isCorrect, setIsCorrect] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [showTheory, setShowTheory] = useState(true);

  // Ініціалізація
  useEffect(() => {
    restartGame();
  }, []);

  const restartGame = () => {
    const shuffled = [...QUESTIONS_DB].sort(() => 0.5 - Math.random());
    setShuffledQuestions(shuffled);
    setCurrentQIndex(0);
    setScore(0);
    setCompleted(false);
    setShowFeedback(false);
    setSelectedOption(null);
  };

  const handleOptionClick = (index) => {
    if (showFeedback) return;

    const question = shuffledQuestions[currentQIndex];
    const correct = index === question.correct;

    setSelectedOption(index);
    setIsCorrect(correct);
    setShowFeedback(true);

    if (correct) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentQIndex < shuffledQuestions.length - 1) {
      setCurrentQIndex((prev) => prev + 1);
      setShowFeedback(false);
      setSelectedOption(null);
    } else {
      setCompleted(true);
    }
  };

  // --- RENDERERS ---

  if (shuffledQuestions.length === 0)
    return <div className="p-10 text-center">Завантаження...</div>;

  const question = shuffledQuestions[currentQIndex];
  const progressPercentage = Math.round(
    (currentQIndex / shuffledQuestions.length) * 100
  );

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 flex flex-col">
      {/* 1. HEADER */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10 shadow-sm">
        <div className="max-w-xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="bg-blue-600 text-white text-xs font-bold px-2 py-1 rounded">
              A1
            </span>
            <h1 className="font-bold text-slate-800 truncate">
              Тема 8: Modalne
            </h1>
          </div>

          <div className="flex items-center gap-1">
            {/* Назад */}
            <a
              href={PREV_APP_URL}
              className={`p-2 rounded-full transition-colors ${
                PREV_APP_URL === "#"
                  ? "text-slate-300 cursor-not-allowed"
                  : "text-slate-600 hover:bg-slate-100"
              }`}
              title="Попередня тема"
            >
              <ChevronLeft size={24} />
            </a>

            {/* МЕНЮ */}
            <a
              href={MENU_APP_URL}
              className={`p-2 rounded-full transition-colors ${
                MENU_APP_URL === "#"
                  ? "text-slate-300 cursor-not-allowed"
                  : "text-slate-600 hover:bg-slate-100"
              }`}
              title="Усі теми"
            >
              <List size={24} />
            </a>

            {/* Вперед */}
            <a
              href={NEXT_APP_URL}
              className={`p-2 rounded-full transition-colors ${
                NEXT_APP_URL === "#"
                  ? "text-slate-300 cursor-not-allowed"
                  : "text-slate-600 hover:bg-slate-100"
              }`}
              title="Наступна тема"
            >
              <ChevronRight size={24} />
            </a>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-xl mx-auto w-full p-4 md:p-6 flex flex-col">
        {/* 2. THEORY BLOCK (Collapsible) */}
        <div className="mb-6 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div
            onClick={() => setShowTheory(!showTheory)}
            className="p-4 bg-slate-50 border-b border-slate-100 flex items-center justify-between cursor-pointer hover:bg-slate-100 transition-colors"
          >
            <div className="flex items-center gap-2 font-semibold text-blue-700">
              <BookOpen size={20} />
              <span>Експрес-правила</span>
            </div>
            <span className="text-xs text-slate-400">
              {showTheory ? "Згорнути" : "Показати"}
            </span>
          </div>

          {showTheory && (
            <div className="p-5 text-sm leading-relaxed text-slate-700 space-y-4">
              <p>
                <b>Czasowniki Modalne</b> вимагають інфінітива (Muszę iść).
                Зверніть увагу на чергування в MÓC.
              </p>

              <div className="grid grid-cols-1 gap-2">
                <div className="p-2 bg-blue-50 rounded border border-blue-100">
                  <strong className="block text-blue-800">
                    1. CHCIEĆ (Хотіти) і MUSIEĆ (Мусити):
                  </strong>
                  <ul className="list-disc pl-5 mt-1 space-y-1">
                    <li>
                      Ja chc<b>ę</b> / musz<b>ę</b>
                    </li>
                    <li>
                      Ty chc<b>esz</b> / mus<b>isz</b>
                    </li>
                    <li>
                      On chc<b>e</b> / mus<b>i</b>
                    </li>
                  </ul>
                </div>

                <div className="p-2 bg-red-50 rounded border border-red-100">
                  <strong className="block text-red-800">
                    2. MÓC (Могти) - Увага!:
                  </strong>
                  <ul className="list-disc pl-5 mt-1 space-y-1">
                    <li>
                      Ja mo<b>g</b>ę / Oni mo<b>g</b>ą (Літера G).
                    </li>
                    <li>
                      Ty mo<b>ż</b>esz / On mo<b>ż</b>e (Літера Ż).
                    </li>
                  </ul>
                </div>

                <div className="p-2 bg-gray-50 rounded border border-gray-200">
                  <strong className="block text-gray-800">
                    3. POTRAFIĆ / UMIEĆ (Вміти):
                  </strong>
                  <span className="text-xs">
                    Я вмію &rarr; Ja potrafię / Ja umiem.
                  </span>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-100 mt-2">
                <a
                  href={GOOGLE_DOC_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider ${
                    GOOGLE_DOC_URL === "#"
                      ? "text-slate-400 cursor-not-allowed"
                      : "text-blue-600 hover:underline"
                  }`}
                >
                  <ExternalLink size={14} />
                  {GOOGLE_DOC_URL === "#"
                    ? "Детальні правила (Скоро)"
                    : "Відкрити повні правила"}
                </a>
              </div>
            </div>
          )}
        </div>

        {/* 3. GAME ZONE */}
        {!completed ? (
          <div className="flex-1 flex flex-col justify-center">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 text-center mb-6 min-h-[160px] flex flex-col items-center justify-center">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">
                Питання {currentQIndex + 1} з {shuffledQuestions.length}
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-800 leading-tight">
                {question.text}
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-3 mb-6">
              {question.options.map((opt, idx) => {
                let btnClass =
                  "p-4 rounded-xl font-semibold text-lg transition-all border-2 text-left relative ";

                if (showFeedback) {
                  if (idx === question.correct) {
                    btnClass += "bg-green-100 border-green-500 text-green-800";
                  } else if (selectedOption === idx) {
                    btnClass += "bg-red-100 border-red-500 text-red-800";
                  } else {
                    btnClass += "bg-white border-slate-100 text-slate-300";
                  }
                } else {
                  btnClass +=
                    "bg-white border-slate-200 hover:border-blue-500 hover:bg-blue-50 text-slate-700 shadow-sm active:scale-[0.98]";
                }

                return (
                  <button
                    key={idx}
                    onClick={() => handleOptionClick(idx)}
                    disabled={showFeedback}
                    className={btnClass}
                  >
                    {opt}
                    {showFeedback && idx === question.correct && (
                      <Check
                        size={20}
                        className="absolute right-4 top-1/2 -translate-y-1/2"
                      />
                    )}
                    {showFeedback &&
                      idx !== question.correct &&
                      selectedOption === idx && (
                        <X
                          size={20}
                          className="absolute right-4 top-1/2 -translate-y-1/2"
                        />
                      )}
                  </button>
                );
              })}
            </div>

            {showFeedback && (
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-300">
                {!isCorrect && (
                  <div className="bg-red-50 text-red-800 p-4 rounded-xl mb-4 text-sm border border-red-100 flex gap-3 items-start">
                    <Brain size={20} className="shrink-0 mt-0.5" />
                    <div>
                      <strong>Підказка:</strong> {question.explanation}
                    </div>
                  </div>
                )}

                <button
                  onClick={handleNext}
                  className={`w-full p-4 rounded-xl font-bold text-lg text-white shadow-lg flex items-center justify-center gap-2 transition-all ${
                    isCorrect
                      ? "bg-green-600 hover:bg-green-700 shadow-green-200"
                      : "bg-slate-800 hover:bg-slate-900 shadow-slate-300"
                  }`}
                >
                  {currentQIndex < shuffledQuestions.length - 1
                    ? "Далі"
                    : "Завершити"}{" "}
                  <ArrowRight size={20} />
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-center animate-in zoom-in duration-500">
            <div className="mb-6">
              {score === shuffledQuestions.length ? (
                <Trophy size={80} className="text-yellow-500 mx-auto" />
              ) : score >= shuffledQuestions.length * 0.8 ? (
                <Trophy size={80} className="text-blue-500 mx-auto" />
              ) : (
                <RefreshCw size={80} className="text-slate-300 mx-auto" />
              )}
            </div>

            <h2 className="text-3xl font-bold text-slate-800 mb-2">
              {score === shuffledQuestions.length
                ? "Ідеально!"
                : "Тренування завершено!"}
            </h2>
            <p className="text-slate-500 mb-8 text-lg">
              Ваш результат: <strong className="text-slate-800">{score}</strong>{" "}
              з {shuffledQuestions.length}
            </p>

            <button
              onClick={restartGame}
              className="bg-blue-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 flex items-center gap-2"
            >
              <RefreshCw size={20} />
              Почати знову
            </button>
          </div>
        )}
      </main>

      {!completed && (
        <footer className="bg-white border-t border-slate-100 p-4">
          <div className="max-w-xl mx-auto">
            <div className="flex justify-between text-xs font-bold text-slate-400 mb-2">
              <span>Прогрес</span>
              <span>
                {Math.round((score / (currentQIndex + 1)) * 100) || 0}% Успіху
              </span>
            </div>
            <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-blue-500 transition-all duration-500 ease-out"
                style={{ width: `${progressPercentage}%` }}
              ></div>
            </div>
          </div>
        </footer>
      )}
    </div>
  );
};

export default PolishTrainerT8;
