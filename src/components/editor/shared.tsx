import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { useSensor, useSensors, PointerSensor } from '@dnd-kit/core';
import { GripVertical } from 'lucide-react';

export const inputCls =
  'w-full rounded-md border border-gray-300 bg-white px-2.5 py-1.5 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition';

export const textareaCls =
  'w-full rounded-md border border-gray-300 bg-white px-2.5 py-1.5 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition resize-y min-h-[72px]';

export const sectionHeadingCls =
  'text-xs font-semibold uppercase tracking-widest text-gray-400 mb-3';

export const cardCls = 'rounded-lg border border-gray-200 bg-gray-50 p-3 mb-2 space-y-2';

export const removeBtn: React.CSSProperties = {
  background: 'none',
  border: 'none',
  color: '#ef4444',
  padding: '2px 0',
  fontSize: '0.75rem',
  fontWeight: 500,
  cursor: 'pointer',
  lineHeight: 1.4,
};

export const addBtn: React.CSSProperties = {
  background: 'none',
  border: '1px dashed #93c5fd',
  color: '#2563eb',
  borderRadius: '6px',
  padding: '5px 12px',
  fontSize: '0.8rem',
  fontWeight: 500,
  cursor: 'pointer',
  width: '100%',
  marginTop: '4px',
};

export const SortableItem = ({ id, children }: { id: string; children: React.ReactNode }) => {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id });
  return (
    <div
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      className="flex gap-2 items-start"
    >
      <div
        {...attributes}
        {...listeners}
        className="mt-2.5 cursor-grab text-gray-300 hover:text-gray-500 select-none"
        aria-label="drag-handle"
      >
        <GripVertical size={16} />
      </div>
      <div className="flex-1">{children}</div>
    </div>
  );
};

export const Field = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <div className="flex flex-col gap-0.5">
    <label className="text-xs text-gray-500 font-medium">{label}</label>
    {children}
  </div>
);

export const handleDragEnd = (
  event: any,
  items: any[],
  moveFn: (from: number, to: number) => void,
) => {
  const { active, over } = event;
  if (active.id !== over?.id) {
    const oldIndex = items.findIndex(i => i.id === active.id);
    const newIndex = items.findIndex(i => i.id === over.id);
    if (oldIndex !== -1 && newIndex !== -1) moveFn(oldIndex, newIndex);
  }
};

export const useDndSensors = () =>
  useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 8 } }));
