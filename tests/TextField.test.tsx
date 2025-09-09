import React from 'react';
import {test, expect, jest} from '@jest/globals';
import {render, fireEvent} from '@testing-library/react-native';
import TextField from '../src/components/TextField/TextField';

test('TextField updates value', () => {
  const onChangeText = jest.fn();
  const {getByDisplayValue} = render(
    <TextField value="a" onChangeText={onChangeText} />,
  );
  fireEvent.changeText(getByDisplayValue('a'), 'b');
  expect(onChangeText).toHaveBeenCalledWith('b');
});
