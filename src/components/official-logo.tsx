import Image from 'next/image';
import styles from './official-logo.module.css';

export default function OfficialLogo({
  preload = false,
  className = '',
}: {
  preload?: boolean;
  className?: string;
}) {
  return (
    <span className={`${styles.logo} ${className}`}>
      <Image
        src="/Contenido Grafico/logo.png"
        alt="YATSAR"
        width={1254}
        height={1254}
        preload={preload}
        unoptimized
        draggable={false}
        className={styles.image}
      />
    </span>
  );
}
