import styles from './Logo.module.css';

const mark = (size) => `${import.meta.env.BASE_URL}logo/kaaiman-${size}.webp`;

/** Caiman mark, cut out so it melts into the black background, + wordmark KAIMAN / MICH, the second half slightly off its baseline. */
export function Logo({ className = '' }) {
  return (
    <span className={`${styles.logo} ${className}`}>
      <img
        src={mark(112)}
        srcSet={`${mark(56)} 1x, ${mark(112)} 2x, ${mark(168)} 3x`}
        alt=""
        width="56"
        height="56"
        className={styles.mark}
      />
      <span className={styles.word}>
        <span>KAIMAN</span>
        <span className={styles.set}>MICH</span>
      </span>
    </span>
  );
}
