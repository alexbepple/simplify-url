import {
  amazonTrackingParameters,
  globalTrackingParameters,
} from './tracking-parameters.js'

export const amazonUrlRegex = String.raw`^https?://([^/]+\.)?amazon\.[a-z.]+/`

const removeParametersRule = ({ id, priority, condition, params }) => ({
  id,
  priority,
  action: {
    type: 'redirect',
    redirect: { transform: { queryTransform: { removeParams: params } } },
  },
  condition: { ...condition, resourceTypes: ['main_frame'] },
})

// Only one redirect applies per request, so the higher-priority
// Amazon rule must remove the global params as well.
export const buildRules = () => [
  removeParametersRule({
    id: 1,
    priority: 1,
    condition: {},
    params: globalTrackingParameters,
  }),
  removeParametersRule({
    id: 2,
    priority: 2,
    condition: { regexFilter: amazonUrlRegex },
    params: [...globalTrackingParameters, ...amazonTrackingParameters],
  }),
]
