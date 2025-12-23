import { STORAGE_KEYS, CARD_THEMES, DIFFICULTIES } from './src/constants.js';
import { AudioManager } from './src/audio.js';
import { StorageManager } from './src/storage.js';
import { Utils } from './src/utils.js';
import { useCards } from './src/useCards.js';
import { useLeaderboard } from './src/useLeaderboard.js';
import { useSettings } from './src/useSettings.js';
import { useGameLogic } from './src/useGameLogic.js';
import { useUI } from './src/useUI.js';

const { createApp, ref, computed, watch, onMounted, onUnmounted } = Vue;

createApp({
    setup() {
        const audioManager = new AudioManager();

        const currentScreen = ref('menu');
        const currentTheme = ref('dark');
        const soundEnabled = ref(true);
        const showLeaderboard = ref(false);
        const showVictory = ref(false);
        const confirmQuit = ref(false);
        const isPaused = ref(false);
        const leaderboardTab = ref('easy');

        const gameMode = ref('solo');
        const selectedDifficulty = ref(null);
        const selectedCardTheme = ref('animals');
        const playerName = ref('');
        const scoreSaved = ref(false);

        const cards = ref([]);
        const flippedCards = ref([]);
        const moves = ref(0);
        const score = ref(0);
        const matchedPairs = ref(0);
        const timer = ref(0);
        const timerInterval = ref(null);
        const isProcessing = ref(false);
        const hintsRemaining = ref(0);
        const comboCount = ref(0);
        const comboMax = ref(0);
        const comboBonus = ref(0);

        const players = ref([
            { name: 'Joueur 1', score: 0 },
            { name: 'Joueur 2', score: 0 }
        ]);
        const currentPlayer = ref(0);

        const difficulties = computed(() => DIFFICULTIES);
        const cardThemes = computed(() => Object.values(CARD_THEMES));
        const totalPairs = computed(() => cards.value.length / 2);
        const formattedTime = computed(() => Utils.formatTime(timer.value));
        
        const gridClass = computed(() => {
            if (!selectedDifficulty.value) return 'grid-medium';
            return `grid-${selectedDifficulty.value.id}`;
        });

        const bestScore = computed(() => {
            const stats = StorageManager.get(STORAGE_KEYS.STATS, { bestScore: 0 });
            return stats.bestScore || 0;
        });

        const totalGamesPlayed = computed(() => {
            const stats = StorageManager.get(STORAGE_KEYS.STATS, { totalGames: 0 });
            return stats.totalGames || 0;
        });

        const isNewHighScore = computed(() => {
            if (gameMode.value !== 'solo' || !selectedDifficulty.value) return false;
            const leaderboard = StorageManager.get(STORAGE_KEYS.LEADERBOARD, {});
            const diffScores = leaderboard[selectedDifficulty.value.id] || [];
            if (diffScores.length === 0) return true;
            return score.value > diffScores[0]?.score;
        });

        const getWinner = computed(() => {
            if (gameMode.value !== 'versus') return '';
            if (players.value[0].score > players.value[1].score) {
                return players.value[0].name;
            } else if (players.value[1].score > players.value[0].score) {
                return players.value[1].name;
            }
            return 'Égalité !';
        });

        const { createCards } = useCards(selectedCardTheme, selectedDifficulty);
        
        const { getLeaderboard, saveScore, clearLeaderboard } = useLeaderboard(
            leaderboardTab, selectedDifficulty, score, formattedTime, moves, playerName, scoreSaved, audioManager
        );

        const { toggleTheme, toggleSound, saveSettings, loadSettings } = useSettings(
            currentTheme, soundEnabled, selectedCardTheme, audioManager
        );

        const { flipCard: flipCardLogic, useHint: useHintLogic } = useGameLogic(
            cards, flippedCards, moves, score, matchedPairs, timer,
            isProcessing, comboCount, comboMax, comboBonus,
            gameMode, players, currentPlayer, totalPairs,
            timerInterval, showVictory, audioManager
        );

        const { getConfettiStyle } = useUI();

        const setGameMode = (mode) => {
            gameMode.value = mode;
            currentScreen.value = 'difficulty';
            audioManager.click();
        };

        const selectDifficulty = (diff) => {
            selectedDifficulty.value = diff;
            startGame();
            audioManager.click();
        };

        const backToMenu = () => {
            resetGameState();
            currentScreen.value = 'menu';
            showVictory.value = false;
            audioManager.click();
        };

        const startGame = () => {
            resetGameState();
            cards.value = createCards();
            hintsRemaining.value = selectedDifficulty.value.hints;
            currentScreen.value = 'game';
            
            timerInterval.value = setInterval(() => {
                if (!isPaused.value) {
                    timer.value++;
                }
            }, 1000);
        };

        const flipCard = (index) => {
            flipCardLogic(index, isPaused);
        };

        const useHint = () => {
            useHintLogic(hintsRemaining, isPaused);
        };

        const pauseGame = () => {
            isPaused.value = !isPaused.value;
            audioManager.click();
        };

        const resetGameState = () => {
            if (timerInterval.value) {
                clearInterval(timerInterval.value);
            }
            cards.value = [];
            flippedCards.value = [];
            moves.value = 0;
            score.value = 0;
            matchedPairs.value = 0;
            timer.value = 0;
            isProcessing.value = false;
            comboCount.value = 0;
            comboMax.value = 0;
            comboBonus.value = 0;
            isPaused.value = false;
            scoreSaved.value = false;
            playerName.value = '';
            currentPlayer.value = 0;
            players.value = [
                { name: players.value[0].name || 'Joueur 1', score: 0 },
                { name: players.value[1].name || 'Joueur 2', score: 0 }
            ];
        };

        const playAgain = () => {
            showVictory.value = false;
            startGame();
        };

        const quitGame = () => {
            confirmQuit.value = false;
            backToMenu();
        };

        onMounted(() => {
            loadSettings();
            audioManager.init();
        });

        onUnmounted(() => {
            if (timerInterval.value) {
                clearInterval(timerInterval.value);
            }
        });

        watch(selectedCardTheme, () => {
            saveSettings();
        });

        return {
            currentScreen,
            currentTheme,
            soundEnabled,
            showLeaderboard,
            showVictory,
            confirmQuit,
            isPaused,
            leaderboardTab,
            gameMode,
            selectedDifficulty,
            selectedCardTheme,
            playerName,
            scoreSaved,
            cards,
            moves,
            score,
            matchedPairs,
            timer,
            hintsRemaining,
            comboCount,
            comboMax,
            comboBonus,
            players,
            currentPlayer,
            difficulties,
            cardThemes,
            totalPairs,
            formattedTime,
            gridClass,
            bestScore,
            totalGamesPlayed,
            isNewHighScore,
            getLeaderboard,
            getWinner,
            setGameMode,
            selectDifficulty,
            backToMenu,
            flipCard,
            useHint,
            pauseGame,
            playAgain,
            quitGame,
            saveScore,
            clearLeaderboard,
            toggleTheme,
            toggleSound,
            getConfettiStyle
        };
    }
}).mount('#app');
