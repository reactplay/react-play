import { act, fireEvent, render, screen } from '@testing-library/react';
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

  it('searches once after the user stops typing', () => {
    jest.useFakeTimers();
    try {
      const onChange = jest.fn();
      render(
        <SearchContextProvider value={{ setSearchTerm: () => {} }}>
          <SearchPlays query={{}} reset={{}} onChange={onChange} />
        </SearchContextProvider>
      );
      const input = screen.getByTestId('plays-search-box-input-field');
      for (const text of ['r', 're', 'rea', 'reac', 'react']) {
        fireEvent.change(input, { target: { value: text } });
        act(() => {
          jest.advanceTimersByTime(100);
        });
      }
      expect(onChange).not.toHaveBeenCalled();

      act(() => {
        jest.advanceTimersByTime(500);
      });
      expect(onChange).toHaveBeenCalledTimes(1);
      expect(onChange).toHaveBeenCalledWith({ text: 'react' });
    } finally {
      jest.useRealTimers();
    }
  });
});
