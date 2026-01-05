import CopyCode from "../components/CopyCode";

export default function DocsPage() {
  return (
    <div className="min-h-screen py-10 flex flex-col gap-8 items-center text-center">

      <h1 className="text-4xl font-bold">
        Documentation 📚
      </h1>

      {/* Intro */}
      <section className="max-w-3xl">
        <p className="text-lg">
          This project is a Tailwind CSS Component Library built with Next.js.
          You can copy and use these components in any React or Next.js project.
        </p>
      </section>

      {/* Installation */}
      <section className="max-w-3xl">
        <h2 className="text-2xl font-semibold mb-2">Installation</h2>

        <CopyCode
          code={`npm install\nnpm run dev`}
        />
      </section>

      {/* Usage */}
      <section className="max-w-3xl">
        <h2 className="text-2xl font-semibold mb-2">How to use components</h2>

        <p className="mb-2">
          Example: Import and use Button component
        </p>

        <CopyCode
          code={`import Button from '@/app/components/Button'\n\n<Button label='Click me' variant='primary' />`}
        />
      </section>

    </div>
  );
}
