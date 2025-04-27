
import { useState, useEffect } from "react";

interface TypewriterEffectProps {
  texts: string[];
  delay?: number;
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseDelay?: number;
  className?: string;
}

const TypewriterEffect = ({
  texts,
  delay = 500,
  typingSpeed = 100,
  deletingSpeed = 50,
  pauseDelay = 2000,
  className = "",
}: TypewriterEffectProps) => {
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [cursorVisible, setCursorVisible] = useState(true);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;

    // Toggle cursor visibility every 500ms
    const cursorTimer = setInterval(() => {
      setCursorVisible((prev) => !prev);
    }, 500);

    // Handle the typing/deleting effect
    const handleTyping = () => {
      const currentText = texts[currentTextIndex];
      const speed = isDeleting ? deletingSpeed : typingSpeed;

      if (!isDeleting && displayText === currentText) {
        // Pause before deleting
        timer = setTimeout(() => {
          setIsDeleting(true);
        }, pauseDelay);
        return;
      }

      if (isDeleting && displayText === "") {
        // Move to next text
        setIsDeleting(false);
        setCurrentTextIndex((prev) => (prev + 1) % texts.length);
        timer = setTimeout(handleTyping, delay);
        return;
      }

      // Update display text
      setDisplayText((prev) => {
        if (isDeleting) {
          return prev.substring(0, prev.length - 1);
        } else {
          return currentText.substring(0, prev.length + 1);
        }
      });

      timer = setTimeout(handleTyping, speed);
    };

    // Start the effect after initial delay
    timer = setTimeout(handleTyping, delay);

    return () => {
      clearTimeout(timer);
      clearInterval(cursorTimer);
    };
  }, [
    texts,
    currentTextIndex,
    displayText,
    isDeleting,
    delay,
    typingSpeed,
    deletingSpeed,
    pauseDelay,
  ]);

  return (
    <span className={className}>
      <span>{displayText}</span>
      <span
        className={`inline-block w-0.5 h-5 ml-1 bg-current ${
          cursorVisible ? "opacity-100" : "opacity-0"
        } transition-opacity duration-100`}
      ></span>
    </span>
  );
};

export default TypewriterEffect;
