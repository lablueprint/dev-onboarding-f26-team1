import { TextInput, type TextInputProps } from 'react-native';

import { useTheme } from '@/hooks/use-theme';

export type ThemedTextInputProps = TextInputProps;

export function ThemedTextInput({ style, placeholderTextColor, ...rest }: ThemedTextInputProps) {
  const theme = useTheme();

  return (
    <TextInput
      style={[{ color: theme.text, borderColor: theme.backgroundSelected }, style]}
      placeholderTextColor={placeholderTextColor ?? theme.textSecondary}
      {...rest}
    />
  );
}
