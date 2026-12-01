import { View } from 'react-native';
import { ThemedText } from '@/components/themed-text';


type Props = {
  value: number,  onChange?: (value: number) => void,  size?: number
};

export function StarRating({value, onChange, size}: Props) {


    return  (

        <View style={{ flexDirection: 'row' }}>

            {[1, 2, 3, 4, 5].map((n) => <ThemedText type="default" style={{fontSize : size, color: '#FFC107', lineHeight: size ? size * 1.3 : undefined }} key={n} onPress={() => onChange?.(n)}>{n > value? "☆" : "★"}</ThemedText>)}

        </View>

    )

}