import { FaDownload, FaFilePdf } from "react-icons/fa";

import { useLocation } from "react-router-dom";
export default function Catalog({ title = "Product Catalogue", pdfUrl }) {
  const { state } = useLocation();

  const pdfUrl1 = state?.pdfUrl;
  const title1 = state?.title || "Catalogue";

  if (!pdfUrl1) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h2 className="text-2xl font-bold text-red-500">PDF not available.</h2>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <section className="bg-slate-900 text-white py-8 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold">{title}</h1>

            <p className="text-gray-300 mt-2">
              View or download our latest catalogue.
            </p>
          </div>

          <a
            href={pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-green-600 hover:bg-green-700 px-6 py-3 rounded-lg font-semibold"
          >
            <FaDownload />
            Download PDF
          </a>
        </div>
      </section>

      {/* Desktop & Tablet PDF Viewer */}
      <div className="hidden md:block max-w-7xl mx-auto p-6">
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <iframe
            src={pdfUrl1}
            title="Catalog PDF"
            className="w-full h-[85vh]"
          />
        </div>
      </div>

      {/* Mobile */}
      <div className="md:hidden p-6">
        <div className="bg-white rounded-xl shadow-lg p-8 text-center">
          <FaFilePdf className="text-red-600 text-6xl mx-auto mb-6" />

          <h2 className="text-2xl font-bold">Product Catalogue</h2>

          <p className="text-gray-600 mt-4">
            Tap below to open the catalogue on your phone.
          </p>

          <a
            href={pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold"
          >
            Open PDF
          </a>
        </div>
      </div>
    </div>
  );
}
