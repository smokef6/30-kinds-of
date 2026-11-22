import { StyleSheet, View } from 'react-native';
import Svg, { Circle, Line } from 'react-native-svg';

import { AppText } from '@/components/ui';
import { useTheme } from '@/hooks/use-theme';
import { GOAL_MIN, GOAL_OPTIMUM } from '@/lib/stats';

const SIZE = 200;
const STROKE = 16;
const RADIUS = (SIZE - STROKE) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

/** Ring that fills up to the optimum (30) with a marker at the minimum goal (20). */
export function ProgressRing({ count, caption }: { count: number; caption: string }) {
  const theme = useTheme();
  const ratio = Math.min(1, count / GOAL_OPTIMUM);
  const color = count >= GOAL_OPTIMUM ? theme.gold : count >= GOAL_MIN ? theme.bronze : theme.primary;

  const markerAngle = (GOAL_MIN / GOAL_OPTIMUM) * 2 * Math.PI - Math.PI / 2;
  const inner = RADIUS - STROKE / 2 - 2;
  const outer = RADIUS + STROKE / 2 + 2;
  const c = SIZE / 2;

  return (
    <View style={styles.container} accessibilityLabel={`${count} / ${GOAL_OPTIMUM}`}>
      <Svg width={SIZE} height={SIZE}>
        <Circle cx={c} cy={c} r={RADIUS} stroke={theme.track} strokeWidth={STROKE} fill="none" />
        <Circle
          cx={c}
          cy={c}
          r={RADIUS}
          stroke={color}
          strokeWidth={STROKE}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={`${CIRCUMFERENCE} ${CIRCUMFERENCE}`}
          strokeDashoffset={CIRCUMFERENCE * (1 - ratio)}
          transform={`rotate(-90 ${c} ${c})`}
        />
        <Line
          x1={c + inner * Math.cos(markerAngle)}
          y1={c + inner * Math.sin(markerAngle)}
          x2={c + outer * Math.cos(markerAngle)}
          y2={c + outer * Math.sin(markerAngle)}
          stroke={theme.bronze}
          strokeWidth={3}
          strokeLinecap="round"
        />
      </Svg>
      <View style={styles.center}>
        <AppText variant="big">{count}</AppText>
        <AppText variant="caption">{caption}</AppText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { width: SIZE, height: SIZE, alignSelf: 'center' },
  center: { ...StyleSheet.absoluteFill, alignItems: 'center', justifyContent: 'center' },
});
