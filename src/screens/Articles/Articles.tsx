import React from 'react';
import {
  ActivityIndicator,
  FlatList,
  SafeAreaView,
  Text,
  View,
  RefreshControl,
  Share,
  Linking,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import Button from '../../components/Button/Button';
import TextField from '../../components/TextField/TextField';
import {useArticlesStore} from '../../store/articlesStore';
import {useAuthStore} from '../../store/authStore';
import ArticleCard from '../../components/ArticleCard/ArticleCard';
import EditorModal from '../../components/EditorModal/EditorModal';
import {Article} from '../../types';
import {styles} from './Articles.style';

type EditorState = {
  id?: string;
  title: string;
  bodyHtml: string;
  tagsCsv: string;
};

export default function ArticlesScreen(): React.JSX.Element {
  const navigation = useNavigation<any>();
  const {
    items,
    status,
    filter,
    fetchAll,
    createOne,
    updateOne,
    deleteOne,
    setFilter,
  } = useArticlesStore();
  const {logout} = useAuthStore();
  const [editorVisible, setEditorVisible] = React.useState(false);
  const [editor, setEditor] = React.useState<EditorState>({
    title: '',
    bodyHtml: '',
    tagsCsv: '',
  });
  const [refreshing, setRefreshing] = React.useState(false);

  React.useEffect(() => {
    fetchAll();
  }, [fetchAll]);

  const filtered = React.useMemo(() => {
    let list = items.slice();
    if (filter.query) {
      const q = filter.query.toLowerCase();
      list = list.filter(
        a =>
          a.title.toLowerCase().includes(q) ||
          a.bodyHtml.toLowerCase().includes(q),
      );
    }
    if (filter.tag) {
      const t = filter.tag.toLowerCase().replace(/^#/, '');
      list = list.filter(a =>
        a.tags.some(tag => tag.toLowerCase().replace(/^#/, '').includes(t)),
      );
    }
    const key = filter.sortBy || 'updatedAt';
    const order = filter.sortOrder === 'asc' ? 1 : -1;
    list.sort(
      (a: any, b: any) =>
        a[key] < b[key] ? -1 * order : a[key] > b[key] ? 1 * order : 0,
    );
    return list;
  }, [items, filter]);

  const openCreate = () => {
    setEditor({title: '', bodyHtml: '', tagsCsv: ''});
    setEditorVisible(true);
  };
  const openEdit = (article: Article) => {
    setEditor({
      id: article.id,
      title: article.title,
      bodyHtml: article.bodyHtml,
      tagsCsv: article.tags.join(', '),
    });
    setEditorVisible(true);
  };
  const submitEditor = async () => {
    const tags = editor.tagsCsv
      .split(',')
      .map(t => t.trim())
      .filter(Boolean);
    if (editor.id) {
      await updateOne(editor.id, {
        title: editor.title,
        bodyHtml: editor.bodyHtml,
        tags,
      });
    } else {
      await createOne({title: editor.title, bodyHtml: editor.bodyHtml, tags});
    }
    setEditorVisible(false);
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchAll();
    setRefreshing(false);
  };

  const onShare = async (article: Article) => {
    try {
      await Share.share({
        message: `${article.title}\n\n${article.bodyHtml.replace(
          /<[^>]+>/g,
          '',
        )}`,
      });
    } catch {}
  };

  const onOpenSource = async (article: Article) => {
    const match = article.bodyHtml.match(/https?:\/\/[^\s)]+/);
    if (match) {
      try {
        await Linking.openURL(match[0]);
      } catch {}
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Articles</Text>
        <View style={{flexDirection: 'row', gap: 8, alignItems: 'center'}}>
          <Text onPress={logout} style={{color: '#64748b'}}>Logout</Text>
          <Button title="New" onPress={openCreate} />
        </View>
      </View>
      <View style={styles.filters}>
        <TextField
          placeholder="Search..."
          value={filter.query || ''}
          onChangeText={t => setFilter({query: t})}
          style={styles.search}
        />
        <TextField
          placeholder="Tag filter"
          value={filter.tag || ''}
          onChangeText={t => setFilter({tag: t || undefined})}
          style={styles.search}
        />
      </View>
      <View style={styles.sortRow}>
        <Button
          title={filter.sortBy === 'createdAt' ? 'Created ✓' : 'Created'}
          onPress={() => setFilter({sortBy: 'createdAt'})}
          variant="neutral"
          size="sm"
        />
        <Button
          title={filter.sortBy === 'updatedAt' ? 'Updated ✓' : 'Updated'}
          onPress={() => setFilter({sortBy: 'updatedAt'})}
          variant="neutral"
          size="sm"
        />
        <Button
          title={filter.sortOrder === 'asc' ? 'Asc' : 'Desc'}
          onPress={() =>
            setFilter({sortOrder: filter.sortOrder === 'asc' ? 'desc' : 'asc'})
          }
          variant="neutral"
          size="sm"
        />
      </View>
      {status === 'loading' ? (
        <View style={styles.center}>
          <ActivityIndicator />
        </View>
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={item => item.id}
          contentContainerStyle={
            filtered.length === 0 ? styles.emptyList : undefined
          }
          renderItem={({item}) => (
            <View>
              <View style={{paddingHorizontal: 16}}>
                <ArticleCard
                  article={item}
                  onEdit={openEdit}
                  onDelete={deleteOne}
                  onPress={() =>
                    navigation.navigate('ArticleDetail', {article: item})
                  }
                />
              </View>
              
            </View>
          )}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
          ListEmptyComponent={
            <Text style={styles.empty}>No articles yet.</Text>
          }
        />
      )}

      <EditorModal
        visible={editorVisible}
        mode={editor.id ? 'edit' : 'new'}
        title={editor.title}
        bodyHtml={editor.bodyHtml}
        tagsCsv={editor.tagsCsv}
        onChange={patch => setEditor(e => ({...e, ...patch}))}
        onSave={submitEditor}
        onCancel={() => setEditorVisible(false)}
      />
    </SafeAreaView>
  );
}
