import type { CulturalEvent } from '../data/research';

function localDay(now: Date) {
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
}

export function eventStatus(event: CulturalEvent, now = new Date()) {
  if (!event.start || event.dateStatus !== 'confirmed') return 'Por confirmar';
  const today = localDay(now);
  if ((event.end || event.start) < today) return 'Edición pasada';
  if (event.start <= today) return 'En curso';
  return 'Próxima edición';
}

export function upcomingEvents(events: CulturalEvent[], now = new Date()) {
  const today = localDay(now);
  return events
    .filter((event): event is CulturalEvent & { start: string } =>
      event.dateStatus === 'confirmed' && event.start !== null && event.start >= today,
    )
    .sort((a, b) => a.start.localeCompare(b.start) || a.id.localeCompare(b.id))
    .slice(0, 5);
}