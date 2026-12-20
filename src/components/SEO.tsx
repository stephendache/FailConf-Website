import React from 'react';
import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title?: string;
  description?: string;
  url?: string;
}

export default function SEO({ 
  title = "The Fail Conference | Lagos, Nigeria", 
  description = "A brutalist, unfiltered conference about startup failures and entrepreneurial resilience. Join us in Lagos to spill the failure.",
  url = "https://failconference.com"
}: SEOProps) {
  return (
    <Helmet>
      <title>{title}</title>
      <meta name="title" content={title} />
      <meta name="description" content={description} />

      <meta property="og:url" content={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />

      <meta property="twitter:url" content={url} />
      <meta property="twitter:title" content={title} />
      <meta property="twitter:description" content={description} />
    </Helmet>
  );
}
