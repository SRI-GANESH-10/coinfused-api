// run: node --test src/routes/transaction.test.ts
import { test } from 'node:test';
import assert from 'node:assert/strict';
import type { AddressInfo } from 'node:net';
import { app } from '../app.ts';

test('POST /transactions', async (t) => {
    const server = app.listen(0);
    t.after(() => server.close());
    const url = `http://localhost:${(server.address() as AddressInfo).port}/transactions`;
    const headers = { Authorization: 'Bearer token-sri', 'Content-Type': 'application/json' };
    const post = (body: unknown) => fetch(url, { method: 'POST', headers, body: JSON.stringify(body) });
    const list = async (query = '') => (await fetch(url + query, { headers })).json() as Promise<any[]>;

    const good = { type: 'expense', category: 'food', amount: 5000 };
    const before = (await list()).length;

    for (const bad of [
        {}, { ...good, type: 'buy' }, { ...good, category: 'yacht' }, { ...good, category: ['food'] },
        { ...good, amount: '5000' }, { ...good, amount: 0 }, { ...good, amount: 1.5 }, { ...good, note: 5 },
    ]) assert.equal((await post(bad)).status, 400, JSON.stringify(bad));
    assert.equal((await list()).length, before);

    const res = await post({ ...good, note: 'lunch', id: 999, userId: 2 });
    assert.equal(res.status, 201);
    const created: any = await res.json();
    assert.deepEqual(created, { ...good, note: 'lunch', id: 5, userId: 1 });
    assert.deepEqual((await list('?type=expense')).at(-1), created);

    assert.equal((await post(good)).status, 201);
    assert.equal((await post({ ...good, note: null })).status, 201);
    assert.equal((await fetch(url + '?type=buy', { headers })).status, 400);
});
