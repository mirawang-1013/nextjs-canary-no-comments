

"use client";

import { styled, useStyletron } from "styletron-react";


const Title = styled("h1", {
  color: "red",
  fontSize: "82px",
});


const SubTitle = styled("h2", ({ $size }: { $size: number }) => ({
  color: "blue",
  fontSize: `${$size}px`,
}));

export default function Home() {
  
  const [css] = useStyletron();

  return (
    <div>
      <Title>Title</Title>
      <SubTitle $size={50}>Subtitle</SubTitle>
      <p className={css({ fontSize: "32px" })}>Styled by hook</p>
    </div>
  );
}
