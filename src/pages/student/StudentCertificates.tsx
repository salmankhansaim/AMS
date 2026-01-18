import React, { useState } from "react";
import { Download, Eye, CheckCircle, FileText } from "lucide-react";

const StudentCertificates = () => {
  const [certificates] = useState([
    {
      id: "CERT-001",
      title: "Mathematics Excellence Certificate",
      issueDate: "2024-03-15",
      issuer: "EduChain Academy",
      status: "verified",
      grade: "A+",
      description: "Awarded for outstanding performance in Advanced Mathematics course"
    },
    {
      id: "CERT-002",
      title: "Computer Science Fundamentals",
      issueDate: "2024-02-20",
      issuer: "EduChain Academy",
      status: "verified",
      grade: "A",
      description: "Completion certificate for Computer Science Fundamentals course"
    },
    {
      id: "CERT-003",
      title: "Physics Lab Certification",
      issueDate: "2024-01-10",
      issuer: "Science Department",
      status: "pending",
      grade: "B+",
      description: "Laboratory safety and proficiency certification"
    },
    {
      id: "CERT-004",
      title: "English Language Proficiency",
      issueDate: "2023-12-05",
      issuer: "Language Center",
      status: "verified",
      grade: "A-",
      description: "Advanced English language proficiency certification"
    }
  ]);

  const downloadCertificate = (id: string) => {
    alert(`Downloading certificate ${id}`);
    // In real app, this would trigger file download
  };

  const viewCertificate = (id: string) => {
    alert(`Viewing certificate ${id}`);
    // In real app, this would open certificate viewer
  };

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-800 mb-2">My Certificates</h1>
        <p className="text-gray-600">
          View, download, and manage your academic certificates. All certificates are digitally signed and verifiable.
        </p>
      </div>

      <div className="mb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-white rounded-lg shadow p-4">
            <div className="flex items-center">
              <div className="p-2 bg-blue-100 rounded-lg mr-3">
                <CheckCircle className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Verified</p>
                <p className="text-xl font-bold text-gray-800">3</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow p-4">
            <div className="flex items-center">
              <div className="p-2 bg-yellow-100 rounded-lg mr-3">
                <FileText className="h-6 w-6 text-yellow-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Total</p>
                <p className="text-xl font-bold text-gray-800">4</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow p-4">
            <div className="flex items-center">
              <div className="p-2 bg-green-100 rounded-lg mr-3">
                <Download className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Downloads</p>
                <p className="text-xl font-bold text-gray-800">12</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Certificate ID</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Title</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Issue Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Grade</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {certificates.map((cert) => (
                <tr key={cert.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{cert.id}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-medium text-gray-900">{cert.title}</div>
                    <div className="text-sm text-gray-500">{cert.description}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {new Date(cert.issueDate).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
                      ${cert.status === 'verified' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                      {cert.status === 'verified' ? 'Verified' : 'Pending'}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {cert.grade}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-2">
                      <button
                        onClick={() => viewCertificate(cert.id)}
                        className="text-blue-600 hover:text-blue-900 p-1 hover:bg-blue-50 rounded"
                        title="View Certificate"
                      >
                        <Eye className="h-5 w-5" />
                      </button>
                      <button
                        onClick={() => downloadCertificate(cert.id)}
                        className="text-green-600 hover:text-green-900 p-1 hover:bg-green-50 rounded"
                        title="Download Certificate"
                      >
                        <Download className="h-5 w-5" />
                      </button>
                      <button
                        onClick={() => alert(`Share link: /verify/${cert.id}`)}
                        className="text-purple-600 hover:text-purple-900 p-1 hover:bg-purple-50 rounded"
                        title="Get Shareable Link"
                      >
                        <FileText className="h-5 w-5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="mt-6 p-4 bg-blue-50 rounded-md border border-blue-200">
        <div className="flex">
          <div className="flex-shrink-0">
            <FileText className="h-5 w-5 text-blue-400" />
          </div>
          <div className="ml-3">
            <h3 className="text-sm font-medium text-blue-800">Certificate Verification</h3>
            <div className="mt-2 text-sm text-blue-700">
              <p>
                All certificates are digitally signed and can be verified publicly using the verification link.
                Share the verification link with employers or institutions to confirm authenticity.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentCertificates;