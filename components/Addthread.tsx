'use client';

import { Button } from './ui/button';
import * as z from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

const formSchema = z.object({
  name: z.string().min(1, 'Title is required'),
  link: z.string().min(1, 'Link is required'),
});

type FormData = z.infer<typeof formSchema>;

export default function AddThread() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      link: '',
    },
  });

  const onSubmit = async (data: FormData) => {
    const response = await fetch('/api/notes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      alert('Failed to add note');
    } else {
      alert('Note added successfully!');
      reset();
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-6 text-[#D3C6AA]">Add New Note</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-[#76837C] mb-1">
            Title
          </label>
          <input
            id="name"
            {...register('name')}
            className="w-full px-3 py-2 border text-black border-[#D3C6AA] rounded-lg focus:outline-none focus:ring-[#D3C6AA] focus:border-[#D3C6AA]"
          />
          {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
        </div>

        <div>
          <label htmlFor="link" className="block text-sm font-medium text-[#76837C] mb-1">
            Link
          </label>
          <textarea
            id="link"
            {...register('link')}
            className="w-full px-3 py-2 border text-[#D3C6AA] border-[#D3C6AA] rounded-lg focus:outline-none focus:ring-[#D3C6AA] focus:border-[#D3C6AA]"
          />
          {errors.link && <p className="text-red-500 text-sm mt-1">{errors.link.message}</p>}
        </div>
        <Button
          type="submit"
          disabled={isSubmitting}
          className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-[#354035] bg-[#D3C6AA] hover:bg-[#8F9090] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#8F9090]"
        >
          {isSubmitting ? 'Adding...' : 'Add Thread'}
        </Button>
      </form>
    </div>
  );
}
