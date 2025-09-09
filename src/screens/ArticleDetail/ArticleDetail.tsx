import React from 'react';
import {RouteProp} from '@react-navigation/native';
import {SafeAreaView, ScrollView, Image, Text, View, Share} from 'react-native';
import {styles} from './ArticleDetail.style';
import {Article} from '../../types';
import Button from '../../components/Button/Button';
import {useArticlesStore} from '../../store/articlesStore';

type Params = {ArticleDetail: {article: Article}};
type Props = {route: RouteProp<Params, 'ArticleDetail'>};

export default function ArticleDetail({route}: Props): React.JSX.Element {
  const {article} = route.params;
  const {toggleBookmark, isBookmarked} = useArticlesStore();
  const bookmarked = isBookmarked(article.id);

  const onShare = async () => {
    try {
      await Share.share({
        message: `${article.title}\n\n${article.bodyHtml.replace(
          /<[^>]+>/g,
          '',
        )}`,
      });
    } catch {}
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        {article.imageUrl ? (
          <Image
            source={{uri: article.imageUrl}}
            style={styles.image}
            resizeMode="cover"
          />
        ) : null}
        <View style={styles.content}>
          <Text style={styles.title}>{article.title}</Text>
          <Text style={styles.body}>
            {article.bodyHtml.replace(/<[^>]+>/g, '')}
          </Text>
        </View>
      </ScrollView>
      <View style={styles.actions}>
        <Button title="Share" onPress={onShare} />
        <Button
          title={bookmarked ? 'Bookmarked' : 'Bookmark'}
          onPress={() => toggleBookmark(article.id)}
        />
      </View>
    </SafeAreaView>
  );
}
