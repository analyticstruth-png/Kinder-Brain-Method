// src/types/gameTypes.ts
export interface GameCompleteCallback {
    (timeSpent: number): void;
}

export interface GameProps {
    onComplete?: GameCompleteCallback;
    onGameComplete?: GameCompleteCallback;
    difficulty?: 'easy' | 'medium' | 'hard';
    duration?: number;
}

export interface MemoryMatchProps extends GameProps {
    onWin?: () => void;
}

export interface PatternPuzzlesProps extends GameProps {
    // Pattern puzzles specific props
}

export interface ShapeSortingProps extends GameProps {
    // Shape sorting specific props
}

export interface CountingFunProps extends GameProps {
    // Counting fun specific props
}

export interface FocusBuilderProps extends GameProps {
    // Focus builder specific props
}