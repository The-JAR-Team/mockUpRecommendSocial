import { render, screen } from '@testing-library/react';
import App from './App';

const openPage = (path) => {
  window.history.pushState({}, '', `/mockUpRecommendSocial${path}`);
  render(<App />);
};

test('home page greets the user and recommends groups', () => {
  openPage('/');
  expect(screen.getByRole('heading', { name: 'Welcome, Alice!' })).toBeInTheDocument();
  expect(screen.getAllByRole('link', { name: 'View Details' })).toHaveLength(2);
});

test('group page shows the group from the address', () => {
  openPage('/group/1');
  expect(screen.getByRole('heading', { name: 'Hiking Enthusiasts' })).toBeInTheDocument();
});

test('my groups page lists two groups', () => {
  openPage('/my-groups');
  expect(screen.getByRole('heading', { name: 'My Groups' })).toBeInTheDocument();
  expect(screen.getAllByRole('link', { name: 'View Details' })).toHaveLength(2);
});

test('my events page lists the events', () => {
  openPage('/my-events');
  expect(screen.getByRole('heading', { name: 'My Events' })).toBeInTheDocument();
  expect(screen.getByText('Mountain Trail Hike')).toBeInTheDocument();
});
