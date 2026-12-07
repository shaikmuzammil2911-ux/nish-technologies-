import { extractHtmlBody } from '../lib/extractHtmlBody';
import LegacyScriptRunner from '../components/LegacyScriptRunner';

export default function HomePage() {
  const bodyHtml = extractHtmlBody('index.html');

  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: bodyHtml }} />
      <LegacyScriptRunner scriptSrc="/js/app.js?v=20261207c" />
    </>
  );
}
