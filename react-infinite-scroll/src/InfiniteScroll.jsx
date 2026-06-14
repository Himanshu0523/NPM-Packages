import React from "react";
import "./styles.css";

const InfiniteScroll = ({
  children,
  duration = 20,
  direction = "left",
  pauseOnHover = false,
  className = "",
  style = {},
}) => {
  return (
    <div
      className={`infinite-scroll-container ${className}`}
      style={{
        ...style,
        "--duration": `${duration}s`,
        "--direction": direction === "left" ? "normal" : "reverse",
      }}
    >
      <div
        className={`infinite-scroll-track ${
          pauseOnHover ? "pause-on-hover" : ""
        }`}
      >
        {children}
        {children}
      </div>
    </div>
  );
};

export default InfiniteScroll;