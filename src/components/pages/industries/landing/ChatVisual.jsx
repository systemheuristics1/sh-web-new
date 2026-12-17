import { useEffect, useRef, useState } from "react";
import { TOOLS } from "../../home/home-hero/heroTools";
import { Tick } from "../../services/landing/servicesIcons";
import styles from "./industries-landing.module.css";

const whatsapp = TOOLS.find((tool) => tool.id === "whatsapp");

// Timings of the conversation, in ms
const PAUSE = 650; // before someone starts typing
const TYPE_BOT = 1300; // the assistant typing
const TYPE_PERSON = 900; // the other person typing
const HOLD = 4200; // the finished chat stays this long
const FADE = 600; // then fades out and starts again

const reducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* For an industry without a photo: an example chat on a navy blueprint.
   Fills its (positioned) parent. While on screen it plays like a real
   conversation: typing dots, then each message, then the saved line, and
   starts again. Every message keeps its place from the start, so the chat
   never changes size. With reduced motion it is shown complete.
   `phone` shows it on its own inside a drawn phone, with no navy panel. */
export default function ChatVisual({ chat, phone = false }) {
  const total = chat.messages.length;
  const [still] = useState(reducedMotion);
  const [count, setCount] = useState(still ? total : 0); // messages shown
  const [typing, setTyping] = useState(false);
  const [fading, setFading] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || still) return undefined;
    const io = new IntersectionObserver(
      ([entry]) => setOnScreen(entry.isIntersecting),
      { threshold: 0.3 },
    );
    io.observe(node);
    return () => io.disconnect();
  }, [still]);

  // One step of the conversation at a time, only while on screen
  useEffect(() => {
    if (still || !onScreen) return undefined;
    let next;
    let wait;
    if (fading) {
      wait = FADE;
      next = () => {
        setFading(false);
        setCount(0);
      };
    } else if (count === total) {
      wait = HOLD;
      next = () => setFading(true);
    } else if (!typing) {
      wait = PAUSE;
      next = () => setTyping(true);
    } else {
      wait = chat.messages[count].from === "bot" ? TYPE_BOT : TYPE_PERSON;
      next = () => {
        setTyping(false);
        setCount((c) => c + 1);
      };
    }
    const timer = setTimeout(next, wait);
    return () => clearTimeout(timer);
  }, [still, onScreen, fading, count, typing, total, chat.messages]);

  const botTyping = typing && chat.messages[count]?.from === "bot";

  const screen = (
    <div className={styles.chatPhone} aria-hidden="true">
      <div className={styles.chatBar}>
        <span className={styles.chatLogo}>
          <svg viewBox="0 0 24 24">
            <path d={whatsapp.path} fill="currentColor" />
          </svg>
        </span>
        <span>
          <span className={styles.chatTitle}>{chat.title}</span>
          <span className={styles.chatStatus}>
            {botTyping ? chat.typing : chat.status}
          </span>
        </span>
      </div>
      <ul className={`${styles.chatList} ${fading ? styles.chatFade : ""}`}>
        {chat.messages.map((msg, i) => {
          const bot = msg.from === "bot";
          return (
            <li
              key={i}
              className={`${styles.msg} ${bot ? styles.msgBot : ""} ${
                i < count ? styles.msgIn : ""
              }`}
            >
              {msg.text}
              {typing && i === count && (
                <span
                  className={`${styles.typing} ${bot ? styles.typingBot : ""}`}
                >
                  <span />
                  <span />
                  <span />
                </span>
              )}
            </li>
          );
        })}
      </ul>
      <p
        className={`${styles.chatFoot} ${
          count === total && !fading ? styles.chatFootIn : ""
        }`}
      >
        <span className={styles.chatFootBody}>
          <span className={styles.chatTick}>
            <Tick />
          </span>
          {chat.footer}
        </span>
      </p>
    </div>
  );

  return (
    <div
      ref={ref}
      className={`${styles.chat} ${phone ? styles.chatInPhone : ""}`}
      role="img"
      aria-label={`Example: ${chat.title}`}
    >
      {phone ? (
        <div className={styles.device} aria-hidden="true">
          <div className={styles.deviceScreen}>
            <span className={styles.deviceIsland} />
            <div className={styles.deviceStatus}>
              <span>9:41</span>
              <span className={styles.deviceIcons}>
                {/* Signal, Wi-Fi, battery */}
                <svg viewBox="0 0 18 12">
                  <rect x="0" y="8" width="3" height="4" rx="1" />
                  <rect x="5" y="5.5" width="3" height="6.5" rx="1" />
                  <rect x="10" y="3" width="3" height="9" rx="1" />
                  <rect x="15" y="0" width="3" height="12" rx="1" />
                </svg>
                <svg viewBox="0 0 16 12">
                  <path d="M8 11.5 5.6 8.9a3.4 3.4 0 0 1 4.8 0zM3.2 6.5a6.8 6.8 0 0 1 9.6 0l-1.4 1.5a4.8 4.8 0 0 0-6.8 0zM.8 4.1a10.2 10.2 0 0 1 14.4 0l-1.4 1.4a8.2 8.2 0 0 0-11.6 0z" />
                </svg>
                <span className={styles.deviceBattery} />
              </span>
            </div>
            {screen}
            <span className={styles.deviceHome} />
          </div>
        </div>
      ) : (
        screen
      )}
    </div>
  );
}
