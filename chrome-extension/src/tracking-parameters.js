// Names must be exact: declarativeNetRequest's removeParams has no wildcards.

export const globalTrackingParameters = [
  // Google Analytics
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_term',
  'utm_content',
  'utm_id',
  'utm_name',
  // Ad click IDs
  'fbclid',
  'gclid',
  'gclsrc',
  'dclid',
  'gbraid',
  'wbraid',
  'msclkid',
  'yclid',
  'twclid',
  'igshid',
  // Mailchimp
  'mc_cid',
  'mc_eid',
  // HubSpot
  '_hsenc',
  '_hsmi',
  // Marketo
  'mkt_tok',
  // Klar, cp. https://help.getklar.com/en/articles/7161450-url-parameters-for-google-ads
  'klar_source',
  'klar_adid',
  'klar_agid',
  'klar_cpid',
]

export const amazonTrackingParameters = [
  'ref',
  'ref_',
  'pd_rd_i',
  'pd_rd_r',
  'pd_rd_w',
  'pd_rd_wg',
  'pd_rd_plhdr',
  'pf_rd_i',
  'pf_rd_m',
  'pf_rd_p',
  'pf_rd_r',
  'pf_rd_s',
  'pf_rd_t',
  'content-id',
  'crid',
  'dib',
  'dib_tag',
  'qid',
  'sprefix',
  'sr',
]
