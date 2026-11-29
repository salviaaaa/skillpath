import { useState, useEffect } from 'react';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import {
  Play,
  RotateCcw,
  Lightbulb,
  Code2,
  Database,
  CheckCircle2,
  XCircle,
  HelpCircle,
  Eye,
  Circle,
  Sparkles,
} from 'lucide-react';

/**
 * Lightweight deterministic SQL evaluator for the Data Analysis SQL Sandbox.
 * Evaluates SELECT / FROM / WHERE / ORDER BY against the lesson's dataset.
 */
function runMiniSql(sql, dataset = []) {
  const normalized = (sql || '').trim().replace(/;+$/, '');
  if (!/^SELECT\s+/i.test(normalized) || !/\s+FROM\s+learners/i.test(normalized)) {
    return { error: 'Query must start with SELECT ... FROM learners', rows: [] };
  }

  let rows = [...dataset];

  const whereMatch = normalized.match(/\bWHERE\s+([\s\S]*?)(?:\bORDER\s+BY\b|$)/i);
  if (whereMatch) {
    const conditions = whereMatch[1]
      .split(/\bAND\b/i)
      .map((c) => c.trim())
      .filter(Boolean);

    for (const cond of conditions) {
      if (/^score\s+IS\s+NOT\s+NULL$/i.test(cond)) {
        rows = rows.filter((r) => r.score !== null && r.score !== undefined);
      } else if (/^score\s*>=\s*(-?\d+)$/i.test(cond)) {
        const val = Number(cond.match(/(-?\d+)$/)[1]);
        rows = rows.filter((r) => typeof r.score === 'number' && r.score >= val);
      } else if (/^score\s*>\s*(-?\d+)$/i.test(cond)) {
        const val = Number(cond.match(/(-?\d+)$/)[1]);
        rows = rows.filter((r) => typeof r.score === 'number' && r.score > val);
      } else if (/^score\s*<=\s*(-?\d+)$/i.test(cond)) {
        const val = Number(cond.match(/(-?\d+)$/)[1]);
        rows = rows.filter((r) => typeof r.score === 'number' && r.score <= val);
      } else if (/^track\s*=\s*['"]([^'"]+)['"]$/i.test(cond)) {
        const trackVal = cond.match(/['"]([^'"]+)['"]/)[1].toLowerCase();
        rows = rows.filter((r) => (r.track || '').toLowerCase() === trackVal);
      }
    }
  }

  const orderMatch = normalized.match(/\bORDER\s+BY\s+score(?:\s+(ASC|DESC))?/i);
  if (orderMatch) {
    const dir = (orderMatch[1] || 'ASC').toUpperCase();
    rows.sort((a, b) => {
      const sa = typeof a.score === 'number' ? a.score : -Infinity;
      const sb = typeof b.score === 'number' ? b.score : -Infinity;
      return dir === 'DESC' ? sb - sa : sa - sb;
    });
  }

  return { error: null, rows };
}

/**
 * InteractiveLessonLab — Code-writing practice labs (HTML/CSS/JS, SQL Sandbox)
 * and Knowledge Check quizzes.
 */
