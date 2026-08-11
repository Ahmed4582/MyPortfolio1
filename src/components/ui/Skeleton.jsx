import PropTypes from "prop-types";
import { cn } from "../../lib/cn";

export const Skeleton = ({ className = "" }) => (
  <div className={cn("animate-pulse rounded bg-white/10", className)} />
);

Skeleton.propTypes = {
  className: PropTypes.string,
};
