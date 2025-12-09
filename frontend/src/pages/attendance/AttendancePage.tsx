import React from 'react';
import AttendanceMark from './AttendanceMark';
import AttendanceLogs from './AttendanceLogs';
import { useAuth } from '../../context/AuthContext';

const AttendancePage: React.FC = () => {
    const { hasRole } = useAuth();
    const isUser = !hasRole(['admin', 'super_admin']); // Only regular users need to mark attendance this way usually, but admins might too? 
    // Requirement says "admin just view and submit attendance".
    // I will show Mark Attendance for everyone, but admins mainly focus on logs.

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-gray-800">Attendance Management</h1>

            {/* Mark Attendance Section - mainly for showing the widget */}
            <div className="mb-8">
                <AttendanceMark />
            </div>

            {/* Logs Section */}
            <div>
                <AttendanceLogs />
            </div>
        </div>
    );
};

export default AttendancePage;
