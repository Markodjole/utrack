import {create} from 'zustand';
import {persist, createJSONStorage} from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  ArticlesState,
  ArticleCreateInput,
  ArticleUpdateChanges,
} from '../types';
import * as api from '../api/api';
import {ARTICLE_API_READ_ONLY} from '../api/api';
import {useAuthStore} from './authStore';

export const useArticlesStore = create<ArticlesState>()(
  persist(
    (set, get) => ({
      items: [],
      status: 'idle',
      error: undefined,
      filter: {sortBy: 'updatedAt', sortOrder: 'desc'},
      bookmarkedIds: [],
      overridesById: {},
      deletedIds: [],
      fetchAll: async () => {
        const {token, expiresAt} = useAuthStore.getState();
        if (!token || (expiresAt && Date.now() > expiresAt)) {
          set({status: 'failed', error: 'Session expired. Please login.'});
          return;
        }
        try {
          set({status: 'loading', error: undefined});
          const list = await api.listArticles();
          const {overridesById, deletedIds} = get();
          const merged = list
            .filter(a => !deletedIds.includes(a.id))
            .map(a => ({...a, ...(overridesById[a.id] || {})}));
          set({items: merged, status: 'idle'});
        } catch (e: any) {
          set({status: 'failed', error: e?.message || 'Failed to fetch'});
        }
      },
      createOne: async (data: ArticleCreateInput) => {
        if (ARTICLE_API_READ_ONLY) {
          const now = new Date().toISOString();
          const created = {
            id: `${Date.now()}`,
            title: data.title,
            bodyHtml: data.bodyHtml,
            tags: data.tags,
            createdAt: now,
            updatedAt: now,
          };
          set({items: [created, ...get().items]});
          return;
        }
        const token = useAuthStore.getState().token;
        const created = await api.createArticle(data, token);
        set({items: [created, ...get().items]});
      },
      updateOne: async (id: string, changes: ArticleUpdateChanges) => {
        if (ARTICLE_API_READ_ONLY) {
          const updated = {
            ...get().items.find(a => a.id === id)!,
            ...changes,
            updatedAt: new Date().toISOString(),
          };
          const overridesById = {
            ...get().overridesById,
            [id]: {
              ...(get().overridesById[id] || {}),
              ...changes,
              updatedAt: updated.updatedAt,
            },
          };
          set({
            items: get().items.map(a => (a.id === id ? updated : a)),
            overridesById,
          });
          return;
        }
        const token = useAuthStore.getState().token;
        const updated = await api.updateArticle(id, changes, token);
        set({items: get().items.map(a => (a.id === id ? updated : a))});
      },
      deleteOne: async id => {
        if (ARTICLE_API_READ_ONLY) {
          set({
            items: get().items.filter(a => a.id !== id),
            deletedIds: [...get().deletedIds, id],
          });
          return;
        }
        const token = useAuthStore.getState().token;
        await api.deleteArticle(id, token);
        set({items: get().items.filter(a => a.id !== id)});
      },
      setFilter: patch => set({filter: {...get().filter, ...patch}}),
      toggleBookmark: id => {
        const current = get().bookmarkedIds;
        set({
          bookmarkedIds: current.includes(id)
            ? current.filter(x => x !== id)
            : [id, ...current],
        });
      },
      isBookmarked: id => get().bookmarkedIds.includes(id),
    }),
    {
      name: 'articles-store',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: state => ({
        items: state.items,
        filter: state.filter,
        bookmarkedIds: state.bookmarkedIds,
        overridesById: state.overridesById,
        deletedIds: state.deletedIds,
      }),
    },
  ),
);
