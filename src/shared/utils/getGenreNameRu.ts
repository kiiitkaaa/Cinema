const genreMap: Record<string, string> = {
    'history': 'Историческое',
    'horror': 'Ужасы',
    'scifi': 'Фантастика',
    'stand-up': 'Стендап',
    'fantasy': 'Фэнтези',
    'drama': 'Драма',
    'mystery': 'Детектив',
    'family': 'Семейный',
    'comedy': 'Комедия',
    'romance': 'Мелодрама',
    'music': 'Мюзикл',
    'crime': 'Криминал',
    'tv-movie': 'ТВ фильм',
    'documentary': 'Документальный',
    'action': 'Боевик',
    'thriller': 'Триллер',
    'western': 'Вестерн',
    'animation': 'Анимация',
    'war': 'Военный',
    'adventure': 'Приключения',
};

export const getGenreNameRu = (genreEn: string): string => {
    return genreMap[genreEn.toLowerCase()] || genreEn;
};

