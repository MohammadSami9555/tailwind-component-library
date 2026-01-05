"use client";

import { useState } from "react";

import Toast from "../components/Toast";
import Tabs from "../components/Tabs";
import Accordion from "../components/Accordion";
import Button from "../components/Button";
import Card from "../components/Card";
import Alert from "../components/Alert";
import Modal from "../components/Modal";
import Inputs from "../components/Inputs";
import Badges from "../components/Badges";

export default function ComponentsPage() {
  const [query, setQuery] = useState("");

  const q = query.toLowerCase();

  return (
    <div className="min-h-screen py-10 flex flex-col gap-10 items-center text-center">

      <h1 className="text-4xl font-bold">
        Components Gallery 🚀
      </h1>

      {/* Search Bar */}
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search components… (buttons, cards, modal, tabs, toast etc.)"
        className="w-full max-w-md px-4 py-2 rounded-2xl border bg-white/70 backdrop-blur outline-none focus:ring focus:ring-blue-300"
      />

      {/* Buttons */}
      {(q === "" || "buttons button".includes(q)) && (
        <section className="w-full max-w-3xl mx-auto">
          <h2 className="text-2xl font-semibold mb-3">Buttons</h2>

          <div className="flex gap-3 flex-wrap justify-center">
            <Button label="Primary" variant="primary" />
            <Button label="Secondary" variant="secondary" />
            <Button label="Outline" variant="outline" />
            <Button label="Danger" variant="danger" />
          </div>
        </section>
      )}

      {/* Cards */}
      {(q === "" || "cards card".includes(q)) && (
        <section className="w-full max-w-3xl mx-auto">
          <h2 className="text-2xl font-semibold mb-3">Cards</h2>

          <div className="flex gap-6 flex-wrap justify-center">
            <Card title="Profile Card" description="This is a card component." />
            <Card title="Product Card" description="Reusable and responsive." />
          </div>
        </section>
      )}

      {/* Alerts */}
      {(q === "" || "alerts alert notification".includes(q)) && (
        <section className="w-full max-w-3xl mx-auto">
          <h2 className="text-2xl font-semibold mb-3">Alerts</h2>

          <div className="flex flex-col gap-3 items-center">
            <Alert type="success" message="Success message" />
            <Alert type="error" message="Error message" />
            <Alert type="warning" message="Warning message" />
            <Alert type="info" message="Info message" />
          </div>
        </section>
      )}

      {/* Modal */}
      {(q === "" || "modal popup dialog".includes(q)) && (
        <section className="w-full max-w-3xl mx-auto">
          <h2 className="text-2xl font-semibold mb-3">Modal</h2>

          <div className="flex justify-center">
            <Modal />
          </div>
        </section>
      )}

      {/* Tabs */}
      {(q === "" || "tabs tab".includes(q)) && (
        <section className="w-full max-w-3xl mx-auto">
          <h2 className="text-2xl font-semibold mb-3">Tabs</h2>

          <div className="flex justify-center">
            <Tabs />
          </div>
        </section>
      )}

      {/* Accordion */}
      {(q === "" || "accordion faq dropdown".includes(q)) && (
        <section className="w-full max-w-3xl mx-auto">
          <h2 className="text-2xl font-semibold mb-3">Accordion</h2>

          <div className="flex justify-center">
            <Accordion />
          </div>
        </section>
      )}

      {/* Inputs */}
      {(q === "" || "input form field textbox select textarea".includes(q)) && (
        <section className="w-full max-w-3xl mx-auto">
          <h2 className="text-2xl font-semibold mb-3">Form Inputs</h2>

          <div className="flex justify-center">
            <Inputs />
          </div>
        </section>
      )}

      {/* Badges */}
      {(q === "" || "badge badges chip chips label".includes(q)) && (
        <section className="w-full max-w-3xl mx-auto">
          <h2 className="text-2xl font-semibold mb-3">Badges / Chips</h2>

          <div className="flex justify-center">
            <Badges />
          </div>
        </section>
      )}

      {/* Toast Notifications */}
      {(q === "" || "toast notification message".includes(q)) && (
        <section className="w-full max-w-3xl mx-auto">
          <h2 className="text-2xl font-semibold mb-3">Toast Notifications</h2>

          <div className="flex justify-center">
            <Toast />
          </div>
        </section>
      )}
    </div>
  );
}
