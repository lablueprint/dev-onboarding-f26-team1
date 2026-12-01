import { router, useLocalSearchParams } from 'expo-router';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';

import { RestaurantForm } from '@/components/RestaurantForm';
import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { useRestaurant } from '@/hooks/useRestaurant';
import { updateRestaurant } from '@/services/restaurants';
import type { NewRestaurant } from '@/types/restaurant';

export default function EditRestaurantScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { restaurant, loading, error } = useRestaurant(id);

  async function handleSubmit(values: NewRestaurant) {
    await updateRestaurant(id, values);
    router.back();
  }

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centered}>
        <ThemedText>Could not load restaurant: {error}</ThemedText>
      </View>
    );
  }

  if (!restaurant) {
    return (
      <View style={styles.centered}>
        <ThemedText>Restaurant not found</ThemedText>
      </View>
    );
  }

  // The form takes a NewRestaurant, so drop the fields the app manages itself.
  const { id: _id, rating: _rating, ...initialValues } = restaurant;

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <ScrollView
        style={styles.flex}
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="interactive">
        {/* The form only reads initialValues on mount, so it is rendered once the data has loaded. */}
        <RestaurantForm
          key={restaurant.id}
          initialValues={initialValues}
          submitLabel="Save changes"
          onSubmit={handleSubmit}
          onCancel={() => router.back()}
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  container: {
    padding: Spacing.three,
  },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: Spacing.three,
  },
});
