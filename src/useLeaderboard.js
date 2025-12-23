import { STORAGE_KEYS } from './constants.js';
import { StorageManager } from './storage.js';

export function useLeaderboard(leaderboardTab, selectedDifficulty, score, formattedTime, moves, playerName, scoreSaved, audioManager) {
    const { ref, computed } = Vue;

    const getLeaderboard = computed(() => {
        const leaderboard = StorageManager.get(STORAGE_KEYS.LEADERBOARD, {});
        return leaderboard[leaderboardTab.value] || [];
    });

    const saveScore = () => {
        if (!playerName.value.trim() || scoreSaved.value) return;

        const leaderboard = StorageManager.get(STORAGE_KEYS.LEADERBOARD, {});
        const diffId = selectedDifficulty.value.id;
        
        if (!leaderboard[diffId]) {
            leaderboard[diffId] = [];
        }

        leaderboard[diffId].push({
            name: playerName.value.trim(),
            score: score.value,
            time: formattedTime.value,
            moves: moves.value,
            date: new Date().toISOString()
        });

        leaderboard[diffId].sort((a, b) => b.score - a.score);
        leaderboard[diffId] = leaderboard[diffId].slice(0, 10);

        StorageManager.set(STORAGE_KEYS.LEADERBOARD, leaderboard);
        scoreSaved.value = true;
        audioManager.match();
    };

    const clearLeaderboard = () => {
        if (confirm('Effacer tout le classement ?')) {
            const leaderboard = StorageManager.get(STORAGE_KEYS.LEADERBOARD, {});
            leaderboard[leaderboardTab.value] = [];
            StorageManager.set(STORAGE_KEYS.LEADERBOARD, leaderboard);
        }
    };

    return {
        getLeaderboard,
        saveScore,
        clearLeaderboard
    };
}
