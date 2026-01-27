'use client';

import {
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';

type UserProfile = {
  [key: string]: any;
};

export default function ProfileModal({ dictionary, user }: { dictionary: any, user: UserProfile | null }) {
  if (!user) return null;

  // Filter out password from being displayed and create labels
  const userDetails = Object.entries(user)
    .filter(([key]) => key.toLowerCase() !== 'contrasenya' && key.toLowerCase() !== 'password')
    .map(([key, value]) => ({
      label: dictionary.labels[key] || key,
      value: value,
      key: key
    }));

  return (
    <DialogContent className="sm:max-w-md">
      <DialogHeader>
        <DialogTitle>{dictionary.title}</DialogTitle>
        <DialogDescription>{dictionary.description}</DialogDescription>
      </DialogHeader>
      <div className="mt-4 space-y-4">
        {userDetails.map(({label, value, key}) => (
          <div key={key} className="grid grid-cols-3 gap-4 text-sm">
            <span className="col-span-1 font-medium text-muted-foreground">{label}</span>
            <span className="col-span-2 font-semibold">{value || '-'}</span>
          </div>
        ))}
      </div>
    </DialogContent>
  );
}
