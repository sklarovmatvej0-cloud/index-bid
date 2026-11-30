import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, User, Menu, X, CheckCircle2 } from 'lucide-react';
import { TRACKS, MAX_BIBLIKS, type TrackId } from '../data/tracks';
import { BiblikCoinIcon, OpenBookMarkIcon } from './Icons';

interface NavbarProps {
  activeView: 'home' | TrackId;
  totalBibliks: number;
  playerName: string;
  trackScores: Record<TrackId, number>;
  onGoHome: () => void;
  onSelectTrack: (trackId: TrackId) => void;
  onOpenAbout: () => void;
  onOpenPrizes: () => void;
  onOpenProfile: () => void;
}

export function Navbar({
  activeView,
  totalBibliks,
  playerName,
  trackScores,
  onGoHome,
  onSelectTrack,
  onOpenAbout,
  onOpenPrizes,
  onOpenProfile,
}: NavbarProps) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const handleTrackPick = (trackId: TrackId) => {
    setDropdownOpen(false);
    setMobileMenuOpen(false);
    onSelectTrack(trackId);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-indigo-400/20 bg-[#0a0a2e]/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-[1220px] items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        {/* Left: Brand Lockup */}
        <button
          type="button"
          onClick={onGoHome}
          className="group flex shrink-0 items-center gap-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-xl"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-rose-500 via-pink-600 to-rose-600 shadow-[0_0_20px_rgba(244,63,94,0.45)] transition-transform duration-200 group-hover:scale-105">
            <OpenBookMarkIcon className="h-6 w-6" />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-[var(--font-display)] text-[14px] font-black tracking-wide text-white sm:text-[15px] whitespace-nowrap">
              ИНФОПОЛИС БИД - БГИИК
            </span>
            <span className="text-[10px] font-semibold tracking-[0.06em] text-indigo-200/75 whitespace-nowrap">
              ИНТЕРАКТИВНАЯ ИГРА КАФЕДРЫ БИД
            </span>
          </span>
        </button>

        {/* Center: Primary Navigation */}
        <nav className="hidden md:flex items-center gap-2 lg:gap-4" aria-label="Основная навигация">
          <button
            type="button"
            onClick={onGoHome}
            className={`whitespace-nowrap shrink-0 rounded-full px-5 py-2 text-sm font-bold transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
              activeView === 'home'
                ? 'bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-600 text-white shadow-[0_0_20px_rgba(139,92,246,0.65)] ring-1 ring-purple-300/40'
                : 'text-indigo-100/85 hover:bg-white/10 hover:text-white'
            }`}
          >
            Главная
          </button>

          {/* Dropdown: Проф-треки */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setDropdownOpen((v) => !v)}
              aria-expanded={dropdownOpen}
              className={`flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                activeView !== 'home'
                  ? 'bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-600 text-white shadow-[0_0_18px_rgba(139,92,246,0.55)] ring-1 ring-purple-300/40'
                  : 'text-indigo-100/90 hover:bg-white/10 hover:text-white'
              }`}
            >
              <span>Проф-треки</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${dropdownOpen ? 'rotate-180' : ''}`}
              />
            </button>

            {dropdownOpen && (
              <div className="absolute left-0 mt-2.5 w-80 overflow-hidden rounded-2xl border border-indigo-400/35 bg-[#101040]/95 p-2 shadow-[0_20px_50px_rgba(4,4,26,0.85)] backdrop-blur-xl">
                {TRACKS.map((track) => {
                  const score = trackScores[track.id] || 0;
                  const dotColor =
                    track.theme === 'blue'
                      ? 'bg-sky-400'
                      : track.theme === 'magenta'
                        ? 'bg-fuchsia-400'
                        : 'bg-emerald-400';

                  return (
                    <button
                      key={track.id}
                      type="button"
                      onClick={() => handleTrackPick(track.id)}
                      className={`flex w-full items-start gap-3 rounded-xl px-3 py-2.5 text-left transition-colors duration-150 cursor-pointer ${
                        activeView === track.id
                          ? 'bg-indigo-500/30 text-white'
                          : 'text-indigo-100 hover:bg-white/10'
                      }`}
                    >
                      <span className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ${dotColor}`} />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-300">
                            {track.badge}
                          </span>
                          <span className="flex items-center gap-1 text-xs font-bold tabular-nums text-cyan-300">
                            {score >= track.maxPoints && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />}
                            {score} / {track.maxPoints} Б
                          </span>
                        </div>
                        <p className="truncate text-sm font-semibold text-white">{track.title}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={onOpenAbout}
            className="whitespace-nowrap shrink-0 rounded-full px-4 py-2 text-sm font-semibold text-indigo-100/90 transition-colors duration-150 hover:bg-white/10 hover:text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            О кафедре
          </button>
        </nav>

        {/* Right: Score Counter + Player Button */}
        <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={onOpenPrizes}
            title="Посмотреть прогресс и призы"
            className="flex items-center gap-2 whitespace-nowrap shrink-0 rounded-full border border-indigo-400/45 bg-[#121348]/90 py-1.5 pl-2 pr-3.5 text-sm font-bold text-white shadow-[0_0_16px_rgba(99,102,241,0.25)] transition-all duration-200 hover:border-cyan-400/70 hover:bg-[#191a5c] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            <BiblikCoinIcon className="h-6 w-6 shrink-0" />
            <span className="tabular-nums tracking-tight">
              {totalBibliks} <span className="font-medium text-indigo-200/75">/ {MAX_BIBLIKS}</span>
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenProfile}
            className="hidden sm:flex items-center gap-2 whitespace-nowrap shrink-0 rounded-full border border-indigo-400/45 bg-[#121348]/90 px-4 py-1.5 text-sm font-semibold text-indigo-50 shadow-[0_0_16px_rgba(99,102,241,0.2)] transition-all duration-200 hover:border-fuchsia-400/70 hover:bg-[#191a5c] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            <User className="h-4 w-4 text-indigo-200" />
            <span className="max-w-[130px] truncate">{playerName || 'Новый игрок'}</span>
          </button>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label={mobileMenuOpen ? 'Закрыть меню' : 'Открыть меню'}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-400/35 bg-[#121348]/90 text-white md:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-indigo-400/20 bg-[#0b0b34]/95 px-4 py-4 backdrop-blur-xl md:hidden">
          <div className="flex flex-col gap-2">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onGoHome();
              }}
              className={`rounded-xl px-4 py-2.5 text-left text-sm font-bold ${
                activeView === 'home' ? 'bg-violet-600 text-white' : 'text-indigo-100 hover:bg-white/10'
              }`}
            >
              Главная
            </button>
            <div className="px-2 pt-2 pb-1 text-xs font-bold uppercase tracking-wider text-indigo-300/80">
              Проф-треки
            </div>
            {TRACKS.map((track) => (
              <button
                key={track.id}
                type="button"
                onClick={() => handleTrackPick(track.id)}
                className="flex items-center justify-between rounded-xl px-4 py-2 text-left text-sm font-medium text-indigo-100 hover:bg-white/10"
              >
                <span className="truncate">{track.title}</span>
                <span className="ml-2 shrink-0 text-xs font-bold tabular-nums text-cyan-300">
                  {trackScores[track.id] || 0}/{track.maxPoints}
                </span>
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAbout();
              }}
              className="rounded-xl px-4 py-2.5 text-left text-sm font-semibold text-indigo-100 hover:bg-white/10"
            >
              О кафедре
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenProfile();
              }}
              className="mt-1 flex items-center gap-2 rounded-xl border border-indigo-400/35 bg-white/5 px-4 py-2.5 text-left text-sm font-semibold text-white"
            >
              <User className="h-4 w-4 text-cyan-300" />
              <span>{playerName || 'Новый игрок'}</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
