import { useTheme } from '@/context/ThemeContext';

export function useThemeColor(
  props: { light?: string; dark?: string },
  colorName: string
) {
  const { theme } = useTheme();
  const colorFromProps = props[theme.name as 'light' | 'dark'];
  if (colorFromProps) return colorFromProps;
  return (theme as any)[colorName] ?? '#000';
}
