import { useState, useEffect } from "react";

export function useWindowWidth() {
  // 0 until mounted, so the server and the first browser render match
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth);

    window.addEventListener("resize", handleResize);

    // Set once on mount (important for some browsers)
    handleResize();

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return width;
}