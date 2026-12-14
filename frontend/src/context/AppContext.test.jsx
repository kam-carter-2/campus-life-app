import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { AppProvider, useApp } from './AppContext.jsx';

function SavedEventsHarness() {
  const { saved, toggleSaved } = useApp();
  return (
    <div>
      <output aria-label="saved events">{saved.join(',')}</output>
      <button onClick={() => toggleSaved('event-1')}>Toggle event</button>
    </div>
  );
}

describe('saved campus events', () => {
  afterEach(() => {
    cleanup();
    localStorage.clear();
  });

  it('saves and removes an event', () => {
    render(<AppProvider><SavedEventsHarness /></AppProvider>);
    fireEvent.click(screen.getByRole('button', { name: 'Toggle event' }));
    expect(screen.getByLabelText('saved events')).toHaveTextContent('event-1');
    fireEvent.click(screen.getByRole('button', { name: 'Toggle event' }));
    expect(screen.getByLabelText('saved events')).toBeEmptyDOMElement();
  });

  it('restores saved events from browser storage', () => {
    localStorage.setItem('campus_saved_events', JSON.stringify(['event-1', 'event-2']));
    render(<AppProvider><SavedEventsHarness /></AppProvider>);
    expect(screen.getByLabelText('saved events')).toHaveTextContent('event-1,event-2');
  });

  it('recovers safely from invalid saved-event data', () => {
    localStorage.setItem('campus_saved_events', '{not valid json');
    render(<AppProvider><SavedEventsHarness /></AppProvider>);
    expect(screen.getByLabelText('saved events')).toBeEmptyDOMElement();
  });
});
