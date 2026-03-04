import { DndContext, closestCenter } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import React from 'react';
import { v4 as uuidv4 } from 'uuid';
import {
  SortableItem,
  addBtn,
  handleDragEnd,
  inputCls,
  removeBtn,
  sectionHeadingCls,
  useDndSensors,
} from '../shared';

interface Props {
  register: any;
  skillArray: any;
}

const SkillsSection: React.FC<Props> = ({ register, skillArray }) => {
  const sensors = useDndSensors();

  return (
    <section>
      <h2 className={sectionHeadingCls}>Skills</h2>
      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={(e: any) => handleDragEnd(e, skillArray.fields, skillArray.move)}>
        <SortableContext items={skillArray.fields.map((f: any) => f.id)} strategy={verticalListSortingStrategy}>
          {skillArray.fields.map((item: any, idx: number) => (
            <SortableItem id={item.id} key={item.id}>
              <div className="flex items-center gap-2 mb-1.5">
                <input type="hidden" {...register(`skills.${idx}.id` as const)} />
                <input placeholder="e.g. TypeScript" {...register(`skills.${idx}.name` as const)} className={inputCls} />
                <button type="button" onClick={() => skillArray.remove(idx)} style={{ ...removeBtn, whiteSpace: 'nowrap' }}>
                  ✕
                </button>
              </div>
            </SortableItem>
          ))}
        </SortableContext>
      </DndContext>
      <button
        type="button"
        onClick={() => skillArray.append({ id: uuidv4(), name: '' } as any)}
        style={addBtn}
      >
        + Add skill
      </button>
    </section>
  );
};

export default SkillsSection;
