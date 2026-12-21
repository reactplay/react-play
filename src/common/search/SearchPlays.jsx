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

  // The debounced search must be created once: a new debounce on every render (i.e. every keystroke)
  // gives each keystroke its own timer, so typing "react" searched 5 times instead of once.
  // The refs give it the latest query and onChange.
  const queryRef = useRef(query);
  const onChangeRef = useRef(onChange);
  queryRef.current = query;
  onChangeRef.current = onChange;

  // Search 500ms after the user stops typing
  const handleSearch = useMemo(
    () =>
      debounce((value) => {
        const currentQuery = queryRef.current;
        if (value) {
          currentQuery.text = value;
        } else {
          delete currentQuery.text;
        }
        onChangeRef.current(currentQuery);
      }, 500),
    []
  );

  // Don't search after the search box is gone
  useEffect(() => () => handleSearch.cancel(), [handleSearch]);

  const handleChange = (event) => {
    const { value } = event.target;
    setSearchText(value);
    handleSearch(value);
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
