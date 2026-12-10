import test from 'node:test';
import assert from 'node:assert/strict';

import { extractLinksFromContent } from '../dist/utils/link-extraction.js';

test('keeps every markdown link in a row and does not cut domains', () => {
  const text = 'Partners: [Y Combinator](https://www.ycombinator.com/) and '
    + '[Cooley](https://www.cooley.com/) and [Crunchbase](https://www.crunchbase.com/).';
  assert.deepEqual(extractLinksFromContent(text), ['ycombinator.com', 'cooley.com', 'crunchbase.com']);
});

test('keeps links next to each other in a list', () => {
  const text = '- [Airbnb](https://www.airbnb.com)\n'
    + '- [Startup School](https://www.startupschool.org)\n'
    + '- [Patrick Collison](https://patrickcollison.com)\n'
    + '- [Garry Tan](https://www.garrytan.com)\n';
  assert.deepEqual(extractLinksFromContent(text), [
    'airbnb.com',
    'startupschool.org',
    'patrickcollison.com',
    'garrytan.com'
  ]);
});

test('finds plain URLs and bare domains after markdown links', () => {
  const text = 'See [YC](https://www.ycombinator.com/about), https://news.ycombinator.com/item?id=1 and stripe.com.';
  assert.deepEqual(extractLinksFromContent(text), [
    'ycombinator.com/about',
    'news.ycombinator.com/item?id=1',
    'stripe.com'
  ]);
});
