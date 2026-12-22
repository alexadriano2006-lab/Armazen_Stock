import { ActivityIndicator, Text, View } from "react-native";
import { screenStyles } from "./Screen";

interface FeedbackMessageProps {
  error?: string;
  loading?: boolean;
  empty?: string;
}

export function FeedbackMessage({
  error,
  loading = false,
  empty,
}: FeedbackMessageProps) {
  if (loading) {
    return <ActivityIndicator accessibilityLabel="Carregando" color="#2563eb" />;
  }
  if (error) {
    return <Text style={screenStyles.error}>{error}</Text>;
  }
  if (empty) {
    return (
      <View>
        <Text style={screenStyles.muted}>{empty}</Text>
      </View>
    );
  }
  return null;
}
