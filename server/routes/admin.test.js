const test = require('node:test');
const assert = require('node:assert/strict');
const { createSetPasswordHandler } = require('./admin');

const ADMIN = { id: 'admin-1' };

// A service-role client stand-in: auth.admin.updateUserById only.
function fakeClient(result = {}) {
  const calls = [];
  return {
    calls,
    auth: {
      admin: {
        updateUserById: async (id, attributes) => {
          calls.push({ id, attributes });
          return result.error ? { data: null, error: result.error } : { data: { user: { id, email: 'viewer@example.com' } }, error: null };
        },
      },
    },
  };
}

function fakeRes() {
  return {
    statusCode: 200,
    body: null,
    status(code) { this.statusCode = code; return this; },
    json(body) { this.body = body; return this; },
  };
}

async function run(handler, { id = 'user-1', password = 'new-secret' } = {}) {
  const res = fakeRes();
  await handler({ params: { id }, body: { password }, headers: { authorization: 'Bearer t' } }, res);
  return res;
}

const handlerWith = (client, admin = ADMIN) => createSetPasswordHandler({
  getAdmin: async (_req, res) => (admin || (res.status(403).json({ error: 'Admin access required' }), null)),
  getClient: () => client,
});

test('sets the password and confirms the email, so the account can sign in at once', async () => {
  const client = fakeClient();
  const res = await run(handlerWith(client));
  assert.equal(res.statusCode, 200);
  assert.deepEqual(res.body, { id: 'user-1', email: 'viewer@example.com' });
  assert.deepEqual(client.calls, [{ id: 'user-1', attributes: { password: 'new-secret', email_confirm: true } }]);
});

test('only admins', async () => {
  const client = fakeClient();
  const res = await run(handlerWith(client, null));
  assert.equal(res.statusCode, 403);
  assert.deepEqual(client.calls, []);
});

test('a password under 6 characters is refused before Supabase is asked', async () => {
  const client = fakeClient();
  const res = await run(handlerWith(client), { password: '12345' });
  assert.equal(res.statusCode, 400);
  assert.deepEqual(client.calls, []);
});

test("not the admin's own account", async () => {
  const client = fakeClient();
  const res = await run(handlerWith(client), { id: 'admin-1' });
  assert.equal(res.statusCode, 400);
  assert.match(res.body.error, /Account Settings/);
  assert.deepEqual(client.calls, []);
});

test('an account that no longer exists', async () => {
  const res = await run(handlerWith(fakeClient({ error: { status: 404, code: 'user_not_found', message: 'User not found' } })));
  assert.equal(res.statusCode, 404);
});

test("Supabase's own password rules are passed on", async () => {
  const res = await run(handlerWith(fakeClient({ error: { status: 422, code: 'weak_password', message: 'Password should contain at least one number.' } })));
  assert.equal(res.statusCode, 400);
  assert.equal(res.body.error, 'Password should contain at least one number.');
});

test('without the server key nothing is changed', async () => {
  const handler = createSetPasswordHandler({
    getAdmin: async () => ADMIN,
    getClient: (res) => { res.status(503).json({ error: 'no key' }); return null; },
  });
  const res = await run(handler);
  assert.equal(res.statusCode, 503);
});
