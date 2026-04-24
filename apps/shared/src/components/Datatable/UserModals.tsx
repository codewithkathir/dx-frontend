import React, { useState, useEffect } from 'react';
import { Modal } from './Modal';
import { User } from './types';
import { Button, Input, Badge } from './Utils';
import { 
  User as UserIcon, 
  Mail, 
  Phone, 
  Globe, 
  Building, 
  MapPin, 
  Briefcase,
  Pencil,
  Plus,
  Loader2,
  Save
} from 'lucide-react';

const ViewUserModal = ({
  user,
  isOpen,
  onClose,
}: {
  user: User | null;
  isOpen: boolean;
  onClose: () => void;
}) => {
  if (!user) return null;
  return (
    <Modal isOpen={isOpen} onClose={onClose} size="lg">
      <Modal.Header icon={UserIcon}>User Details</Modal.Header>
      <Modal.Body>
        <div className="space-y-6">
          <div className="flex items-center gap-4 pb-6 border-b border-gray-100">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center text-white text-2xl font-bold">
              {user.name.charAt(0)}
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900">{user.name}</h3>
              <p className="text-gray-500">@{user.username}</p>
              <Badge variant="success">
                Active
              </Badge>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-4">
              <h4 className="font-semibold text-gray-900 flex items-center gap-2">
                <Mail className="w-4 h-4 text-indigo-500" /> Contact Information
              </h4>
              <div className="space-y-3 text-sm">
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <Mail className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-600">{user.email}</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <Phone className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-600">{user.phone}</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <Globe className="w-4 h-4 text-gray-400" />
                  <a
                    href={`https://${user.website}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-indigo-600 hover:underline"
                  >
                    {user.website}
                  </a>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold text-gray-900 flex items-center gap-2">
                <Building className="w-4 h-4 text-indigo-500" /> Company
              </h4>
              <div className="space-y-3 text-sm">
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <Building className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-600">{user.company.name}</span>
                </div>
                <div className="p-3 bg-gray-50 rounded-lg">
                  <p className="text-gray-500 italic">
                    "{user.company.catchPhrase}"
                  </p>
                </div>
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <Briefcase className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-600">{user.company.bs}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold text-gray-900 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-indigo-500" /> Address
            </h4>
            <div className="p-4 bg-gray-50 rounded-lg text-sm space-y-1">
              <p className="text-gray-900 font-medium">
                {user.address.street}, {user.address.suite}
              </p>
              <p className="text-gray-600">
                {user.address.city}, {user.address.zipcode}
              </p>
              <p className="text-gray-500 text-xs mt-2">
                Geo: {user.address.geo.lat}, {user.address.geo.lng}
              </p>
            </div>
          </div>
        </div>
      </Modal.Body>
      <Modal.Footer>
        <Button onClick={onClose} className="w-full sm:w-auto">
          Close
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

const EditUserModal = ({
  user,
  isOpen,
  onClose,
  onSave,
}: {
  user: User | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (user: User) => Promise<void>;
}) => {
  const [formData, setFormData] = useState<Partial<User>>({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (user) setFormData(user);
  }, [user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await onSave({ ...user!, ...formData } as User);
      onClose();
    } catch (error) {
      console.error(error);
    } finally {
      setSaving(false);
    }
  };

  if (!user) return null;
  return (
    <Modal isOpen={isOpen} onClose={onClose} size="lg">
      <Modal.Header icon={Pencil}>Edit User</Modal.Header>
      <form onSubmit={handleSubmit}>
        <Modal.Body>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Full Name"
              value={formData.name || ''}
              onChange={(v: string) => setFormData((d) => ({ ...d, name: v }))}
              icon={UserIcon}
            />
            <Input
              label="Username"
              value={formData.username || ''}
              onChange={(v: string) =>
                setFormData((d) => ({ ...d, username: v }))
              }
              icon={UserIcon}
            />
            <Input
              label="Email"
              type="email"
              value={formData.email || ''}
              onChange={(v: string) => setFormData((d) => ({ ...d, email: v }))}
              icon={Mail}
            />
            <Input
              label="Phone"
              value={formData.phone || ''}
              onChange={(v: string) => setFormData((d) => ({ ...d, phone: v }))}
              icon={Phone}
            />
            <Input
              label="Website"
              value={formData.website || ''}
              onChange={(v: string) =>
                setFormData((d) => ({ ...d, website: v }))
              }
              icon={Globe}
            />
            <Input
              label="Company Name"
              value={formData.company?.name || ''}
              onChange={(v: string) =>
                setFormData((d) => ({
                  ...d,
                  company: { ...d.company!, name: v },
                }))
              }
              icon={Building}
            />
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button
            type="submit"
            variant="primary"
            icon={saving ? Loader2 : Save}
            disabled={saving}
          >
            {saving ? 'Saving...' : 'Save Changes'}
          </Button>
        </Modal.Footer>
      </form>
    </Modal>
  );
};

const AddUserModal = ({
  isOpen,
  onClose,
  onAdd,
}: {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (user: Partial<User>) => Promise<void>;
}) => {
  const [formData, setFormData] = useState<Partial<User>>({
    company: { name: '', catchPhrase: '', bs: '' },
    address: {
      street: '',
      suite: '',
      city: '',
      zipcode: '',
      geo: { lat: '', lng: '' },
    },
  });
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await onAdd(formData);
      setFormData({
        company: { name: '', catchPhrase: '', bs: '' },
        address: {
          street: '',
          suite: '',
          city: '',
          zipcode: '',
          geo: { lat: '', lng: '' },
        },
      });
      onClose();
    } catch (error) {
      console.error(error);
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="lg">
      <Modal.Header icon={Plus}>Add New User</Modal.Header>
      <form onSubmit={handleSubmit}>
        <Modal.Body>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Full Name"
              value={formData.name || ''}
              onChange={(v: string) => setFormData((d) => ({ ...d, name: v }))}
              icon={UserIcon}
            />
            <Input
              label="Username"
              value={formData.username || ''}
              onChange={(v: string) =>
                setFormData((d) => ({ ...d, username: v }))
              }
              icon={UserIcon}
            />
            <Input
              label="Email"
              type="email"
              value={formData.email || ''}
              onChange={(v: string) => setFormData((d) => ({ ...d, email: v }))}
              icon={Mail}
            />
            <Input
              label="Phone"
              value={formData.phone || ''}
              onChange={(v: string) => setFormData((d) => ({ ...d, phone: v }))}
              icon={Phone}
            />
            <Input
              label="Website"
              value={formData.website || ''}
              onChange={(v: string) =>
                setFormData((d) => ({ ...d, website: v }))
              }
              icon={Globe}
            />
            <Input
              label="Company Name"
              value={formData.company?.name || ''}
              onChange={(v: string) =>
                setFormData((d) => ({
                  ...d,
                  company: { name: v, catchPhrase: '', bs: '' },
                }))
              }
              icon={Building}
            />
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button
            type="submit"
            variant="success"
            icon={saving ? Loader2 : Plus}
            disabled={saving}
          >
            {saving ? 'Creating...' : 'Create User'}
          </Button>
        </Modal.Footer>
      </form>
    </Modal>
  );
};

export { ViewUserModal, EditUserModal, AddUserModal };
