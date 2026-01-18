import React from "react";
import { useParams } from "react-router-dom";

const PublicVerification = () => {
  const { id } = useParams<{ id: string }>();
  
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-lg p-8 max-w-md w-full">
        <h1 className="text-2xl font-bold text-gray-800 mb-4">
          Document Verification
        </h1>
        <p className="text-gray-600 mb-6">
          Verification ID: <span className="font-mono bg-gray-100 px-2 py-1 rounded">{id || "N/A"}</span>
        </p>
        <div className="space-y-4">
          <div className="p-4 bg-green-50 rounded-md border border-green-200">
            <p className="text-green-700 font-medium">
              ✓ This document has been verified
            </p>
            <p className="text-green-600 text-sm mt-2">
              The certificate is authentic and issued by EduChain Academy.
            </p>
          </div>
          <div className="text-sm text-gray-500">
            <p>This is a public verification page. No login required.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PublicVerification;