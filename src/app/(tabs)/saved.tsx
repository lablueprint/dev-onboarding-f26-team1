import { RestaurantList } from '@/components/RestaurantList';
import { useFavorites } from '@/context/FavoritesContext';
import { useRestaurants } from '@/hooks/useRestaurants';

export default function SavedScreen() {
  const { restaurants, loading, refetch } = useRestaurants();
  const { isFavorite } = useFavorites();

  const saved = restaurants.filter((restaurant) => isFavorite(restaurant.id));

  return (
    <RestaurantList
      restaurants={saved}
      refreshing={loading}
      onRefresh={refetch}
      emptyMessage="Nothing saved yet"
    />
  );
}