import { act, fireEvent, render, screen } from '@testing-library/react';
import { SearchContextProvider } from '../search-context';
import SearchPlays from '../SearchPlays';

const typeQuickly = (input, text) => {
  for (let i = 1; i <= text.length; i++) {
    fireEvent.change(input, { target: { value: text.slice(0, i) } });
    act(() => {
      jest.advanceTimersByTime(100);
    });
  }
};

describe('SearchPlays debounce', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('searches once, with the full text, after the user stops typing', () => {
    const onChange = jest.fn();
    render(
      <SearchContextProvider value={{ setSearchTerm: () => {} }}>
        <SearchPlays query={{}} reset={{}} onChange={onChange} />
      </SearchContextProvider>
    );

    typeQuickly(screen.getByTestId('plays-search-box-input-field'), 'react');
    act(() => {
      jest.advanceTimersByTime(500);
    });

    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenCalledWith({ text: 'react' });
  });

  it('does not search after the search box is unmounted', () => {
    const onChange = jest.fn();
    const { unmount } = render(
      <SearchContextProvider value={{ setSearchTerm: () => {} }}>
        <SearchPlays query={{}} reset={{}} onChange={onChange} />
      </SearchContextProvider>
    );

    fireEvent.change(screen.getByTestId('plays-search-box-input-field'), {
      target: { value: 'react' }
    });
    unmount();
    act(() => {
      jest.advanceTimersByTime(500);
    });

    expect(onChange).not.toHaveBeenCalled();
  });
});
