import React from 'react';
import {describe, it, expect, jest} from '@jest/globals';
import {
  render,
  fireEvent,
  screen,
  waitFor,
} from '@testing-library/react-native';
import LoginScreen from '../src/screens/Login/Login';

jest.mock('../src/api/api', () => ({
  login: jest.fn(async () => ({
    user: {username: 'demo'},
    token: 'token_demo',
    expiresAt: Date.now() + 60000,
  })),
}));

describe('LoginScreen', () => {
  it('renders and logs in', async () => {
    const onLoggedIn = jest.fn();
    render(<LoginScreen onLoggedIn={onLoggedIn} />);
    const email = await screen.findByPlaceholderText('Email');
    const password = await screen.findByPlaceholderText('Password');
    fireEvent.changeText(email, 'demo@example.com');
    fireEvent.changeText(password, '123456');
    const button = await screen.findByText('Login');
    fireEvent.press(button);
    await waitFor(() => expect(onLoggedIn).toHaveBeenCalled());
  });
});
