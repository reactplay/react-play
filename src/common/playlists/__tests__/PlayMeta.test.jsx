import { render, waitFor } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { submit } from 'common/services/request';
import PlayMeta from '../PlayMeta';

jest.mock('plays', () => ({}), { virtual: true });
jest.mock('common/services/request', () => ({ submit: jest.fn() }));
jest.mock('common', () => ({ PageNotFound: () => 'Page not found' }));

const renderPlayMeta = (url) =>
  render(
    <MemoryRouter initialEntries={[url]}>
      <Routes>
        <Route element={<PlayMeta />} path="/plays/:username/:playname" />
      </Routes>
    </MemoryRouter>
  );

const fetchedSlugAndUser = () =>
  submit.mock.calls[0][0].where.clause.conditions.map((condition) => condition.value);

describe('PlayMeta', () => {
  beforeEach(() => {
    submit.mockReset();
    submit.mockResolvedValue([]);
  });

  it('fetches the play with the slug and user from the URL', async () => {
    renderPlayMeta('/plays/atapas/tic-tac-toe');

    await waitFor(() => expect(submit).toHaveBeenCalledTimes(1));
    expect(fetchedSlugAndUser()).toEqual(['tic-tac-toe', 'atapas']);
  });

  it('does not crash when the URL contains a percent sign', async () => {
    renderPlayMeta('/plays/atapas/100%25');

    await waitFor(() => expect(submit).toHaveBeenCalledTimes(1));
    expect(fetchedSlugAndUser()).toEqual(['100%', 'atapas']);
  });
});
