// Fachlogik und (vorerst) In-Memory-Speicher für Events.
// Später kann der Speicher durch eine Datenbank ersetzt werden, ohne dass Controller angepasst werden müssen.

let events = [];
let nextEventId = 1;

// Sortiert eine Event-Liste chronologisch (verändert das Original nicht)
function sortEvents(eventList) {
    return [...eventList].sort((a, b) => {
        const dateA = new Date(`${a.date}T${a.time || '00:00'}`);
        const dateB = new Date(`${b.date}T${b.time || '00:00'}`);
        return dateA - dateB;
    });
}

// Gruppiert Events nach Datum, damit die Startseite eine Kalenderansicht zeigen kann
function groupEventsByDate(eventList) {
    return eventList.reduce((groups, event) => {
        if (!groups[event.date]) {
            groups[event.date] = [];
        }
        groups[event.date].push(event);
        return groups;
    }, {});
}

// Prüft die Pflichtfelder eines neuen Events: Titel und Datum
function isValidEventInput(input) {
    return Boolean(input && input.title && input.title.trim() && input.date);
}

// Gibt die gespeicherten Events chronologisch sortiert zurück
function getSortedEvents() {
    return sortEvents(events);
}

// Legt ein neues Event an und gibt es zurück
function addEvent(input) {
    const newEvent = {
        id: nextEventId++,
        title: input.title.trim(),
        date: input.date,
        time: input.time || '',
        location: (input.location || '').trim(),
        description: (input.description || '').trim(),
    };
    events.push(newEvent);
    return newEvent;
}

// Setzt den Speicher zurück (für Tests)
function resetEvents() {
    events = [];
    nextEventId = 1;
}

module.exports = {
    sortEvents,
    groupEventsByDate,
    isValidEventInput,
    getSortedEvents,
    addEvent,
    resetEvents,
};