export default function App({ config }: { config?: Record<string, unknown> }) {
  return (
    <div>
      <h1>Hello from React</h1>
      {config && (
        <pre>
          <code>{JSON.stringify(config, null, 2)}</code>
        </pre>
      )}
    </div>
  )
}
