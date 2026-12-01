import { View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import type { PriceLevel, Restaurant } from '@/types/restaurant';
import { Image } from 'expo-image';

import { StarRating } from '@/components/StarRating';
import { useMyRating } from '@/hooks/useMyRating';
import { useTheme } from '@/hooks/use-theme';

import { useState } from 'react';

type Props = {
  restaurant: Restaurant;
};

function formatPrice(tag: PriceLevel): string {

  const money: string = "$".repeat(tag);
  let level: string = "";

  if (tag === 1) level = "Low";
  if (tag === 2) level = "Moderate";
  if (tag === 3) level = "Expensive";
  if (tag === 4) level = "Very expensive";

  return (`${money} · ${level}`);

}

export function RestaurantDetails({ restaurant }: Props) {

  const [expanded, setExpanded] = useState(false);
  const [isLong, setIsLong] = useState(false);
  const theme = useTheme();

  const {rating, setRating} = useMyRating(restaurant.id);

  const lines = expanded ? undefined : 3;

  return (
    <View style= {{ gap: 6}}>
      <Image source={{ uri: restaurant.imageUrl }} style={{ width: '100%', height: 250 , borderRadius : 15}} />
      <ThemedText></ThemedText>

      <ThemedText style = {{ flexDirection: 'row' , alignSelf: 'center'}} type="title">{restaurant.name}</ThemedText>

      <View style = {{ flexDirection: 'row' , alignSelf: 'center'}}>

        <ThemedText type="default">{restaurant.cuisine} · </ThemedText>
        <ThemedText type="default">{formatPrice(restaurant.priceLevel)}</ThemedText>

        
      </View>

      <View style={{ flexDirection: 'row' , alignItems: 'center', alignSelf: 'center'}}>

        <StarRating value={restaurant.rating}/>
        <ThemedText type="default"> {restaurant.rating}</ThemedText>

      </View>

      <View style={{ flexDirection: 'row', alignSelf: 'center' }}>

      <ThemedText type="default">📍 {restaurant.neighborhood}, </ThemedText>
      <ThemedText type="default">{restaurant.address}</ThemedText>

      </View>

      <ThemedText></ThemedText>
      


      <View style={{ flexDirection: 'row' , alignItems: 'baseline', alignSelf: 'center'}}>
      <ThemedText type="subtitle" style={{ fontSize: 24, lineHeight: 28 }}>Your rating: </ThemedText>
        <StarRating value={rating} onChange={setRating} size={30}/>
      </View>
      <View style={{alignSelf: 'center' }}>

        {rating > 0 && <ThemedText type="linkPrimary" onPress={() => setRating(0)}> Clear</ThemedText>}
        {rating === 0 && <ThemedText type="default"> Tap to rate</ThemedText>}

      </View>

      <ThemedText></ThemedText>
      
      <ThemedText type="subtitle" style={{ fontSize: 24, lineHeight: 28 }}>Highlights</ThemedText>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
        {restaurant.menuHighlights.map((menuHighlight) => (
          <View
            key={menuHighlight}
            style={{ backgroundColor: theme.backgroundElement, borderRadius: 999, paddingHorizontal: 12, paddingVertical: 4 }}
          >
            <ThemedText type="small">{menuHighlight}</ThemedText>
          </View>
        ))}
      </View>

      <ThemedText></ThemedText>

      <ThemedText type="subtitle" style={{ fontSize: 24, lineHeight: 28 }}>About</ThemedText>
      <View>
        <ThemedText type="default" themeColor="textSecondary" numberOfLines={lines}>{restaurant.description}</ThemedText>
        <ThemedText
          type="default"
          style={{ position: 'absolute', left: 0, right: 0, opacity: 0 }}
          pointerEvents="none"
          onTextLayout={(e) => setIsLong(e.nativeEvent.lines.length > 3)}
        >
          {restaurant.description}
        </ThemedText>
      </View>
      {isLong && <ThemedText type="linkPrimary" onPress={() => setExpanded(!expanded)}>{expanded ? "Show less" : "Read more"}</ThemedText>}

    </View>
  );
}
