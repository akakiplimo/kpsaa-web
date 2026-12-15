import { images } from '../content';

type LogoProps = {
  /** Leave empty when the logo sits next to the association's name. */
  alt?: string;
  className?: string;
};

/**
 * The association's roundel on a white disc, so it stays legible on the red and green panels.
 * Size it from CSS with the --logo-size custom property.
 */
export function Logo({ alt = '', className = '' }: LogoProps) {
  return (
    <span className={`logo ${className}`}>
      <img src={images.logo} alt={alt} width={688} height={688} decoding="async" />
    </span>
  );
}
