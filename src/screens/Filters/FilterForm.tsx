import { useState } from 'react'
import { AccessBadgeCheckbox } from '../../components/AccessBadge/AccessBadge'
import { Button } from '../../components/Button/Button'
import { Checkbox } from '../../components/Checkbox/Checkbox'
import {
  entranceOptions,
  facilityOptions,
  levelOptions,
  needOptions,
  toggle,
  type Feature,
  type Filters,
} from '../../data/filters'
import { TagList } from './TagList'
import styles from './FilterForm.module.css'

type FilterFormProps = {
  filters: Filters
  onApply: (filters: Filters) => void
}

/*
 * "Filter" fra prototypen. Ligger i en Dialog i fuld højde.
 * Valgene er en kladde: de gælder først, når man trykker "Opdater filtre". Lukkes dialogen, sker der ingenting.
 */
export function FilterForm({ filters, onApply }: FilterFormProps) {
  const [draft, setDraft] = useState(filters)
  const [addingNeeds, setAddingNeeds] = useState(false)

  const toggleFeature = (feature: Feature) => setDraft({ ...draft, features: toggle(draft.features, feature) })

  /* "Tilføj" viser de behov, der ikke er valgt, som mærker med et plus. */
  const needs = needOptions
    .filter(({ value }) => addingNeeds || draft.needs.includes(value))
    .map(({ value, tag }) => ({
      key: value,
      label: tag,
      selected: draft.needs.includes(value),
      onClick: () => setDraft({ ...draft, needs: toggle(draft.needs, value) }),
    }))

  return (
    <form
      className={styles.form}
      onSubmit={(event) => {
        event.preventDefault()
        onApply(draft)
      }}
    >
      <section aria-labelledby="filter-needs" className={`${styles.group} ${styles.needs}`}>
        <h3 id="filter-needs" className={styles.legend}>
          Dine behov
        </h3>
        <TagList items={needs} onAdd={addingNeeds ? undefined : () => setAddingNeeds(true)} />
      </section>

      {[
        { legend: 'Indgang', options: entranceOptions },
        { legend: 'Faciliteter', options: facilityOptions },
      ].map(({ legend, options }) => (
        <fieldset key={legend} className={styles.group}>
          <legend className={styles.legend}>{legend}</legend>
          {options.map(({ value, label }) => (
            <Checkbox
              key={value}
              className={styles.option}
              label={label}
              checked={draft.features.includes(value)}
              onChange={() => toggleFeature(value)}
            />
          ))}
        </fieldset>
      ))}

      <fieldset className={styles.group}>
        <legend className={styles.legend}>Hele attraktionen</legend>
        <div className={styles.levels}>
          {levelOptions.map(({ value, label }) => (
            <AccessBadgeCheckbox
              key={value}
              level={value}
              label={label}
              checked={draft.levels.includes(value)}
              onChange={() => setDraft({ ...draft, levels: toggle(draft.levels, value) })}
            />
          ))}
        </div>
      </fieldset>

      <Button type="submit" className={styles.submit}>
        Opdater filtre
      </Button>
    </form>
  )
}
