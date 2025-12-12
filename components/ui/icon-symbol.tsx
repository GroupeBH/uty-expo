// Fallback for using MaterialIcons on Android and web.

import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { SymbolWeight, SymbolViewProps } from 'expo-symbols';
import { ComponentProps } from 'react';
import { OpaqueColorValue, type StyleProp, type TextStyle } from 'react-native';

type IconMapping = Record<SymbolViewProps['name'], ComponentProps<typeof MaterialIcons>['name']>;
type IconSymbolName = keyof typeof MAPPING;

/**
 * Add your SF Symbols to Material Icons mappings here.
 * - see Material Icons in the [Icons Directory](https://icons.expo.fyi).
 * - see SF Symbols in the [SF Symbols](https://developer.apple.com/sf-symbols/) app.
 */
const MAPPING = {
  // Navigation
  'house.fill': 'home',
  'magnifyingglass': 'search',
  'cart.fill': 'shopping-cart',
  'shippingbox.fill': 'local-shipping',
  'person.fill': 'person',
  'person.crop.circle.fill': 'account-circle',
  
  // Vendor
  'square.grid.2x2.fill': 'grid-view',
  'plus.circle.fill': 'add-circle',
  'bag.fill': 'shopping-bag',
  'gearshape.fill': 'settings',
  'storefront.fill': 'store',
  
  // Courier
  'list.bullet': 'list',
  'list.bullet.clipboard.fill': 'assignment',
  'map.fill': 'map',
  'dollarsign.circle.fill': 'attach-money',
  'location.fill': 'location-on',
  'location': 'location-on',
  'truck.box.fill': 'local-shipping',
  
  // Common
  'paperplane.fill': 'send',
  'chevron.left.forwardslash.chevron.right': 'code',
  'chevron.right': 'chevron-right',
  'chevron.left': 'chevron-left',
  'xmark': 'close',
  'xmark.circle.fill': 'cancel',
  'eye.fill': 'visibility',
  'eye.slash.fill': 'visibility-off',
  'bell.fill': 'notifications',
  'checkmark.circle.fill': 'check-circle',
  'clock.fill': 'schedule',
  'photo': 'photo',
  'heart.fill': 'favorite',
  'star.fill': 'star',
  'envelope.fill': 'email',
  'f.circle.fill': 'facebook',
  'doc.text.fill': 'description',
  'text.bubble.fill': 'chat-bubble',
  'mic.circle.fill': 'mic',
  'lightbulb.fill': 'lightbulb',
  'questionmark.circle.fill': 'help',
  'arrow.right.square.fill': 'exit-to-app',
  'speaker.wave.2.fill': 'volume-up',
  'clock.arrow.circlepath': 'history',
  'chart.bar.fill': 'bar-chart',
  'chart.line.uptrend.xyaxis': 'trending-up',
  'creditcard.fill': 'credit-card',
  'car.fill': 'directions-car',
  'tray.fill': 'inbox',
  'arrow.triangle.turn.up.right.circle.fill': 'navigation',
  'location.north.line.fill': 'my-location',
  'minus.magnifyingglass': 'zoom-out',
  'plus.magnifyingglass': 'zoom-in',
  'banknote.fill': 'payments',
  'line.3.horizontal.decrease.circle.fill': 'filter-list',
  'pencil.circle.fill': 'edit',
  'desktopcomputer': 'computer',
  'tshirt.fill': 'checkroom',
  'sparkles': 'auto-awesome',
  'phone.fill': 'phone',
  'lock.fill': 'lock',
  'minus': 'remove',
  'plus': 'add',
  'chevron.down': 'keyboard-arrow-down',
  'checkmark': 'check',
  'book.fill': 'menu-book',
  'sportscourt.fill': 'sports-basketball',
  'globe': 'language',
  'rectangle.portrait.and.arrow.right': 'logout',
  'figure.walk': 'directions-walk',
  'person.crop.circle.fill': 'account-circle',
  'bolt.fill': 'flash-on',
  'arrow.right': 'arrow-forward',
  'truck.box.fill': 'local-shipping',
  'percent': 'percent',
} as IconMapping;

/**
 * An icon component that uses native SF Symbols on iOS, and Material Icons on Android and web.
 * This ensures a consistent look across platforms, and optimal resource usage.
 * Icon `name`s are based on SF Symbols and require manual mapping to Material Icons.
 */
export function IconSymbol({
  name,
  size = 24,
  color,
  style,
}: {
  name: IconSymbolName;
  size?: number;
  color: string | OpaqueColorValue;
  style?: StyleProp<TextStyle>;
  weight?: SymbolWeight;
}) {
  return <MaterialIcons color={color} size={size} name={MAPPING[name]} style={style} />;
}
