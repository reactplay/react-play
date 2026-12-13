import { useState, useEffect } from 'react';
import { submit } from '../services/request';
import { FetchPlayCountByUser } from 'common/services/request/query/fetch-leaderboard-data';
import TopPlayCreatorOfTheMonth from './TopPlayCreatorOfTheMonth';
import TopPlayCreators from './TopPlayCreators';
import { Watch } from 'react-loader-spinner';
import { getMonthRange, getTopPlayCreatorOfTheMonth, getTopPlayCreators } from './leaderboardData';
import './leaderBoard.css';

const LeaderBoard = () => {
  const [top10Contributors, updateTop10Contributors] = useState([]);
  const [topContributorOfTheMonth, updateTopContributorOfTheMonth] = useState([]);
  const [publishedPlays, updatePublishedPlays] = useState([]);
  const { getAllPlaysByUser, getAllPlaysByUserByMonth } = FetchPlayCountByUser;

  useEffect(() => {
    async function fetchData() {
      const res = await fetch(`${process.env.REACT_APP_PLAY_WEB_SVC}/api/plays/published`);
      const data = await res.json();
      updatePublishedPlays(data);
    }
    fetchData();
  }, []);

  useEffect(() => {
    async function fetchTopContributors() {
      const data = await submit(getAllPlaysByUser());
      updateTop10Contributors(getTopPlayCreators(data, publishedPlays));
    }

    async function fetchTopContributorOfTheMonth() {
      const { from, to } = getMonthRange(new Date());
      const data = await submit(getAllPlaysByUserByMonth(from, to));
      updateTopContributorOfTheMonth(getTopPlayCreatorOfTheMonth(data, publishedPlays));
    }

    fetchTopContributors();
    fetchTopContributorOfTheMonth();
  }, [publishedPlays]);

  return (
    <main className="app-body">
      {publishedPlays.length && (topContributorOfTheMonth || top10Contributors) ? (
        <div className=" overflow-auto lg:flex flex-row justify-center">
          {topContributorOfTheMonth && (
            <TopPlayCreatorOfTheMonth topPlayCreatorOfTheMonth={topContributorOfTheMonth} />
          )}
          <div className="flex flex-col m-4 items-center">
            {publishedPlays && top10Contributors && (
              <>
                <div>
                  <TopPlayCreators topPlayCreators={top10Contributors} />
                </div>
              </>
            )}
          </div>
        </div>
      ) : (
        <div className="leaderboard-loader">
          <Watch color="#0096AB" height="100" width="100" />
        </div>
      )}
    </main>
  );
};

export default LeaderBoard;
