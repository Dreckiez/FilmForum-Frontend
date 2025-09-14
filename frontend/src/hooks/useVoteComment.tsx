'use client';

import useSWR from "swr";

async function fetcher(url: string) {
  const res = await fetch(url, { method: 'GET', credentials: 'include' });
  if (!res.ok) throw new Error('Fetch error');
  const json = await res.json();
  return json.message ?? null;
}

export function useVoteComment(commentID: number) {
  const key = commentID ? `/api/blog/comment/getbyID?commentID=${commentID}` : null;
  const { data, error, mutate } = useSWR(key, fetcher);
  return { data, isError: !!error, mutate };
}