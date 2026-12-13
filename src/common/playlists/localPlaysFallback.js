import * as allPlays from 'plays';
import { toKebabCase } from 'common/services/string';

const componentToTitle = (name) =>
  name
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .replace(/([A-Z]+)([A-Z][a-z])/g, '$1 $2')
    .trim();

export const getLocalPlays = () =>
  Object.keys(allPlays).map((component) => {
    const slug = toKebabCase(component);
    const name = componentToTitle(component);

    return {
      id: `local-${component}`,
      name,
      title_name: name,
      component,
      slug,
      path: `/plays/${slug}`,
      github: 'local',
      description: '',
      language: 'js',
      play_like: [],
      user: { displayName: 'Local Play', avatarUrl: '' },
      level: { name: 'Beginner' },
      play_tags: [],
      isLocalFallback: true
    };
  });

export const findLocalPlayBySlug = (slug) => {
  if (!slug) return null;
  const normalized = slug.toLowerCase();

  return (
    getLocalPlays().find(
      (play) =>
        play.slug.toLowerCase() === normalized || play.component.toLowerCase() === normalized
    ) || null
  );
};
