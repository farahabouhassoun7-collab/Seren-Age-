import SplitText from './SplitText';

// kept for compatibility with existing imports; this simply forwards
// props to the more powerful SplitText component.  the previous CSS-based
// implementation is no longer needed, but we keep the file in case the
// project still references it elsewhere.
const AnimatedText = props => {
  return <SplitText {...props} />;
};

export default AnimatedText;
