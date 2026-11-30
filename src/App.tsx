/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import { TRACKS, type TrackId } from './data/tracks';
import { CosmicBackdrop } from './components/CosmicBackdrop';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { HowToPlaySection } from './components/HowToPlaySection';
import { TracksSection } from './components/TracksSection';
import { TrackGameView, type UserTaskOverride } from './components/TrackGameView';
import { PlayerModal, PrizesModal, AboutDepartmentModal } from './components/Modals';

interface SavedProgress {
  playerName: string;
  taskScores: Record<string, number>;
  taskTexts: Record<string, UserTaskOverride>;
}

const STORAGE_KEY = 'infopolis_bid_progress_v2';

function loadProgress(): SavedProgress {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { playerName: '', taskScores: {}, taskTexts: {} };
    const parsed = JSON.parse(raw) as Partial<SavedProgress>;
    return {
      playerName: typeof parsed.playerName === 'string' ? parsed.playerName : '',
      taskScores: parsed.taskScores && typeof parsed.taskScores === 'object' ? parsed.taskScores : {},
      taskTexts: parsed.taskTexts && typeof parsed.taskTexts === 'object' ? parsed.taskTexts : {},
    };
  } catch {
    return { playerName: '', taskScores: {}, taskTexts: {} };
  }
}

export default function App() {
  const [progress, setProgress] = useState<SavedProgress>(() => loadProgress());
  const [activeView, setActiveView] = useState<'home' | TrackId>('home');
  const [profileOpen, setProfileOpen] = useState(false);
  const [prizesOpen, setPrizesOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors in private mode
    }
  }, [progress]);

  const { totalBibliks, trackScores, completedCounts, completedTasksCount } = useMemo(() => {
    const scores: Record<TrackId, number> = {
      library: 0,
      publishing: 0,
      management: 0,
    };
    const counts: Record<TrackId, number> = {
      library: 0,
      publishing: 0,
      management: 0,
    };

    let total = 0;
    let totalDone = 0;

    for (const track of TRACKS) {
      for (const task of track.tasks) {
        const pts = progress.taskScores[task.id] ?? 0;
        if (pts > 0) {
          scores[track.id] += pts;
          counts[track.id] += 1;
          total += pts;
          totalDone += 1;
        }
      }
    }

    return {
      totalBibliks: total,
      trackScores: scores,
      completedCounts: counts,
      completedTasksCount: totalDone,
    };
  }, [progress.taskScores]);

  const handleSaveTaskText = (taskId: string, title: string, body: string) => {
    setProgress((prev) => ({
      ...prev,
      taskTexts: {
        ...prev.taskTexts,
        [taskId]: { title, body },
      },
    }));
  };

  const handleSetTaskScore = (taskId: string, points: number) => {
    setProgress((prev) => ({
      ...prev,
      taskScores: {
        ...prev.taskScores,
        [taskId]: points,
      },
    }));
  };

  const handleSaveName = (name: string) => {
    setProgress((prev) => ({ ...prev, playerName: name }));
  };

  const handleResetProgress = () => {
    setProgress((prev) => ({ ...prev, taskScores: {} }));
    setActiveView('home');
  };

  const handleScrollToTracks = () => {
    if (activeView !== 'home') {
      setActiveView('home');
      setTimeout(() => {
        document.getElementById('tracks-section')?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      document.getElementById('tracks-section')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const activeTrack = activeView === 'home' ? undefined : TRACKS.find((t) => t.id === activeView);

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-[#080726] text-white">
      <CosmicBackdrop />

      <Navbar
        activeView={activeView}
        totalBibliks={totalBibliks}
        playerName={progress.playerName}
        trackScores={trackScores}
        onGoHome={() => {
          setActiveView('home');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onSelectTrack={(trackId) => setActiveView(trackId)}
        onOpenAbout={() => setAboutOpen(true)}
        onOpenPrizes={() => setPrizesOpen(true)}
        onOpenProfile={() => setProfileOpen(true)}
      />

      <main className="relative z-10">
        {activeView === 'home' || !activeTrack ? (
          <>
            <HeroSection
              onStartGame={handleScrollToTracks}
              onOpenPrizes={() => setPrizesOpen(true)}
            />
            <HowToPlaySection
              onScrollToTracks={handleScrollToTracks}
              onOpenPrizes={() => setPrizesOpen(true)}
            />
            <TracksSection
              trackScores={trackScores}
              completedCounts={completedCounts}
              onSelectTrack={(trackId) => setActiveView(trackId)}
            />
          </>
        ) : (
          <TrackGameView
            track={activeTrack}
            taskTexts={progress.taskTexts}
            taskScores={progress.taskScores}
            onSaveTaskText={handleSaveTaskText}
            onSetTaskScore={handleSetTaskScore}
            onGoHome={() => setActiveView('home')}
            onSelectTrack={(trackId) => setActiveView(trackId)}
          />
        )}
      </main>

      <PlayerModal
        open={profileOpen}
        playerName={progress.playerName}
        totalBibliks={totalBibliks}
        completedTasksCount={completedTasksCount}
        onClose={() => setProfileOpen(false)}
        onSaveName={handleSaveName}
        onResetProgress={handleResetProgress}
      />

      <PrizesModal
        open={prizesOpen}
        totalBibliks={totalBibliks}
        playerName={progress.playerName}
        onClose={() => setPrizesOpen(false)}
      />

      <AboutDepartmentModal
        open={aboutOpen}
        onClose={() => setAboutOpen(false)}
        onSelectTrack={(trackId) => setActiveView(trackId)}
      />
    </div>
  );
}
