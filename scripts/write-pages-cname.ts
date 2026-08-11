const configuredSite = process.env.PUBLIC_SITE_URL?.trim();

if (!configuredSite) process.exit(0);

const hostname = new URL(configuredSite).hostname;
await Bun.write('./dist/CNAME', `${hostname}\n`);
console.log(`Added GitHub Pages custom domain: ${hostname}`);
