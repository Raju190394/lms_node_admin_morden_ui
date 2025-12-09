import React, { useState, useRef, useEffect } from 'react';
import Webcam from 'react-webcam';
import { Camera, MapPin, CheckCircle, AlertCircle } from 'lucide-react';
import { attendanceService } from '../../services/attendance.service';
import { toast } from 'react-hot-toast';

const AttendanceMark: React.FC = () => {
    const webcamRef = useRef<Webcam>(null);
    const [imgSrc, setImgSrc] = useState<string | null>(null);
    const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        // Get Location on Mount
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    setLocation({
                        lat: position.coords.latitude,
                        lng: position.coords.longitude,
                    });
                },
                (err) => {
                    setError('Location permission is required to mark attendance.');
                    console.error(err);
                }
            );
        } else {
            setError('Geolocation is not supported by this browser.');
        }
    }, []);

    const capture = React.useCallback(() => {
        const imageSrc = webcamRef.current?.getScreenshot();
        if (imageSrc) {
            setImgSrc(imageSrc);
        }
    }, [webcamRef]);

    const retake = () => {
        setImgSrc(null);
    };

    const handleSubmit = async () => {
        if (!imgSrc || !location) {
            toast.error('Photo and Location are required!');
            return;
        }

        try {
            setLoading(true);

            // Convert Base64 to Blob
            const fetchRes = await fetch(imgSrc);
            const blob = await fetchRes.blob();

            const formData = new FormData();
            formData.append('photo', blob, 'attendance.jpg');
            formData.append('location', `${location.lat},${location.lng}`);

            await attendanceService.checkIn(formData);
            toast.success('Attendance Marked Successfully!');
            setImgSrc(null); // Reset
        } catch (err: any) {
            // Check if user is already checked in
            if (err.response?.data?.message?.includes('already checked in')) {
                toast.error('You are already checked in for today!');
            } else {
                toast.error(err.response?.data?.message || 'Failed to mark attendance');
            }
        } finally {
            setLoading(false);
        }
    };

    const handleCheckOut = async () => {
        // Add Confirmation Modal if needed
        try {
            setLoading(true);
            await attendanceService.checkOut();
            toast.success('Checked Out Successfully!');
        } catch (err: any) {
            toast.error(err.response?.data?.message || 'Failed to check out');
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 max-w-2xl mx-auto">
            <h2 className="text-xl font-semibold text-gray-800 mb-6 flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-500" />
                Mark Attendance
            </h2>

            {error && (
                <div className="mb-4 p-4 bg-red-50 text-red-600 rounded-lg flex items-center gap-2">
                    <AlertCircle className="w-5 h-5" />
                    {error}
                </div>
            )}

            <div className="space-y-6">
                {/* Camera Section */}
                <div className="relative rounded-lg overflow-hidden bg-gray-100 aspect-video flex items-center justify-center">
                    {imgSrc ? (
                        <img src={imgSrc} alt="Captured" className="w-full h-full object-cover" />
                    ) : (
                        <Webcam
                            audio={false}
                            ref={webcamRef}
                            screenshotFormat="image/jpeg"
                            className="w-full h-full object-cover"
                        />
                    )}
                </div>

                {/* Controls */}
                <div className="flex flex-col gap-4">
                    <div className="flex items-center justify-between text-sm text-gray-500">
                        <div className="flex items-center gap-1">
                            <MapPin className="w-4 h-4" />
                            {location ? (
                                <span className="text-green-600">Location Acquired ({location.lat.toFixed(4)}, {location.lng.toFixed(4)})</span>
                            ) : (
                                <span className="text-red-500">Waiting for location...</span>
                            )}
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        {!imgSrc ? (
                            <button
                                onClick={capture}
                                disabled={!!error}
                                className="flex items-center justify-center gap-2 py-3 px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                            >
                                <Camera className="w-5 h-5" />
                                Capture Photo
                            </button>
                        ) : (
                            <button
                                onClick={retake}
                                className="flex items-center justify-center gap-2 py-3 px-4 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
                            >
                                Retake
                            </button>
                        )}

                        {imgSrc ? (
                            <button
                                onClick={handleSubmit}
                                disabled={loading || !location}
                                className="flex items-center justify-center gap-2 py-3 px-4 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 transition-colors"
                            >
                                {loading ? 'Submitting...' : 'Check In'}
                            </button>
                        ) : (
                            <button
                                onClick={handleCheckOut}
                                disabled={loading}
                                className="flex items-center justify-center gap-2 py-3 px-4 bg-orange-600 text-white rounded-lg hover:bg-orange-700 disabled:opacity-50 transition-colors"
                            >
                                {loading ? 'Processing...' : 'Check Out'}
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AttendanceMark;
