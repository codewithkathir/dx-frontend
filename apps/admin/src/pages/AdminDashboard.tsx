import FullPageLoader from "@shared/src/components/loaders/FullPageLoader";
import { useState, useCallback, useEffect } from "react";
import {
  DataTable,
  User,
  Column,
  PaginationParams,
  ViewUserModal,
  EditUserModal,
  AddUserModal,
  useModal,
  useConfirm,
  Badge,
} from "@shared/src/components/Datatable";
import { Mail, Phone, Building, Globe } from "lucide-react"; 
export default function Dashboard() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  const [pagination, setPagination] = useState({
    currentPage: 1,
    pageSize: 5,
    totalItems: 0,
    totalPages: 0,
  });
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  const viewModal = useModal();
  const editModal = useModal();
  const addModal = useModal();
  const { confirm, modal: confirmModal } = useConfirm();

  // Fetch users from JSONPlaceholder
  const fetchUsers = useCallback(async (params: PaginationParams) => {
    setLoading(true);
    try {
      const response = await fetch(
        'https://jsonplaceholder.typicode.com/users'
      );
      const allUsers: User[] = await response.json();

      let filtered = [...allUsers];

      // Search
      if (params.searchQuery) {
        const q = params.searchQuery.toLowerCase();
        filtered = filtered.filter(
          (u) =>
            u.name.toLowerCase().includes(q) ||
            u.email.toLowerCase().includes(q) ||
            u.company.name.toLowerCase().includes(q)
        );
      }

      // Filters
      Object.entries(params.filters).forEach(([key, value]) => {
        if (value)
          filtered = filtered.filter(
            (u) => String((u as any)[key]) === String(value)
          );
      });

      // Sort
      if (params.sortField) {
        filtered.sort((a, b) => {
          const aVal = (a as any)[params.sortField!];
          const bVal = (b as any)[params.sortField!];
          if (typeof aVal === 'string')
            return params.sortOrder === 'asc'
              ? aVal.localeCompare(bVal)
              : bVal.localeCompare(aVal);
          return params.sortOrder === 'asc'
            ? aVal > bVal
              ? 1
              : -1
            : bVal > aVal
            ? 1
            : -1;
        });
      }

      // Paginate client-side (since JSONPlaceholder doesn't support server-side pagination)
      const totalItems = filtered.length;
      const start = (params.page - 1) * params.pageSize;
      const paginatedData = filtered.slice(start, start + params.pageSize);

      setUsers(paginatedData);
      setPagination({
        currentPage: params.page,
        pageSize: params.pageSize,
        totalItems,
        totalPages: Math.ceil(totalItems / params.pageSize),
      });
    } catch (error) {
      console.error('Failed to fetch users:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchUsers({ page: 1, pageSize: 5, filters: {}, searchQuery: '' });
  }, [fetchUsers]);

  const handleView = (user: User) => {
    setSelectedUser(user);
    viewModal.open();
  };

  const handleEdit = (user: User) => {
    setSelectedUser(user);
    editModal.open();
  };

  const handleDelete = (user: User) => {
    confirm({
      title: 'Delete User',
      message: `Are you sure you want to delete ${user.name}? This action cannot be undone.`,
      variant: 'danger',
      onConfirm: async () => {
        await fetch(`https://jsonplaceholder.typicode.com/users/${user.id}`, {
          method: 'DELETE',
        });
        fetchUsers({
          page: pagination.currentPage,
          pageSize: pagination.pageSize,
          filters: {},
          searchQuery: '',
        });
      },
    });
  };

  const handleSaveEdit = async (user: User) => {
    const response = await fetch(
      `https://jsonplaceholder.typicode.com/users/${user.id}`,
      {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(user),
      }
    );
    if (response.ok)
      fetchUsers({
        page: pagination.currentPage,
        pageSize: pagination.pageSize,
        filters: {},
        searchQuery: '',
      });
  };

  const handleAdd = async (user: Partial<User>) => {
    const response = await fetch('https://jsonplaceholder.typicode.com/users', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(user),
    });
    if (response.ok) {
      fetchUsers({
        page: 1,
        pageSize: pagination.pageSize,
        filters: {},
        searchQuery: '',
      });
    }
  };

  const columns: Column<User>[] = [
    {
      key: 'id',
      title: 'ID',
      width: 'w-16',
      sortable: true,
      align: 'center',
      render: (u) => (
        <span className="font-mono text-xs text-gray-500">#{u.id}</span>
      ),
    },
    {
      key: 'name',
      title: 'User',
      sortable: true,
      filterable: true,
      filterType: 'text',
      render: (u) => (
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center text-white text-sm font-bold">
            {u.name.charAt(0)}
          </div>
          <div>
            <div className="font-medium text-gray-900">{u.name}</div>
            <div className="text-xs text-gray-500">@{u.username}</div>
          </div>
        </div>
      ),
    },
    {
      key: 'email',
      title: 'Email',
      sortable: true,
      filterable: true,
      filterType: 'text',
      render: (u) => (
        <div className="flex items-center gap-2">
          <Mail className="w-3 h-3 text-gray-400" />
          <span className="text-sm">{u.email}</span>
        </div>
      ),
    },
    {
      key: 'phone',
      title: 'Phone',
      render: (u) => (
        <div className="flex items-center gap-2">
          <Phone className="w-3 h-3 text-gray-400" />
          <span className="text-sm text-gray-600">{u.phone}</span>
        </div>
      ),
    },
    {
      key: 'company',
      title: 'Company',
      sortable: true,
      filterable: true,
      filterType: 'text',
      render: (u) => (
        <div className="flex items-center gap-2">
          <Building className="w-3 h-3 text-gray-400" />
          <Badge variant="purple">{u.company.name}</Badge>
        </div>
      ),
    },
    {
      key: 'website',
      title: 'Website',
      render: (u) => (
        <a
          href={`https://${u.website}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-indigo-600 hover:underline text-sm flex items-center gap-1"
        >
          <Globe className="w-3 h-3" />
          {u.website}
        </a>
      ),
    },
  ];

  return (
    <div className="min-sh-screen bg-white">
      <div className="max-w-7xl mx-auto space-y-6 bg-white">

        <DataTable
          title="Users Directory"
          columns={columns}
          data={users}
          pagination={pagination}
          loading={loading}
          selectable={true}
          searchable={true}
          exportable={true}
          refreshable={true}
          onRefresh={() =>
            fetchUsers({
              page: pagination.currentPage,
              pageSize: pagination.pageSize,
              filters: {},
              searchQuery: '',
            })
          }
          rowKey="id"
          onPaginationChange={fetchUsers}
          onView={handleView}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onAdd={addModal.open}
        />

        <ViewUserModal
          user={selectedUser}
          isOpen={viewModal.isOpen}
          onClose={viewModal.close}
        />
        <EditUserModal
          user={selectedUser}
          isOpen={editModal.isOpen}
          onClose={editModal.close}
          onSave={handleSaveEdit}
        />
        <AddUserModal
          isOpen={addModal.isOpen}
          onClose={addModal.close}
          onAdd={handleAdd}
        />
        {confirmModal}
      </div>
    </div>
  );
}
