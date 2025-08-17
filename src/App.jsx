import gsap from "gsap";
import { ScrollTrigger, SplitText } from "gsap/all";
import React from "react";

gsap.registerPlugin(ScrollTrigger, SplitText);

export default function App() {
  return (
    <div className="flex-center">
      <h1 className="text-red-500 text-3xl">Hello World</h1>
    </div>
  );
}
