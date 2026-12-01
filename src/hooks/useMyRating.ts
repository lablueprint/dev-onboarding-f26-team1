
import { useState } from 'react';
import { useEffect } from 'react';

import AsyncStorage from '@react-native-async-storage/async-storage';

export function useMyRating(restaurantId: string) {

  const [rating, setRating] = useState(0);

  useEffect(() => {
    AsyncStorage.getItem('myRatings').then((saved) => {
        const all = saved === null? {}: JSON.parse(saved);
        const savedRating = all[restaurantId]
        setRating(savedRating?? 0);
    });
    }, [restaurantId]);

  function updateRating (n: number) {
    setRating(n);
    AsyncStorage.getItem('myRatings').then((saved) => {
    const all = saved === null? {}: JSON.parse(saved);
    all[restaurantId] = n;
    AsyncStorage.setItem('myRatings', JSON.stringify(all));   
  });
  }

  return { rating, setRating :updateRating};
}