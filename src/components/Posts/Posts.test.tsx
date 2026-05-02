import { render, screen, waitForElementToBeRemoved } from '@testing-library/react';
import Posts from './Posts';

const fakePosts = [
  { id: 1, title: 'title one', body: 'body one', userId: 1 },
  { id: 2, title: 'title two', body: 'body two', userId: 2 },
];

describe('<Posts />', () => {
  test('renders loading indicator when component mounts', () => {
    render(<Posts fetchPosts={() => new Promise(() => {})} />);
    expect(screen.getByText(/loading/i)).toBeInTheDocument();
  });

  test('renders posts list after successful data fetching', async () => {
    render(<Posts fetchPosts={() => Promise.resolve(fakePosts)} />);

    await waitForElementToBeRemoved(() => screen.getByText(/loading/i));

    expect(screen.getAllByRole('listitem')).toHaveLength(fakePosts.length);

    fakePosts.forEach(post => {
      expect(screen.getByRole('heading', { level: 2, name: post.title })).toBeInTheDocument();
      expect(screen.getByText(post.body)).toBeInTheDocument();
    });
  });

  test('renders error message when fetch fails', async () => {
    render(<Posts fetchPosts={() => Promise.reject(new Error('Network error'))} />);

    await waitForElementToBeRemoved(() => screen.getByText(/loading/i));

    expect(screen.getByRole('alert')).toHaveTextContent('Something went wrong');
  });

  test('renders empty message for empty posts response', async () => {
    render(<Posts fetchPosts={() => Promise.resolve([])} />);

    await waitForElementToBeRemoved(() => screen.getByText(/loading/i));

    expect(screen.getByText('No posts for today')).toBeInTheDocument();
  });
});
