import React from 'react';
import { v4 as uuidv4 } from 'uuid';

import { DndContext, closestCenter } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import {
  inputCls,
  textareaCls,
  sectionHeadingCls,
  cardCls,
  removeBtn,
  addBtn,
  SortableItem,
  Field,
  handleDragEnd,
  useDndSensors,
} from '../shared';

interface Props {
  register:any;
  expArray: any;
}

const ExperienceSection: React.FC<Props> = ({ register, expArray }) => {
  const sensors = useDndSensors();

  return (
    <section>
      <h2 className={sectionHeadingCls}>Experience</h2>
      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={(e: any) => handleDragEnd(e, expArray.fields, expArray.move)}>
        <SortableContext items={expArray.fields.map((f: any) => f.id)} strategy={verticalListSortingStrategy}>
          {expArray.fields.map((item: any, idx: number) => (
            <SortableItem id={item.id} key={item.id}>
              <div className={cardCls}>
                <input type="hidden" {...register(`experiences.${idx}.id` as const)} />
                <Field label="Job title">
                  <input placeholder="Software Engineer" {...register(`experiences.${idx}.title` as const)} className={inputCls} />
                </Field>
                <Field label="Company">
                  <input placeholder="Acme Corp" {...register(`experiences.${idx}.company` as const)} className={inputCls} />
                </Field>
                <div className="grid grid-cols-2 gap-2">
                  <Field label="Start date">
                    <input placeholder="Jan 2022" {...register(`experiences.${idx}.startDate` as const)} className={inputCls} />
                  </Field>
                  <Field label="End date">
                    <input placeholder="Present" {...register(`experiences.${idx}.endDate` as const)} className={inputCls} />
                  </Field>
                </div>
                <Field label="Description">
                  <textarea placeholder="Key responsibilities..." {...register(`experiences.${idx}.description` as const)} className={textareaCls} />
                </Field>
                <button type="button" onClick={() => expArray.remove(idx)} style={removeBtn}>
                  ✕ Remove
                </button>
              </div>
            </SortableItem>
          ))}
        </SortableContext>
      </DndContext>
      <button
        type="button"
        onClick={() => expArray.append({ id: uuidv4(), title: '', company: '', startDate: '', endDate: '', description: '' } as any)}
        style={addBtn}
      >
        + Add experience
      </button>
    </section>
  );
};

export default ExperienceSection;
