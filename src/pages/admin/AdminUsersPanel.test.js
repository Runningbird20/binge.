import { fireEvent, render, screen } from '@testing-library/react';
import AdminUsersPanel from './AdminUsersPanel';
import { api } from '../../api';

jest.mock('../../api', () => ({ api: { get: jest.fn(), patch: jest.fn(), post: jest.fn(), delete: jest.fn() } }));
jest.mock('../../contexts/AuthContext', () => ({ useAuth: () => ({ user: { id: 'admin-1' } }) }));

const USERS = [
  { id: 'admin-1', username: 'robin', email: 'robin@example.com', is_admin: true, is_public: true, created_at: '2026-10-01T00:00:00Z', last_sign_in_at: '2026-12-08T00:00:00Z' },
  { id: 'user-2', username: 'alex', email: 'alex@example.com', is_admin: false, is_public: true, created_at: '2026-12-01T00:00:00Z', last_sign_in_at: null },
];

beforeEach(() => {
  api.get.mockResolvedValue(USERS);
});

test("sets a new password for someone else's account", async () => {
  api.patch.mockResolvedValue({ id: 'user-2', email: 'alex@example.com' });
  render(<AdminUsersPanel />);
  fireEvent.click(await screen.findByRole('button', { name: 'Set a new password for alex' }));

  const field = screen.getByRole('textbox', { name: 'Password (at least 6 characters)' });
  expect(field).toHaveFocus();
  fireEvent.change(field, { target: { value: 'popcorn-42' } });
  fireEvent.click(screen.getByRole('button', { name: 'Set password' }));

  expect(await screen.findByText('New password set for @alex. They can sign in with it now.')).toBeInTheDocument();
  expect(api.patch).toHaveBeenCalledWith('/admin/users/user-2/password', { password: 'popcorn-42' });
  expect(screen.queryByRole('form', { name: 'New password for alex' })).not.toBeInTheDocument();
});

test('a refused password keeps the form open with the reason', async () => {
  api.patch.mockRejectedValue(new Error('Password should contain at least one number.'));
  render(<AdminUsersPanel />);
  fireEvent.click(await screen.findByRole('button', { name: 'Set a new password for alex' }));
  fireEvent.change(screen.getByRole('textbox', { name: 'Password (at least 6 characters)' }), { target: { value: 'popcorn' } });
  fireEvent.click(screen.getByRole('button', { name: 'Set password' }));

  expect(await screen.findByRole('alert')).toHaveTextContent('Password should contain at least one number.');
  expect(screen.getByRole('form', { name: 'New password for alex' })).toBeInTheDocument();
});

test('Escape closes it without changing anything', async () => {
  render(<AdminUsersPanel />);
  fireEvent.click(await screen.findByRole('button', { name: 'Set a new password for alex' }));
  fireEvent.keyDown(screen.getByRole('textbox', { name: 'Password (at least 6 characters)' }), { key: 'Escape' });
  expect(screen.queryByRole('form', { name: 'New password for alex' })).not.toBeInTheDocument();
  expect(api.patch).not.toHaveBeenCalled();
});

test("your own account has no Set a new password (Account Settings does that)", async () => {
  render(<AdminUsersPanel />);
  await screen.findByRole('button', { name: 'Set a new password for alex' });
  expect(screen.queryByRole('button', { name: 'Set a new password for robin' })).not.toBeInTheDocument();
});

test("New user's password is shown as typed, so no browser can swap in its own", async () => {
  render(<AdminUsersPanel />);
  fireEvent.click(await screen.findByRole('button', { name: 'New user' }));
  const field = screen.getByRole('textbox', { name: 'Password (at least 6 characters)' });
  expect(field).toHaveAttribute('autocomplete', 'off');
  expect(field).toHaveAttribute('type', 'text');
});
