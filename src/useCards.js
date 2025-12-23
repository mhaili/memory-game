import { CARD_THEMES } from './constants.js';
import { Utils } from './utils.js';

export function useCards(selectedCardTheme, selectedDifficulty) {
    const createCards = () => {
        const theme = CARD_THEMES[selectedCardTheme.value];
        const pairCount = selectedDifficulty.value.pairs;
        const selectedSymbols = Utils.shuffleArray(theme.symbols).slice(0, pairCount);
        
        const cardPairs = [];
        selectedSymbols.forEach((symbol, index) => {
            cardPairs.push({
                id: Utils.generateId(),
                symbol,
                pairId: index,
                isFlipped: false,
                isMatched: false,
                isHint: false
            });
            cardPairs.push({
                id: Utils.generateId(),
                symbol,
                pairId: index,
                isFlipped: false,
                isMatched: false,
                isHint: false
            });
        });

        return Utils.shuffleArray(cardPairs);
    };

    return { createCards };
}
