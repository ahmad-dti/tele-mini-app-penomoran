import { useEffect } from "react";
import Form from "./Form";

export default function App() {
  useEffect(() => {
    const WebApp = window.Telegram?.WebApp;

    if (WebApp) {
      WebApp.ready();
      WebApp.expand();
    }
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-md p-6">
        <h2 className="text-xl font-semibold text-center mb-4">
          Request Nomor Dokumen
        </h2>

        <Form />
      </div>
    </div>
  );
}