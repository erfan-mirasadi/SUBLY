import { useState } from "react";
import CountUp from "react-countup";
import { formatNumber } from "@/src/lib/format";

export default function AnimatedPrice({ value }) {
  // CountUp only animates while its start stays the same; preserveValue then counts from the last price.
  const [firstValue] = useState(value);
  return (
    <CountUp
      start={firstValue}
      end={value}
      duration={1}
      useEasing={false}
      preserveValue
      formattingFn={formatNumber}
    />
  );
}
