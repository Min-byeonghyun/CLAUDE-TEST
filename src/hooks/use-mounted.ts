import { useState, useEffect } from "react";

/**
 * SSR/CSR 하이드레이션 불일치를 방지하는 훅.
 * 클라이언트 마운트 이후만 렌더링해야 할 때 사용.
 */
export function useMounted() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return mounted;
}
