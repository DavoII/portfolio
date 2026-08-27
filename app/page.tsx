export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-8">
      <h1 className="text-5xl font-bold">davit yeritsyan</h1>

      {/* <p className="mt-4 text-xl">photographer</p> */}

      <a
        href="/portfolio.pdf"
        target="_blank"
        className="mt-8 rounded-lg border-2 border-blue-300 px-6 py-3 text-blue-200"
      >
        View Portfolio
      </a>

      <section className="fixed bottom-8 right-8 text-right">
        <h2 className="text-2xl font-bold">Contact</h2>

        <div className="mt-4 space-y-2">
          <p>
            <strong>email:</strong>{" "}
            <a href="mailto:davityeritsyan@gmail.com">
              davityeritsyan@gmail.com
            </a>
          </p>

          <p>
            <strong>phone:</strong>{" "}
            <a href="tel:+37496250500">+374 96 250500</a>
          </p>
        </div>
      </section>
    </main>
  );
}
