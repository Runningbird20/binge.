import { useRef } from 'react';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import BackToTop, { BACK_TO_TOP_SCREENS } from './BackToTop';

function Page() {
  const topRef = useRef(null);
  return (
    <div>
      <div ref={topRef}><button type="button">Search movies</button></div>
      <BackToTop targetRef={topRef} label="Back to the filters" />
    </div>
  );
}

function scrollWindowTo(y) {
  window.scrollY = y;
  fireEvent.scroll(window);
}

beforeEach(() => {
  window.scrollTo = jest.fn();
  window.scrollY = 0;
});

afterAll(() => { window.scrollY = 0; });

test('shows after a few screens, and jumps back to the filters with focus on them', async () => {
  render(<Page />);
  expect(screen.queryByRole('button', { name: 'Back to the filters' })).toBeNull();

  scrollWindowTo(window.innerHeight * (BACK_TO_TOP_SCREENS + 1));
  fireEvent.click(await screen.findByRole('button', { name: 'Back to the filters' }));

  expect(window.scrollTo).toHaveBeenCalledWith(expect.objectContaining({ top: 0 }));
  expect(screen.getByRole('button', { name: 'Search movies' })).toHaveFocus();
});

test('goes away again near the top', async () => {
  render(<Page />);
  scrollWindowTo(window.innerHeight * (BACK_TO_TOP_SCREENS + 1));
  expect(await screen.findByRole('button', { name: 'Back to the filters' })).toBeInTheDocument();

  scrollWindowTo(window.innerHeight);
  await waitFor(() => expect(screen.queryByRole('button', { name: 'Back to the filters' })).toBeNull());
});
