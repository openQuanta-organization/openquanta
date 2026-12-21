"use client";

import Snowfall from "react-snowfall";

const SnowfallEffect = () => {
  return (
    <div className="fixed inset-0 z-50 pointer-events-none">
      <Snowfall snowflakeCount={35} />
    </div>
  );
};

export default SnowfallEffect;
