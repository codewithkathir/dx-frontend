import { Link } from "react-router-dom";
import { FaTools, FaArrowLeft } from "react-icons/fa";

export default function UnderDevelopment() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-white px-4">
      <div className="max-w-md text-center">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-gray-100">
          <FaTools className="text-3xl text-gray-600" />
        </div>

        <h1 className="mb-2 text-2xl font-semibold text-gray-900">
          Page Under Development
        </h1>

        <p className="mb-6 text-sm text-gray-500">
          This page is currently being built. Please check back later.
        </p>

        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100"
        >
          <FaArrowLeft />
          Go Back
        </Link>
      </div>
    </div>
  );
}
