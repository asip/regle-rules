# Regle rules I18n for Vue I18n

This is i18n translations using Vue I18n for Regle rules

## Introduction

```bash
pnpm i @regle-rules/i18n
```

## Usage

```
import { defineRegleConfig } from '@regle/core'
import { useI18n } from 'vue-i18n'

import { required } from '@regle-rules/i18n'

export const { useRegle: useRegleI18n } = defineRegleConfig({
  rules: () => {
    const i18n = useI18n()
    return {
      required: required(i18n),
    }
  },
})
```

Replace useRegle with useRegleI18n.

## Locales

### JS/TS

https://github.com/asip/regle-rules/tree/main/packages/i18n/src/locales

### JSON

https://github.com/asip/regle-rules/tree/main/packages/i18n/src/locales/json

## App that use Regle rules I18n for Vue I18n

<https://github.com/asip/easel-legacy>

<https://github.com/asip/easel-front>
