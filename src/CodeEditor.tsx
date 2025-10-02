import React, { useEffect, useRef } from "react";
import * as monaco from "monaco-editor";

interface CodeEditorProps {
  value?: string;
  language?: string;
  theme?: string;
  height?: string | number;
  width?: string | number;
  onChange?: (value: string) => void;
}

export function CodeEditor({
  value = "// Start coding...",
  language = "javascript",
  theme = "vs-dark",
  height = "500px",
  width = "100%",
  onChange,
}: CodeEditorProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const editorRef = useRef<monaco.editor.IStandaloneCodeEditor | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    editorRef.current = monaco.editor.create(containerRef.current, {
      value,
      language,
      theme,
      automaticLayout: true,
    });

    const sub = editorRef.current.onDidChangeModelContent(() => {
      onChange?.(editorRef.current!.getValue());
    });

    return () => {
      sub.dispose();
      editorRef.current?.dispose();
    };
  }, []);

  return <div ref={containerRef} style={{ height, width }} />;
}
