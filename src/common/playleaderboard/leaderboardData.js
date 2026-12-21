import { addMonths, format, startOfMonth } from 'date-fns';

/**
 * Groups the published plays by their creator.
 * created_at is the creator's most recent play, used to break ties.
 */
const groupPlaysByCreator = (plays, publishedSlugs) => {
  const creators = new Map();
  plays
    .filter((play) => publishedSlugs.includes(play.slug))
    .forEach((play) => {
      const { displayName, avatarUrl } = play.user;
      const creator = creators.get(displayName);
      if (creator) {
        creator.count += 1;
        if (new Date(play.created_at) > new Date(creator.created_at)) {
          creator.created_at = play.created_at;
        }
      } else {
        creators.set(displayName, {
          displayName,
          avatarUrl,
          count: 1,
          created_at: play.created_at
        });
      }
    });

  return [...creators.values()];
};

/**
 * Creators with the most published plays, most recent play first on a tie.
 */
export const getTopPlayCreators = (plays, publishedSlugs, limit = 10) =>
  groupPlaysByCreator(plays, publishedSlugs)
    .sort((a, b) => b.count - a.count || new Date(b.created_at) - new Date(a.created_at))
    .slice(0, limit);

/**
 * Creator with the most published plays this month (undefined if there are none).
 */
export const getTopPlayCreatorOfTheMonth = (plays, publishedSlugs) =>
  getTopPlayCreators(plays, publishedSlugs, 1)[0];

/**
 * The month of `date` as [first day, first day of the next month), so that plays created at any
 * time on the last day of the month are included.
 */
export const getMonthRange = (date) => {
  const firstDay = startOfMonth(date);

  return {
    from: format(firstDay, 'yyyy-MM-dd'),
    to: format(addMonths(firstDay, 1), 'yyyy-MM-dd')
  };
};
