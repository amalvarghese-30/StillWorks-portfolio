import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";

const codeStyle = {
  ...oneDark,
  'code[class*="language-"]': {
    ...oneDark['code[class*="language-"]'],
    background: "transparent",
    fontSize: "0.875rem",
  },
  'pre[class*="language-"]': {
    ...oneDark['pre[class*="language-"]'],
    background: "transparent",
    fontSize: "0.875rem",
  },
};

export default function CodeBlock({
  language,
  code,
}: {
  language: string;
  code: string;
}) {
  return (
    <SyntaxHighlighter
      style={codeStyle}
      language={language}
      PreTag="div"
      customStyle={{
        margin: 0,
        borderRadius: 0,
        padding: "1.25rem 1.5rem",
        background: "hsl(var(--card))",
      }}
    >
      {code}
    </SyntaxHighlighter>
  );
}
