"use client"

import { Typewriter } from "@/components/ui/typewriter"

export function MotivationalQuote() {
  return (
    <div className="w-full flex justify-center py-8 px-4">
      <div className="max-w-4xl text-center">
        <p className="text-2xl md:text-3xl lg:text-4xl font-medium text-gray-800">
          <span>{"Never give up. "}</span>
          <Typewriter
            text={[
              "Keep building amazing things",
              "Your creativity has no limits",
              "Every prompt is a new possibility",
              "Innovation starts with you",
              "Dream big, build bigger"
            ]}
            speed={70}
            className="text-primary font-semibold"
            waitTime={2000}
            deleteSpeed={40}
            cursorChar={"_"}
          />
        </p>
      </div>
    </div>
  )
}
