"use client";

import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  RotateCcw,
} from "lucide-react";

export const PLAYBACK_SPEEDS = [0.5, 1, 1.5, 2] as const;
export type PlaybackSpeed = (typeof PLAYBACK_SPEEDS)[number];

interface StepControlsProps {
  currentStep: number;
  totalSteps: number;
  onPrev: () => void;
  onNext: () => void;
  onReset: () => void;
  isPlaying?: boolean;
  onTogglePlay?: () => void;
  speed?: PlaybackSpeed;
  onSpeedChange?: (speed: PlaybackSpeed) => void;
  showPlayback?: boolean;
  reducedMotion?: boolean;
  label?: string;
}

export function StepControls({
  currentStep,
  totalSteps,
  onPrev,
  onNext,
  onReset,
  isPlaying = false,
  onTogglePlay,
  speed = 1,
  onSpeedChange,
  showPlayback = true,
  reducedMotion = false,
  label = "Step navigation",
}: StepControlsProps) {
  const atStart = currentStep <= 0;
  const atEnd = currentStep >= totalSteps - 1;

  return (
    <div
      className="flex flex-wrap items-center justify-between gap-2 border-t border-fd-border bg-fd-muted/40 px-4 py-2.5"
      role="group"
      aria-label={label}
    >
      <div className="flex flex-wrap items-center gap-1.5">
        <button
          type="button"
          onClick={onPrev}
          disabled={atStart}
          aria-label="Previous step"
          className="inline-flex min-h-9 items-center gap-1 rounded-md border border-fd-border bg-fd-background px-2.5 py-1.5 text-xs font-medium text-fd-foreground transition-colors hover:bg-fd-accent disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>មុន</span>
        </button>

        {showPlayback && onTogglePlay ? (
          <button
            type="button"
            onClick={onTogglePlay}
            aria-label={isPlaying ? "Pause animation" : "Play animation"}
            aria-pressed={isPlaying}
            className="inline-flex min-h-9 items-center gap-1.5 rounded-md border border-fd-border bg-fd-primary px-3 py-1.5 text-xs font-medium text-fd-primary-foreground transition-opacity hover:opacity-90"
          >
            {isPlaying ? (
              <>
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                <span>ផ្អាក</span>
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{atEnd ? "លេងឡើងវិញ" : "លេង"}</span>
              </>
            )}
          </button>
        ) : null}

        <button
          type="button"
          onClick={onNext}
          disabled={atEnd}
          aria-label="Next step"
          className="inline-flex min-h-9 items-center gap-1 rounded-md border border-fd-border bg-fd-background px-2.5 py-1.5 text-xs font-medium text-fd-foreground transition-colors hover:bg-fd-accent disabled:cursor-not-allowed disabled:opacity-40"
        >
          <span>បន្ទាប់</span>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={onReset}
          aria-label="Replay from step 1"
          className="inline-flex min-h-9 items-center gap-1 rounded-md border border-fd-border bg-fd-background px-2.5 py-1.5 text-xs font-medium text-fd-muted-foreground transition-colors hover:bg-fd-accent hover:text-fd-foreground"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="hidden sm:inline">សារឡើងវិញ</span>
        </button>
      </div>

      <div className="flex items-center gap-3">
        {showPlayback && onSpeedChange ? (
          <label className="inline-flex items-center gap-1.5 text-xs text-fd-muted-foreground">
            <span>ល្បឿន</span>
            <select
              aria-label="Playback speed"
              value={speed}
              onChange={(e) => onSpeedChange(Number(e.target.value) as PlaybackSpeed)}
              className="rounded-md border border-fd-border bg-fd-background px-2 py-1 font-mono text-xs text-fd-foreground"
            >
              {PLAYBACK_SPEEDS.map((option) => (
                <option key={option} value={option}>
                  {option}x
                </option>
              ))}
            </select>
          </label>
        ) : null}

        <span
          className="font-mono text-xs text-fd-muted-foreground"
          aria-live="polite"
        >
          {currentStep + 1} / {totalSteps}
          {reducedMotion ? " (Reduced motion)" : ""}
        </span>
      </div>
    </div>
  );
}
