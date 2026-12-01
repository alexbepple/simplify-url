import * as __ from 'hamjest'
import * as r from 'ramda'
import { amazonUrlRegex, buildRules } from './dnr-rules.js'
import { globalTrackingParameters } from './tracking-parameters.js'

const rules = buildRules()
const removedParameters = (rule) =>
  rule.action.redirect.transform.queryTransform.removeParams
const amazonRule = rules.find((rule) => rule.condition.regexFilter)
const globalRule = rules.find((rule) => !rule.condition.regexFilter)

// Approximates Chrome's queryTransform.removeParams
const applyRule = (rule, urlString) => {
  const url = new URL(urlString)
  for (const parameter of removedParameters(rule)) {
    url.searchParams.delete(parameter)
  }

  return url.toString()
}

describe('Global rule', () => {
  it('removes Klar params', () => {
    __.assertThat(
      applyRule(
        globalRule,
        'https://www.bluebrixx.com/de/adventskalender/?klar_source=meta&klar_adid=120251294715480435',
      ),
      __.is('https://www.bluebrixx.com/de/adventskalender/'),
    )
  })
  it('removes Triple Whale and Meta ad template params', () => {
    __.assertThat(
      applyRule(
        globalRule,
        'https://www.diy-malennachzahlen.de/?tw_source=ig&tw_adid=120250895440230610&campaign_id=120249818784080610&ad_id=120250895440230610',
      ),
      __.is('https://www.diy-malennachzahlen.de/'),
    )
  })
})

describe('declarativeNetRequest rules', () => {
  it('have unique IDs', () => {
    __.assertThat(r.uniq(r.pluck('id', rules)), __.hasSize(rules.length))
  })
  it('only touch top-level page loads', () => {
    for (const rule of rules) {
      __.assertThat(rule.condition.resourceTypes, __.is(['main_frame']))
    }
  })
  it('Amazon rule also removes global params, as only one redirect applies', () => {
    __.assertThat(
      removedParameters(amazonRule),
      __.hasItems(...globalTrackingParameters),
    )
  })
})

describe('Amazon URL regex', () => {
  const matches = (url) => new RegExp(amazonUrlRegex).test(url)
  it('matches Amazon shops', () => {
    __.assertThat(matches('https://www.amazon.de/dp/asin'), __.is(true))
    __.assertThat(matches('https://amazon.co.uk/'), __.is(true))
    __.assertThat(matches('https://smile.amazon.com/foo'), __.is(true))
  })
  it('does not match other sites', () => {
    __.assertThat(matches('https://aws.amazonaws.com/'), __.is(false))
    __.assertThat(
      matches('https://evil.tld/?u=https://amazon.de/'),
      __.is(false),
    )
  })
})
