const { target } = require('../api/host-redirect');

describe('old address redirect', () => {
  test('home page', () => {
    expect(target({ query: { __path: '' } })).toBe('https://listings.gjsdillon.co.uk/');
    expect(target({ query: { __path: 'index.html' } })).toBe('https://listings.gjsdillon.co.uk/');
  });
  test('keeps search filters', () => {
    expect(target({ query: { __path: 'index.html', town: 'Worcester', type: 'Office' } }))
      .toBe('https://listings.gjsdillon.co.uk/?town=Worcester&type=Office');
  });
  test('old property link keeps its id', () => {
    expect(target({ query: { __path: 'property.html', id: '426611' } }))
      .toBe('https://listings.gjsdillon.co.uk/property.html?id=426611');
  });
  test('new property path', () => {
    expect(target({ query: { __path: 'property/426611-31-pump-street-worcester' } }))
      .toBe('https://listings.gjsdillon.co.uk/property/426611-31-pump-street-worcester');
  });
});
