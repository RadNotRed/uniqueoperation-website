import { defineConfig } from 'astro/config';

const configuredSite = process.env.PUBLIC_SITE_URL?.trim().replace(/\/$/, '');
const [githubOwner, githubRepository] = (
  process.env.GITHUB_REPOSITORY ?? ''
).split('/');
const isGitHubPagesBuild =
  process.env.GITHUB_ACTIONS === 'true' && githubOwner && githubRepository;

export default defineConfig({
  site:
    configuredSite ||
    (isGitHubPagesBuild
      ? `https://${githubOwner}.github.io`
      : 'https://www.uniqueoperation.com'),
  base:
    !configuredSite && isGitHubPagesBuild ? `/${githubRepository}` : undefined,
});
