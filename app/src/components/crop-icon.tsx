import { Image } from 'expo-image';
import { Text } from 'react-native';

import { CROP_ICONS } from '@/lib/crop-icons';

export function CropIcon({
  itemId,
  fallbackEmoji,
  size,
}: {
  itemId: string;
  fallbackEmoji: string;
  size: number;
}) {
  const source = CROP_ICONS[itemId];

  if (!source) return <Text style={{ fontSize: size }}>{fallbackEmoji}</Text>;

  return <Image testID={`crop-icon-${itemId}`} source={source} contentFit="contain" style={{ width: size, height: size }} />;
}
