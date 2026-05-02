import { useEffect, useState } from 'react';

interface Post {
  id: number;
  title: string;
  body: string;
  userId: number;
}

type Status = 'loading' | 'error' | 'success';

async function getPosts(): Promise<Post[]> {
  const res = await fetch('https://jsonplaceholder.typicode.com/posts');
  if (!res.ok) throw new Error('Something went wrong');
  return res.json() as Promise<Post[]>;
}

interface PostsProps {
  fetchPosts?: () => Promise<Post[]>;
}

export default function Posts({ fetchPosts = getPosts }: PostsProps) {
  const [posts, setPosts] = useState<Post[]>([]);
  const [status, setStatus] = useState<Status>('loading');

  useEffect(() => {
    fetchPosts()
      .then(data => {
        setPosts(data);
        setStatus('success');
      })
      .catch(() => setStatus('error'));
  }, [fetchPosts]);

  if (status === 'loading') {
    return <p>Loading...</p>;
  }

  if (status === 'error') {
    return <div role="alert">Something went wrong</div>;
  }

  if (posts.length === 0) {
    return <p>No posts for today</p>;
  }

  return (
    <ul>
      {posts.map(post => (
        <li key={post.id}>
          <h2>{post.title}</h2>
          <p>{post.body}</p>
        </li>
      ))}
    </ul>
  );
}
