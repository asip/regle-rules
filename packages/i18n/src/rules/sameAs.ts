import type { Composer } from 'vue-i18n'
import * as r from '@regle/rules'

export const sameAs = (i18n: Composer) => {
  const { t } = i18n

  // oxlint-disable-next-line no-unused-vars
  return r.withMessage(r.sameAs, ({ $params: [_, otherName = 'other'] }) =>
    t('regle.rules.sameAs', { otherName }),
  )
}