export default function InteractiveLessonLab({
  lesson,
  enrollmentId = 'default',
  mode = 'all',
  onLabPass,
  onLabReset,
  quizPassed = false,
  onQuizPass,
  onQuizReset,
}) {
  const lab = lesson?.lab;
  const quiz = lesson?.quiz;

  const labStorageKey = `skillpath_lab_draft_${enrollmentId}_${lesson?.id || 'lesson'}`;
  const quizStorageKey = `skillpath_quiz_answers_${enrollmentId}_${lesson?.id || 'lesson'}`;

  // Code / SQL editor state (restored from localStorage)
  const [code, setCode] = useState(() => {
    try {
      const saved = localStorage.getItem(labStorageKey);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (typeof parsed.code === 'string') return parsed.code;
      }
    } catch {
      // ignore storage errors
    }
    return lab?.starterCode || '';
  });
  const [executedCode, setExecutedCode] = useState(() => {
    try {
      const saved = localStorage.getItem(labStorageKey);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (typeof parsed.executedCode === 'string') return parsed.executedCode;
      }
    } catch {
      // ignore storage errors
    }
    return lab?.starterCode || '';
  });
  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(false);

  const saveLabDraft = (nextCode, nextExecuted) => {
    try {
      localStorage.setItem(
        labStorageKey,
        JSON.stringify({ code: nextCode, executedCode: nextExecuted })
      );
    } catch {
      // ignore storage errors
    }
  };

  // Multi-question quiz state (restored from localStorage)
  const questions = quiz?.questions?.length
    ? quiz.questions
    : quiz?.question
      ? [quiz]
      : [];
  const [answers, setAnswers] = useState(() => {
    try {
      const saved = localStorage.getItem(quizStorageKey);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  // Evaluate practice tasks dynamically against executedCode
  const tasks = lab?.tasks || [];
  const taskResults = tasks.map((task) => {
    let passed = false;
    try {
      passed = Boolean(task.check?.(executedCode));
    } catch {
      passed = false;
    }
    return { ...task, passed };
  });

  const passedCount = taskResults.filter((t) => t.passed).length;
  const allLabTasksPassed = tasks.length > 0 ? passedCount === tasks.length : false;

  useEffect(() => {
    if (tasks.length > 0 && allLabTasksPassed && onLabPass) {
      onLabPass(lesson.id);
    }
  }, [allLabTasksPassed, lesson?.id, onLabPass, tasks.length]);

  const handleSelectQuizOption = (qIdx, optIdx) => {
    if (answers[qIdx] !== undefined) return;
    const nextAnswers = { ...answers, [qIdx]: optIdx };
    setAnswers(nextAnswers);
    try {
      localStorage.setItem(quizStorageKey, JSON.stringify(nextAnswers));
    } catch {
      // ignore storage errors
    }

    const allCorrect =
      questions.length > 0 &&
      questions.every((q, i) => nextAnswers[i] === q.correctIndex);
    if (allCorrect && onQuizPass) {
      onQuizPass(lesson.id);
    }
  };

  const handleRetryQuiz = () => {
    setAnswers({});
    try {
      localStorage.removeItem(quizStorageKey);
    } catch {
      // ignore storage errors
    }
    if (onQuizReset) {
      onQuizReset(lesson.id);
    }
  };

  const handleResetCode = () => {
    const starter = lab?.starterCode || '';
    setCode(starter);
    setExecutedCode(starter);
    try {
      localStorage.removeItem(labStorageKey);
    } catch {
      // ignore storage errors
    }
    if (onLabReset) {
      onLabReset(lesson.id);
    }
  };

  const handleRunCode = () => {
    setExecutedCode(code);
    saveLabDraft(code, code);
  };

  const correctCount = questions.filter(
    (q, i) => answers[i] === q.correctIndex
  ).length;
  const allQuizCorrect =
    questions.length > 0 && correctCount === questions.length;

  const showLabSection = mode === 'all' || mode === 'lab';
  const showQuizSection = mode === 'all' || mode === 'quiz';

  // SQL execution result
  const sqlResult =
    lab?.type === 'sql' ? runMiniSql(executedCode, lab.dataset) : null;
  const sqlNumericScores = sqlResult
    ? sqlResult.rows
      .map((r) => r.score)
      .filter((s) => typeof s === 'number')
      .sort((a, b) => a - b)
    : [];
  const sqlMean =
    sqlNumericScores.length > 0
      ? (sqlNumericScores.reduce((a, b) => a + b, 0) / sqlNumericScores.length).toFixed(1)
      : '—';
  const sqlMedian =
    sqlNumericScores.length > 0
      ? sqlNumericScores.length % 2 === 1
        ? sqlNumericScores[Math.floor(sqlNumericScores.length / 2)]
        : (
          (sqlNumericScores[sqlNumericScores.length / 2 - 1] +
            sqlNumericScores[sqlNumericScores.length / 2]) /
          2
        ).toFixed(1)
      : '—';

  return (
    <div className="space-y-5">
      {/* Hands-on Code Practice Section */}
      {showLabSection && lab && (
        <div className="space-y-4">
          {tasks.length > 0 && (
            <div
              className={`rounded-xl border p-4 space-y-2.5 transition-colors ${allLabTasksPassed
                ? 'bg-brand-teal/10 border-brand-teal/40'
                : 'bg-brand-gray border-brand-navy/15'
                }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-brand-navy">
                  Practice Tasks ({passedCount}/{tasks.length})
                </span>
                {allLabTasksPassed && (
                  <Badge variant="success" size="sm">
                    <Sparkles size={11} className="mr-1 inline" />
                    Practice Passed
                  </Badge>
                )}
              </div>

              <div className="space-y-1.5">
                {taskResults.map((t) => (
                  <div
                    key={t.id}
                    className="flex items-center gap-2 text-xs text-brand-navy"
                  >
                    {t.passed ? (
                      <CheckCircle2 size={15} className="text-brand-teal shrink-0" />
                    ) : (
                      <Circle size={15} className="text-brand-navy/35 shrink-0" />
                    )}
                    <span className={t.passed ? 'font-semibold text-brand-black' : ''}>
                      {t.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Code Editor Panel (used for both HTML/CSS/JS and SQL) */}
          <div className="rounded-xl border border-brand-navy/15 overflow-hidden bg-brand-white">
            <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 bg-brand-navy text-brand-white">
              <div className="flex items-center gap-2">
                {lab.type === 'sql' ? (
                  <Database size={16} className="text-brand-teal" />
                ) : (
                  <Code2 size={16} className="text-brand-teal" />
                )}
                <span className="text-xs sm:text-sm font-bold">{lab.title}</span>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {/* {lab.hint && (
                  <button
                    type="button"
                    onClick={() => setShowHint((v) => !v)}
                    className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-md bg-brand-white/10 hover:bg-brand-white/20 transition-colors cursor-pointer"
                  >
                    <Lightbulb size={13} className="text-brand-teal" />
                    <span>{showHint ? 'Hide Hint' : 'Hint'}</span>
                  </button>
                )} */}
                {/* {lab.solutionCode && (
                  <button
                    type="button"
                    onClick={() => setShowSolution((v) => !v)}
                    className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-md bg-brand-white/10 hover:bg-brand-white/20 transition-colors cursor-pointer"
                  >
                    <Eye size={13} className="text-brand-teal" />
                    <span>{showSolution ? 'Hide Solution' : 'Solution'}</span>
                  </button>
                )} */}
                {/* <button
                  type="button"
                  onClick={() => {
                    setCode(lab.starterCode);
                    setExecutedCode(lab.starterCode);
                  }}
                  className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-md bg-brand-white/10 hover:bg-brand-white/20 transition-colors cursor-pointer"
                >
                  <RotateCcw size={13} />
                  <span>Reset</span>
                </button> */}
                <Button
                  size="sm"
                  variant="success"
                  icon={<Play size={13} />}
                  onClick={handleRunCode}
                >
                  {lab.type === 'sql' ? 'Run SQL & Check Output' : 'Run & Check Output'}
                </Button>
              </div>
            </div>

            <div className="p-4 space-y-3">
              <p className="text-xs text-brand-navy/80">{lab.instructions}</p>

              {showHint && lab.hint && (
                <div className="p-2.5 rounded-lg bg-brand-teal/15 border border-brand-teal/30 text-xs text-brand-navy">
                  <strong>Tip:</strong> {lab.hint}
                </div>
              )}

              {showSolution && lab.solutionCode && (
                <div className="p-3 rounded-lg bg-brand-gray border border-brand-navy/15 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-brand-navy">
                      Example Solution Code
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setCode(lab.solutionCode);
                        setExecutedCode(lab.solutionCode);
                        setShowSolution(false);
                      }}
                      className="text-xs font-semibold text-brand-blue hover:underline cursor-pointer"
                    >
                      Apply to Editor
                    </button>
                  </div>
                  <pre className="text-[11px] font-mono bg-brand-navy text-brand-white p-2.5 rounded-md overflow-x-auto">
                    {lab.solutionCode}
                  </pre>
                </div>
              )}

              {lab.type === 'sql' ? (
                <div className="space-y-4">
                  {/* Source Table Reference */}
                  <div className="space-y-1.5">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-brand-navy/60 block">
                      Source Table: {lab.tableName || 'learners'} ({lab.dataset?.length || 0} rows)
                    </span>
                    <div className="overflow-x-auto rounded-lg border border-brand-navy/15">
                      <table className="w-full text-xs text-left">
                        <thead className="bg-brand-gray text-brand-navy font-bold">
                          <tr>
                            <th className="px-3 py-2">id</th>
                            <th className="px-3 py-2">student</th>
                            <th className="px-3 py-2">track</th>
                            <th className="px-3 py-2">score</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-brand-navy/10">
                          {(lab.dataset || []).map((r) => (
                            <tr key={r.id} className="bg-brand-white">
                              <td className="px-3 py-1.5 font-mono text-brand-navy/60">{r.id}</td>
                              <td className="px-3 py-1.5 font-medium text-brand-navy">{r.student}</td>
                              <td className="px-3 py-1.5 text-brand-navy/80">{r.track}</td>
                              <td className="px-3 py-1.5 font-mono">
                                {r.score === null ? (
                                  <span className="text-red-600 font-semibold">NULL</span>
                                ) : r.score < 0 ? (
                                  <span className="text-red-600 font-semibold">{r.score}</span>
                                ) : (
                                  r.score
                                )}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* SQL Query Editor & Result */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-brand-navy/60 block">
                        SQL Query Editor
                      </span>
                      <textarea
                        value={code}
                        onChange={(e) => {
                          const val = e.target.value;
                          setCode(val);
                          saveLabDraft(val, executedCode);
                        }}
                        spellCheck={false}
                        rows={8}
                        className="w-full rounded-lg bg-brand-navy text-brand-white font-mono text-xs p-3 border border-brand-navy/20 focus:outline-none focus:ring-2 focus:ring-brand-blue resize-y"
                      />
                      <div className="flex flex-wrap items-center gap-2 pt-1">
                        {lab.hint && (
                          <button
                            type="button"
                            onClick={() => setShowHint((v) => !v)}
                            className="inline-flex items-center gap-1 text-xs px-2.5 py-1.5 rounded-lg border border-brand-navy/15 bg-brand-gray text-brand-navy hover:bg-brand-teal/15 transition-colors cursor-pointer font-medium"
                          >
                            <Lightbulb size={13} className="text-brand-teal" />
                            <span>{showHint ? 'Hide Hint' : 'Hint'}</span>
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={handleResetCode}
                          className="inline-flex items-center gap-1 text-xs px-2.5 py-1.5 rounded-lg border border-brand-navy/15 bg-brand-gray text-brand-navy hover:bg-brand-navy/10 transition-colors cursor-pointer font-medium"
                        >
                          <RotateCcw size={13} />
                          <span>Reset</span>
                        </button>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-brand-navy/60 block">
                        Query Output ({sqlResult?.rows?.length || 0} rows • Mean: {sqlMean} • Median: {sqlMedian})
                      </span>
                      {sqlResult?.error ? (
                        <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700 font-mono">
                          {sqlResult.error}
                        </div>
                      ) : (
                        <div className="overflow-x-auto rounded-lg border border-brand-navy/15 max-h-[195px]">
                          <table className="w-full text-xs text-left">
                            <thead className="bg-brand-navy text-brand-white font-semibold">
                              <tr>
                                <th className="px-3 py-2">student</th>
                                <th className="px-3 py-2">track</th>
                                <th className="px-3 py-2">score</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-brand-navy/10">
                              {sqlResult.rows.length > 0 ? (
                                sqlResult.rows.map((r) => (
                                  <tr key={r.id} className="bg-brand-white">
                                    <td className="px-3 py-1.5 font-medium text-brand-navy">{r.student}</td>
                                    <td className="px-3 py-1.5 text-brand-navy/80">{r.track}</td>
                                    <td className="px-3 py-1.5 font-mono font-bold text-brand-navy">
                                      {r.score === null ? 'NULL' : r.score}
                                    </td>
                                  </tr>
                                ))
                              ) : (
                                <tr>
                                  <td colSpan={3} className="px-3 py-4 text-center text-brand-navy/60">
                                    No rows matched your SQL query.
                                  </td>
                                </tr>
                              )}
                            </tbody>
                          </table>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-brand-navy/60 block">
                      Editable Code
                    </span>
                    <textarea
                      value={code}
                      onChange={(e) => {
                        const val = e.target.value;
                        setCode(val);
                        saveLabDraft(val, executedCode);
                      }}
                      spellCheck={false}
                      rows={11}
                      className="w-full rounded-lg bg-brand-navy text-brand-white font-mono text-xs p-3 border border-brand-navy/20 focus:outline-none focus:ring-2 focus:ring-brand-blue resize-y"
                    />
                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      {lab.hint && (
                        <button
                          type="button"
                          onClick={() => setShowHint((v) => !v)}
                          className="inline-flex items-center gap-1 text-xs px-2.5 py-1.5 rounded-lg border border-brand-navy/15 bg-brand-gray text-brand-navy hover:bg-brand-teal/15 transition-colors cursor-pointer font-medium"
                        >
                          <Lightbulb size={13} className="text-brand-teal" />
                          <span>{showHint ? 'Hide Hint' : 'Hint'}</span>
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={handleResetCode}
                        className="inline-flex items-center gap-1 text-xs px-2.5 py-1.5 rounded-lg border border-brand-navy/15 bg-brand-gray text-brand-navy hover:bg-brand-navy/10 transition-colors cursor-pointer font-medium"
                      >
                        <RotateCcw size={13} />
                        <span>Reset</span>
                      </button>
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-brand-navy/60 block">
                      Live Output
                    </span>
                    <iframe
                      title={`${lesson.title} Live Preview`}
                      srcDoc={executedCode}
                      sandbox="allow-scripts"
                      className="w-full h-[238px] rounded-lg border border-brand-navy/15 bg-brand-white"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Interactive Knowledge Check Quiz */}
      {showQuizSection && questions.length > 0 && (
        <div className="rounded-xl border border-brand-blue/25 bg-brand-blue/5 p-4 sm:p-5 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-brand-navy/10 pb-3">
            <div className="flex items-center gap-2">
              <HelpCircle size={17} className="text-brand-blue shrink-0" />
              <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-brand-navy">
                Knowledge Check ({correctCount}/{questions.length} Correct)
              </span>
            </div>
            <div className="flex items-center gap-2">
              {Object.keys(answers).length > 0 && (
                <button
                  type="button"
                  onClick={handleRetryQuiz}
                  className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-lg border border-brand-navy/15 bg-brand-white text-brand-navy hover:bg-brand-gray transition-colors cursor-pointer font-medium"
                >
                  <RotateCcw size={12} />
                  <span>Retry Quiz</span>
                </button>
              )}
              {(allQuizCorrect || (quizPassed && Object.keys(answers).length === 0)) && (
                <Badge variant="success" size="sm">
                  Passed
                </Badge>
              )}
            </div>
          </div>

          <div className="space-y-5">
            {questions.map((q, qIdx) => {
              const selected = answers[qIdx];
              const isAnswered = selected !== undefined;
              const isCorrect = selected === q.correctIndex;

              return (
                <div key={q.question} className="space-y-2.5">
                  <p className="text-sm font-semibold text-brand-black">
                    {qIdx + 1}. {q.question}
                  </p>

                  <div className="grid grid-cols-1 gap-2">
                    {q.options.map((opt, optIdx) => {
                      const isSelected = selected === optIdx;
                      const isOptCorrect = optIdx === q.correctIndex;
                      let optionStyle = isAnswered
                        ? 'border-brand-navy/10 bg-brand-white/70 text-brand-navy/60 cursor-not-allowed'
                        : 'border-brand-navy/15 bg-brand-white hover:border-brand-blue/50 text-brand-navy cursor-pointer';

                      if (isAnswered && isSelected) {
                        optionStyle = isOptCorrect
                          ? 'border-brand-teal bg-brand-teal/15 text-brand-black font-semibold cursor-default'
                          : 'border-red-400 bg-red-50 text-red-900 cursor-default';
                      }

                      return (
                        <button
                          key={opt}
                          type="button"
                          disabled={isAnswered}
                          onClick={() => handleSelectQuizOption(qIdx, optIdx)}
                          className={`w-full text-left px-3.5 py-2.5 rounded-lg border text-xs sm:text-sm transition-colors flex items-center justify-between gap-2 ${optionStyle}`}
                        >
                          <span>{opt}</span>
                          {isAnswered && isSelected && (
                            isOptCorrect ? (
                              <CheckCircle2 size={16} className="text-brand-teal shrink-0" />
                            ) : (
                              <XCircle size={16} className="text-red-500 shrink-0" />
                            )
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {isAnswered && (
                    <div
                      className={`p-3 rounded-lg text-xs ${isCorrect
                        ? 'bg-brand-teal/15 text-brand-navy border border-brand-teal/30'
                        : 'bg-red-50 text-red-800 border border-red-200'
                        }`}
                    >
                      {isCorrect ? (
                        <>
                          <strong>Correct!</strong> {q.explanation}
                        </>
                      ) : (
                        <>
                          <strong>Not quite.</strong> Review the lesson concepts and click &quot;Retry Quiz&quot; to try again.
                        </>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
