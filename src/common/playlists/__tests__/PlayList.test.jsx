import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { getPlaysByFilter } from 'common/services/plays';
import PlayList from '../PlayList';

jest.mock('plays', () => ({}), { virtual: true });
jest.mock('common/services/plays', () => ({ getPlaysByFilter: jest.fn() }));
jest.mock('common/spinner/spinner', () => () => <div data-testid="loader" />);
jest.mock('../DynamicBanner', () => () => null);
// Jest resolves 'constants' to the Node.js core module, not src/constants
jest.mock('constants', () => ({ SORT_OPTIONS: ['Newest', 'Oldest'] }));

const renderPlayList = () =>
  render(
    <MemoryRouter initialEntries={['/plays']}>
      <PlayList />
    </MemoryRouter>
  );

describe('PlayList', () => {
  beforeEach(() => {
    getPlaysByFilter.mockReset();
  });

  it('shows an error instead of loading forever when the plays cannot be fetched', async () => {
    getPlaysByFilter.mockRejectedValue(new Error('Network Error'));
    renderPlayList();

    expect(await screen.findByText("Couldn't load the plays")).toBeInTheDocument();
    expect(screen.queryByTestId('loader')).not.toBeInTheDocument();
  });

  it('shows "Play not found" when no plays are returned', async () => {
    getPlaysByFilter.mockResolvedValue([]);
    renderPlayList();

    expect(await screen.findByText('Play not found')).toBeInTheDocument();
    expect(screen.queryByTestId('loader')).not.toBeInTheDocument();
  });
});
