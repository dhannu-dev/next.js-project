import React from "react";

async function takeTime() {
  await new Promise((resolve) => {
    setTimeout(resolve, 3000);
  });
}

export default async function About() {
  await takeTime();
  return (
    <div>
      <h1>This is a about pages</h1>
    </div>
  );
}
