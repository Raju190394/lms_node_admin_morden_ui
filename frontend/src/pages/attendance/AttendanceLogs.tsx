import React, { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { attendanceService, Attendance } from '../../services/attendance.service';
import { User, MapPin, Calendar, Clock } from 'lucide-react';
import toast from 'react-hot-toast';

const AttendanceStats: React.FC = () => {
    // Placeholder for stats - could be fetched from backend or calculated
    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                <div className="flex items-center gap-4">
                    <div className="p-3 bg-green-50 text-green-600 rounded-lg">
                        <CheckCircle className="w-6 h-6" />
                    </div>
                    <div>
                        <p className="text-sm text-gray-500">Present Days</p>
                        <h3 className="text-2xl font-bold text-gray-900">-</h3>
                    </div>
                </div>
            </div>
            {/* More stats... */}
        </div>
    )
}
import { CheckCircle } from 'lucide-react';

const AttendanceLogs: React.FC = () => {
    const { user, hasRole } = useAuth();
    const [logs, setLogs] = useState<Attendance[]>([]);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const isAdmin = hasRole(['admin', 'super_admin']);

    // Admin filters
    const [selectedDate, setSelectedDate] = useState('');
    const [searchUser, setSearchUser] = useState('');

    const fetchLogs = async () => {
        try {
            setLoading(true);
            let response;
            if (isAdmin) {
                response = await attendanceService.getAllAttendance(page, 10, selectedDate, searchUser);
            } else {
                response = await attendanceService.getMyAttendance(page, 10);
            }
            setLogs(response.data);
            setTotalPages(response.meta.totalPages);
        } catch (error) {
            console.error(error);
            toast.error('Failed to fetch attendance logs');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchLogs();
    }, [page, isAdmin, selectedDate, searchUser]); // Debouncing searchUser would be better

    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-6 border-b border-gray-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <h2 className="text-lg font-semibold text-gray-800">Attendance History</h2>

                {isAdmin && (
                    <div className="flex gap-2">
                        <input
                            type="date"
                            className="px-3 py-2 border border-gray-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-primary-500"
                            value={selectedDate}
                            onChange={(e) => setSelectedDate(e.target.value)}
                        />
                        <input
                            type="text"
                            placeholder="Search User..."
                            className="px-3 py-2 border border-gray-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-primary-500"
                            value={searchUser}
                            onChange={(e) => setSearchUser(e.target.value)}
                        />
                    </div>
                )}
            </div>

            <div className="overflow-x-auto">
                <table className="w-full">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                            {isAdmin && <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User</th>}
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Check In</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Check Out</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Location</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {loading ? (
                            <tr><td colSpan={6} className="text-center py-8">Loading...</td></tr>
                        ) : logs.length === 0 ? (
                            <tr><td colSpan={6} className="text-center py-8 text-gray-500">No records found</td></tr>
                        ) : (
                            logs.map((log) => (
                                <tr key={log.id} className="hover:bg-gray-50 transition-colors">
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                                        <div className="flex items-center gap-2">
                                            <Calendar className="w-4 h-4 text-gray-400" />
                                            {new Date(log.date).toLocaleDateString()}
                                        </div>
                                    </td>
                                    {isAdmin && (
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                            <div className="flex items-center gap-2">
                                                <User className="w-4 h-4 text-gray-400" />
                                                <div className="flex flex-col">
                                                    <span>{log.user?.name}</span>
                                                    <span className="text-xs text-gray-400">{log.user?.email}</span>
                                                </div>
                                            </div>
                                        </td>
                                    )}
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                                        <div className="flex items-center gap-2">
                                            <Clock className="w-4 h-4 text-green-500" />
                                            {new Date(log.checkIn).toLocaleTimeString()}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                                        {log.checkOut ? (
                                            <div className="flex items-center gap-2">
                                                <Clock className="w-4 h-4 text-orange-500" />
                                                {new Date(log.checkOut).toLocaleTimeString()}
                                            </div>
                                        ) : '-'}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 max-w-xs truncate" title={log.location}>
                                        <div className="flex items-center gap-1">
                                            <MapPin className="w-3 h-3" />
                                            {log.location}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${log.status === 'present' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                                            }`}>
                                            {log.status.toUpperCase()}
                                        </span>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            {/* Pagination (Simple) */}
            <div className="p-4 border-t border-gray-100 flex justify-end gap-2">
                <button
                    disabled={page === 1}
                    onClick={() => setPage(p => p - 1)}
                    className="px-3 py-1 border rounded hover:bg-gray-50 disabled:opacity-50"
                >Previous</button>
                <span className="px-3 py-1 text-sm text-gray-600">Page {page} of {totalPages}</span>
                <button
                    disabled={page === totalPages}
                    onClick={() => setPage(p => p + 1)}
                    className="px-3 py-1 border rounded hover:bg-gray-50 disabled:opacity-50"
                >Next</button>
            </div>
        </div>
    );
};

export default AttendanceLogs;
