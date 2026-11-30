// GA4, env-gated. Renders nothing when NEXT_PUBLIC_GA4_ID is unset, so local
// builds and previews stay clean. lazyOnload keeps it off the critical path.

import Script from 'next/script';
import { ENV } from '@/lib/site';

export default function Analytics() {
  if (!ENV.ga4Id) return null;
  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${ENV.ga4Id}`}
        strategy="lazyOnload"
      />
      <Script id="ga4-init" strategy="lazyOnload">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${ENV.ga4Id}', { anonymize_ip: true });`}
      </Script>
    </>
  );
}
