import Button from "./components/Button";
import Card from "./components/Card";
import Modal from "./components/Modal";
import Alert from "./components/Alert";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center gap-6 py-10">

      <h1 className="text-5xl text-red-600 font-bold">
        Tailwind Working 🎉
      </h1>

      {/* Buttons */}
      <div className="flex gap-4 flex-wrap justify-center">
        <Button label="Primary" variant="primary" />
        <Button label="Secondary" variant="secondary" />
        <Button label="Outline" variant="outline" />
        <Button label="Danger" variant="danger" />
      </div>

      {/* Cards */}
      <div className="flex gap-4 flex-wrap justify-center mt-6">
        <Card
          title="Simple Card"
          description="This is a reusable Tailwind CSS card component."
        />
        <Card
          title="Dark Mode Ready"
          description="Supports light and dark theme automatically."
        />
      </div>

      {/* Modal */}
      <div className="mt-8">
        <Modal />
      </div>

      {/* Alerts */}
      <div className="flex flex-col gap-3 mt-8 w-full items-center">
        <Alert type="success" message="Success! Operation completed successfully." />
        <Alert type="error" message="Error! Something went wrong." />
        <Alert type="warning" message="Warning! Please be careful." />
        <Alert type="info" message="Info! This is some information." />
      </div>
    </div>
  );
}
