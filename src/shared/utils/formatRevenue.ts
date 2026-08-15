export const formatRevenue = (revenue: string): string => {
    if (!revenue || revenue === 'Нет информации') {
        return 'Нет информации';
    }

    const numericValue = revenue.replace(/\D/g, '');
    
    if (!numericValue) {
        return 'Нет информации';
    }

    const num = parseInt(numericValue, 10);

    if (isNaN(num)) {
        return revenue;
    }

    const formatted = num.toLocaleString('ru-RU');

    return `${formatted} $`;
};

