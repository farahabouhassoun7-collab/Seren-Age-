/**
 * A simple split text component that animates characters on hover
 * without requiring GSAP's paid SplitText plugin.
 */
const SplitText = ({
  text,
  className = '',
  tag = 'span',
  onClick,
  ...props
}) => {
  // Split text into individual characters
  const characters = text.split('');
  
  const Tag = tag;
  
  return (
    <Tag
      className={`inline-block cursor-pointer pointer-events-auto ${className}`}
      onClick={onClick}
      {...props}
    >
      {characters.map((char, index) => (
        <span
          key={index}
          className="inline-block split-char"
          style={{
            animationDelay: `${index * 0.02}s`
          }}
        >
          {char === ' ' ? '\u00A0' : char}
        </span>
      ))}
    </Tag>
  );
};

export default SplitText;