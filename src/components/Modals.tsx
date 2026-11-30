import React, { useState, useEffect } from 'react';
import {
  X,
  Gift,
  CheckCircle2,
  Lock,
  User,
  Trash2,
  BookOpen,
  GraduationCap,
  MapPin,
  ArrowRight,
} from 'lucide-react';
import { MAX_BIBLIKS, PRIZE_TIERS, TRACKS, type TrackId } from '../data/tracks';
import { BiblikCoinIcon } from './Icons';

interface ModalShellProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

function ModalShell({ open, onClose, title, children }: ModalShellProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#040318]/80 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-[26px] border border-cyan-400/45 bg-[#101040] p-6 sm:p-7 shadow-[0_0_50px_rgba(56,189,248,0.22)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-indigo-400/20 pb-4">
          <h2 className="font-[var(--font-display)] text-xl font-extrabold text-white">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть окно"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-indigo-400/30 bg-white/5 text-indigo-200 transition-colors hover:bg-white/15 hover:text-white cursor-pointer"
          >
            <X className="h-4.5 w-4.5" />
          </button>
        </div>
        <div className="mt-5">{children}</div>
      </div>
    </div>
  );
}

/* 1. Player Profile Modal */
interface PlayerModalProps {
  open: boolean;
  playerName: string;
  totalBibliks: number;
  completedTasksCount: number;
  onClose: () => void;
  onSaveName: (name: string) => void;
  onResetProgress: () => void;
}

export function PlayerModal({
  open,
  playerName,
  totalBibliks,
  completedTasksCount,
  onClose,
  onSaveName,
  onResetProgress,
}: PlayerModalProps) {
  const [draftName, setDraftName] = useState(playerName);
  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => {
    setDraftName(playerName);
    setConfirmReset(false);
  }, [open, playerName]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveName(draftName.trim());
    onClose();
  };

  return (
    <ModalShell open={open} onClose={onClose} title="Профиль игрока">
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label htmlFor="player-name-input" className="block text-sm font-bold text-indigo-100">
            Твоё имя или никнейм
          </label>
          <div className="relative mt-2">
            <User className="pointer-events-none absolute left-3.5 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-indigo-300" />
            <input
              id="player-name-input"
              type="text"
              maxLength={32}
              value={draftName}
              onChange={(e) => setDraftName(e.target.value)}
              placeholder="Например, Алексей"
              className="w-full rounded-xl border border-indigo-400/40 bg-[#09092c] py-3 pl-10 pr-4 text-sm font-semibold text-white placeholder:text-indigo-300/50 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/30"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 rounded-2xl border border-indigo-400/25 bg-white/[0.04] p-4">
          <div>
            <div className="text-xs font-semibold text-indigo-300">Собрано библиков</div>
            <div className="mt-1 flex items-center gap-2 font-[var(--font-display)] text-2xl font-black tabular-nums text-white">
              <BiblikCoinIcon className="h-6 w-6" />
              <span>
                {totalBibliks} / {MAX_BIBLIKS}
              </span>
            </div>
          </div>
          <div>
            <div className="text-xs font-semibold text-indigo-300">Выполнено заданий</div>
            <div className="mt-1 font-[var(--font-display)] text-2xl font-black tabular-nums text-cyan-300">
              {completedTasksCount} / 12
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold text-rose-300 hover:bg-rose-500/15 cursor-pointer"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span>Сбросить прогресс</span>
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-rose-200">Точно сбросить?</span>
              <button
                type="button"
                onClick={() => {
                  onResetProgress();
                  setConfirmReset(false);
                }}
                className="rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-rose-500 cursor-pointer"
              >
                Да, сбросить
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="rounded-lg bg-white/10 px-2.5 py-1.5 text-xs font-semibold text-indigo-200 hover:bg-white/20 cursor-pointer"
              >
                Отмена
              </button>
            </div>
          )}

          <button
            type="submit"
            className="rounded-full bg-gradient-to-r from-pink-500 via-fuchsia-500 to-purple-500 px-6 py-2.5 text-sm font-extrabold text-white shadow-[0_0_20px_rgba(232,121,249,0.5)] cursor-pointer"
          >
            Сохранить
          </button>
        </div>
      </form>
    </ModalShell>
  );
}

/* 2. Prizes & Bibliks Progress Modal */
interface PrizesModalProps {
  open: boolean;
  totalBibliks: number;
  playerName: string;
  onClose: () => void;
}

