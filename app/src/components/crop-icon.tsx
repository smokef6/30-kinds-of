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
  const iconSize = itemId === 'lychee' || itemId === 'physalis' ? size * 1.5 : size;

  if (!source) return <Text style={{ fontSize: iconSize }}>{fallbackEmoji}</Text>;

  return <Image testID={`crop-icon-${itemId}`} source={source} contentFit="contain" style={{ width: iconSize, height: iconSize }} />;
}
