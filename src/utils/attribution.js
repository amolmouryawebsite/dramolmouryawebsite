// src/utils/attribution.js

export function initAttributionTracking() {
  if (typeof window === 'undefined') return;

  const urlParams = new URLSearchParams(window.location.search);
  const utmSource = urlParams.get('utm_source')?.toLowerCase();
  
  // If there's no utm_source, we don't overwrite existing attribution data.
  // We only set/update attribution if a valid UTM source is explicitly provided in the URL.
  if (utmSource) {
    const utmMedium = urlParams.get('utm_medium')?.toLowerCase();
    
    let acquisitionSource = 'WEBSITE';
    if (utmSource === 'meta' || utmMedium === 'paid_social' || utmMedium === 'ad') {
      acquisitionSource = 'META_AD';
    }

    const attributionData = {
      acquisition_source: acquisitionSource,
      utm_source: urlParams.get('utm_source') || '',
      utm_medium: urlParams.get('utm_medium') || '',
      utm_campaign: urlParams.get('utm_campaign') || '',
      utm_content: urlParams.get('utm_content') || '',
      landing_page: window.location.pathname + window.location.search,
      timestamp: new Date().toISOString()
    };

    localStorage.setItem('rgc_attribution', JSON.stringify(attributionData));
  } else if (!localStorage.getItem('rgc_attribution')) {
    // If no attribution is in the URL and we have never set it before, default to WEBSITE
    const defaultAttribution = {
      acquisition_source: 'WEBSITE',
      utm_source: '',
      utm_medium: '',
      utm_campaign: '',
      utm_content: '',
      landing_page: window.location.pathname + window.location.search,
      timestamp: new Date().toISOString()
    };
    localStorage.setItem('rgc_attribution', JSON.stringify(defaultAttribution));
  }
}

export function getAttributionData() {
  if (typeof window === 'undefined') return {};
  
  const data = localStorage.getItem('rgc_attribution');
  if (data) {
    try {
      const parsed = JSON.parse(data);
      return {
        acquisition_source: parsed.acquisition_source || 'WEBSITE',
        utm_source: parsed.utm_source || null,
        utm_medium: parsed.utm_medium || null,
        utm_campaign: parsed.utm_campaign || null,
        utm_content: parsed.utm_content || null,
        landing_page: parsed.landing_page || null,
      };
    } catch {
      return {};
    }
  }
  
  return {
    acquisition_source: 'WEBSITE',
    utm_source: null,
    utm_medium: null,
    utm_campaign: null,
    utm_content: null,
    landing_page: window.location.pathname,
  };
}

export const getAttribution = getAttributionData;