export function PrizesModal({ open, totalBibliks, playerName, onClose }: PrizesModalProps) {
  const percent = Math.min(100, Math.round((totalBibliks / MAX_BIBLIKS) * 100));

  return (
    <ModalShell open={open} onClose={onClose} title="Призы и твои библики">
      <div className="space-y-5">
        <div className="rounded-2xl border border-indigo-400/30 bg-[#0a0b33] p-4">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <BiblikCoinIcon className="h-7 w-7" />
              <div>
                <div className="text-xs font-semibold text-indigo-300">Баланс игрока</div>
                <div className="font-[var(--font-display)] text-xl font-black tabular-nums text-white">
                  {totalBibliks} из {MAX_BIBLIKS} библиков
                </div>
              </div>
            </div>
            <span className="font-[var(--font-display)] text-lg font-extrabold tabular-nums text-cyan-300">
              {percent}%
            </span>
          </div>
          <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-indigo-950">
            <div
              className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-fuchsia-500 to-emerald-400 transition-all duration-300"
              style={{ width: `${percent}%` }}
            />
          </div>
        </div>

        <div className="space-y-3">
          {PRIZE_TIERS.map((tier) => {
            const unlocked = totalBibliks >= tier.minBibliks;
            return (
              <div
                key={tier.id}
                className={`flex items-start gap-3.5 rounded-2xl border p-4 ${
                  unlocked
                    ? 'border-emerald-400/55 bg-emerald-500/12'
                    : 'border-indigo-400/25 bg-white/[0.03]'
                }`}
              >
                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                    unlocked ? 'bg-emerald-500 text-[#05291c]' : 'bg-indigo-900/80 text-indigo-300'
                  }`}
                >
                  {unlocked ? <CheckCircle2 className="h-6 w-6" /> : <Lock className="h-5 w-5" />}
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-[var(--font-display)] text-sm font-extrabold text-white">{tier.title}</h3>
                    <span
                      className={`text-xs font-extrabold tabular-nums ${
                        unlocked ? 'text-emerald-300' : 'text-indigo-300'
                      }`}
                    >
                      от {tier.minBibliks} Б
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-indigo-100/80">{tier.description}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex items-start gap-3 rounded-2xl border border-fuchsia-400/35 bg-fuchsia-500/10 p-4 text-xs leading-relaxed text-indigo-100">
          <Gift className="mt-0.5 h-5 w-5 shrink-0 text-fuchsia-300" />
          <div>
            Покажи этот экран волонтёру на площадке кафедры БИД БГИИК, чтобы обменять накопленные библики на приз.
            {totalBibliks >= 12 && (
              <div className="mt-1.5 font-bold text-cyan-200">
                Игрок: {playerName || 'Новый игрок'} · Подтверждённый результат: {totalBibliks} Б
              </div>
            )}
          </div>
        </div>
      </div>
    </ModalShell>
  );
}

/* 3. About Department Modal */
interface AboutModalProps {
  open: boolean;
  onClose: () => void;
  onSelectTrack: (trackId: TrackId) => void;
}

export function AboutDepartmentModal({ open, onClose, onSelectTrack }: AboutModalProps) {
  return (
    <ModalShell open={open} onClose={onClose} title="О кафедре БИД — БГИИК">
      <div className="space-y-5 text-sm leading-relaxed text-indigo-100/90">
        <p>
          <strong className="text-white">Кафедра библиотечно-информационной деятельности БГИИК</strong> готовит
          специалистов, которые управляют знаниями, создают современные медиапроекты, выпускают книги и превращают
          библиотеки в креативные культурные центры нового поколения.
        </p>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="rounded-2xl border border-indigo-400/25 bg-white/[0.04] p-4">
            <div className="flex items-center gap-2 font-bold text-cyan-300">
              <GraduationCap className="h-4.5 w-4.5" />
              <span>Современная практика</span>
            </div>
            <p className="mt-1.5 text-xs text-indigo-100/80">
              Работа с электронными каталогами, цифровыми архивами, издательской вёрсткой и грантовыми проектами с
              первого курса.
            </p>
          </div>
          <div className="rounded-2xl border border-indigo-400/25 bg-white/[0.04] p-4">
            <div className="flex items-center gap-2 font-bold text-fuchsia-300">
              <MapPin className="h-4.5 w-4.5" />
              <span>Площадка БГИИК</span>
            </div>
            <p className="mt-1.5 text-xs text-indigo-100/80">
              Белгородский государственный институт искусств и культуры. Приходи на стенд кафедры за призами!
            </p>
          </div>
        </div>

        <div>
          <div className="mb-2.5 flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-indigo-300">
            <BookOpen className="h-4 w-4" />
            <span>Попробуй направления в игре</span>
          </div>
          <div className="space-y-2">
            {TRACKS.map((track) => (
              <button
                key={track.id}
                type="button"
                onClick={() => {
                  onClose();
                  onSelectTrack(track.id);
                }}
                className="flex w-full items-center justify-between rounded-xl border border-indigo-400/30 bg-white/[0.04] px-4 py-3 text-left transition-colors hover:border-cyan-400/60 hover:bg-white/10 cursor-pointer"
              >
                <div>
                  <span className="text-[11px] font-bold uppercase text-cyan-300">{track.badge}</span>
                  <div className="text-sm font-bold text-white">{track.title}</div>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-indigo-200" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </ModalShell>
  );
}
