import { extractHtmlBody, extractHeadStyles } from '../../lib/extractHtmlBody';
import LegacyScriptRunner from '../../components/LegacyScriptRunner';

export const metadata = {
  title: 'All 25+ Internship Domains | Nish Technologies Inc (NTI)',
};

export default function DomainsPage() {
  const bodyHtml = extractHtmlBody('domains.html');
  const headStyles = extractHeadStyles('domains.html');

  return (
    <>
      {headStyles ? <div dangerouslySetInnerHTML={{ __html: headStyles }} /> : null}
      <div dangerouslySetInnerHTML={{ __html: bodyHtml }} />
      <LegacyScriptRunner scriptSrc="/js/domainsPage.js?v=20261207b" />
    </>
  );
}
