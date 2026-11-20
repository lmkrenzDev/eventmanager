const eventService = require('../services/eventService');

// Rendert die Startseite mit allen Events, optional mit Fehlermeldung und Statuscode
function renderHome(res, error = null, statusCode = 200) {
    const sortedEvents = eventService.getSortedEvents();
    return res.status(statusCode).render('home', {
        events: sortedEvents,
        groupedEvents: eventService.groupEventsByDate(sortedEvents),
        error,
    });
}

// Startseite: Liste bzw. Kalenderansicht aller Events plus Formular
function showHome(req, res) {
    return renderHome(res);
}

// Neues Event anlegen
function createEvent(req, res) {
    // Minimale Validierung: Titel und Datum sind Pflichtfelder
    if (!eventService.isValidEventInput(req.body)) {
        return renderHome(res, 'Title and date are required.', 400);
    }

    eventService.addEvent(req.body);

    // Post/Redirect/Get, damit ein Reload nicht erneut ein Event erzeugt
    return res.redirect('/');
}

module.exports = {
    showHome,
    createEvent
};