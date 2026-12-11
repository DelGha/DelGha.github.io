import { MotionConfig } from "framer-motion";

const Transition = ({ children }) => {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
};

export default Transition;