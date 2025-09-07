
export const revalidate = 0

export default function Root({ children }) {
  return (
    <html>
      <body>{children}</body>
    </html>
  )
}
