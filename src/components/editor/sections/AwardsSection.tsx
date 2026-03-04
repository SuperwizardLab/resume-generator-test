import React from 'react';
import { v4 as uuidv4 } from 'uuid';
import type { UseFormRegister, UseFieldArrayReturn } from 'react-hook-form';
import { DndContext, closestCenter } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import {
  inputCls,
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
  register: any;
  awardArray:any;
}

const AwardsSection: React.FC<Props> = ({ register, awardArray }) => {
  const sensors = useDndSensors();

  return (
    <section>
      <h2 className={sectionHeadingCls}>Awards</h2>
      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={(e: any) => handleDragEnd(e, awardArray.fields, awardArray.move)}>
        <SortableContext items={awardArray.fields.map((f: any) => f.id)} strategy={verticalListSortingStrategy}>
          {awardArray.fields.map((item: any, idx: number) => (
            <SortableItem id={item.id} key={item.id}>
              <div className={cardCls}>
                <input type="hidden" {...register(`awards.${idx}.id` as const)} />
                <Field label="Award title">
                  <input placeholder="Best Paper Award" {...register(`awards.${idx}.title` as const)} className={inputCls} />
                </Field>
                <div className="grid grid-cols-2 gap-2">
                  <Field label="Institution">
                    <input placeholder="IEEE" {...register(`awards.${idx}.institution` as const)} className={inputCls} />
                  </Field>
                  <Field label="Year">
                    <input placeholder="2023" {...register(`awards.${idx}.year` as const)} className={inputCls} />
                  </Field>
                </div>
                <button type="button" onClick={() => awardArray.remove(idx)} style={removeBtn}>
                  ✕ Remove
                </button>
              </div>
            </SortableItem>
          ))}
        </SortableContext>
      </DndContext>
      <button
        type="button"
        onClick={() => awardArray.append({ id: uuidv4(), title: '', institution: '', year: '' } as any)}
        style={addBtn}
      >
        + Add award
      </button>
    </section>
  );
};

export default AwardsSection;
