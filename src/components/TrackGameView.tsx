import React, { useState, useEffect } from 'react';
import { ArrowLeft, ArrowRight, Pencil, Save, X, CheckCircle2, FileText } from 'lucide-react';
import { TRACKS, type TrackDefinition, type TrackId } from '../data/tracks';
import { BiblikCoinIcon, ShieldStarBadgeIcon } from './Icons';

export interface UserTaskOverride {
  title: string;
  body: string;
}

interface TrackGameViewProps {
  track: TrackDefinition;
  taskTexts: Record<string, UserTaskOverride>;
  taskScores: Record<string, number>;
  onSaveTaskText: (taskId: string, title: string, body: string) => void;
  onSetTaskScore: (taskId: string, points: number) => void;
  onGoHome: () => void;
  onSelectTrack: (trackId: TrackId) => void;
}

const ACCENT_MAP = {
  blue: {
    ring: 'border-cyan-400/55 shadow-[0_0_32px_rgba(56,189,248,0.22)]',
    badge: 'bg-gradient-to-r from-sky-400 to-blue-600',
    button: 'bg-gradient-to-r from-sky-400 via-cyan-400 to-blue-500 shadow-[0_0_20px_rgba(56,189,248,0.5)]',
    text: 'text-cyan-300',
  },
  magenta: {
    ring: 'border-fuchsia-400/55 shadow-[0_0_32px_rgba(232,121,249,0.22)]',
    badge: 'bg-gradient-to-r from-violet-500 to-fuchsia-600',
    button: 'bg-gradient-to-r from-pink-500 via-fuchsia-500 to-purple-500 shadow-[0_0_20px_rgba(232,121,249,0.5)]',
    text: 'text-fuchsia-300',
  },
  emerald: {
    ring: 'border-emerald-400/55 shadow-[0_0_32px_rgba(52,211,153,0.22)]',
    badge: 'bg-gradient-to-r from-emerald-400 to-teal-600',
    button: 'bg-gradient-to-r from-emerald-400 via-green-400 to-teal-500 shadow-[0_0_20px_rgba(52,211,153,0.5)]',
    text: 'text-emerald-300',
  },
};

