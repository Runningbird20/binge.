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

  fireEvent.click(screen.getByRole('button', { name: 'Add Dark to My List' }));
  expect(onAdd).toHaveBeenCalled();
});

test('choosing the status it already has takes it off the list, and the "+" comes back with focus', () => {
  const onChange = jest.fn();
  const onRemove = jest.fn();
  const props = { mediaType: 'movie', title: 'Coco', onChange, onRemove, onAdd: jest.fn() };
  const { rerender } = render(<WatchlistStatusControl {...props} status="watching" />);

  const check = screen.getByRole('button', { name: 'My List status for Coco: Watching' });
  expect(check).toHaveAttribute('title', 'My List: Watching (choose it again to remove)');
  fireEvent.click(check);
  fireEvent.click(screen.getByRole('option', { name: 'Watching' }));
  expect(onRemove).toHaveBeenCalledTimes(1);
  expect(onChange).not.toHaveBeenCalled();

  rerender(<WatchlistStatusControl {...props} status={undefined} />);
  expect(screen.getByRole('button', { name: 'Add Coco to My List' })).toHaveFocus();
});

test('without onRemove, choosing the current status changes nothing', () => {
  const onChange = jest.fn();
  render(<WatchlistStatusControl mediaType="movie" title="Coco" status="watched" onChange={onChange} onAdd={jest.fn()} />);

  fireEvent.click(screen.getByRole('button', { name: 'My List status for Coco: Watched' }));
  fireEvent.click(screen.getByRole('option', { name: 'Watched' }));
  expect(onChange).not.toHaveBeenCalled();
  expect(screen.getByRole('button', { name: 'My List status for Coco: Watched' })).toBeInTheDocument();
});
