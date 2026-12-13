import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useSearchContext } from './search-context';
import './search.css';
import { debounce } from 'lodash';

const SearchPlays = ({ reset, query, onChange }) => {
  const { setSearchTerm } = useSearchContext();
  const [searchText, setSearchText] = useState('');

  const resetSearchField = useCallback(() => {
    setSearchTerm('');
    setSearchText('');
  }, [setSearchTerm]);

  useEffect(() => {
    if (location.pathname !== '/plays') {
      resetSearchField();
    }
    if (reset.search) {
      resetSearchField();
    }
    setSearchText(query?.text || '');
  }, [query]);

  // The debounced search is created once, so typing restarts the same 500ms timer and the
  // search runs once after the user stops typing. It reads the latest query and onChange.
  const latest = useRef({ query, onChange });
  latest.current = { query, onChange };

  const handleSearch = useMemo(
    () =>
      debounce((value) => {
        const { query, onChange } = latest.current;
        if (value) {
          query.text = value;
        } else {
          delete query.text;
        }
        onChange(query);
      }, 500),
    []
  );

  useEffect(() => () => handleSearch.cancel(), [handleSearch]);

  const handleChange = (event) => {
    handleSearch(event.target.value);
    setSearchText(event.target.value);
  };

  return (
    <input
      className="search-input-text"
      data-testid="plays-search-box-input-field"
      placeholder="Search for play(s)..."
      type="text"
      value={searchText}
      // ref={inputRef}
      onChange={handleChange}
    />
  );
};

export default SearchPlays;
