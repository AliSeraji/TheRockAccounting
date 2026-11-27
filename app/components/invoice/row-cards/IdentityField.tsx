import type { ReactNode } from 'react';
import SuggestInput from '../SuggestInput';
import type { StoneSuggestion } from '../types';
import { convertToPersianDigits, matchesQuery, searchKey } from '~/lib/utils';
import IdentityFrame, {
  IDENTITY_CODE_INPUT,
  IDENTITY_TYPE_INPUT,
} from './IdentityFrame';

interface IdentityFieldProps {
  typeLabel: string;
  typeValue: string;
  onTypeChange: (value: string) => void;
  typeSuggestions: StoneSuggestion[];
  codeLabel: string;
  codeValue: string;
  onCodeChange: (value: string) => void;
  codeSuggestions: StoneSuggestion[];
  // The part to focus when the card opens on a row just added.
  autoFocus?: 'type' | 'code';
}

// A row card's stone type and code, side by side in one field, each with
// suggestions from the warehouse.
export default function IdentityField({
  typeLabel,
  typeValue,
  onTypeChange,
  typeSuggestions,
  codeLabel,
  codeValue,
  onCodeChange,
  codeSuggestions,
  autoFocus,
}: IdentityFieldProps): ReactNode {
  return (
    <IdentityFrame
      typeLabel={typeLabel}
      codeLabel={codeLabel}
      autoFocus={autoFocus}
      type={
        <SuggestInput
          value={convertToPersianDigits(typeValue)}
          onChange={onTypeChange}
          options={typeSuggestions.filter((s) =>
            matchesQuery(s.name, typeValue)
          )}
          getKey={(s) => s.id}
          renderOption={(s) => s.name}
          onSelect={(s) => onTypeChange(s.name)}
          isSelected={(s) => searchKey(s.name) === searchKey(typeValue)}
          placeholder={typeLabel}
          className={IDENTITY_TYPE_INPUT}
        />
      }
      code={
        <SuggestInput
          value={convertToPersianDigits(codeValue)}
          onChange={onCodeChange}
          options={codeSuggestions.filter((s) =>
            matchesQuery(s.code, codeValue)
          )}
          getKey={(s) => s.id}
          renderOption={(s) => s.code}
          onSelect={(s) => onCodeChange(s.code)}
          isSelected={(s) => searchKey(s.code) === searchKey(codeValue)}
          placeholder={codeLabel}
          className={IDENTITY_CODE_INPUT}
          popoverClassName="w-44"
        />
      }
    />
  );
}
