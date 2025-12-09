import React, { useState, useEffect } from 'react';
import { Plus, Search, Edit, Trash2 } from 'lucide-react';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Pagination from '../../components/ui/Pagination';
import QualificationForm from './QualificationForm';
import { Qualification, qualificationService } from '../../services/qualification.service';

const QualificationList: React.FC = () => {
    const [qualifications, setQualifications] = useState<Qualification[]>([]);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(1);
    const [search, setSearch] = useState('');
    const [pagination, setPagination] = useState({
        total: 0,
        totalPages: 0,
        limit: 10
    });

    const [showForm, setShowForm] = useState(false);
    const [editingQualification, setEditingQualification] = useState<Qualification | null>(null);

    useEffect(() => {
        fetchQualifications();
    }, [page, search]);

    const fetchQualifications = async () => {
        try {
            setLoading(true);
            const response = await qualificationService.getAll({
                page,
                limit: pagination.limit,
                search
            });
            setQualifications(response.data);
            setPagination(response.pagination);
        } catch (error) {
            console.error('Failed to fetch qualifications', error);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id: number) => {
        if (!window.confirm('Are you sure?')) return;
        try {
            await qualificationService.delete(id);
            fetchQualifications();
        } catch (error) {
            alert('Failed to delete qualification');
        }
    };

    const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearch(e.target.value);
        setPage(1);
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Qualifications</h1>
                    <p className="text-gray-600 dark:text-gray-400 mt-2">Manage educational qualifications</p>
                </div>
                <Button onClick={() => { setEditingQualification(null); setShowForm(true); }}>
                    <Plus className="w-4 h-4 mr-2" />
                    Add Qualification
                </Button>
            </div>

            <Card>
                <div className="relative mb-4">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <Input
                        placeholder="Search qualifications..."
                        value={search}
                        onChange={handleSearch}
                        className="pl-10"
                    />
                </div>

                <div className="overflow-x-auto">
                    {loading ? (
                        <div className="p-12 text-center">
                            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
                        </div>
                    ) : (
                        <table className="w-full">
                            <thead className="bg-gray-50 border-b border-gray-200">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">S.No</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Code</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {qualifications.map((q, index) => (
                                    <tr key={q.id} className="hover:bg-gray-50">
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                            {(page - 1) * pagination.limit + index + 1}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{q.name}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{q.code || '-'}</td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className={`px-2 py-1 text-xs font-medium rounded-full ${q.status === 'active'
                                                ? 'bg-green-100 text-green-800'
                                                : 'bg-red-100 text-red-800'
                                                }`}>
                                                {q.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                            <button
                                                onClick={() => { setEditingQualification(q); setShowForm(true); }}
                                                className="text-primary-600 hover:text-primary-900 mr-3"
                                            >
                                                <Edit className="w-4 h-4" />
                                            </button>
                                            <button
                                                onClick={() => handleDelete(q.id)}
                                                className="text-red-600 hover:text-red-900"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>

                <Pagination
                    currentPage={page}
                    totalPages={pagination.totalPages}
                    totalItems={pagination.total}
                    limit={pagination.limit}
                    onPageChange={setPage}
                />
            </Card>

            {showForm && (
                <QualificationForm
                    qualification={editingQualification}
                    onClose={() => setShowForm(false)}
                    onSuccess={() => { setShowForm(false); fetchQualifications(); }}
                />
            )}
        </div>
    );
};

export default QualificationList;
