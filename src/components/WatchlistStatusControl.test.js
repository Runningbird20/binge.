import { fireEvent, render, screen } from '@testing-library/react';
import WatchlistStatusControl from './WatchlistStatusControl';

test('a title on My List shows a check, and clicking it opens the status menu', () => {
  const onChange = jest.fn();
  render(<WatchlistStatusControl mediaType="movie" title="Coco" status="watched" onChange={onChange} onAdd={jest.fn()} />);

  const check = screen.getByRole('button', { name: 'My List status for Coco: Watched' });
  expect(check).toHaveAttribute('title', 'My List: Watched');
  expect(screen.queryByText('Watched')).toBeNull();
  expect(screen.queryByRole('listbox')).toBeNull();

  fireEvent.click(check);
  expect(screen.getByRole('option', { name: 'Watched' })).toHaveAttribute('aria-selected', 'true');
  fireEvent.click(screen.getByRole('option', { name: 'Watching' }));
  expect(onChange).toHaveBeenCalledWith('watching');
  expect(screen.queryByRole('listbox')).toBeNull();
});

test('a title not on My List offers the add button', () => {
  const onAdd = jest.fn();
  render(<WatchlistStatusControl mediaType="tv_show" title="Dark" status={undefined} onChange={jest.fn()} onAdd={onAdd} />);

  fireEvent.click(screen.getByRole('button', { name: 'Add to library' }));
  expect(onAdd).toHaveBeenCalled();
});
