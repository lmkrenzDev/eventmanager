const {
    sortEvents,
    groupEventsByDate,
    isValidEventInput
} = require('../services/eventService');

describe('sortEvents', () => {
    test('sorts events by date ascending', () => {
        const events = [{
                id: 1,
                title: 'Later',
                date: '2026-12-24',
                time: ''
            },
            {
                id: 2,
                title: 'Earlier',
                date: '2026-12-01',
                time: ''
            },
        ];

        const result = sortEvents(events);

        expect(result.map((event) => event.title)).toEqual(['Earlier', 'Later']);
    });

    test('sorts events on the same day by time', () => {
        const events = [{
                id: 1,
                title: 'Evening',
                date: '2026-12-01',
                time: '19:00'
            },
            {
                id: 2,
                title: 'Morning',
                date: '2026-12-01',
                time: '08:30'
            },
        ];

        const result = sortEvents(events);

        expect(result.map((event) => event.title)).toEqual(['Morning', 'Evening']);
    });

    test('does not mutate the original array', () => {
        const events = [{
                id: 1,
                title: 'B',
                date: '2026-12-02',
                time: ''
            },
            {
                id: 2,
                title: 'A',
                date: '2026-12-01',
                time: ''
            },
        ];

        sortEvents(events);

        // Die ursprüngliche Reihenfolge muss unverändert bleiben
        expect(events[0].title).toBe('B');
    });

    test('returns an empty array for an empty list', () => {
        expect(sortEvents([])).toEqual([]);
    });
});

describe('groupEventsByDate', () => {
    test('groups events with the same date together', () => {
        const events = [{
                id: 1,
                title: 'A',
                date: '2026-12-01'
            },
            {
                id: 2,
                title: 'B',
                date: '2026-12-01'
            },
            {
                id: 3,
                title: 'C',
                date: '2026-12-02'
            },
        ];

        const result = groupEventsByDate(events);

        expect(Object.keys(result)).toEqual(['2026-12-01', '2026-12-02']);
        expect(result['2026-12-01']).toHaveLength(2);
        expect(result['2026-12-02']).toHaveLength(1);
    });

    test('returns an empty object for an empty list', () => {
        expect(groupEventsByDate([])).toEqual({});
    });
});

describe('isValidEventInput', () => {
    test('accepts input with title and date', () => {
        expect(isValidEventInput({
            title: 'Party',
            date: '2026-12-01'
        })).toBe(true);
    });

    test('rejects input without title', () => {
        expect(isValidEventInput({
            date: '2026-12-01'
        })).toBe(false);
    });

    test('rejects input with a whitespace-only title', () => {
        expect(isValidEventInput({
            title: '   ',
            date: '2026-12-01'
        })).toBe(false);
    });

    test('rejects input without date', () => {
        expect(isValidEventInput({
            title: 'Party'
        })).toBe(false);
    });

    test('rejects undefined input', () => {
        expect(isValidEventInput(undefined)).toBe(false);
    });
});