export function TrackGameView({
  track,
  taskTexts,
  taskScores,
  onSaveTaskText,
  onSetTaskScore,
  onGoHome,
  onSelectTrack,
}: TrackGameViewProps) {
  const accent = ACCENT_MAP[track.theme];
  const [editingTaskId, setEditingTaskId] = useState<string | null>(null);
  const [draftTitle, setDraftTitle] = useState('');
  const [draftBody, setDraftBody] = useState('');

  useEffect(() => {
    setEditingTaskId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [track.id]);

  const trackEarned = track.tasks.reduce((sum, t) => sum + (taskScores[t.id] ?? 0), 0);
  const otherTracks = TRACKS.filter((t) => t.id !== track.id);

  const startEditing = (taskId: string) => {
    const existing = taskTexts[taskId];
    setDraftTitle(existing?.title ?? '');
    setDraftBody(existing?.body ?? '');
    setEditingTaskId(taskId);
  };

  const saveEdit = (taskId: string) => {
    onSaveTaskText(taskId, draftTitle.trim(), draftBody.trim());
    setEditingTaskId(null);
  };

  return (
    <section className="relative z-10 mx-auto max-w-[1000px] px-4 pt-6 pb-20 sm:px-6 lg:px-8">
      {/* Top Return Bar */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onGoHome}
          className="inline-flex items-center gap-2 rounded-full border border-indigo-400/35 bg-[#121348]/85 px-4 py-2 text-sm font-bold text-indigo-100 transition-colors hover:border-cyan-400/60 hover:text-white cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>На главную</span>
        </button>

        <div className="inline-flex items-center gap-2 rounded-full border border-indigo-400/35 bg-[#121348]/85 px-4 py-1.5 text-sm font-bold tabular-nums text-white">
          <BiblikCoinIcon className="h-5 w-5" />
          <span>
            {trackEarned} / {track.maxPoints} Б в треке
          </span>
        </div>
      </div>

      {/* Track Header Card */}
      <div className={`overflow-hidden rounded-[26px] border bg-[#101142]/88 backdrop-blur-xl ${accent.ring}`}>
        <div className="grid grid-cols-1 md:grid-cols-12">
          <div className="relative h-48 md:h-auto md:col-span-4 overflow-hidden">
            <img
              src={track.image}
              alt={track.title}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#101142] via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:to-[#101142]" />
          </div>

          <div className="p-6 md:col-span-8">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-extrabold text-white ${accent.badge}`}
            >
              <ShieldStarBadgeIcon className="h-3.5 w-3.5" />
              {track.badge}
            </span>

            <h1 className="mt-3 font-[var(--font-display)] text-2xl font-black text-white sm:text-3xl">
              {track.title}
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-indigo-100/85">{track.description}</p>
            <p className="mt-4 text-xs text-indigo-200/75">
              Заполни задания своим текстом прямо здесь или отправь тексты заданий в чат — они сразу появятся в треке.
            </p>
          </div>
        </div>
      </div>

      {/* 4 Editable Task Slots for User's Own Content */}
      <div className="mt-6 space-y-4">
        {track.tasks.map((task) => {
          const custom = taskTexts[task.id];
          const isEditing = editingTaskId === task.id;
          const score = taskScores[task.id] ?? 0;
          const hasText = Boolean(custom?.title || custom?.body);

          return (
            <div
              key={task.id}
              className="rounded-[22px] border border-indigo-400/30 bg-[#111245]/88 p-5 sm:p-6 shadow-[0_12px_34px_rgba(4,4,28,0.5)] backdrop-blur-xl"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className={`text-xs font-extrabold uppercase tracking-wider ${accent.text}`}>
                    Задание {task.number} из {track.tasks.length}
                  </span>
                  {score > 0 && (
                    <span className="inline-flex items-center gap-1 text-xs font-bold tabular-nums text-emerald-300">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      {score} Б
                    </span>
                  )}
                </div>

                {!isEditing && (
                  <button
                    type="button"
                    onClick={() => startEditing(task.id)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-indigo-400/35 bg-white/5 px-3.5 py-1.5 text-xs font-bold text-indigo-100 transition-colors hover:border-cyan-400/60 hover:bg-white/10 hover:text-white cursor-pointer"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                    <span>{hasText ? 'Редактировать текст' : 'Добавить свой текст'}</span>
                  </button>
                )}
              </div>

              {isEditing ? (
                <div className="mt-4 space-y-3">
                  <div>
                    <label
                      htmlFor={`task-title-${task.id}`}
                      className="block text-xs font-bold text-indigo-200 mb-1.5"
                    >
                      Заголовок задания
                    </label>
                    <input
                      id={`task-title-${task.id}`}
                      type="text"
                      value={draftTitle}
                      onChange={(e) => setDraftTitle(e.target.value)}
                      placeholder={`Например, Задание ${task.number}`}
                      className="w-full rounded-xl border border-indigo-400/40 bg-[#09092c] px-4 py-2.5 text-sm font-semibold text-white placeholder:text-indigo-300/45 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/30"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor={`task-body-${task.id}`}
                      className="block text-xs font-bold text-indigo-200 mb-1.5"
                    >
                      Текст задания
                    </label>
                    <textarea
                      id={`task-body-${task.id}`}
                      rows={4}
                      value={draftBody}
                      onChange={(e) => setDraftBody(e.target.value)}
                      placeholder="Вставь или напиши сюда свой текст задания..."
                      className="w-full rounded-xl border border-indigo-400/40 bg-[#09092c] px-4 py-3 text-sm leading-relaxed text-white placeholder:text-indigo-300/45 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/30"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-end gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => setEditingTaskId(null)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-indigo-400/35 bg-white/5 px-4 py-2 text-xs font-bold text-indigo-200 hover:bg-white/10 cursor-pointer"
                    >
                      <X className="h-3.5 w-3.5" />
                      <span>Отмена</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => saveEdit(task.id)}
                      className={`inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-xs font-extrabold text-white ring-1 ring-white/40 cursor-pointer ${accent.button}`}
                    >
                      <Save className="h-3.5 w-3.5" />
                      <span>Сохранить</span>
                    </button>
                  </div>
                </div>
              ) : hasText ? (
                <div className="mt-3">
                  {custom?.title && (
                    <h2 className="font-[var(--font-display)] text-lg font-extrabold text-white">
                      {custom.title}
                    </h2>
                  )}
                  {custom?.body && (
                    <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-indigo-100/90">
                      {custom.body}
                    </p>
                  )}

                  {/* Bibliks toggle when custom task is filled */}
                  <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-indigo-400/20 pt-3">
                    <span className="text-xs font-semibold text-indigo-300">Начислить библики:</span>
                    {[0, 1, 2, 3].map((pts) => (
                      <button
                        key={pts}
                        type="button"
                        onClick={() => onSetTaskScore(task.id, pts)}
                        className={`rounded-full px-3 py-1 text-xs font-bold tabular-nums transition-colors cursor-pointer ${
                          score === pts
                            ? 'bg-cyan-400 text-[#080726]'
                            : 'border border-indigo-400/30 bg-white/5 text-indigo-200 hover:bg-white/10'
                        }`}
                      >
                        {pts} Б
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="mt-3 flex items-center gap-3 rounded-xl border border-dashed border-indigo-400/30 bg-white/[0.02] px-4 py-4 text-sm text-indigo-200/75">
                  <FileText className="h-5 w-5 shrink-0 text-indigo-300/70" />
                  <span>Здесь будет твой текст для задания {task.number}.</span>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Quick switch to other tracks */}
      <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {otherTracks.map((nextTrack) => (
          <button
            key={nextTrack.id}
            type="button"
            onClick={() => onSelectTrack(nextTrack.id)}
            className="flex items-center justify-between rounded-2xl border border-indigo-400/30 bg-[#111245]/75 px-5 py-4 text-left transition-colors hover:border-cyan-400/60 hover:bg-white/[0.08] cursor-pointer"
          >
            <div>
              <div className="text-[11px] font-bold uppercase text-indigo-300">{nextTrack.badge}</div>
              <div className="text-sm font-bold text-white">{nextTrack.title}</div>
            </div>
            <ArrowRight className="h-4 w-4 shrink-0 text-cyan-300" />
          </button>
        ))}
      </div>
    </section>
  );
}
