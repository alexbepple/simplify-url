import * as r from 'ramda'
import * as qs from 'query-string'
import { urlT } from './url-type.js'

const toPathComponents = r.split('/')
const toPathname = r.pipe(r.join('/'), r.concat('/'))

const dropEverythingBeforeDp = r.dropWhile(r.complement(r.equals('dp')))
const cleanAmazonPathname = r.pipe(
  r.replace('gp/product', 'dp'),
  toPathComponents,
  dropEverythingBeforeDp,
  r.take(2),
  toPathname,
)

const pickSearchParameters = (searchParameters) =>
  r.pipe(qs.parse, r.pick(searchParameters), qs.stringify)

const cleanQueryString = r.pipe(
  pickSearchParameters(['q']),
  r.replace(/%20/g, '+'),
)

const cleanYoutubeQueryString = pickSearchParameters(['v'])

const cleanGmailHash = r.pipe(
  r.replace(/#search\/[^/]+/, '#all'),
  r.replace('#inbox', '#all'),
)

const cleanDirtyUrlObject = r.cond([
  [
    (url) => url.hostname.includes('amazon'),
    r.pipe(urlT.over.pathname(cleanAmazonPathname), urlT.clear.search),
  ],
  [
    (url) => url.hostname.includes('mail.google.com'),
    urlT.over.hash(cleanGmailHash),
  ],
  [
    (url) => url.hostname.includes('youtube.com'),
    urlT.over.search(cleanYoutubeQueryString),
  ],
  [(url) => r.contains('#:~:text')(url.hash), urlT.clear.hash],
  [(url) => !r.isEmpty(url.search), urlT.over.search(cleanQueryString)],
  [r.T, r.identity],
])

export default r.pipe(
  (dirtyUrlString) => new URL(dirtyUrlString),
  cleanDirtyUrlObject,
  r.toString,
)
