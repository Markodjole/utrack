import React from 'react';
import {
  TouchableOpacity,
  Text,
  ViewStyle,
  StyleProp,
  Animated,
} from 'react-native';
import {styles} from './Button.style';

type Props = {
  title: string;
  onPress: () => void;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
  variant?: 'primary' | 'neutral';
  size?: 'md' | 'sm';
};

export default function Button({
  title,
  onPress,
  disabled,
  style,
  variant = 'primary',
  size = 'md',
}: Props) {
  const scale = React.useRef(new Animated.Value(1)).current;
  const pressIn = () =>
    Animated.spring(scale, {toValue: 0.96, useNativeDriver: true}).start();
  const pressOut = () =>
    Animated.spring(scale, {
      toValue: 1,
      friction: 6,
      useNativeDriver: true,
    }).start();
  return (
    <Animated.View style={{transform: [{scale}]}}>
      <TouchableOpacity
        accessibilityRole="button"
        style={[
          styles.button,
          variant === 'neutral' && styles.buttonNeutral,
          size === 'sm' && styles.sm,
          style,
          disabled && styles.disabled,
        ]}
        onPress={onPress}
        onPressIn={pressIn}
        onPressOut={pressOut}
        disabled={disabled}>
        <Text
          style={[
            styles.text,
            variant === 'neutral' && styles.textNeutral,
            size === 'sm' && styles.textSm,
          ]}>
          {title}
        </Text>
      </TouchableOpacity>
    </Animated.View>
  );
}
