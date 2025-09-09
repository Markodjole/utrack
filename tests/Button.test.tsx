import React from 'react';
import {test, expect, jest} from '@jest/globals';
import {render, fireEvent} from '@testing-library/react-native';
import Button from '../src/components/Button/Button';

test('Button renders and handles press', () => {
  const onPress = jest.fn();
  const {getByRole, getByText} = render(
    <Button title="Tap" onPress={onPress} />,
  );
  fireEvent.press(getByRole('button'));
  expect(onPress).toHaveBeenCalled();
  expect(getByText('Tap')).toBeTruthy();
});
