'use client';

import useSWR from "swr";
import { useUser } from "@/context/UserContext";

async function fetcher(url: string) {
  const res = await fetch(url, { method: 'GET', credentials: 'include' });
  if (!res.ok) throw new Error('Fetch error');
  const json = await res.json();
  return json.message.results?.[0] ?? null;
}

export function useUserRateReview(movieID: number, mode: 'review' | 'rating') {
  const { user } = useUser();
  const key = user && movieID ? `/api/${mode}/search?userID=${user.id}&movieID=${movieID}` : null;
  const { data, error, mutate } = useSWR(key, fetcher);
  return { data, isError: !!error, mutate };
}