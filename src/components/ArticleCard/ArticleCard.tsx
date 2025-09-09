import React from 'react';
import {Image, Text, View, Animated, TouchableOpacity} from 'react-native';
import {Article} from '../../types';
import Button from '../Button/Button';
import {styles} from './ArticleCard.style';

type Props = {
  article: Article;
  onEdit: (a: Article) => void;
  onDelete: (id: string) => void;
  onPress?: () => void;
};

export default function ArticleCard({
  article,
  onEdit,
  onDelete,
  onPress,
}: Props) {
  const opacity = React.useRef(new Animated.Value(0)).current;
  const translateY = React.useRef(new Animated.Value(8)).current;
  React.useEffect(() => {
    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration: 220,
        useNativeDriver: true,
      }),
      Animated.spring(translateY, {toValue: 0, useNativeDriver: true}),
    ]).start();
  }, [opacity, translateY]);
  return (
    <Animated.View style={[styles.card, {opacity, transform: [{translateY}]}]}>
      {article.imageUrl ? (
        <TouchableOpacity activeOpacity={0.8} onPress={onPress}>
          <Image
            source={{uri: article.imageUrl}}
            style={styles.image}
            resizeMode="cover"
          />
        </TouchableOpacity>
      ) : (
        <TouchableOpacity activeOpacity={0.8} onPress={onPress}>
          <View style={styles.placeholder}>
            <Text style={styles.placeholderText}>uTrack placeholder</Text>
          </View>
        </TouchableOpacity>
      )}
      <Text style={styles.title}>{article.title}</Text>
      <Text numberOfLines={2} style={styles.body}>
        {article.bodyHtml.replace(/<[^>]+>/g, '')}
      </Text>
      <View style={styles.rowBetween}>
        <Text style={styles.tags}>#{article.tags.join(' #')}</Text>
        <View style={styles.row}>
          <Button
            title="Edit"
            onPress={() => onEdit(article)}
            style={[styles.smallBtn, styles.edit]}
          />
          <Button
            title="Delete"
            onPress={() => onDelete(article.id)}
            style={[styles.smallBtn, styles.del]}
          />
        </View>
      </View>
    </Animated.View>
  );
}
