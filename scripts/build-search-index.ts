import fs from 'fs';
import path from 'path';

const pagesDir = './src/pages';
const outputFile = './public/search-index.json';

interface SearchItem {
  title: string;
  description: string;
  url: string;
  text: string;
}

function cleanText(html: string): string {
  let text = html;

  text = text.replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '');
  text = text.replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '');
  text = text.replace(/<svg[^>]*>[\s\S]*?<\/svg>/gi, '');

  text = text.replace(/{\/\*[\s\S]*?\*\/}/g, '');
  text = text.replace(/<!--[\s\S]*?-->/g, '');

  text = text.replace(/<\/Layout>/gi, '');
  text = text.replace(/<Layout[^>]*>/gi, '');

  text = text.replace(/<Hero[\s\S]*?<\/Hero>/gi, '');

  text = text.replace(/<(Hero|ServiceCard|FAQItem)[\s\S]*?\/>/gi, '');

  let prevText;
  do {
    prevText = text;
    text = text.replace(/{[^{}]*}/g, ' ');
  } while (text !== prevText);

  text = text.replace(/<[^>]*>/g, ' ');

  text = text.replace(/&nbsp;/g, ' ');
  text = text.replace(/&amp;/g, '&');
  text = text.replace(/\s+/g, ' ');

  return text.trim();
}

function generateIndex(): void {
  console.log('Generating search index...');
  const files = fs.readdirSync(pagesDir);
  const index: SearchItem[] = [];

  files.forEach((file: string) => {
    if (!file.endsWith('.astro')) return;

    const filePath = path.join(pagesDir, file);
    const content = fs.readFileSync(filePath, 'utf8');

    let route = '/' + file.replace('.astro', '');
    if (route === '/index') route = '/';

    const frontmatterMatch = content.match(/^---([\s\S]*?)---/);
    let title = '';
    let description = '';

    if (frontmatterMatch) {
      const titleProp = content.match(/title="([^"]+)"/);
      if (titleProp) title = titleProp[1];

      const descProp = content.match(/description="([^"]+)"/);
      if (descProp) description = descProp[1];
    }

    if (!title) {
      title = file
        .replace('.astro', '')
        .replace(/^\w/, (c: string) => c.toUpperCase());
      if (title === 'Index') title = 'Home';
    }

    const htmlContent = content.replace(/^---[\s\S]*?---/, '');
    const text = cleanText(htmlContent);

    index.push({
      title,
      description: description || `Explore our ${title.toLowerCase()} page.`,
      url: route,
      text: text,
    });
  });

  fs.writeFileSync(outputFile, JSON.stringify(index, null, 2));
  console.log(
    `Search index successfully written to ${outputFile} (${index.length} pages)`
  );
}

generateIndex();
