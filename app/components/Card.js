import { useState } from 'react';
import { View } from 'react-native';
import { useStyles, glassStyle } from '../theme';
import { prefersReducedMotion } from '../layout';

// Card with a gradient top edge and a small lift on pointer hover. Reduced motion: no lift, colour only.
export default function Card({ style, children }) {
  const s = useStyles(makeStyles);
  const [hover, setHover] = useState(false);
  const lift = hover && !prefersReducedMotion();
  return (
    <View
      onPointerEnter={() => setHover(true)}
      onPointerLeave={() => setHover(false)}
      style={[style, s.card, lift && s.lift]}
    >
      {children}
    </View>
  );
}

const makeStyles = (c) => ({
  card: {
    position: 'relative',
    overflow: 'hidden',
    ...glassStyle(c),
    transitionProperty: 'transform, box-shadow, border-color',
    transitionDuration: '250ms',
  },
  lift: { transform: [{ translateY: -3 }], boxShadow: `0 18px 40px -14px ${c.cardShadow}` },
});
