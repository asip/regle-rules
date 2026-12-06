import type { Composer } from 'vue-i18n'
import * as r from '@regle/rules'
import type { RegleRuleWithParamsDefinition, UrlOptions } from '@regle/core'

export const url = (
  i18n: Composer,
): RegleRuleWithParamsDefinition<
  'url',
  string,
  [options?: UrlOptions | undefined],
  false,
  boolean,
  unknown,
  string,
  false
> => {
  const { t } = i18n

  return r.withMessage(r.url, () => t('regle.rules.url'))
}
