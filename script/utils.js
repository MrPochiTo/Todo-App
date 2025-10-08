export const getDateRepresente = (date) => Intl.DateTimeFormat("ru-RU", {
        day: 'numeric',
        month: 'numeric',
        year: 'numeric',
}).format()