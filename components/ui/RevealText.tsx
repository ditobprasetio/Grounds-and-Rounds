type RevealTextProps = {
  text: string;
};

export function RevealText({ text }: RevealTextProps) {
  return (
    <span className="line-reveal" data-line-reveal>
      {text}
    </span>
  );
}
