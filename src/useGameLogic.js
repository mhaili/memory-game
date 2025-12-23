import { STORAGE_KEYS } from './constants.js';
import { StorageManager } from './storage.js';

export function useGameLogic(
    cards, flippedCards, moves, score, matchedPairs, timer, 
    isProcessing, comboCount, comboMax, comboBonus,
    gameMode, players, currentPlayer, totalPairs,
    timerInterval, showVictory, audioManager
) {
    const flipCard = (index, isPaused) => {
        if (isPaused.value) return;
        
        const card = cards.value[index];
        
        if (isProcessing.value || card.isFlipped || card.isMatched) {
            return;
        }
        
        if (flippedCards.value.length >= 2) {
            return;
        }

        card.isFlipped = true;
        card.isHint = false;
        flippedCards.value.push(index);
        audioManager.flip();

        if (flippedCards.value.length === 2) {
            moves.value++;
            isProcessing.value = true;
            checkForMatch();
        }
    };

    const checkForMatch = () => {
        const [firstIndex, secondIndex] = flippedCards.value;
        const firstCard = cards.value[firstIndex];
        const secondCard = cards.value[secondIndex];

        if (firstCard.pairId === secondCard.pairId) {
            handleMatch(firstCard, secondCard);
        } else {
            handleNoMatch(firstCard, secondCard);
        }
    };

    const handleMatch = (firstCard, secondCard) => {
        setTimeout(() => {
            firstCard.isMatched = true;
            secondCard.isMatched = true;
            matchedPairs.value++;

            comboCount.value++;
            if (comboCount.value > comboMax.value) {
                comboMax.value = comboCount.value;
            }

            let points = 100;
            const timeBonus = Math.max(0, 50 - Math.floor(timer.value / 10));
            
            if (comboCount.value > 1) {
                comboBonus.value = comboCount.value * 25;
                points += comboBonus.value;
                audioManager.combo();
            } else {
                comboBonus.value = 0;
                audioManager.match();
            }

            points += timeBonus;

            if (gameMode.value === 'solo') {
                score.value += points;
            } else {
                players.value[currentPlayer.value].score += points;
            }

            flippedCards.value = [];
            isProcessing.value = false;

            if (matchedPairs.value === totalPairs.value) {
                handleVictory();
            }
        }, 500);
    };

    const handleNoMatch = (firstCard, secondCard) => {
        setTimeout(() => {
            firstCard.isFlipped = false;
            secondCard.isFlipped = false;
            flippedCards.value = [];
            isProcessing.value = false;
            
            comboCount.value = 0;
            comboBonus.value = 0;
            
            if (gameMode.value === 'solo') {
                score.value = Math.max(0, score.value - 5);
            }
            
            if (gameMode.value === 'versus') {
                currentPlayer.value = currentPlayer.value === 0 ? 1 : 0;
            }

            audioManager.noMatch();
        }, 1000);
    };

    const handleVictory = () => {
        clearInterval(timerInterval.value);
        
        const stats = StorageManager.get(STORAGE_KEYS.STATS, { bestScore: 0, totalGames: 0 });
        stats.totalGames++;
        if (gameMode.value === 'solo' && score.value > stats.bestScore) {
            stats.bestScore = score.value;
        }
        StorageManager.set(STORAGE_KEYS.STATS, stats);

        audioManager.victory();
        
        setTimeout(() => {
            showVictory.value = true;
        }, 500);
    };

    const useHint = (hintsRemaining, isPaused) => {
        if (hintsRemaining.value <= 0 || isProcessing.value || isPaused.value) return;

        const unmatchedCards = cards.value.filter(c => !c.isMatched && !c.isFlipped);
        if (unmatchedCards.length < 2) return;

        const pairIds = [...new Set(unmatchedCards.map(c => c.pairId))];
        const targetPairId = pairIds[Math.floor(Math.random() * pairIds.length)];
        
        cards.value.forEach(card => {
            if (card.pairId === targetPairId && !card.isMatched) {
                card.isHint = true;
            }
        });

        setTimeout(() => {
            cards.value.forEach(card => {
                card.isHint = false;
            });
        }, 2000);

        hintsRemaining.value--;
        
        if (gameMode.value === 'solo') {
            score.value = Math.max(0, score.value - 25);
        }

        audioManager.click();
    };

    return {
        flipCard,
        useHint
    };
}
