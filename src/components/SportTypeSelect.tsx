import { Select, ListBox } from '@heroui/react'
import { useI18n } from '../i18n/context'
import { getSportLabel } from '../utils/sports'

interface SportTypeSelectProps {
  sportTypes: string[]
  value: string
  onChange: (sport: string) => void
}

export function SportTypeSelect({ sportTypes, value, onChange }: SportTypeSelectProps) {
  const { tr } = useI18n()

  return (
    <Select
      fullWidth
      selectedKey={value}
      onSelectionChange={(key) => onChange(String(key))}
    >
      <Select.Trigger>
        <Select.Value />
        <Select.Indicator />
      </Select.Trigger>
      <Select.Popover>
        <ListBox>
          {sportTypes.map((sport) => (
            <ListBox.Item
              key={sport}
              id={sport}
              textValue={getSportLabel(sport, tr.sports)}
            >
              {getSportLabel(sport, tr.sports)}
              <ListBox.ItemIndicator />
            </ListBox.Item>
          ))}
        </ListBox>
      </Select.Popover>
    </Select>
  )
}