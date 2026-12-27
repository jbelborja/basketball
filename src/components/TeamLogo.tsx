import React from 'react';
import { Image, type ImageStyle, type StyleProp } from 'react-native';
import { resolveTeamLogo } from '../utils/basketball';

interface TeamLogoProps {
  logo?: string | null;
  size: number;
  className?: string;
  style?: StyleProp<ImageStyle>;
}

/**
 * Circular team crest with explicit pixel dimensions in `style` so
 * `react-native-web` intrinsic asset dimensions never override Tailwind sizing.
 */
export function TeamLogo({ logo, size, className = '', style }: TeamLogoProps) {
  return (
    <Image
      source={resolveTeamLogo(logo)}
      className={className}
      style={[{ width: size, height: size, borderRadius: size / 2 }, style]}
      resizeMode="cover"
    />
  );
}
