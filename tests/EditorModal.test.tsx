import React from 'react';
import {test, expect, jest} from '@jest/globals';
import {render, fireEvent} from '@testing-library/react-native';
import EditorModal from '../src/components/EditorModal/EditorModal';

test('EditorModal renders and calls save/cancel', () => {
  const onSave = jest.fn();
  const onCancel = jest.fn();
  const onChange = jest.fn();
  const {getByText} = render(
    <EditorModal
      visible
      mode="new"
      title=""
      bodyHtml=""
      tagsCsv=""
      onChange={onChange}
      onSave={onSave}
      onCancel={onCancel}
    />,
  );
  fireEvent.press(getByText('Save'));
  expect(onSave).toHaveBeenCalled();
  fireEvent.press(getByText('Cancel'));
  expect(onCancel).toHaveBeenCalled();
});
