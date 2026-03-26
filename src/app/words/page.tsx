'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function WordsRedirect() {
  const router = useRouter();
  useEffect(() => {
    router.replace('/vocabulary');
  }, [router]);
  return null;
}
