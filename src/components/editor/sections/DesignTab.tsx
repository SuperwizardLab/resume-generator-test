import React from 'react';
import { HexColorPicker } from 'react-colorful';
import { useAppDispatch, useAppSelector } from '../../../hooks/useRedux';
import type { RootState } from '../../../store';
import {
  setPrimaryColor,
  setSecondaryColor,
  setTextColor,
  setBackgroundColor,
  setFontFamily,
} from '../../../store/slices/styleSlice';
import { inputCls, sectionHeadingCls, Field } from '../shared';

const DesignTab: React.FC = () => {
  const dispatch = useAppDispatch();
  const style = useAppSelector((state: RootState) => state.style);

  return (
    <section>
      <h2 className={sectionHeadingCls}>Theme & Colors</h2>
      <div className="grid grid-cols-2 gap-3 mb-3">
        <div>
          <label className="text-xs text-gray-500 font-medium block mb-1">Primary</label>
          <HexColorPicker
            color={style.primaryColor}
            onChange={(c: string) => dispatch(setPrimaryColor(c))}
            style={{ width: '100%', height: 100 }}
          />
        </div>
        <div>
          <label className="text-xs text-gray-500 font-medium block mb-1">Secondary</label>
          <HexColorPicker
            color={style.secondaryColor}
            onChange={(c: string) => dispatch(setSecondaryColor(c))}
            style={{ width: '100%', height: 100 }}
          />
        </div>
        <div>
          <label className="text-xs text-gray-500 font-medium block mb-1">Text color</label>
          <HexColorPicker
            color={style.textColor}
            onChange={(c: string) => dispatch(setTextColor(c))}
            style={{ width: '100%', height: 100 }}
          />
        </div>
        <div>
          <label className="text-xs text-gray-500 font-medium block mb-1">Background</label>
          <HexColorPicker
            color={style.backgroundColor}
            onChange={(c: string) => dispatch(setBackgroundColor(c))}
            style={{ width: '100%', height: 100 }}
          />
        </div>
      </div>
      <Field label="Font family (Google Fonts name)">
        <input
          type="text"
          value={style.fontFamily}
          onChange={e => dispatch(setFontFamily(e.target.value))}
          placeholder="e.g. Roboto, Open Sans"
          className={inputCls}
        />
      </Field>
    </section>
  );
};

export default DesignTab;
