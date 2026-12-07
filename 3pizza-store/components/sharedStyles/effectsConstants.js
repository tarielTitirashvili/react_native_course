import { Platform } from 'react-native'

export const BOX_SHADOW_STYLES = {
  overflow: Platform.select({ android: 'hidden', ios: 'visible' }),
  elevation: 4,
  shadowColor: 'black',
  shadowOpacity: 0.25,
  shadowOffset: { width: 0, height: 2 },
  shadowRadius: 8,
}

export const PRESSED_OPACITY_EFFECT_FOR_IOS = {
  pressed: {
    opacity: Platform.OS === 'ios' ? 0.5 : 1,
  },
}
