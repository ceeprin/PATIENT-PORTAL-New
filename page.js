// app/dashboard/page.js - Patient Dashboard
'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function Dashboard() {
    const router = useRouter();
    const [reports, setReports] = useState([]);
    const [booking, setBooking] = useState({
        name: '',
        phone: '',
        address: '',
        test_name: ''
    });
    const [message, setMessage] = useState('');

    // Sample data - will connect to real API soon
    useEffect(() => {
        setReports([
            { id: 1, test_name: 'Complete Blood Count', order_date: '2024-01-15', status: 'completed' },
            { id: 2, test_name: 'Liver Function Test', order_date: '2024-01-20', status: 'processing' },
            { id: 3, test_name: 'Blood Sugar', order_date: '2024-01-25', status: 'completed' },
            { id: 4, test_name: 'Thyroid Profile', order_date: '2024-01-28', status: 'processing' },
        ]);
    }, []);

    const handleBooking = (e) => {
        e.preventDefault();
        if (!booking.name || !booking.phone || !booking.address) {
            setMessage('Please fill all required fields');
            return;
        }
        
        setMessage(`✅ Thank you ${booking.name}! We'll contact you shortly at ${booking.phone}.`);
        setBooking({ name: '', phone: '', address: '', test_name: '' });
        
        // Clear message after 3 seconds
        setTimeout(() => setMessage(''), 3000);
    };

    const getStatusBadge = (status) => {
        if (status === 'completed') {
            return <span className="px-2 py-1 rounded text-xs bg-green-100 text-green-800 font-medium">✅ Ready</span>;
        }
        return <span className="px-2 py-1 rounded text-xs bg-yellow-100 text-yellow-800 font-medium">⏳ Processing</span>;
    };

    const handleLogout = () => {
        router.push('/');
    };

    const handleDownload = (testName) => {
        alert(`Downloading report for: ${testName}\n\nIn a real system, this would download a PDF report.`);
    };

    return (
        <div className="min-h-screen bg-gray-100">
            {/* Navigation */}
            <nav className="bg-blue-600 text-white shadow-lg">
                <div className="container mx-auto px-4 py-3 flex justify-between items-center">
                    <h1 className="text-xl font-bold">🏥 Crystal Lab Patient Portal</h1>
                    <button
                        onClick={handleLogout}
                        className="bg-red-500 px-4 py-2 rounded-lg hover:bg-red-600 transition font-medium"
                    >
                        Logout
                    </button>
                </div>
            </nav>

            <div className="container mx-auto px-4 py-8">
                {/* Welcome Banner */}
                <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg shadow p-6 mb-8 text-white">
                    <h2 className="text-2xl font-bold mb-2">Welcome Back!</h2>
                    <p className="text-blue-100">View your lab reports and book home collection services.</p>
                </div>

                {/* Reports Section */}
                <div className="bg-white rounded-lg shadow mb-8">
                    <div className="border-b px-6 py-4">
                        <h3 className="text-xl font-semibold text-gray-800">📋 My Lab Reports</h3>
                    </div>
                    <div className="p-6">
                        {reports.length === 0 ? (
                            <p className="text-gray-500 text-center py-8">No reports found.</p>
                        ) : (
                            <div className="overflow-x-auto">
                                <table className="w-full">
                                    <thead>
                                        <tr className="border-b bg-gray-50">
                                            <th className="p-3 text-left text-sm font-semibold text-gray-600">Test Name</th>
                                            <th className="p-3 text-left text-sm font-semibold text-gray-600">Date</th>
                                            <th className="p-3 text-left text-sm font-semibold text-gray-600">Status</th>
                                            <th className="p-3 text-left text-sm font-semibold text-gray-600">Action</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {reports.map((report) => (
                                            <tr key={report.id} className="border-b hover:bg-gray-50 transition">
                                                <td className="p-3 font-medium">{report.test_name}</td>
                                                <td className="p-3 text-gray-600">{new Date(report.order_date).toLocaleDateString()}</td>
                                                <td className="p-3">{getStatusBadge(report.status)}</td>
                                                <td className="p-3">
                                                    {report.status === 'completed' && (
                                                        <button
                                                            onClick={() => handleDownload(report.test_name)}
                                                            className="bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700 transition"
                                                        >
                                                            📄 Download
                                                        </button>
                                                    )}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                </div>

                {/* Booking Section */}
                <div className="bg-white rounded-lg shadow">
                    <div className="border-b px-6 py-4">
                        <h3 className="text-xl font-semibold text-gray-800">🏠 Book Home Collection</h3>
                    </div>
                    <form onSubmit={handleBooking} className="p-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-gray-700 mb-2 text-sm font-medium">Full Name *</label>
                                <input
                                    type="text"
                                    required
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    placeholder="Enter your full name"
                                    value={booking.name}
                                    onChange={(e) => setBooking({...booking, name: e.target.value})}
                                />
                            </div>
                            <div>
                                <label className="block text-gray-700 mb-2 text-sm font-medium">Phone Number *</label>
                                <input
                                    type="tel"
                                    required
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    placeholder="0712345678"
                                    value={booking.phone}
                                    onChange={(e) => setBooking({...booking, phone: e.target.value})}
                                />
                            </div>
                            <div className="md:col-span-2">
                                <label className="block text-gray-700 mb-2 text-sm font-medium">Address *</label>
                                <input
                                    type="text"
                                    required
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    placeholder="Your home or office address"
                                    value={booking.address}
                                    onChange={(e) => setBooking({...booking, address: e.target.value})}
                                />
                            </div>
                            <div className="md:col-span-2">
                                <label className="block text-gray-700 mb-2 text-sm font-medium">Test Name (Optional)</label>
                                <input
                                    type="text"
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    placeholder="e.g., Complete Blood Count"
                                    value={booking.test_name}
                                    onChange={(e) => setBooking({...booking, test_name: e.target.value})}
                                />
                            </div>
                        </div>
                        <button
                            type="submit"
                            className="mt-4 bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition font-medium"
                        >
                            🚀 Request Home Collection
                        </button>
                    </form>
                    {message && (
                        <div className="mx-6 mb-6 p-3 bg-green-100 text-green-700 rounded-lg text-sm">
                            {message}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}