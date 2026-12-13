const allPlaysByUser = {
  display: 'Fetch play count group by the creator',
  name: 'Fetch_Play_By_Users',
  function: 'plays',
  return: [
    'created_at',
    'slug',
    {
      user: ['avatarUrl', 'displayName', 'id', 'email']
    }
  ]
};

export const FetchPlayCountByUser = {
  getAllPlaysByUser() {
    return { ...allPlaysByUser };
  },

  // Plays created from `from` (included) to `to` (excluded), e.g. the first day of the next month
  getAllPlaysByUserByMonth(from, to) {
    return {
      ...allPlaysByUser,
      where: {
        clause: {
          operator: 'and',
          conditions: [
            {
              field: 'created_at',
              operator: 'lt',
              value: to
            },
            {
              field: 'created_at',
              operator: 'gte',
              value: from
            }
          ]
        }
      }
    };
  }
};
