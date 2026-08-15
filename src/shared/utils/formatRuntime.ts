/**
 * Конвертирует минуты в формат "ч мин"
 * @param minutes - количество минут
 * @returns строка в формате "X ч Y мин" или "Y мин" если меньше часа
 */
export const formatRuntime = (minutes: number): string => {
    if (minutes < 0) {
        return '0 мин';
    }

    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;

    if (hours === 0) {
        return `${mins} мин`;
    }

    if (mins === 0) {
        return `${hours} ч`;
    }

    return `${hours} ч ${mins} мин`;
};

