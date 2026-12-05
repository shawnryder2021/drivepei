import test from 'node:test';
import assert from 'node:assert/strict';
import { photoAtAngle } from '../lib/inventory-photos.ts';
import { imageAtSize } from '../lib/vehicle.ts';

test('new sheet cb images retain the token and vehicle while producing high resolution photos', () => {
  const actual = photoAtAngle('https://imagescdn.d2cmedia.ca/cb6b13f159eabb0/1942/14147789/1/Honda.jpg?cache=1', 4);
  assert.equal(actual, 'https://imagescdn.d2cmedia.ca/cba6b13f159eabb0/1942/14147789/4/Honda.jpg');
  assert.equal(imageAtSize(actual, 's8'), 'https://imagescdn.d2cmedia.ca/s86b13f159eabb0/1942/14147789/4/Honda.jpg');
  assert.equal(imageAtSize(actual, 'mb'), 'https://imagescdn.d2cmedia.ca/mb6b13f159eabb0/1942/14147789/4/Honda.jpg');
});

test('legacy and already full-size images normalize without duplicating the prefix', () => {
  for (const prefix of ['mb', 's8', 'cba']) {
    assert.equal(photoAtAngle(`https://imagescdn.d2cmedia.ca/${prefix}abc123/1942/12345/1/Car.jpg`, 7), 'https://imagescdn.d2cmedia.ca/cbaabc123/1942/12345/7/Car.jpg');
  }
});

test('unrelated hosts, placeholders and invalid angles are rejected', () => {
  for (const raw of ['', 'https://example.com/cbabc/1942/123/1/Car.jpg', 'https://imagescdn.d2cmedia.ca/placeholder.jpg']) assert.equal(photoAtAngle(raw, 4), '');
  assert.equal(photoAtAngle('https://imagescdn.d2cmedia.ca/cbabc/1942/123/1/Car.jpg', 0), '');
});
