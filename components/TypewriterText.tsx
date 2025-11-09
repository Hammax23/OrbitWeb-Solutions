import { useState, useEffect } from 'react';

export default function TypewriterText() {
  const text = "Transform your business with AI";
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [isWaiting, setIsWaiting] = useState(false);

  useEffect(() => {
    let timeout: NodeJS.Timeout;

    if (isWaiting) {
      timeout = setTimeout(() => {
        setIsWaiting(false);
        setIsDeleting(true);
      }, 30000);
    } else if (isDeleting) {
      if (displayText.length === 0) {
        setIsDeleting(false);
      } else {
        timeout = setTimeout(() => {
          setDisplayText(text.substring(0, displayText.length - 1));
        }, 50);
      }
    } else {
      if (displayText.length < text.length) {
        timeout = setTimeout(() => {
          setDisplayText(text.substring(0, displayText.length + 1));
        }, 100);
      } else {
        setIsWaiting(true);
      }
    }

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, isWaiting, text]);

  return (
    <span className="inline-block min-h-[1.2em]">
      {displayText}
      <span className="inline-block w-1 h-8 sm:h-10 lg:h-12 bg-emerald-500 ml-1 animate-pulse"></span>
    </span>
  );
}
