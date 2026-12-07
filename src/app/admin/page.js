import { extractHtmlBody } from '../../lib/extractHtmlBody';
import LegacyScriptRunner from '../../components/LegacyScriptRunner';

export const metadata = {
  title: 'Admin Portal | Nish Technologies Inc (NTI)',
};

export default function AdminPage() {
  const bodyHtml = extractHtmlBody('admin.html');

  return (
    <>
      <link rel="stylesheet" href="/css/admin.css" />
      <div dangerouslySetInnerHTML={{ __html: bodyHtml }} />
      <LegacyScriptRunner scriptSrc="/js/adminApp.js" />
    </>
  );
}
