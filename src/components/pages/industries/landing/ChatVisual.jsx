import { TOOLS } from "../../home/home-hero/heroTools";
import { Tick } from "../../services/landing/servicesIcons";
import styles from "./industries-landing.module.css";

const whatsapp = TOOLS.find((tool) => tool.id === "whatsapp");

/* For an industry without a photo: an example chat on a navy blueprint.
   Fills its (positioned) parent. */
export default function ChatVisual({ chat }) {
  return (
    <div className={styles.chat} role="img" aria-label={`Example: ${chat.title}`}>
      <div className={styles.chatPhone} aria-hidden="true">
        <div className={styles.chatBar}>
          <span className={styles.chatLogo}>
            <svg viewBox="0 0 24 24">
              <path d={whatsapp.path} fill="currentColor" />
            </svg>
          </span>
          <span>
            <span className={styles.chatTitle}>{chat.title}</span>
            <span className={styles.chatStatus}>{chat.status}</span>
          </span>
        </div>
        <ul className={styles.chatList}>
          {chat.messages.map((msg, i) => (
            <li
              key={i}
              className={`${styles.msg} ${msg.from === "bot" ? styles.msgBot : ""}`}
              style={{ "--i": i }}
            >
              {msg.text}
            </li>
          ))}
        </ul>
        <p className={styles.chatFoot}>
          <span className={styles.chatTick}>
            <Tick />
          </span>
          {chat.footer}
        </p>
      </div>
    </div>
  );
}
