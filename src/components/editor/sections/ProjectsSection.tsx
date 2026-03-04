import { closestCenter, DndContext } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import React from 'react';
import { v4 as uuidv4 } from 'uuid';
import {
  addBtn,
  cardCls,
  Field,
  handleDragEnd,
  inputCls,
  removeBtn,
  sectionHeadingCls,
  SortableItem,
  textareaCls,
  useDndSensors,
} from '../shared';

interface Props {
  register: any;
  projArray: any;
}

const ProjectsSection: React.FC<Props> = ({ register, projArray }) => {
  const sensors = useDndSensors();

  return (
    <section>
      <h2 className={sectionHeadingCls}>Projects</h2>
      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={(e: any) => handleDragEnd(e, projArray.fields, projArray.move)}>
        <SortableContext items={projArray.fields.map((f: any) => f.id)} strategy={verticalListSortingStrategy}>
          {projArray.fields.map((item: any, idx: number) => (
            <SortableItem id={item.id} key={item.id}>
              <div className={cardCls}>
                <input type="hidden" {...register(`projects.${idx}.id` as const)} />
                <Field label="Project name">
                  <input placeholder="My Awesome Project" {...register(`projects.${idx}.name` as const)} className={inputCls} />
                </Field>
                <Field label="Description">
                  <textarea placeholder="What it does, technologies used..." {...register(`projects.${idx}.description` as const)} className={textareaCls} />
                </Field>
                <Field label="Link">
                  <input placeholder="https://github.com/..." {...register(`projects.${idx}.link` as const)} className={inputCls} />
                </Field>
                <button type="button" onClick={() => projArray.remove(idx)} style={removeBtn}>
                  ✕ Remove
                </button>
              </div>
            </SortableItem>
          ))}
        </SortableContext>
      </DndContext>
      <button
        type="button"
        onClick={() => projArray.append({ id: uuidv4(), name: '', description: '' } as any)}
        style={addBtn}
      >
        + Add project
      </button>
    </section>
  );
};

export default ProjectsSection;
