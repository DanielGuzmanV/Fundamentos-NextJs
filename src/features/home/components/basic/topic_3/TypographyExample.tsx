export default function TypographyExample() {
  return (
    <div className="p-6 rounded-xl border border-border bg-card space-y-6">
      {/* Bloque 1: Fuente Sans-serif (Geist Sans / Inter) */}
      <div className="space-y-2">
        <h3 className="font-sans text-lg font-bold tracking-tight text-gray-800">
          1. Título principal (font-sans)
        </h3>
        <p className="text-base text-muted-foreground leading-relaxed">
          Este párrafo no utiliza ninguna tipografía principal sin serifa. Es limpia, altamente legible y está optimizada para textos largos e interfaces de usuario generales.
        </p>
      </div>

      {/* Bloque 2: Fuente Monoespaciada (Geist Mono / Fira Code) */}
      <div className="space-y-2">
        <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-primary">
          2. Bloque de código o datos (font-mono)
        </h4>
        <pre className="p-3 rounded-lg bg-gray-800 font-mono text-xs text-emerald-500 overflow-x-auto border border-border/50">
          <code>{`const user = {
  name: "Marcus",
  role: "Frontend Developer",
  active: true
};`}</code>
        </pre>
      </div>
    </div>
  );
}