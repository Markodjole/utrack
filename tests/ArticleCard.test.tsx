import React from 'react';
import {test, expect, jest} from '@jest/globals';
import {render, fireEvent} from '@testing-library/react-native';
import ArticleCard from '../src/components/ArticleCard/ArticleCard';

const article = {
  id: '1',
  title: 'T',
  bodyHtml: '<p>Body</p>',
  tags: ['news'],
  createdAt: 'a',
  updatedAt: 'b',
};

test('ArticleCard renders and triggers actions', () => {
  const onEdit = jest.fn();
  const onDelete = jest.fn();
  const {getByText} = render(
    <ArticleCard
      article={article as any}
      onEdit={onEdit}
      onDelete={onDelete}
    />,
  );
  fireEvent.press(getByText('Edit'));
  expect(onEdit).toHaveBeenCalled();
  fireEvent.press(getByText('Delete'));
  expect(onDelete).toHaveBeenCalled();
});


