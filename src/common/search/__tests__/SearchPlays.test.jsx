import { render, screen } from '@testing-library/react';
import { SearchContextProvider } from '../search-context';
import SearchPlays from '../SearchPlays';
import { ParseQuery } from '../search-helper';

const renderSearchPlays = (search) =>
  render(
    <SearchContextProvider value={{ setSearchTerm: () => {} }}>
      <SearchPlays query={ParseQuery(search) || {}} reset={{}} onChange={() => {}} />
    </SearchContextProvider>
  );

describe('SearchPlays', () => {
  it('shows the search text from the URL', () => {
    renderSearchPlays('?text=react+hooks');
    expect(screen.getByTestId('plays-search-box-input-field')).toHaveValue('react hooks');
  });

  it('does not crash when the search text contains a percent sign', () => {
    renderSearchPlays(`?${new URLSearchParams({ text: '100%' }).toString()}`);
    expect(screen.getByTestId('plays-search-box-input-field')).toHaveValue('100%');
  });

  it('keeps the plus signs of the search text', () => {
    renderSearchPlays(`?${new URLSearchParams({ text: 'c++' }).toString()}`);
    expect(screen.getByTestId('plays-search-box-input-field')).toHaveValue('c++');
  });

  it('shows an empty input without a search text', () => {
    renderSearchPlays('');
    expect(screen.getByTestId('plays-search-box-input-field')).toHaveValue('');
  });
});
