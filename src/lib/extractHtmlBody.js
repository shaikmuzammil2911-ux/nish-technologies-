import fs from 'fs';
import path from 'path';

export function extractHtmlBody(relativeFilePath) {
  const fullPath = path.join(/*turbopackIgnore: true*/ process.cwd(), relativeFilePath);
  const html = fs.readFileSync(fullPath, 'utf8');

  const bodyMatch = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
  let bodyContent = bodyMatch ? bodyMatch[1] : html;

  // Remove inline/external script tags from body (loaded via LegacyScriptRunner)
  bodyContent = bodyContent.replace(/<script[\s\S]*?<\/script>/gi, '');

  // Normalize relative paths for Next.js App Router routes
  bodyContent = bodyContent
    .replace(/(src|href)=["']assets\//g, '$1="/assets/')
    .replace(/(src|href)=["']\.\.\/assets\//g, '$1="/assets/')
    .replace(/href=["']domains\.html(["'#])/g, 'href="/domains$1')
    .replace(/href=["']index\.html(["'#])/g, 'href="/$1')
    .replace(/href=["']\.\.\/index\.html(["'#])/g, 'href="/$1')
    .replace(/href=["']admin\.html(["'#])/g, 'href="/admin$1');

  return bodyContent;
}

export function extractHeadStyles(relativeFilePath) {
  const fullPath = path.join(/*turbopackIgnore: true*/ process.cwd(), relativeFilePath);
  const html = fs.readFileSync(fullPath, 'utf8');
  const styleMatches = html.match(/<style[^>]*>[\s\S]*?<\/style>/gi);
  return styleMatches ? styleMatches.join('\n') : '';
}
